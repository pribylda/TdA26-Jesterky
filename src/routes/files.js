// Stahování nahraných souborů (/uploads/:název) a faviconů odkazů (/favicons/:název).
const router = require('express').Router();
const db = require('../db');
const { UPLOAD_DIR, FAVICON_DIR, STORED_RE, FAVICON_RE } = require('../services/files');

const SAFE = { 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox" };
const FAV_TYPES = { png: 'image/png', ico: 'image/x-icon', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };

// Název pro hlavičku Content-Disposition (ASCII varianta + UTF-8 varianta).
function disposition(filename) {
  const ascii = filename.replace(/[^\x20-\x7e]|["\\%]/g, '_');
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}

// Soubory se vždy stahují (attachment) a nikdy se nespouštějí v prohlížeči.
router.get('/uploads/:name', (req, res, next) => {
  const name = req.params.name;
  const m = STORED_RE.test(name) && db.prepare('SELECT originalName, mimeType FROM materials WHERE storedName = ?').get(name);
  if (!m) return next(Object.assign(new Error('Soubor nenalezen'), { status: 404 }));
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
