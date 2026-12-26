const router = require('express').Router();
const db = require('../db');

router.get('/', (req, res) => res.json({ organization: 'Student Cyber Games' }));

router.get('/v1/health', (req, res) => res.status(200).json({ status: 'ok' }));

router.get('/v1/team', (req, res) => {
  const team = db.prepare('SELECT id, name FROM team ORDER BY id ASC LIMIT 1').get();
  if (!team) return res.status(404).json({ message: 'Tým nenalezen' });
  const members = db
    .prepare('SELECT name FROM team_members WHERE team_id = ? ORDER BY id ASC')
    .all(team.id)
    .map(row => row.name);
  res.status(200).json({ teamName: team.name, members });
});

module.exports = router;
