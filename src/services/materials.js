// Převod řádků z databáze na JSON podle OpenAPI specifikace.
const db = require('../db');
const { isHttps } = require('../middleware/auth');

const origin = req => `${isHttps(req) ? 'https' : 'http'}://${req.headers.host}`;

function toMaterial(row, req) {
  const base = {
    uuid: row.uuid, type: row.type, name: row.name, description: row.description,
    createdAt: row.createdAt, updatedAt: row.updatedAt,
  };
  if (row.type === 'file') {
    return { ...base, fileUrl: `${origin(req)}/uploads/${row.storedName}`,
             fileName: row.originalName, mimeType: row.mimeType, sizeBytes: row.sizeBytes };
  }
  const m = { ...base, url: row.url };
  if (row.faviconName) m.faviconUrl = `${origin(req)}/favicons/${row.faviconName}`;
  return m;
}

// Od nejnovějšího po nejstarší.
function listMaterials(courseId, req) {
  return db.prepare('SELECT rowid, * FROM materials WHERE courseId = ? ORDER BY createdAt DESC, rowid DESC')
    .all(courseId).map(r => toMaterial(r, req));
}

module.exports = { toMaterial, listMaterials };
