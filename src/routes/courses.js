// /api/courses – čtení je veřejné; zápis viz writeGuard a kontrola autora níže.
const crypto = require('crypto');
const router = require('express').Router();
const db = require('../db');
const config = require('../config');
const { writeGuard, currentUser, requireAuth } = require('../middleware/auth');
const { listMaterials } = require('../services/materials');
const { listQuizzes } = require('../services/quizzes');
const { extOf, saveCoverImage, removeCoverImage } = require('../services/files');
const { parseMultipart, HttpError } = require('../services/multipart');
const { listFeed, createEvent } = require('../services/feedEvents');
const { deleteCourse } = require('../services/courses');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_IMG_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'];
const now = () => new Date().toISOString();
const getCourse = uuid => db.prepare('SELECT * FROM courses WHERE uuid = ?').get(uuid);
// Souhrn recenzí (počet a průměr na 1 desetinné místo; bez recenzí je průměr null)
const REVIEW_STATS = `
  (SELECT COUNT(*) FROM reviews r WHERE r.courseId = courses.uuid) AS reviewsCount,
  (SELECT ROUND(AVG(r.rating), 1) FROM reviews r WHERE r.courseId = courses.uuid) AS ratingAverage`;
const getCourseWithStats = uuid => db.prepare(`SELECT *, ${REVIEW_STATS} FROM courses WHERE uuid = ?`).get(uuid);
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Pomocná funkce pro čtení vstupu kurzu (JSON nebo multipart se souborem náhledu)
async function readCourseInput(req) {
  if ((req.headers['content-type'] || '').toLowerCase().startsWith('multipart/form-data')) {
    return parseMultipart(req);
  }
  return { fields: req.body && typeof req.body === 'object' ? req.body : {}, file: null };
}

// Ověří a očistí tělo požadavku; vrací { name, description, subject, difficulty, closedAt, imageUrl } nebo { error }.
// Při vytváření jsou pole name, description, subject, difficulty a closedAt povinná.
// Při aktualizaci (existing) jsou pole nepovinná a chybějící se ponechají.
function parseCourse(body, existing) {
  const { name, description, subject, difficulty, language, closedAt, imageUrl } = body || {};

  // Název
  if (name === undefined && existing) { /* ponechat */ }
  else if (typeof name !== 'string' || !name.trim())
    return { error: 'Název kurzu je povinný' };
  else if (name.trim().length > config.COURSE_NAME_MAX)
    return { error: `Název může mít nejvýše ${config.COURSE_NAME_MAX} znaků` };

  // Popisek
  if (description === undefined && existing) { /* ponechat */ }
  else if (typeof description !== 'string' || !description.trim())
    return { error: 'Krátký popisek kurzu je povinný' };
  else if (description.trim().length > config.COURSE_DESCRIPTION_MAX)
    return { error: `Popisek může mít nejvýše ${config.COURSE_DESCRIPTION_MAX} znaků` };

  // Předmět
  if (subject === undefined && existing) { /* ponechat */ }
  else if (typeof subject !== 'string' || !subject.trim())
    return { error: 'Předmět kurzu je povinný' };
  else if (!config.COURSE_SUBJECTS.includes(subject.trim()))
    return { error: 'Zvolte předmět z nabídky' };

  // Obtížnost
  const validDiffs = config.COURSE_DIFFICULTIES.filter(Boolean);
  if (difficulty === undefined && existing) { /* ponechat */ }
  else if (!difficulty || !validDiffs.includes(difficulty))
    return { error: `Obtížnost je povinná (povolené: ${validDiffs.join(', ')})` };

  // Jazyk kurzu (pouze z nabídky jazyků stránky)
  if (language === undefined) { /* ponechat existing nebo výchozí 'cs' při vytvoření */ }
  else if (typeof language !== 'string' || !config.COURSE_LANGUAGES.includes(language))
    return { error: `Jazyk kurzu musí být jeden z povolených: ${config.COURSE_LANGUAGES.join(', ')}` };

  // Datum uzavření
  const dateRe = /^\d{4}-\d{2}-\d{2}$/;
  if (closedAt === undefined && existing) { /* ponechat */ }
  else if (!closedAt || !dateRe.test(closedAt))
    return { error: 'Datum uzavření je povinné ve formátu RRRR-MM-DD' };

  // Náhledový obrázek (nepovinný)
  if (imageUrl != null && typeof imageUrl !== 'string')
    return { error: 'Pole imageUrl musí být text' };
  if ((imageUrl || '').length > 2048)
    return { error: 'Cesta k obrázku je příliš dlouhá' };

  return {
    name:        name === undefined ? existing.name : name.trim(),
    description: description === undefined ? existing.description : description.trim(),
    subject:     subject     === undefined ? existing.subject     : subject.trim(),
    difficulty:  difficulty  === undefined ? existing.difficulty  : difficulty,
    language:    language    === undefined ? (existing ? existing.language : 'cs') : language,
    closedAt:    closedAt    === undefined ? existing.closedAt    : closedAt,
    imageUrl:    imageUrl    === undefined && existing ? existing.imageUrl : (imageUrl || '').trim(),
  };
}

