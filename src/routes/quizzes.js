// Fáze 3: kvízy.
//   /api/courses/:courseId/quizzes   – seznam a vytvoření kvízu v kurzu
//   /api/quizzes/:quizId             – detail, úprava, smazání
//   /api/quizzes/:quizId/submit      – odevzdání kvízu (veřejné, anonymní)
//   /api/quizzes/:quizId/results     – výsledky všech uživatelů (jen lektor)
const express = require('express');
const db = require('../db');
const { writeGuard, requireAuth, currentUser } = require('../middleware/auth');
const { HttpError } = require('../services/multipart');
const Q = require('../services/quizzes');
const { createEvent } = require('../services/feedEvents');

// Ověří, že uživatel je přihlášen a je autorem kurzu
function ensureCourseAuthor(courseId, req) {
  const course = db.prepare('SELECT * FROM courses WHERE uuid = ?').get(courseId);
  if (!course) throw new HttpError(404, 'Kurz nenalezen');
  const user = currentUser(req);
  if (!user) throw new HttpError(401, 'Pro správu kvízů musíte být přihlášen');
  if (course.authorId && course.authorId !== user.uuid) {
    throw new HttpError(403, 'Kvízy tohoto kurzu může spravovat pouze lektor, který kurz vytvořil');
  }
  return course;
}

// ── Kvízy v rámci kurzu ──
const courseRouter = express.Router({ mergeParams: true });

// Kurz musí existovat (neplatné UUID = neexistuje).
courseRouter.use((req, res, next) => {
  const id = req.params.courseId;
  if (!Q.UUID_RE.test(id) || !db.prepare('SELECT 1 FROM courses WHERE uuid = ?').get(id))
    return next(new HttpError(404, 'Kurz nenalezen'));
  next();
});

courseRouter.get('/', (req, res) => res.json(Q.listQuizzes(req.params.courseId)));

courseRouter.post('/', (req, res) => {
  ensureCourseAuthor(req.params.courseId, req);
  const quiz = Q.createQuiz(req.params.courseId, req.body);
  createEvent(req.params.courseId, 'quiz_created', `Byl přidán nový kvíz: ${quiz.title}`);
  res.status(201).json(quiz);
});

// ── Jednotlivý kvíz ──
// Stejné operace jsou dostupné na dvou adresách:
//   /api/courses/:courseId/quizzes/:quizId   (podle OpenAPI specifikace)
//   /api/quizzes/:quizId                     (zkrácená adresa, používá ji frontend)
const handlers = {
  get:     (req, res) => res.json(Q.toQuiz(req.quiz)),
  put:     (req, res) => {
    ensureCourseAuthor(req.quiz.courseId, req);
    const updated = Q.updateQuiz(req.quiz, req.body);
    createEvent(req.quiz.courseId, 'quiz_updated', `Byl upraven kvíz: ${updated.title}`);
    res.json(updated);
  },
  delete:  (req, res) => {
    ensureCourseAuthor(req.quiz.courseId, req);
    const title = req.quiz.title;
    Q.deleteQuiz(req.quiz.uuid);
    createEvent(req.quiz.courseId, 'quiz_deleted', `Byl odebrán kvíz: ${title}`);
    res.status(204).end();
  },
  // Odevzdání: veřejné, s volitelným jménem (jinak anonymní) – neukládá se IP, cookie ani jiný identifikátor.
  // Pokud je kurz uzavřen, studenti kvízy odevzdávat nesmí.
  submit:  (req, res) => {
    const course = db.prepare('SELECT closedAt FROM courses WHERE uuid = ?').get(req.quiz.courseId);
    if (course && course.closedAt && new Date(course.closedAt) <= new Date()) {
      return res.status(403).json({ message: 'Kurz je již uzavřen, kvízy nelze vypracovávat ani odevzdávat.' });
    }
    res.status(200).json(Q.submitQuiz(req.quiz, req.body));
  },
  // Výsledky jsou dostupné jen autorovi kurzu
  results: (req, res) => {
    ensureCourseAuthor(req.quiz.courseId, req);
    res.json(Q.quizResults(req.quiz));
  },
};

function mount(router) {
  router.get('/:quizId', handlers.get);
  router.put('/:quizId', handlers.put);
  router.delete('/:quizId', handlers.delete);
  router.post('/:quizId/submit', handlers.submit);
  router.get('/:quizId/results', handlers.results);
}

// /api/courses/:courseId/quizzes/:quizId – kvíz musí patřit do daného kurzu
courseRouter.param('quizId', (req, res, next, id) => {
  const row = Q.getQuizRow(id);
  if (!row || row.courseId !== req.params.courseId) return next(new HttpError(404, 'Kvíz nenalezen'));
  req.quiz = row;
  next();
});
mount(courseRouter);

// /api/quizzes/:quizId
const quizRouter = express.Router();
quizRouter.param('quizId', (req, res, next, id) => {
  req.quiz = Q.getQuizRow(id);
  req.quiz ? next() : next(new HttpError(404, 'Kvíz nenalezen'));
});
mount(quizRouter);

module.exports = { courseRouter, quizRouter };
