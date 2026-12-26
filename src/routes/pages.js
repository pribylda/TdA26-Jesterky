// Statické soubory a SPA fallback.
const path = require('path');
const express = require('express');

const router = express.Router();
const PUBLIC = path.join(__dirname, '..', '..', 'public');
const page = (req, res) => res.sendFile(path.join(PUBLIC, 'index.html'));

router.use('/static', express.static(PUBLIC, { dotfiles: 'ignore', index: false }));

router.get('/', page);
router.get('*', page);

module.exports = router;
