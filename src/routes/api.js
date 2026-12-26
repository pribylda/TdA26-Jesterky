const router = require('express').Router();

router.get('/', (req, res) => res.json({ organization: 'Student Cyber Games' }));
router.get('/v1/health', (req, res) => res.status(200).json({ status: 'ok' }));

module.exports = router;
