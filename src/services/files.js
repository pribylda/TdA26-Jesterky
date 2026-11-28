// Ukládání nahraných souborů na disk. Název na disku generuje server (uuid + přípona),
// takže uživatel nemůže ovlivnit cestu k souboru.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('../config');

const UPLOAD_DIR = path.resolve(config.UPLOAD_DIR);
const FAVICON_DIR = path.join(UPLOAD_DIR, 'favicons');
const COVERS_DIR  = path.join(UPLOAD_DIR, 'covers');
const AVATARS_DIR = path.join(UPLOAD_DIR, 'avatars');
fs.mkdirSync(FAVICON_DIR, { recursive: true });
fs.mkdirSync(COVERS_DIR, { recursive: true });
fs.mkdirSync(AVATARS_DIR, { recursive: true });

const EXTS = Object.keys(config.ALLOWED_FILES).join('|');
const STORED_RE  = new RegExp(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(?:${EXTS})$`);
const FAVICON_RE = /^[0-9a-f]{32}\.(?:png|ico|jpg|gif|webp)$/;
const COVER_RE   = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(?:png|jpg|jpeg|gif|webp|svg)$/i;
const AVATAR_RE  = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(?:png|jpg|jpeg|gif|webp)$/i;

// Databáze je jen v paměti, takže soubory z minulého běhu už nikam nepatří.
function purgeOrphans() {
  for (const [dir, re] of [[UPLOAD_DIR, STORED_RE], [FAVICON_DIR, FAVICON_RE], [COVERS_DIR, COVER_RE], [AVATARS_DIR, AVATAR_RE]]) {
    for (const f of fs.readdirSync(dir)) {
      if (re.test(f)) try { fs.unlinkSync(path.join(dir, f)); } catch { /* ignorujeme */ }
    }
  }
}
purgeOrphans();

/** Přípona (malá písmena, bez tečky) nebo '' */
const extOf = filename => path.extname(filename || '').slice(1).toLowerCase();

/** Původní název souboru bez cesty a řídicích znaků (jen pro zobrazení / stažení). */
function cleanFilename(filename) {
  const base = String(filename || '').split(/[\\/]/).pop().replace(/[\x00-\x1f\x7f]/g, '').trim();
  return base.slice(-200) || 'soubor';
}

function saveFile(data, ext) {
  const storedName = `${crypto.randomUUID()}.${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, storedName), data, { flag: 'wx' });
  return storedName;
}

function removeFile(storedName) {
  if (!storedName || !STORED_RE.test(storedName)) return;
  try { fs.unlinkSync(path.join(UPLOAD_DIR, storedName)); } catch { /* už neexistuje */ }
}

function saveCoverImage(data, ext) {
  const storedName = `${crypto.randomUUID()}.${ext}`;
  fs.writeFileSync(path.join(COVERS_DIR, storedName), data, { flag: 'wx' });
  return `/uploads/covers/${storedName}`;
}

function removeCoverImage(imagePath) {
  if (!imagePath || typeof imagePath !== 'string') return;
  const fileName = imagePath.split('/').pop();
  if (!COVER_RE.test(fileName)) return;
  try { fs.unlinkSync(path.join(COVERS_DIR, fileName)); } catch { /* už neexistuje */ }
}

// Profilové fotky lektorů (název generuje server, na disku je jen uuid + přípona).
function saveAvatar(data, ext) {
  const storedName = `${crypto.randomUUID()}.${ext}`;
  fs.writeFileSync(path.join(AVATARS_DIR, storedName), data, { flag: 'wx' });
  return `/uploads/avatars/${storedName}`;
}

function removeAvatar(imagePath) {
  if (!imagePath || typeof imagePath !== 'string') return;
  const fileName = imagePath.split('/').pop();
  if (!AVATAR_RE.test(fileName)) return;
  try { fs.unlinkSync(path.join(AVATARS_DIR, fileName)); } catch { /* už neexistuje */ }
}

module.exports = {
  UPLOAD_DIR, FAVICON_DIR, COVERS_DIR, AVATARS_DIR,
  STORED_RE, FAVICON_RE, COVER_RE, AVATAR_RE,
  extOf, cleanFilename, saveFile, removeFile,
  saveCoverImage, removeCoverImage,
  saveAvatar, removeAvatar
};
