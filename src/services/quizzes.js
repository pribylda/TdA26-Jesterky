// Fáze 3: kvízy – validace vstupu, ukládání, vyhodnocení odpovědí a statistiky.
const crypto = require('crypto');
const db = require('../db');
const config = require('../config');
const { HttpError } = require('./multipart');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TYPES = ['singleChoice', 'multipleChoice'];
const now = () => new Date().toISOString();
const bad = msg => new HttpError(400, msg);
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const isIndex = (v, len) => Number.isInteger(v) && v >= 0 && v < len;

/** Provede funkci v transakci (vše se uloží, nebo nic). Kód je synchronní, takže se transakce nemíchají. */
function tx(fn) {
  db.exec('BEGIN');
  try { const r = fn(); db.exec('COMMIT'); return r; }
  catch (e) { db.exec('ROLLBACK'); throw e; }
}

// ── Převod z databáze na JSON ──────────────────────────────────────────────────

// Podle OpenAPI specifikace obsahuje otázka vždy i správnou odpověď (correctIndex / correctIndices).
// Webový frontend ji studentovi ukáže až po odevzdání kvízu.
function toQuestion(row) {
  const q = { uuid: row.uuid, type: row.type, question: row.question, options: JSON.parse(row.options) };
  const correct = JSON.parse(row.correct);
  if (row.type === 'singleChoice') q.correctIndex = correct[0];
  else q.correctIndices = correct;
  return q;
}

/** Kvíz → JSON podle OpenAPI (včetně otázek se správnými odpověďmi). */
function toQuiz(row) {
  const questions = db.prepare('SELECT * FROM questions WHERE quizId = ? ORDER BY position').all(row.uuid)
    .map(toQuestion);
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM submissions WHERE quizId = ?').get(row.uuid);
  return {
    uuid: row.uuid, courseId: row.courseId, title: row.title,
    createdAt: row.createdAt, updatedAt: row.updatedAt,
    attemptsCount: Number(n), questions,
  };
}

const getQuizRow = uuid => UUID_RE.test(uuid)
  ? db.prepare('SELECT * FROM quizzes WHERE uuid = ?').get(uuid) : undefined;

/** Kvízy kurzu od nejnovějšího po nejstarší. */
function listQuizzes(courseId) {
  return db.prepare('SELECT * FROM quizzes WHERE courseId = ? ORDER BY createdAt DESC, rowid DESC')
    .all(courseId).map(r => toQuiz(r));
}

// ── Validace vstupu ────────────────────────────────────────────────────────────

function parseTitle(v, required) {
  if (v === undefined && !required) return undefined;
  if (typeof v !== 'string' || !v.trim()) throw bad('Pole title je povinné');
  if (v.trim().length > config.QUIZ_TITLE_MAX) throw bad(`Název kvízu může mít nejvýše ${config.QUIZ_TITLE_MAX} znaků`);
  return v.trim();
}

function parseQuestion(q, i) {
  const at = `Otázka ${i + 1}: `;
  if (!isObj(q)) throw bad(at + 'neplatný formát');
  if (q.uuid !== undefined && (typeof q.uuid !== 'string' || !UUID_RE.test(q.uuid))) throw bad(at + 'neplatné uuid');
  if (!TYPES.includes(q.type)) throw bad(at + 'pole type musí být "singleChoice" nebo "multipleChoice"');

  if (typeof q.question !== 'string' || !q.question.trim()) throw bad(at + 'text otázky je povinný');
  if (q.question.trim().length > config.QUIZ_QUESTION_MAX)
    throw bad(at + `text otázky může mít nejvýše ${config.QUIZ_QUESTION_MAX} znaků`);

  if (!Array.isArray(q.options)
      || q.options.length < config.QUIZ_OPTIONS_MIN || q.options.length > config.QUIZ_OPTIONS_MAX)
    throw bad(at + `počet možností musí být ${config.QUIZ_OPTIONS_MIN} až ${config.QUIZ_OPTIONS_MAX}`);
  const options = q.options.map(o => {
    if (typeof o !== 'string' || !o.trim()) throw bad(at + 'možnosti nesmí být prázdné');
    if (o.trim().length > config.QUIZ_OPTION_MAX) throw bad(at + `možnost může mít nejvýše ${config.QUIZ_OPTION_MAX} znaků`);
    return o.trim();
  });

  // Správné odpovědi: u singleChoice stačí correctIndex, u multipleChoice correctIndices
  let correct = q.correctIndices !== undefined ? q.correctIndices
              : q.correctIndex !== undefined ? [q.correctIndex] : undefined;
  if (!Array.isArray(correct) || !correct.length) throw bad(at + 'chybí správná odpověď');
  if (!correct.every(c => isIndex(c, options.length))) throw bad(at + 'správná odpověď musí odkazovat na existující možnost');
  if (new Set(correct).size !== correct.length) throw bad(at + 'správné odpovědi se opakují');
  if (q.type === 'singleChoice' && correct.length !== 1) throw bad(at + 'singleChoice musí mít právě jednu správnou odpověď');
  correct = [...correct].sort((a, b) => a - b);

  return { uuid: q.uuid, type: q.type, question: q.question.trim(), options, correct };
}

