// /api/courses/:courseId/materials – studijní podklady (soubory a odkazy).
const crypto = require('crypto');
const router = require('express').Router({ mergeParams: true });
const db = require('../db');
const config = require('../config');
const { writeGuard, currentUser } = require('../middleware/auth');
const { parseMultipart, HttpError } = require('../services/multipart');
const { extOf, cleanFilename, saveFile, removeFile } = require('../services/files');
const { fetchFavicon } = require('../services/favicon');
const { toMaterial, listMaterials } = require('../services/materials');
const { createEvent } = require('../services/feedEvents');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const now = () => new Date().toISOString();
const wrap = fn => (req, res, next) => fn(req, res).catch(next);
const bad = msg => new HttpError(400, msg);
const notFound = (what = 'Materiál') => new HttpError(404, `${what} nenalezen`);

// Ověří, že kurz existuje a že přihlášený uživatel je jeho autorem
function ensureCourseAuthor(courseId, req) {
  const course = db.prepare('SELECT * FROM courses WHERE uuid = ?').get(courseId);
  if (!course) throw notFound('Kurz');
  const user = currentUser(req);
  if (!user) throw new HttpError(401, 'Pro správu materiálů musíte být přihlášen');
  if (course.authorId && course.authorId !== user.uuid) {
    throw new HttpError(403, 'Materiály tohoto kurzu může spravovat pouze lektor, který jej vytvořil');
  }
  return course;
}

// Kurz musí existovat (neplatné UUID = neexistuje).
router.use((req, res, next) => {
  const id = req.params.courseId;
  if (!UUID_RE.test(id) || !db.prepare('SELECT 1 FROM courses WHERE uuid = ?').get(id))
    return next(notFound('Kurz'));
  next();
});

const findMaterial = req => {
  const id = req.params.materialId;
  return UUID_RE.test(id)
    ? db.prepare('SELECT * FROM materials WHERE uuid = ? AND courseId = ?').get(id, req.params.courseId)
    : undefined;
};

// Tělo požadavku: multipart (soubor) nebo JSON (odkaz).
async function readInput(req) {
  if ((req.headers['content-type'] || '').toLowerCase().startsWith('multipart/form-data'))
    return parseMultipart(req);
  const body = req.body;
  return { fields: body && typeof body === 'object' && !Array.isArray(body) ? body : {}, file: null };
}

// ── Validace jednotlivých polí ──
function cleanName(v, required) {
  if (v === undefined) { if (required) throw bad('Pole name je povinné'); return undefined; }
  if (typeof v !== 'string' || !v.trim()) throw bad('Pole name je povinné');
  if (v.trim().length > config.MATERIAL_NAME_MAX) throw bad(`Název může mít nejvýše ${config.MATERIAL_NAME_MAX} znaků`);
  return v.trim();
}
function cleanDescription(v) {
  if (v === undefined) return undefined;
  if (v === null) return '';
  if (typeof v !== 'string') throw bad('Pole description musí být text');
  if (v.length > config.MATERIAL_DESCRIPTION_MAX) throw bad(`Popisek může mít nejvýše ${config.MATERIAL_DESCRIPTION_MAX} znaků`);
  return v.trim();
}
function cleanUrl(v, required) {
  if (v === undefined) { if (required) throw bad('Pole url je povinné'); return undefined; }
  if (typeof v !== 'string' || !v.trim()) throw bad('Pole url je povinné');
  const s = v.trim();
  let u;
  try { u = new URL(s); } catch { throw bad('Neplatná URL adresa'); }
  if (!['http:', 'https:'].includes(u.protocol) || !u.hostname) throw bad('URL musí začínat http:// nebo https://');
  if (s.length > config.MATERIAL_URL_MAX) throw bad('URL adresa je příliš dlouhá');
  return s;
}
// Kontrola nahrávaného souboru; vrací { ext, mime, data, originalName }.
function checkFile(file) {
  const ext = extOf(file.filename);
  const mime = Object.prototype.hasOwnProperty.call(config.ALLOWED_FILES, ext) && config.ALLOWED_FILES[ext];
  if (!mime) throw bad(`Nepodporovaný formát souboru. Povolené: ${Object.keys(config.ALLOWED_FILES).join(', ')}`);
  if (file.data.length > config.MAX_FILE_BYTES) throw bad(`Soubor je příliš velký (max. ${config.MAX_FILE_BYTES / 1024 / 1024} MB)`);
  if (!file.data.length) throw bad('Soubor je prázdný');
  return { ext, mime, data: file.data, originalName: cleanFilename(file.filename) };
}

