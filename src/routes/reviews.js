// Recenze kurzů (veřejné, anonymní – portál nemá účty studentů).
//   GET    /api/courses/:courseId/reviews            – souhrn a seznam od nejnovější
//   POST   /api/courses/:courseId/reviews            – { rating: 1–5, author?, text? }
//   DELETE /api/courses/:courseId/reviews/:reviewId  – moderace: jen přihlášený autor kurzu
const crypto = require('crypto');
const router = require('express').Router({ mergeParams: true });
const db = require('../db');
const config = require('../config');
const { currentUser } = require('../middleware/auth');
const { sameOriginOnly } = require('../middleware/security');
const { HttpError } = require('../services/multipart');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const toReview = r => ({ uuid: r.uuid, author: r.author || 'Anonym', rating: r.rating, text: r.text, createdAt: r.createdAt });

// Kurz musí existovat (neplatné UUID = neexistuje).
router.use((req, res, next) => {
  const id = req.params.courseId;
  if (!UUID_RE.test(id) || !db.prepare('SELECT 1 FROM courses WHERE uuid = ?').get(id))
    return next(new HttpError(404, 'Kurz nenalezen'));
  next();
});

function summary(courseId) {
  const rows = db.prepare('SELECT * FROM reviews WHERE courseId = ? ORDER BY createdAt DESC, rowid DESC').all(courseId);
  const count = rows.length;
  const average = count ? Math.round(rows.reduce((s, r) => s + r.rating, 0) / count * 10) / 10 : null;
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  rows.forEach(r => distribution[r.rating]++);
  return { count, average, distribution, reviews: rows.map(toReview) };
}

router.get('/', (req, res) => res.json(summary(req.params.courseId)));

// Jednoduché omezení počtu uložených recenzí za minutu z jedné adresy (neplatné požadavky se nepočítají)
const posts = new Map(); // ip -> { count, resetAt }
const ipOf = req => req.socket.remoteAddress || 'unknown';
function limiter(req, res, next) {
  const f = posts.get(ipOf(req));
  if (f && f.resetAt > Date.now() && f.count >= config.REVIEW_MAX_PER_MINUTE)
    return res.status(429).json({ message: 'Příliš mnoho recenzí, zkuste to za chvíli' });
  next();
}
function recordPost(req) {
  const ip = ipOf(req), t = Date.now();
  const f = posts.get(ip);
  if (!f || f.resetAt <= t) posts.set(ip, { count: 1, resetAt: t + 60 * 1000 });
  else f.count++;
}
setInterval(() => { const t = Date.now(); for (const [ip, f] of posts) if (f.resetAt <= t) posts.delete(ip); }, 60 * 1000).unref();

router.post('/', sameOriginOnly, limiter, (req, res) => {
  const b = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const rating = b.rating;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    throw new HttpError(400, 'Hodnocení musí být celé číslo od 1 do 5');
  const author = b.author === undefined || b.author === null ? '' : b.author;
  const text   = b.text   === undefined || b.text   === null ? '' : b.text;
  if (typeof author !== 'string' || typeof text !== 'string')
    throw new HttpError(400, 'Jméno a text recenze musí být text');
  if (author.trim().length > config.REVIEW_AUTHOR_MAX)
    throw new HttpError(400, `Jméno může mít nejvýše ${config.REVIEW_AUTHOR_MAX} znaků`);
  if (text.trim().length > config.REVIEW_TEXT_MAX)
    throw new HttpError(400, `Text recenze může mít nejvýše ${config.REVIEW_TEXT_MAX} znaků`);

  const row = { uuid: crypto.randomUUID(), courseId: req.params.courseId, author: author.trim(),
                rating, text: text.trim(), createdAt: new Date().toISOString() };
  db.prepare('INSERT INTO reviews (uuid, courseId, author, rating, text, createdAt) VALUES (?,?,?,?,?,?)')
    .run(row.uuid, row.courseId, row.author, row.rating, row.text, row.createdAt);
  recordPost(req);
  res.status(201).json(toReview(row));
});

router.delete('/:reviewId', sameOriginOnly, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE uuid = ?').get(req.params.courseId);
  const user = currentUser(req);
  if (!user) throw new HttpError(401, 'Musíte být přihlášen');
  if (course.authorId && course.authorId !== user.uuid)
    throw new HttpError(403, 'Recenze v tomto kurzu může mazat pouze autor kurzu');
  if (!UUID_RE.test(req.params.reviewId)) throw new HttpError(404, 'Recenze nenalezena');
  const r = db.prepare('DELETE FROM reviews WHERE uuid = ? AND courseId = ?').run(req.params.reviewId, req.params.courseId);
  if (!r.changes) throw new HttpError(404, 'Recenze nenalezena');
  res.status(204).end();
});

module.exports = router;
