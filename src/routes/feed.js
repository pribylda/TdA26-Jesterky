// Fáze 4: informační kanál kurzu.
//   GET    /api/courses/:courseId/feed            – kanál od nejnovějšího
//   POST   /api/courses/:courseId/feed            – příspěvek lektora ({ message })
//   PUT    /api/courses/:courseId/feed/:postId    – úprava příspěvku (označí se jako upravený)
//   DELETE /api/courses/:courseId/feed/:postId    – smazání
//   GET    /api/courses/:courseId/feed/stream     – SSE: created / updated / deleted v reálném čase
const router = require('express').Router({ mergeParams: true });
const db = require('../db');
const { currentUser } = require('../middleware/auth');
const { HttpError } = require('../services/multipart');
const feed = require('../services/feedEvents');
const sse = require('../services/sse');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function ensureCourseAuthor(courseId, req) {
  const course = db.prepare('SELECT * FROM courses WHERE uuid = ?').get(courseId);
  if (!course) throw new HttpError(404, 'Kurz nenalezen');
  const user = currentUser(req);
  if (!user) throw new HttpError(401, 'Musíte být přihlášen');
  if (course.authorId && course.authorId !== user.uuid) {
    throw new HttpError(403, 'Příspěvky v tomto kurzu může spravovat pouze autor kurzu');
  }
  return course;
}

// Kurz musí existovat (neplatné UUID = neexistuje).
router.use((req, res, next) => {
  const id = req.params.courseId;
  if (!UUID_RE.test(id) || !db.prepare('SELECT 1 FROM courses WHERE uuid = ?').get(id))
    return next(new HttpError(404, 'Kurz nenalezen'));
  next();
});

// Musí být před /:postId, jinak by se „stream“ bral jako ID příspěvku.
router.get('/stream', (req, res) => sse.subscribe(req.params.courseId, req, res));

router.get('/', (req, res) => res.json(feed.listFeed(req.params.courseId)));

router.post('/', (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  res.status(201).json(feed.createPost(req.params.courseId, req.body));
});

// Neplatné UUID příspěvku = příspěvek neexistuje.
router.param('postId', (req, res, next, id) =>
  UUID_RE.test(id) ? next() : next(new HttpError(404, 'Příspěvek nenalezen')));

router.put('/:postId', (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  res.json(feed.updatePost(req.params.courseId, req.params.postId, req.body));
});

router.delete('/:postId', (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  feed.deletePost(req.params.courseId, req.params.postId);
  res.status(204).end();
});

module.exports = router;
