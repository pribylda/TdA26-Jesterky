// Spuštění serveru.
const app = require('./app');
const { PORT } = require('./config');

app.listen(PORT, () => console.log(`✅  Server běží na http://localhost:${PORT}`));
