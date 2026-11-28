// Stahování nahraných souborů (/uploads/:název), faviconů (/favicons/:název) a náhledů kurzů (/uploads/covers/:název).
const router = require('express').Router();
const db = require('../db');
const { currentUser } = require('../middleware/auth');
const { UPLOAD_DIR, FAVICON_DIR, COVERS_DIR, AVATARS_DIR, STORED_RE, FAVICON_RE, COVER_RE, AVATAR_RE, extOf } = require('../services/files');

const SAFE = { 'X-Content-Type-Options': 'nosniff' };
const FAV_TYPES = { png: 'image/png', ico: 'image/x-icon', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
const COVER_TYPES = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml'
};

// Název pro hlavičku Content-Disposition (ASCII varianta + UTF-8 varianta).
function disposition(filename) {
  const ascii = filename.replace(/[^\x20-\x7e]|["\\%]/g, '_');
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}

// Náhledové obrázky kurzů se zobrazují inline v prohlížeči.
router.get('/uploads/covers/:name', (req, res, next) => {
  const name = req.params.name;
  const ext = extOf(name);
  if (!COVER_RE.test(name) || !COVER_TYPES[ext])
    return next(Object.assign(new Error('Obrázek nenalezen'), { status: 404 }));
  res.sendFile(name, {
    root: COVERS_DIR, dotfiles: 'deny',
    headers: { ...SAFE, 'Content-Type': COVER_TYPES[ext], 'Cache-Control': 'public, max-age=86400' },
  }, err => { if (err && !res.headersSent) next(Object.assign(new Error('Obrázek nenalezen'), { status: 404 })); });
});

// Profilové fotky lektorů (inline, název souboru je uuid → po změně fotky se adresa mění, proto lze cachovat).
const AVATAR_TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
router.get('/uploads/avatars/:name', (req, res, next) => {
  const name = req.params.name;
  const ext = extOf(name);
  if (!AVATAR_RE.test(name) || !AVATAR_TYPES[ext])
    return next(Object.assign(new Error('Obrázek nenalezen'), { status: 404 }));
  res.sendFile(name, {
    root: AVATARS_DIR, dotfiles: 'deny',
    headers: { ...SAFE, 'Content-Type': AVATAR_TYPES[ext], 'Cache-Control': 'public, max-age=86400' },
  }, err => { if (err && !res.headersSent) next(Object.assign(new Error('Obrázek nenalezen'), { status: 404 })); });
});

// Soubory se stahují (attachment) – pokud je kurz uzavřený, stahovat smí pouze autor kurzu.
router.get('/uploads/:name', (req, res, next) => {
  const name = req.params.name;
  const m = STORED_RE.test(name) && db.prepare('SELECT courseId, originalName, mimeType FROM materials WHERE storedName = ?').get(name);
  if (!m) return next(Object.assign(new Error('Soubor nenalezen'), { status: 404 }));

  const course = db.prepare('SELECT closedAt, authorId FROM courses WHERE uuid = ?').get(m.courseId);
  if (course && course.closedAt && new Date(course.closedAt) <= new Date()) {
    const user = currentUser(req);
    if (!user || user.uuid !== course.authorId) {
      return res.status(403).json({ message: 'Kurz je již uzavřen, studijní materiály nelze stahovat.' });
    }
  }

  res.sendFile(name, {
    root: UPLOAD_DIR, dotfiles: 'deny',
    headers: { ...SAFE, 'Content-Type': m.mimeType, 'Content-Disposition': disposition(m.originalName) },
  }, err => { if (err && !res.headersSent) next(Object.assign(new Error('Soubor nenalezen'), { status: 404 })); });
});

router.get('/favicons/:name', (req, res, next) => {
  const name = req.params.name;
  if (!FAVICON_RE.test(name)) return next(Object.assign(new Error('Soubor nenalezen'), { status: 404 }));
  res.sendFile(name, {
    root: FAVICON_DIR, dotfiles: 'deny',
    headers: { ...SAFE, 'Content-Type': FAV_TYPES[name.split('.')[1]], 'Cache-Control': 'public, max-age=86400' },
  }, err => { if (err && !res.headersSent) next(Object.assign(new Error('Soubor nenalezen'), { status: 404 })); });
});

module.exports = router;
