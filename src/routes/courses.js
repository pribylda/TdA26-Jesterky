// /api/courses – čtení je veřejné; zápis viz writeGuard a kontrola autora níže.
const crypto = require('crypto');
const router = require('express').Router();
const db = require('../db');
const config = require('../config');
const { writeGuard, currentUser, requireAuth } = require('../middleware/auth');
const { listMaterials } = require('../services/materials');
const { listQuizzes } = require('../services/quizzes');
const { removeFile } = require('../services/files');
const { listFeed } = require('../services/feedEvents');
const sse = require('../services/sse');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const now = () => new Date().toISOString();
const getCourse = uuid => db.prepare('SELECT * FROM courses WHERE uuid = ?').get(uuid);
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Ověří a očistí tělo požadavku; vrací { name, description, subject, difficulty, closedAt } nebo { error }.
// Při aktualizaci (existing) jsou pole nepovinná a chybějící se ponechají.
// Jméno lektora (teacher) a authorId se neberou z těla, ale automaticky z přihlášeného uživatele.
function parseCourse(body, existing) {
  const { name, description, subject, difficulty, closedAt } = body || {};
  if (name === undefined && existing) { /* ponechat */ }
  else if (typeof name !== 'string' || !name.trim())
    return { error: 'Pole name je povinné' };
  else if (name.trim().length > config.COURSE_NAME_MAX)
    return { error: `Název může mít nejvýše ${config.COURSE_NAME_MAX} znaků` };
  if (description != null && typeof description !== 'string')
    return { error: 'Pole description musí být text' };
  if ((description || '').length > config.COURSE_DESCRIPTION_MAX)
    return { error: `Popisek může mít nejvýše ${config.COURSE_DESCRIPTION_MAX} znaků` };
  if (subject != null && typeof subject !== 'string')
    return { error: 'Pole subject musí být text' };
  if ((subject || '').length > config.COURSE_SUBJECT_MAX)
    return { error: `Předmět může mít nejvýše ${config.COURSE_SUBJECT_MAX} znaků` };
  if (difficulty != null && difficulty !== '' && !config.COURSE_DIFFICULTIES.includes(difficulty))
    return { error: `Neplatná obtížnost` };
  const dateRe = /^\d{4}-\d{2}-\d{2}$/;
  if (closedAt != null && closedAt !== '' && !dateRe.test(closedAt))
    return { error: 'Datum uzavření musí být ve formátu RRRR-MM-DD' };
  return {
    name:        name === undefined ? existing.name : name.trim(),
    description: description === undefined && existing ? existing.description : (description || '').trim(),
    subject:     subject     === undefined && existing ? existing.subject     : (subject     || '').trim(),
    difficulty:  difficulty  === undefined && existing ? existing.difficulty  : (difficulty  || ''),
    closedAt:    closedAt    === undefined && existing ? existing.closedAt    : (closedAt    || ''),
  };
}

// Neplatné UUID = kurz neexistuje
router.param('uuid', (req, res, next, uuid) =>
  UUID_RE.test(uuid) ? next() : res.status(404).json({ message: 'Kurz nenalezen' }));

router.get('/', (req, res) => {
  const { q, subject, teacher, difficulty, sort } = req.query;
  const qn = typeof q === 'string' ? normalize(q.trim()) : '';

  let sql = 'SELECT * FROM courses WHERE 1=1';
  const params = [];
  if (subject)    { sql += ' AND subject = ?';    params.push(subject); }
  if (teacher)    { sql += ' AND teacher = ?';    params.push(teacher); }
  if (difficulty) { sql += ' AND difficulty = ?'; params.push(difficulty); }

  const orderMap = {
    oldest:   'createdAt ASC',
    closedAt: "CASE WHEN closedAt = '' THEN 1 ELSE 0 END, closedAt ASC",
  };
  sql += ' ORDER BY ' + (orderMap[sort] || 'createdAt DESC');

  let all = db.prepare(sql).all(...params);
  if (qn) all = all.filter(c => normalize(c.name).includes(qn));
  res.json(all);
});

router.get('/:uuid', (req, res) => {
  const c = getCourse(req.params.uuid);
  c ? res.json({ ...c, materials: listMaterials(c.uuid, req), quizzes: listQuizzes(c.uuid), feed: listFeed(c.uuid) }) : res.status(404).json({ message: 'Kurz nenalezen' });
});

router.post('/', (req, res) => {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ message: 'Pro vytvoření kurzu musíte být přihlášen' });

  const p = parseCourse(req.body);
  if (p.error) return res.status(400).json({ message: p.error });

  const uuid = crypto.randomUUID(), t = now();
  const authorId = user.uuid;
  const teacher = user.username;

  db.prepare('INSERT INTO courses VALUES (?,?,?,?,?,?,?,?,?,?)')
    .run(uuid, p.name, p.description, p.subject, teacher, p.difficulty, p.closedAt, authorId, t, t);
  res.status(201).json(getCourse(uuid));
});

router.put('/:uuid', (req, res) => {
  const existing = getCourse(req.params.uuid);
  if (!existing) return res.status(404).json({ message: 'Kurz nenalezen' });

  const user = currentUser(req);
  if (!user) return res.status(401).json({ message: 'Pro úpravu kurzu musíte být přihlášen' });

  // Pouze autor kurzu smí kurz upravovat
  if (existing.authorId && existing.authorId !== user.uuid) {
    return res.status(403).json({ message: 'Tento kurz může upravit pouze lektor, který jej vytvořil' });
  }

  const p = parseCourse(req.body, existing);
  if (p.error) return res.status(400).json({ message: p.error });

  db.prepare('UPDATE courses SET name = ?, description = ?, subject = ?, difficulty = ?, closedAt = ?, updatedAt = ? WHERE uuid = ?')
    .run(p.name, p.description, p.subject, p.difficulty, p.closedAt, now(), req.params.uuid);
  res.json(getCourse(req.params.uuid));
});

router.delete('/:uuid', (req, res) => {
  const existing = getCourse(req.params.uuid);
  if (!existing) return res.status(404).json({ message: 'Kurz nenalezen' });

  const user = currentUser(req);
  if (!user) return res.status(401).json({ message: 'Pro smazání kurzu musíte být přihlášen' });

  // Pouze autor kurzu smí kurz smazat
  if (existing.authorId && existing.authorId !== user.uuid) {
    return res.status(403).json({ message: 'Tento kurz může smazat pouze lektor, který jej vytvořil' });
  }

  // soubory materiálů smažeme z disku (řádky v databázi zmizí kaskádně)
  const files = db.prepare("SELECT storedName FROM materials WHERE courseId = ? AND type = 'file'").all(req.params.uuid);
  const r = db.prepare('DELETE FROM courses WHERE uuid = ?').run(req.params.uuid);
  if (r.changes) { files.forEach(f => removeFile(f.storedName)); sse.closeCourse(req.params.uuid); }
  r.changes ? res.status(204).end() : res.status(404).json({ message: 'Kurz nenalezen' });
});

module.exports = router;
