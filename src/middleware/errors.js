// Jednotné ošetření chyb (JSON odpovědi).
const apiNotFound = (req, res) => res.status(404).json({ error: 'Not found' });

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Neplatný JSON' });
  if (err.type === 'entity.too.large')    return res.status(413).json({ error: 'Požadavek je příliš velký' });
  if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Interní chyba serveru' });
}

module.exports = { apiNotFound, errorHandler };
