// POST /api/login, POST /api/logout, GET /api/me, GET + POST /api/register
const router = require('express').Router();
const db = require('../db');
const { currentUser, login, logout } = require('../middleware/auth');
const crypto = require('crypto');
const config = require('../config');
const { loginLimiter, recordFailure, clearFailures, registerLimiter, recordRegistration } = require('../middleware/rateLimit');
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

// Pravidla registrace (frontend je zobrazuje a ověřuje stejné limity jako server).
const USERNAME_RE = /^[A-Za-z0-9_.-]+$/;

router.get('/register', (req, res) => res.json({
  enabled: config.REGISTRATION_ENABLED,
  usernameMin: config.USERNAME_MIN, usernameMax: config.USERNAME_MAX,
  passwordMin: config.PASSWORD_MIN, passwordMax: config.PASSWORD_MAX,
}));

// Registrace lektora: po úspěchu je uživatel rovnou přihlášen.
router.post('/register', registerLimiter, (req, res) => {
  if (!config.REGISTRATION_ENABLED)
    return res.status(403).json({ message: 'Registrace je vypnutá' });

  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string')
    return res.status(400).json({ message: 'Zadejte přihlašovací jméno a heslo' });

  const name = username.trim();
  if (name.length < config.USERNAME_MIN || name.length > config.USERNAME_MAX)
    return res.status(400).json({ message: `Přihlašovací jméno musí mít ${config.USERNAME_MIN} až ${config.USERNAME_MAX} znaků` });
  if (!USERNAME_RE.test(name))
    return res.status(400).json({ message: 'Přihlašovací jméno smí obsahovat jen písmena bez diakritiky, číslice, tečku, podtržítko a pomlčku' });
  if (password.length < config.PASSWORD_MIN || password.length > config.PASSWORD_MAX)
    return res.status(400).json({ message: `Heslo musí mít ${config.PASSWORD_MIN} až ${config.PASSWORD_MAX} znaků` });
  if (password.toLowerCase() === name.toLowerCase())
    return res.status(400).json({ message: 'Heslo nesmí být stejné jako přihlašovací jméno' });

  // Jméno se porovnává bez ohledu na velikost písmen, aby nešlo podvrhnout „Lecturer“ za „lecturer“.
  if (db.prepare('SELECT 1 FROM users WHERE LOWER(username) = LOWER(?)').get(name)) {
    recordRegistration(req);
    return res.status(409).json({ message: 'Toto přihlašovací jméno je již obsazené' });
  }

  const user = { uuid: crypto.randomUUID(), username: name, role: 'lecturer' };
  try {
    db.prepare('INSERT INTO users (uuid, username, passwordHash, role, createdAt) VALUES (?,?,?,?,?)')
      .run(user.uuid, user.username, hashPassword(password), user.role, new Date().toISOString());
  } catch {
    return res.status(409).json({ message: 'Toto přihlašovací jméno je již obsazené' });
  }
  recordRegistration(req);
  login(req, res, user);
  res.status(201).json({ ok: true, username: user.username });
});

router.post('/logout', (req, res) => {
  logout(req, res);
  res.json({ ok: true });
});

router.get('/me', (req, res) => {
  const u = currentUser(req);
  // Jméno a fotku čteme z databáze (session je drží jen ze začátku přihlášení).
  const p = u && db.prepare('SELECT displayName, avatarUrl FROM users WHERE uuid = ?').get(u.uuid);
  res.json({
    loggedIn: !!u, username: u?.username, uuid: u?.uuid,
    displayName: p?.displayName || u?.username, avatarUrl: p?.avatarUrl || ''
  });
});

module.exports = router;
