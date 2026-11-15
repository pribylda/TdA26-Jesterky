// /api/courses – čtení je veřejné; zápis viz writeGuard níže.
const crypto = require('crypto');
const router = require('express').Router();
const db = require('../db');
const config = require('../config');
const { writeGuard } = require('../middleware/auth');
const { listMaterials } = require('../services/materials');
const { listQuizzes } = require('../services/quizzes');
const { removeFile } = require('../services/files');
const { listFeed } = require('../services/feedEvents');
const sse = require('../services/sse');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const now = () => new Date().toISOString();
const getCourse = uuid => db.prepare('SELECT * FROM courses WHERE uuid = ?').get(uuid);
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Ověří a očistí tělo požadavku; vrací { name, description } nebo { error }.
// Při aktualizaci (existing) jsou obě pole nepovinná a chybějící se ponechají.
function parseCourse(body, existing) {
  const { name, description } = body || {};
  if (name === undefined && existing) { /* ponechat */ }
  else if (typeof name !== 'string' || !name.trim())
    return { error: 'Pole name je povinné' };
  else if (name.trim().length > config.COURSE_NAME_MAX)
    return { error: `Název může mít nejvýše ${config.COURSE_NAME_MAX} znaků` };
  if (description != null && typeof description !== 'string')
    return { error: 'Pole description musí být text' };
  if ((description || '').length > config.COURSE_DESCRIPTION_MAX)
    return { error: `Popisek může mít nejvýše ${config.COURSE_DESCRIPTION_MAX} znaků` };
  return {
    name: name === undefined ? existing.name : name.trim(),
    description: description === undefined && existing ? existing.description : (description || '').trim(),
  };
}

// Neplatné UUID = kurz neexistuje
router.param('uuid', (req, res, next, uuid) =>
  UUID_RE.test(uuid) ? next() : res.status(404).json({ message: 'Kurz nenalezen' }));

router.get('/', (req, res) => {
  const q = typeof req.query.q === 'string' ? normalize(req.query.q.trim()) : '';
  const all = db.prepare('SELECT * FROM courses ORDER BY createdAt DESC').all();
  res.json(q ? all.filter(c => normalize(c.name).includes(q)) : all);
});

router.get('/:uuid', (req, res) => {
  const c = getCourse(req.params.uuid);
  c ? res.json({ ...c, materials: listMaterials(c.uuid, req), quizzes: listQuizzes(c.uuid), feed: listFeed(c.uuid) }) : res.status(404).json({ message: 'Kurz nenalezen' });
});

router.post('/', writeGuard, (req, res) => {
  const p = parseCourse(req.body);
  if (p.error) return res.status(400).json({ message: p.error });
  const uuid = crypto.randomUUID(), t = now();
  db.prepare('INSERT INTO courses VALUES (?,?,?,?,?)').run(uuid, p.name, p.description, t, t);
  res.status(201).json(getCourse(uuid));
});

router.put('/:uuid', writeGuard, (req, res) => {
  const existing = getCourse(req.params.uuid);
  if (!existing) return res.status(404).json({ message: 'Kurz nenalezen' });
  const p = parseCourse(req.body, existing);
  if (p.error) return res.status(400).json({ message: p.error });
  db.prepare('UPDATE courses SET name = ?, description = ?, updatedAt = ? WHERE uuid = ?')
    .run(p.name, p.description, now(), req.params.uuid);
  res.json(getCourse(req.params.uuid));
});

router.delete('/:uuid', writeGuard, (req, res) => {
  // soubory materiálů smažeme z disku (řádky v databázi zmizí kaskádně)
  const files = db.prepare("SELECT storedName FROM materials WHERE courseId = ? AND type = 'file'").all(req.params.uuid);
  const r = db.prepare('DELETE FROM courses WHERE uuid = ?').run(req.params.uuid);
  if (r.changes) { files.forEach(f => removeFile(f.storedName)); sse.closeCourse(req.params.uuid); }
  r.changes ? res.status(204).end() : res.status(404).json({ message: 'Kurz nenalezen' });
});

module.exports = router;