function parseQuestions(list) {
  if (!Array.isArray(list)) throw bad('Pole questions musí být pole');
  if (list.length > config.QUIZ_QUESTIONS_MAX) throw bad(`Kvíz může mít nejvýše ${config.QUIZ_QUESTIONS_MAX} otázek`);
  const parsed = list.map(parseQuestion);
  const ids = parsed.map(q => q.uuid).filter(Boolean);
  if (new Set(ids).size !== ids.length) throw bad('Otázky mají duplicitní uuid');
  return parsed;
}

// ── Vytvoření, úprava, smazání ─────────────────────────────────────────────────

const insertQuestion = (quizId, uuid, position, q) =>
  db.prepare('INSERT INTO questions (uuid, quizId, position, type, question, options, correct) VALUES (?,?,?,?,?,?,?)')
    .run(uuid, quizId, position, q.type, q.question, JSON.stringify(q.options), JSON.stringify(q.correct));

function createQuiz(courseId, body) {
  if (!isObj(body)) throw bad('Neplatné tělo požadavku');
  const title = parseTitle(body.title, true);
  const questions = body.questions === undefined ? [] : parseQuestions(body.questions);
  const uuid = crypto.randomUUID(), t = now();
  tx(() => {
    db.prepare('INSERT INTO quizzes (uuid, courseId, title, createdAt, updatedAt) VALUES (?,?,?,?,?)')
      .run(uuid, courseId, title, t, t);
    questions.forEach((q, i) => insertQuestion(uuid, crypto.randomUUID(), i, q)); // uuid otázky vždy generuje server
  });
  return toQuiz(getQuizRow(uuid), true);
}

/**
 * Úprava kvízu. Pole title i questions jsou nepovinná. Pokud se pošle questions, je to celý nový
 * seznam: otázka s existujícím uuid se upraví (uuid zůstává), otázka bez uuid se přidá
 * a otázky, které v seznamu chybí, se smažou. Pořadí otázek určuje pořadí v poli.
 */
function updateQuiz(quiz, body) {
  if (!isObj(body)) throw bad('Neplatné tělo požadavku');
  const title = parseTitle(body.title, false) ?? quiz.title;
  const questions = body.questions === undefined ? null : parseQuestions(body.questions);

  tx(() => {
    if (questions) {
      const existing = new Set(db.prepare('SELECT uuid FROM questions WHERE quizId = ?').all(quiz.uuid).map(r => r.uuid));
      const keep = new Set();
      for (const q of questions) {
        if (q.uuid && !existing.has(q.uuid)) throw new HttpError(404, 'Otázka nenalezena');
        if (q.uuid) keep.add(q.uuid);
      }
      for (const uuid of existing)
        if (!keep.has(uuid)) db.prepare('DELETE FROM questions WHERE uuid = ?').run(uuid);
      questions.forEach((q, i) => {
        if (q.uuid) {
          db.prepare('UPDATE questions SET position = ?, type = ?, question = ?, options = ?, correct = ? WHERE uuid = ?')
            .run(i, q.type, q.question, JSON.stringify(q.options), JSON.stringify(q.correct), q.uuid);
        } else insertQuestion(quiz.uuid, crypto.randomUUID(), i, q);
      });
    }
    db.prepare('UPDATE quizzes SET title = ?, updatedAt = ? WHERE uuid = ?').run(title, now(), quiz.uuid);
  });
  return toQuiz(getQuizRow(quiz.uuid), true);
}

const deleteQuiz = uuid => db.prepare('DELETE FROM quizzes WHERE uuid = ?').run(uuid);

// ── Odevzdání a vyhodnocení ────────────────────────────────────────────────────

/**
 * Přijme odpovědi, spočítá skóre (1 bod za otázku; u multipleChoice musí být vybrány přesně
 * všechny správné možnosti a žádná špatná) a uloží výsledek (s volitelným jménem).
 * Tělo: { author?, answers: [{ questionUuid, selectedIndex | selectedIndices }] }; nezodpovězená otázka = 0 bodů.
 */
