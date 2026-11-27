// Výchozí data – databáze není perzistentní, proto se plní při každém startu.
const crypto = require('crypto');
const config = require('../config');
const { hashPassword } = require('../services/password');

const now = () => new Date().toISOString();

function seed(db) {
  const lecturerId = crypto.randomUUID();
  db.prepare('INSERT INTO users VALUES (?,?,?,?,?)').run(
    lecturerId, config.LECTURER_USERNAME,
    hashPassword(config.LECTURER_PASSWORD), 'lecturer', now());

  // Druhý lektor pro možnost testování oddělení kurzů více lektorů
  const otherLecturerId = crypto.randomUUID();
  db.prepare('INSERT INTO users VALUES (?,?,?,?,?)').run(
    otherLecturerId, 'novak',
    hashPassword('TdA26!'), 'lecturer', now());

  // uuid, name, description, subject, teacher, difficulty, language, closedAt, authorId, imageUrl, createdAt, updatedAt
  const insert = db.prepare('INSERT INTO courses VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
  [
    ['Úvod do HTML',               'Základy webových stránek – tagy, struktura, sémantika.',    'Informatika',  config.LECTURER_USERNAME, 'easy',    'cs', '2026-12-31', lecturerId,      ''],
    ['JavaScript pro začátečníky', 'První kroky v programování – proměnné, funkce, DOM.',       'Informatika',  config.LECTURER_USERNAME, 'medium',  'cs', '2026-11-30', lecturerId,      ''],
    ['CSS a responzivní design',   'Jak udělat web hezký na mobilu i na desktopu.',              'Design',       'novak',                  'easy',    'cs', '2025-05-01', otherLecturerId, ''],
    ['Úvod do databází',           'Tabulky, dotazy SQL a základy návrhu databáze.',             'Matematika',   config.LECTURER_USERNAME, 'hard',    'cs', '2026-10-15', lecturerId,      ''],
  ].forEach(([name, description, subject, teacher, difficulty, language, closedAt, authorId, imageUrl], i) => {
    // různé časy vytvoření, aby bylo seřazení podle data stabilní
    const t = new Date(Date.now() - (10 - i) * 1000).toISOString();
    const uuid = crypto.randomUUID();
    insert.run(uuid, name, description, subject, teacher, difficulty, language, closedAt, authorId, imageUrl, t, t);
    if (i === 0) { seedQuiz(db, uuid); seedFeed(db, uuid); }
  });
}

// Ukázkový kvíz k prvnímu kurzu (aby šlo kvízy hned vyzkoušet).
function seedQuiz(db, courseId) {
  const t = now(), quizId = crypto.randomUUID();
  db.prepare('INSERT INTO quizzes (uuid, courseId, title, createdAt, updatedAt) VALUES (?,?,?,?,?)')
    .run(quizId, courseId, 'Základy HTML', t, t);
  const q = db.prepare('INSERT INTO questions (uuid, quizId, position, type, question, options, correct) VALUES (?,?,?,?,?,?,?)');
  [
    ['singleChoice', 'Který tag vytvoří odkaz?', ['<a>', '<link>', '<href>', '<url>'], [0]],
    ['multipleChoice', 'Které z těchto značek jsou sémantické?', ['<header>', '<div>', '<article>', '<span>', '<footer>'], [0, 2, 4]],
    ['singleChoice', 'Jaký atribut určuje cílovou adresu odkazu?', ['src', 'href', 'target', 'rel'], [1]],
  ].forEach(([type, text, options, correct], i) =>
    q.run(crypto.randomUUID(), quizId, i, type, text, JSON.stringify(options), JSON.stringify(correct)));
}

// Ukázkový kanál k prvnímu kurzu: jedna automatická událost a jeden příspěvek lektora.
function seedFeed(db, courseId) {
  const ins = db.prepare(`INSERT INTO feed_posts (uuid, courseId, type, event, message, edited, createdAt, updatedAt)
                          VALUES (?,?,?,?,?,0,?,?)`);
  const t1 = new Date(Date.now() - 2000).toISOString(), t2 = new Date(Date.now() - 1000).toISOString();
  ins.run(crypto.randomUUID(), courseId, 'system', 'quiz_created', 'Byl přidán nový kvíz: Základy HTML', t1, t1);
  ins.run(crypto.randomUUID(), courseId, 'manual', null, 'Vítejte v kurzu! Novinky a upozornění najdete tady.', t2, t2);
}

module.exports = { seed };
