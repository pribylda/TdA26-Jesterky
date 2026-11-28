// Sestavení Express aplikace (middleware + routy).
const express = require('express');
const config = require('./config');
const { securityHeaders, sameOriginOnly } = require('./middleware/security');
const { apiNotFound, errorHandler } = require('./middleware/errors');
const { purgeExpiredCourses } = require('./services/courses');

const app = express();
app.disable('x-powered-by');

app.use(securityHeaders);
// Kontrola Origin (CSRF) platí vždy pro přihlášení; pro zápis do kurzů jen když je vyžadováno přihlášení.
if (config.API_WRITE_AUTH) app.use(sameOriginOnly);
else app.use(['/api/login', '/api/logout', '/api/register', '/api/me'], sameOriginOnly);
app.use(express.json({ limit: config.BODY_LIMIT }));

app.use('/api', require('./routes/api'));
app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/profile'));
app.use(['/api/courses', '/api/quizzes', '/uploads'], (req, res, next) => {
  purgeExpiredCourses();
  next();
});
app.use('/api/courses/:courseId/materials', require('./routes/materials'));
app.use('/api/courses/:courseId/feed', require('./routes/feed'));
app.use('/api/courses/:courseId/reviews', require('./routes/reviews'));
app.use('/api/courses/:courseId/quizzes', require('./routes/quizzes').courseRouter);
app.use('/api/quizzes', require('./routes/quizzes').quizRouter);
app.use('/api/courses', require('./routes/courses'));
app.use('/api', apiNotFound);          // neznámé API cesty → JSON 404

app.use(require('./routes/files'));
app.use(require('./routes/pages'));
app.use(errorHandler);

module.exports = app;
