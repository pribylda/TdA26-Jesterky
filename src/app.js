// Sestavení Express aplikace (middleware + routy).
const express = require('express');
const config = require('./config');
const { securityHeaders } = require('./middleware/security');
const { apiNotFound, errorHandler } = require('./middleware/errors');

const app = express();
app.disable('x-powered-by');

app.use(securityHeaders);
app.use(express.json({ limit: config.BODY_LIMIT }));

app.use('/api/v1/stops', require('./routes/stops'));
app.use('/api', require('./routes/api'));
app.use('/api', apiNotFound); // neznámé API cesty → JSON 404

app.use(require('./routes/pages'));
app.use(errorHandler);

module.exports = app;
