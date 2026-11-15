// Ukládání nahraných souborů na disk. Název na disku generuje server (uuid + přípona),
// takže uživatel nemůže ovlivnit cestu k souboru.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('../config');

const UPLOAD_DIR = path.resolve(config.UPLOAD_DIR);
const FAVICON_DIR = path.join(UPLOAD_DIR, 'favicons');
fs.mkdirSync(FAVICON_DIR, { recursive: true });

const EXTS = Object.keys(config.ALLOWED_FILES).join('|');
const STORED_RE  = new RegExp(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(?:${EXTS})$`);
const FAVICON_RE = /^[0-9a-f]{32}\.(?:png|ico|jpg|gif|webp)$/;

// Databáze je jen v paměti, takže soubory z minulého běhu už nikam nepatří.
function purgeOrphans() {
  for (const [dir, re] of [[UPLOAD_DIR, STORED_RE], [FAVICON_DIR, FAVICON_RE]]) {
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

module.exports = { UPLOAD_DIR, FAVICON_DIR, STORED_RE, FAVICON_RE, extOf, cleanFilename, saveFile, removeFile };
