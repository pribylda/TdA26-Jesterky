// Jednoduchý parser multipart/form-data (bez externích knihoven).
// Celý požadavek se načte do paměti (limit = max. velikost souboru + malá rezerva).
const config = require('../config');

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const FIELD_MAX = 64 * 1024;   // max. velikost textového pole
const OVERHEAD  = 1024 * 1024; // rezerva na hlavičky a textová pole
const HARD_CAP  = config.MAX_FILE_BYTES * 4; // nad touto velikostí spojení ukončíme

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0, tooLarge = false;
    req.on('data', c => {
      total += c.length;
      if (total > HARD_CAP) { req.destroy(); return reject(new HttpError(400, 'Požadavek je příliš velký')); }
      if (tooLarge) return;                // zbytek jen zahazujeme, ať klient dostane odpověď
      if (total > limit) { tooLarge = true; chunks.length = 0; return; }
      chunks.push(c);
    });
    req.on('end', () => tooLarge
      ? reject(new HttpError(400, `Soubor je příliš velký (max. ${config.MAX_FILE_BYTES / 1024 / 1024} MB)`))
      : resolve(Buffer.concat(chunks)));
    req.on('error', reject);
    req.on('aborted', () => reject(new HttpError(400, 'Nahrávání bylo přerušeno')));
  });
}

/** Vrátí { fields: {název: text}, file: { fieldName, filename, data } | null }. */
async function parseMultipart(req) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(req.headers['content-type'] || '');
  const boundary = m && (m[1] || m[2]).trim();
  if (!boundary || boundary.length > 200) throw new HttpError(400, 'Chybí boundary v multipart požadavku');

  const buf = await readBody(req, config.MAX_FILE_BYTES + OVERHEAD);
  const delim = Buffer.from('--' + boundary);
  const sep   = Buffer.from('\r\n--' + boundary);
  const fields = {};
  let file = null;

  let pos = buf.indexOf(delim);
  if (pos === -1) throw new HttpError(400, 'Neplatný multipart požadavek');
  pos += delim.length;

  for (let parts = 0; parts < 50; parts++) {
    if (buf.slice(pos, pos + 2).toString() === '--') break;            // konec
    if (buf.slice(pos, pos + 2).toString() !== '\r\n') throw new HttpError(400, 'Neplatný multipart požadavek');
    pos += 2;
    const headEnd = buf.indexOf('\r\n\r\n', pos);
    if (headEnd === -1) throw new HttpError(400, 'Neplatný multipart požadavek');
    const head = buf.slice(pos, headEnd).toString('utf8');
    const next = buf.indexOf(sep, headEnd + 4);
    if (next === -1) throw new HttpError(400, 'Neplatný multipart požadavek');
    const data = buf.slice(headEnd + 4, next);
    pos = next + sep.length;

    const disp = /^content-disposition:(.*)$/im.exec(head);
    const name = disp && /(?:^|;)\s*name="([^"]*)"/i.exec(disp[1]);
    if (!name) continue;
    const fn = /(?:^|;)\s*filename="([^"]*)"/i.exec(disp[1]);

    if (fn) {
      if (!fn[1] && !data.length) continue;                            // nevybrán žádný soubor
      if (file) throw new HttpError(400, 'Lze nahrát jen jeden soubor');
      file = { fieldName: name[1], filename: fn[1], data };
    } else {
      if (data.length > FIELD_MAX) throw new HttpError(400, `Pole ${name[1]} je příliš dlouhé`);
      if (!Object.prototype.hasOwnProperty.call(fields, name[1])) fields[name[1]] = data.toString('utf8');
    }
  }
  return { fields, file };
}

module.exports = { parseMultipart, HttpError };
