// Statické soubory a stránky SPA (frontend se vykresluje v prohlížeči).
const path = require('path');
const express = require('express');
const { isAuth } = require('../middleware/auth');

const router = express.Router();
const PUBLIC = path.join(__dirname, '..', '..', 'public');
const page = (req, res) => res.sendFile(path.join(PUBLIC, 'index.html'));

router.use('/static', express.static(PUBLIC, { dotfiles: 'ignore', index: false }));

['/', '/courses', '/courses/:uuid', '/login', '/register', '/faq'].forEach(p => router.get(p, page));

// Administrace: nepřihlášený je přesměrován na /login
const adminOnly = (req, res) => isAuth(req) ? page(req, res) : res.redirect('/login');
router.get('/dashboard', adminOnly);
router.get('/dashboard/courses/:uuid', adminOnly);
router.get('/dashboard/new', adminOnly);
router.get('/profile', adminOnly);

// Zbytek obslouží 404 stránka v SPA
router.get('*', page);

module.exports = router;
