// Ověření administrátorského API klíče (Bearer schéma).
const crypto = require('node:crypto');
const { ADMIN_API_KEY } = require('../config');

function requireAdminApiKey(req, res, next) {
  const header = req.headers.authorization;
  if (typeof header !== 'string' || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid administrator API key.' });
  }

  const provided = header.slice('Bearer '.length).trim();
  const expectedBuf = Buffer.from(ADMIN_API_KEY, 'utf8');
  const providedBuf = Buffer.from(provided, 'utf8');

  if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
    return res.status(401).json({ error: 'Missing or invalid administrator API key.' });
  }

  next();
}

module.exports = { requireAdminApiKey };
