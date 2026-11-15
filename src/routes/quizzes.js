// Fáze 3: kvízy.
//   /api/courses/:courseId/quizzes   – seznam a vytvoření kvízu v kurzu
//   /api/quizzes/:quizId             – detail, úprava, smazání
//   /api/quizzes/:quizId/submit      – odevzdání kvízu (veřejné, anonymní)
//   /api/quizzes/:quizId/results     – výsledky všech uživatelů (jen lektor)
const express = require('express');
const db = require('../db');
const { writeGuard, requireAuth } = require('../middleware/auth');
const { HttpError } = require('../services/multipart');
const Q = require('../services/quizzes');
const { createEvent } = require('../services/feedEvents');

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

courseRouter.post('/', writeGuard, (req, res) => {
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
  put:     (req, res) => res.json(Q.updateQuiz(req.quiz, req.body)),
  delete:  (req, res) => { Q.deleteQuiz(req.quiz.uuid); res.status(204).end(); },
  // Odevzdání: veřejné a anonymní – neukládá se IP, cookie ani žádný identifikátor uživatele.
  submit:  (req, res) => res.status(200).json(Q.submitQuiz(req.quiz, req.body)),
  // Výsledky jsou dostupné jen lektorovi (přihlášení se zde vyžaduje vždy, i bez API_WRITE_AUTH).
  results: (req, res) => res.json(Q.quizResults(req.quiz)),
};

function mount(router) {
  router.get('/:quizId', handlers.get);
  router.put('/:quizId', writeGuard, handlers.put);
  router.delete('/:quizId', writeGuard, handlers.delete);
  router.post('/:quizId/submit', handlers.submit);
  router.get('/:quizId/results', requireAuth, handlers.results);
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
