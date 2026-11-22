// POST /api/login, POST /api/logout, GET /api/me
const router = require('express').Router();
const db = require('../db');
const { currentUser, login, logout } = require('../middleware/auth');
const { loginLimiter, recordFailure, clearFailures } = require('../middleware/rateLimit');
const { verifyPassword, hashPassword } = require('../services/password');

// Falešný hash – ověřování trvá stejně dlouho i pro neexistující uživatele.
const DUMMY_HASH = hashPassword('dummy-password');

router.post('/login', loginLimiter, (req, res) => {
  const { username, password } = req.body || {};
  const valid = typeof username === 'string' && typeof password === 'string';
  const user = valid ? db.prepare('SELECT * FROM users WHERE username = ?').get(username) : null;
  const ok = verifyPassword(valid ? password : '', user ? user.passwordHash : DUMMY_HASH);

  if (!user || !ok) {
    recordFailure(req);
    return res.status(401).json({ message: 'Špatné přihlašovací údaje' });
  }
  clearFailures(req);
  login(req, res, user);
  res.json({ ok: true });
});

router.post('/logout', (req, res) => {
  logout(req, res);
  res.json({ ok: true });
});

router.get('/me', (req, res) => {
  const u = currentUser(req);
  res.json({ loggedIn: !!u, username: u?.username, uuid: u?.uuid });
});

module.exports = router;
