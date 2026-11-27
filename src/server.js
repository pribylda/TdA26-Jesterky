// Spuštění serveru.
const app = require('./app');
const { PORT } = require('./config');
const { startCourseCleanup } = require('./services/courses');

startCourseCleanup();
app.listen(PORT, () => console.log(`✅  Server běží na http://localhost:${PORT}`));