// Neplatné UUID = kurz neexistuje
router.param('uuid', (req, res, next, uuid) =>
  UUID_RE.test(uuid) ? next() : res.status(404).json({ message: 'Kurz nenalezen' }));

router.get('/', (req, res) => {
  const { q, subject, teacher, difficulty, language, sort } = req.query;
  const qn = typeof q === 'string' ? normalize(q.trim()) : '';

  let sql = `SELECT *, ${REVIEW_STATS} FROM courses WHERE 1=1`;
  const params = [];
  // Každý filtr může mít víc hodnot oddělených čárkou (např. subject=Informatika,Design) → SQL IN (…)
  const addIn = (col, val) => {
    const vals = typeof val === 'string' ? val.split(',').map(v => v.trim()).filter(Boolean).slice(0, 20) : [];
    if (!vals.length) return;
    sql += ` AND ${col} IN (${vals.map(() => '?').join(',')})`; params.push(...vals);
  };
  addIn('subject', subject); addIn('teacher', teacher); addIn('difficulty', difficulty); addIn('language', language);

  const orderMap = {
    oldest:   'createdAt ASC',
    closedAt: "CASE WHEN closedAt = '' THEN 1 ELSE 0 END, closedAt ASC",
    rating:   'CASE WHEN ratingAverage IS NULL THEN 1 ELSE 0 END ASC, ratingAverage DESC, reviewsCount DESC, createdAt DESC',
  };
  sql += ' ORDER BY ' + (orderMap[sort] || 'createdAt DESC');

  let all = db.prepare(sql).all(...params);
  if (qn) all = all.filter(c => normalize(c.name).includes(qn));
  res.json(all);
});

router.get('/:uuid', (req, res) => {
  const c = getCourseWithStats(req.params.uuid);
  c ? res.json({ ...c, materials: listMaterials(c.uuid, req), quizzes: listQuizzes(c.uuid), feed: listFeed(c.uuid) }) : res.status(404).json({ message: 'Kurz nenalezen' });
});

router.post('/', async (req, res) => {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ message: 'Pro vytvoření kurzu musíte být přihlášen' });

  let fields, file;
  try {
    const input = await readCourseInput(req);
    fields = input.fields;
    file = input.file;
  } catch (err) {
    return res.status(err.status || 400).json({ message: err.message || 'Chyba při čtení dat' });
  }

  let imageUrl = (fields.imageUrl || '').trim();
  if (file) {
    const ext = extOf(file.filename);
    if (!ALLOWED_IMG_EXTS.includes(ext)) {
      return res.status(400).json({ message: `Nepodporovaný formát obrázku. Povolené: ${ALLOWED_IMG_EXTS.join(', ')}` });
    }
    if (file.data.length > 5 * 1024 * 1024) {
      return res.status(400).json({ message: 'Obrázek je příliš velký (max. 5 MB)' });
    }
    imageUrl = saveCoverImage(file.data, ext);
  }

  const p = parseCourse({ ...fields, imageUrl });
  if (p.error) {
    if (file) removeCoverImage(imageUrl);
    return res.status(400).json({ message: p.error });
  }

  const uuid = crypto.randomUUID(), t = now();
  const authorId = user.uuid;
  const teacher = user.username;

  db.prepare('INSERT INTO courses VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
    .run(uuid, p.name, p.description, p.subject, teacher, p.difficulty, p.language, p.closedAt, authorId, p.imageUrl, t, t);
  createEvent(uuid, 'course_created', `Byl vytvořen nový kurz: ${p.name}`);
  res.status(201).json(getCourse(uuid));
});

