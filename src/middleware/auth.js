// Přihlášení lektora: session v paměti + HttpOnly cookie `sid`.
const crypto = require('crypto');
const config = require('../config');

const sessions = new Map(); // sid -> { user, expires }

// Pravidelně mažeme vypršené session (timer nebrání ukončení procesu).
setInterval(() => {
  const t = Date.now();
  for (const [sid, s] of sessions) if (s.expires < t) sessions.delete(sid);
}, 60 * 1000).unref();

const getToken = req => (req.headers.cookie || '')
  .split(';').map(c => c.trim()).find(c => c.startsWith('sid='))?.slice(4);

function currentUser(req) {
  const sid = getToken(req);
  const s = sid && sessions.get(sid);
  if (!s) return null;
  if (s.expires < Date.now()) { sessions.delete(sid); return null; }
  return s.user;
}

const isAuth = req => !!currentUser(req);

function requireAuth(req, res, next) {
  return isAuth(req) ? next() : res.status(401).json({ message: 'Unauthorized' });
}

// Zápis do API: podle specifikace veřejný, přihlášení se vyžaduje jen s API_WRITE_AUTH=1.
const writeGuard = (req, res, next) =>
  config.API_WRITE_AUTH ? requireAuth(req, res, next) : next();

const isHttps = req => req.secure || req.headers['x-forwarded-proto'] === 'https';

// Vytvoří novou session (vždy nové ID – ochrana proti session fixation).
function login(req, res, user) {
  destroySession(req);
  const sid = crypto.randomBytes(32).toString('hex');
  sessions.set(sid, {
    user: { uuid: user.uuid, username: user.username, role: user.role },
    expires: Date.now() + config.SESSION_TTL_MS,
  });
  res.setHeader('Set-Cookie',
    `sid=${sid}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${config.SESSION_TTL_MS / 1000}` +
    (isHttps(req) ? '; Secure' : ''));
}

function destroySession(req) {
  const sid = getToken(req);
  if (sid) sessions.delete(sid);
}

function logout(req, res) {
  destroySession(req);
  res.setHeader('Set-Cookie', 'sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
}

module.exports = { currentUser, isAuth, requireAuth, writeGuard, isHttps, login, logout };
