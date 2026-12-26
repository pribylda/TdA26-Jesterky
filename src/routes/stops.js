const router = require('express').Router();
const db = require('../db');

function serializeStop(row) {
  return {
    id: row.id,
    name: row.name,
    image_url: row.image_url,
    is_transfer: Boolean(row.is_transfer),
    x: row.x,
    y: row.y,
    wheelchair_accessible: Boolean(row.wheelchair_accessible),
    has_shelter: Boolean(row.has_shelter),
    has_bench: Boolean(row.has_bench),
    has_ticket_machine: Boolean(row.has_ticket_machine),
    has_display: Boolean(row.has_display),
  };
}

// GET /api/v1/stops – seznam všech zastávek
router.get('/', (req, res) => {
  const rows = db
    .prepare(`
      SELECT id, name, image_url, is_transfer, x, y,
             wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
      FROM stops
      ORDER BY id ASC
    `)
    .all();
  res.status(200).json(rows.map(serializeStop));
});

// GET /api/v1/stops/:id – detail jedné zastávky
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ message: 'Zastávka nenalezena' });
  }
  const row = db
    .prepare(`
      SELECT id, name, image_url, is_transfer, x, y,
             wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
      FROM stops
      WHERE id = ?
    `)
    .get(id);
  if (!row) return res.status(404).json({ message: 'Zastávka nenalezena' });
  res.status(200).json(serializeStop(row));
});

module.exports = router;