router.put('/:uuid', async (req, res) => {
  const existing = getCourse(req.params.uuid);
  if (!existing) return res.status(404).json({ message: 'Kurz nenalezen' });

  const user = currentUser(req);
  if (!user) return res.status(401).json({ message: 'Pro úpravu kurzu musíte být přihlášen' });

  // Pouze autor kurzu smí kurz upravovat
  if (existing.authorId && existing.authorId !== user.uuid) {
    return res.status(403).json({ message: 'Tento kurz může upravit pouze lektor, který jej vytvořil' });
  }

  let fields, file;
  try {
    const input = await readCourseInput(req);
    fields = input.fields;
    file = input.file;
  } catch (err) {
    return res.status(err.status || 400).json({ message: err.message || 'Chyba při čtení dat' });
  }

  let imageUrl = fields.imageUrl !== undefined ? fields.imageUrl.trim() : existing.imageUrl;
  let newCoverUploaded = false;
  if (file) {
    const ext = extOf(file.filename);
    if (!ALLOWED_IMG_EXTS.includes(ext)) {
      return res.status(400).json({ message: `Nepodporovaný formát obrázku. Povolené: ${ALLOWED_IMG_EXTS.join(', ')}` });
    }
    if (file.data.length > 5 * 1024 * 1024) {
      return res.status(400).json({ message: 'Obrázek je příliš velký (max. 5 MB)' });
    }
    imageUrl = saveCoverImage(file.data, ext);
    newCoverUploaded = true;
  }

  const p = parseCourse({ ...fields, imageUrl }, existing);
  if (p.error) {
    if (newCoverUploaded) removeCoverImage(imageUrl);
    return res.status(400).json({ message: p.error });
  }

  // Pokud byl nahrán nový cover nebo byl obrázek změněn/odebrán, starý lokální smažeme
  if ((newCoverUploaded || (fields.imageUrl !== undefined && fields.imageUrl !== existing.imageUrl)) && existing.imageUrl) {
    removeCoverImage(existing.imageUrl);
  }

  db.prepare('UPDATE courses SET name = ?, description = ?, subject = ?, difficulty = ?, language = ?, closedAt = ?, imageUrl = ?, updatedAt = ? WHERE uuid = ?')
    .run(p.name, p.description, p.subject, p.difficulty, p.language, p.closedAt, p.imageUrl, now(), req.params.uuid);

  // Záznam změn v kurzu do novinek (feed)
  const diffLabel = { beginner: 'Začátečník', easy: 'Lehká', medium: 'Střední', hard: 'Těžká', extreme: 'Extrémní' };
  const langLabel = { cs: 'Čeština', en: 'English', de: 'Deutsch', sk: 'Slovenčina', pl: 'Polski' };
  if (p.name !== existing.name) {
    createEvent(req.params.uuid, 'course_updated', `Byl změněn název kurzu: "${existing.name}" ➔ "${p.name}"`);
  }
  if (p.description !== existing.description) {
    createEvent(req.params.uuid, 'course_updated', `Byl upraven popisek kurzu.`);
  }
  if (p.subject !== existing.subject) {
    createEvent(req.params.uuid, 'course_updated', `Byl změněn předmět kurzu: "${existing.subject || 'neuveden'}" ➔ "${p.subject}"`);
  }
  if (p.difficulty !== existing.difficulty) {
    createEvent(req.params.uuid, 'course_updated', `Byla změněna obtížnost kurzu: ${diffLabel[existing.difficulty] || existing.difficulty || 'neuvedena'} ➔ ${diffLabel[p.difficulty] || p.difficulty}`);
  }
  if (p.language !== existing.language) {
    createEvent(req.params.uuid, 'course_updated', `Byl změněn jazyk kurzu: ${langLabel[existing.language] || existing.language || 'neuveden'} ➔ ${langLabel[p.language] || p.language}`);
  }
  if (p.closedAt !== existing.closedAt) {
    createEvent(req.params.uuid, 'course_updated', `Byl změněn termín uzavření kurzu: ${existing.closedAt || 'neuveden'} ➔ ${p.closedAt}`);
  }
  if (p.imageUrl !== existing.imageUrl) {
    createEvent(req.params.uuid, 'course_updated', `Byl aktualizován náhledový obrázek kurzu.`);
  }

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

  deleteCourse(existing) ? res.status(204).end() : res.status(404).json({ message: 'Kurz nenalezen' });
});

module.exports = router;