function submitQuiz(quiz, body) {
  if (!isObj(body) || !Array.isArray(body.answers)) throw bad('Pole answers musí být pole');
  const rawAuthor = body.author === undefined || body.author === null ? '' : body.author;
  if (typeof rawAuthor !== 'string') throw bad('Jméno musí být text');
  const author = rawAuthor.trim();
  if (author.length > config.QUIZ_AUTHOR_MAX)
    throw bad(`Jméno může mít nejvýše ${config.QUIZ_AUTHOR_MAX} znaků`);

  const questions = db.prepare('SELECT * FROM questions WHERE quizId = ? ORDER BY position').all(quiz.uuid);
  if (!questions.length) throw bad('Kvíz nemá žádné otázky');
  const byId = new Map(questions.map(q => [q.uuid, q]));

  const given = new Map();
  for (const a of body.answers) {
    // Otázku určuje pole uuid (podle OpenAPI); questionUuid se přijímá také.
    const qid = isObj(a) ? (a.uuid !== undefined ? a.uuid : a.questionUuid) : undefined;
    if (typeof qid !== 'string' || !byId.has(qid))
      throw bad('Odpověď odkazuje na neexistující otázku');
    if (given.has(qid)) throw bad('Na jednu otázku lze odpovědět jen jednou');
    const q = byId.get(qid);
    const sel = a.selectedIndices !== undefined ? a.selectedIndices
              : a.selectedIndex !== undefined ? [a.selectedIndex] : [];
    const len = JSON.parse(q.options).length;
    if (!Array.isArray(sel) || !sel.every(s => isIndex(s, len)) || new Set(sel).size !== sel.length)
      throw bad('Neplatný výběr možností');
    if (q.type === 'singleChoice' && sel.length > 1) throw bad('U otázky s jednou správnou odpovědí lze vybrat jen jednu možnost');
    given.set(qid, [...sel].sort((x, y) => x - y));
  }

  const results = questions.map(q => {
    const correctIndices = JSON.parse(q.correct);
    const selectedIndices = given.get(q.uuid) || [];
    const isCorrect = selectedIndices.length === correctIndices.length
      && selectedIndices.every((s, i) => s === correctIndices[i]);
    return { questionUuid: q.uuid, selectedIndices, correctIndices, isCorrect };
  });
  const score = results.filter(r => r.isCorrect).length;
  const uuid = crypto.randomUUID(), submittedAt = now();

  db.prepare('INSERT INTO submissions (uuid, quizId, author, score, maxScore, answers, submittedAt) VALUES (?,?,?,?,?,?,?)')
    .run(uuid, quiz.uuid, author, score, results.length, JSON.stringify(
      results.map(({ questionUuid, selectedIndices, isCorrect }) => ({ questionUuid, selectedIndices, isCorrect }))),
      submittedAt);
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM submissions WHERE quizId = ?').get(quiz.uuid);
  return {
    uuid, quizUuid: quiz.uuid, author, score, maxScore: results.length, submittedAt,
    correctPerQuestion: results.map(r => r.isCorrect),
    attemptsCount: Number(n), results,
  };
}

// ── Výsledky pro lektora ───────────────────────────────────────────────────────

function quizResults(quiz) {
  const subs = db.prepare('SELECT * FROM submissions WHERE quizId = ? ORDER BY submittedAt DESC, rowid DESC')
    .all(quiz.uuid).map(s => ({
      uuid: s.uuid, author: s.author || '', score: s.score, maxScore: s.maxScore,
      submittedAt: s.submittedAt, answers: JSON.parse(s.answers),
    }));
  const withMax = subs.filter(s => s.maxScore > 0);
  const averagePercent = withMax.length
    ? Math.round(withMax.reduce((sum, s) => sum + s.score / s.maxScore, 0) / withMax.length * 100) : null;

  // Úspěšnost jednotlivých (aktuálních) otázek
  const questions = db.prepare('SELECT uuid, question FROM questions WHERE quizId = ? ORDER BY position').all(quiz.uuid)
    .map(q => {
      const answers = subs.map(s => s.answers.find(a => a.questionUuid === q.uuid)).filter(Boolean);
      return { uuid: q.uuid, question: q.question, attemptsCount: answers.length,
               correctCount: answers.filter(a => a.isCorrect).length };
    });
  return { quizUuid: quiz.uuid, title: quiz.title, attemptsCount: subs.length, averagePercent, questions, submissions: subs };
}

module.exports = { UUID_RE, getQuizRow, listQuizzes, toQuiz, createQuiz, updateQuiz, deleteQuiz, submitQuiz, quizResults };
