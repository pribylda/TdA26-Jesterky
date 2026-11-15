// Jednoduché omezení počtu neúspěšných pokusů o přihlášení (ochrana proti hádání hesla).
const config = require('../config');

const failures = new Map(); // ip -> { count, resetAt }

const ipOf = req => req.socket.remoteAddress || 'unknown';

function loginLimiter(req, res, next) {
  const f = failures.get(ipOf(req));
  if (f && f.resetAt > Date.now() && f.count >= config.LOGIN_MAX_ATTEMPTS)
    return res.status(429).json({ message: 'Příliš mnoho pokusů, zkuste to za chvíli' });
  next();
}

function recordFailure(req) {
  const ip = ipOf(req), t = Date.now();
  const f = failures.get(ip);
  if (!f || f.resetAt <= t) failures.set(ip, { count: 1, resetAt: t + config.LOGIN_WINDOW_MS });
  else f.count++;
}

function clearFailures(req) { failures.delete(ipOf(req)); }

setInterval(() => {
  const t = Date.now();
  for (const [ip, f] of failures) if (f.resetAt <= t) failures.delete(ip);
}, 60 * 1000).unref();

module.exports = { loginLimiter, recordFailure, clearFailures };
