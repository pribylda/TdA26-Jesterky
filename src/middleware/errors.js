// Jednotné ošetření chyb (JSON odpovědi).
const apiNotFound = (req, res) => res.status(404).json({ message: 'Not found' });

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Neplatný JSON' });
  if (err.type === 'entity.too.large')    return res.status(413).json({ message: 'Požadavek je příliš velký' });
  if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Interní chyba serveru' });
}

module.exports = { apiNotFound, errorHandler };