router.get('/', (req, res) => res.json(listMaterials(req.params.courseId, req)));

router.post('/', wrap(async (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  const { fields, file } = await readInput(req);
  const type = fields.type !== undefined ? fields.type : (file ? 'file' : fields.url !== undefined ? 'url' : undefined);
  if (type !== 'file' && type !== 'url') throw bad('Pole type musí být "file" nebo "url"');

  const name = cleanName(fields.name, true);
  const description = cleanDescription(fields.description) ?? '';
  const uuid = crypto.randomUUID(), t = now();

  if (type === 'file') {
    if (!file) throw bad('Chybí soubor (pole file)');
    const f = checkFile(file);
    const storedName = saveFile(f.data, f.ext);
    try {
      db.prepare(`INSERT INTO materials (uuid, courseId, type, name, description, createdAt, updatedAt,
                    storedName, originalName, mimeType, sizeBytes) VALUES (?,?,?,?,?,?,?,?,?,?,?)`)
        .run(uuid, req.params.courseId, 'file', name, description, t, t, storedName, f.originalName, f.mime, f.data.length);
    } catch (e) { removeFile(storedName); throw e; }
  } else {
    if (file) throw bad('K odkazu nelze nahrát soubor');
    const url = cleanUrl(fields.url, true);
    const faviconName = await fetchFavicon(url);
    db.prepare(`INSERT INTO materials (uuid, courseId, type, name, description, createdAt, updatedAt, url, faviconName)
                VALUES (?,?,?,?,?,?,?,?,?)`)
      .run(uuid, req.params.courseId, 'url', name, description, t, t, url, faviconName);
  }
  createEvent(req.params.courseId, 'material_created', `Byl přidán nový studijní materiál: ${name}`);
  res.status(201).json(toMaterial(db.prepare('SELECT * FROM materials WHERE uuid = ?').get(uuid), req));
}));

router.put('/:materialId', wrap(async (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  const m = findMaterial(req);
  if (!m) throw notFound();
  const { fields, file } = await readInput(req);
  if (fields.type !== undefined && fields.type !== m.type) throw bad('Typ materiálu nelze změnit');

  const name = cleanName(fields.name, false) ?? m.name;
  const description = cleanDescription(fields.description) ?? m.description;
  let newStored = null, f = null;

  if (m.type === 'file') {
    if (file) { f = checkFile(file); newStored = saveFile(f.data, f.ext); }
    try {
      db.prepare(`UPDATE materials SET name = ?, description = ?, updatedAt = ?,
                    storedName = ?, originalName = ?, mimeType = ?, sizeBytes = ? WHERE uuid = ?`)
        .run(name, description, now(),
             newStored ?? m.storedName, f ? f.originalName : m.originalName,
             f ? f.mime : m.mimeType, f ? f.data.length : m.sizeBytes, m.uuid);
    } catch (e) { removeFile(newStored); throw e; }
    if (newStored) removeFile(m.storedName);
  } else {
    if (file) throw bad('K odkazu nelze nahrát soubor');
    const url = cleanUrl(fields.url, false) ?? m.url;
    const faviconName = url === m.url ? m.faviconName : await fetchFavicon(url);
    db.prepare('UPDATE materials SET name = ?, description = ?, updatedAt = ?, url = ?, faviconName = ? WHERE uuid = ?')
      .run(name, description, now(), url, faviconName, m.uuid);
  }
  createEvent(req.params.courseId, 'material_updated', `Byl upraven studijní materiál: ${name}`);
  res.json(toMaterial(db.prepare('SELECT * FROM materials WHERE uuid = ?').get(m.uuid), req));
}));

router.delete('/:materialId', (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  const m = findMaterial(req);
  if (!m) throw notFound();
  db.prepare('DELETE FROM materials WHERE uuid = ?').run(m.uuid);
  removeFile(m.storedName);
  createEvent(req.params.courseId, 'material_deleted', `Byl odebrán studijní materiál: ${m.name}`);
  res.status(204).end();
});

module.exports = router;
