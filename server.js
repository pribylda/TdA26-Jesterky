const express = require('express');
const crypto = require('crypto');
const path = require('path');
const Database = require('better-sqlite3');

const app = express();
app.use(express.json());

// ---- DB (in-memory + seed; DB není perzistentní) ----
const db = new Database(':memory:');
db.exec(`CREATE TABLE courses(
  uuid TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT DEFAULT '',
  createdAt TEXT, updatedAt TEXT)`);
const now = () => new Date().toISOString();
const seed = db.prepare('INSERT INTO courses VALUES(?,?,?,?,?)');
[['Úvod do HTML', 'Základy webových stránek.'], ['JavaScript pro začátečníky', 'První kroky v programování.']]
  .forEach(([n, d]) => seed.run(crypto.randomUUID(), n, d, now(), now()));

// ---- Auth (pevný lektor; později rozšířit o registrace -> tabulka users) ----
const LECTURER = { username: 'lecturer', password: 'TdA26!' };
const sessions = new Set();
const getToken = req => (req.headers.cookie || '').split(';').map(c => c.trim())
  .find(c => c.startsWith('sid='))?.slice(4);
const isAuth = req => sessions.has(getToken(req));
const requireAuth = (req, res, next) => isAuth(req) ? next() : res.status(401).json({ message: 'Unauthorized' });

// ---- API ----
app.get('/api', (req, res) => res.json({ organization: 'Student Cyber Games' }));

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username !== LECTURER.username || password !== LECTURER.password)
    return res.status(401).json({ message: 'Špatné údaje' });
  const sid = crypto.randomUUID();
  sessions.add(sid);
  res.setHeader('Set-Cookie', `sid=${sid}; Path=/; HttpOnly; SameSite=Lax`);
  res.json({ ok: true });
});
app.post('/api/logout', (req, res) => {
  sessions.delete(getToken(req));
  res.setHeader('Set-Cookie', 'sid=; Path=/; Max-Age=0');
  res.json({ ok: true });
});
app.get('/api/me', (req, res) => res.json({ loggedIn: isAuth(req) }));

app.get('/api/courses', (req, res) => {
  const q = `%${req.query.q || ''}%`;
  res.json(db.prepare('SELECT * FROM courses WHERE name LIKE ? ORDER BY createdAt DESC').all(q));
});
app.get('/api/courses/:uuid', (req, res) => {
  const c = db.prepare('SELECT * FROM courses WHERE uuid=?').get(req.params.uuid);
  c ? res.json(c) : res.status(404).json({ message: 'Course not found' });
});
app.post('/api/courses', requireAuth, (req, res) => {
  const { name, description = '' } = req.body || {};
  if (!name) return res.status(400).json({ message: 'name is required' });
  const uuid = crypto.randomUUID();
  db.prepare('INSERT INTO courses VALUES(?,?,?,?,?)').run(uuid, name, description, now(), now());
  res.status(201).json(db.prepare('SELECT * FROM courses WHERE uuid=?').get(uuid));
});
app.put('/api/courses/:uuid', requireAuth, (req, res) => {
  const { name, description = '' } = req.body || {};
  if (!name) return res.status(400).json({ message: 'name is required' });
  const r = db.prepare('UPDATE courses SET name=?,description=?,updatedAt=? WHERE uuid=?')
    .run(name, description, now(), req.params.uuid);
  r.changes ? res.json(db.prepare('SELECT * FROM courses WHERE uuid=?').get(req.params.uuid))
            : res.status(404).json({ message: 'Course not found' });
});
app.delete('/api/courses/:uuid', requireAuth, (req, res) => {
  const r = db.prepare('DELETE FROM courses WHERE uuid=?').run(req.params.uuid);
  r.changes ? res.status(204).end() : res.status(404).json({ message: 'Course not found' });
});

// TODO fáze 2: /api/courses/:uuid/materials (multer, max 30 MB, 400 při špatném formátu)
// TODO fáze 3: /api/courses/:uuid/quizzes + /answers (výsledky jen pro lektora)
// TODO fáze 4: feed + SSE
const sseClients = {}; // courseUuid -> Set<res>
app.get('/api/courses/:uuid/feed/stream', (req, res) => {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.flushHeaders();
  (sseClients[req.params.uuid] ||= new Set()).add(res);
  req.on('close', () => sseClients[req.params.uuid].delete(res));
});
const broadcast = (uuid, data) =>
  (sseClients[uuid] || []).forEach(r => r.write(`data: ${JSON.stringify(data)}\n\n`));

// ---- Stránky ----
const page = (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html'));
app.use('/static', express.static(path.join(__dirname, 'public')));
['/', '/courses', '/courses/:uuid', '/login'].forEach(p => app.get(p, page));
app.get('/dashboard', (req, res) => isAuth(req) ? page(req, res) : res.redirect('/login'));

app.listen(process.env.PORT || 80, () => console.log('Running'));
