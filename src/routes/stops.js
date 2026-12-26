const router = require('express').Router();
const db = require('../db');

const SELECT_STOP = `
  SELECT id, name, image_url, is_transfer, x, y,
         wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
  FROM stops
`;

function serializeStop(row) {
  return {
    id: row.id,
    name: row.name,
    image_url: row.image_url ?? null,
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

function parseBool(body, key) {
  const val = body[key];
  if (val === undefined) return { ok: true, value: 0 };
  if (typeof val !== 'boolean') return { ok: false, error: `Pole "${key}" musí být boolean.` };
  return { ok: true, value: val ? 1 : 0 };
}

function parseCoord(body, key) {
  const val = body[key];
  if (val === undefined) return { ok: true, value: 0 };
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    return { ok: false, error: `Pole "${key}" musí být číslo.` };
  }
  return { ok: true, value: val };
}

function validateStopBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Tělo požadavku musí být JSON objekt.' };
  }

  if (typeof body.name !== 'string') {
    return { ok: false, error: 'Pole "name" je povinný textový řetězec.' };
  }
  const name = body.name.trim();
  if (name.length === 0 || name.length > 255) {
    return { ok: false, error: 'Pole "name" musí mít délku 1 až 255 znaků.' };
  }

  let imageUrl = null;
  if (body.image_url !== undefined && body.image_url !== null) {
    if (typeof body.image_url !== 'string') {
      return { ok: false, error: 'Pole "image_url" musí být text nebo null.' };
    }
    const trimmed = body.image_url.trim();
    if (trimmed.length > 255) {
      return { ok: false, error: 'Pole "image_url" může mít maximálně 255 znaků.' };
    }
    imageUrl = trimmed === '' ? null : trimmed;
  }

  const boolKeys = [
    'is_transfer',
    'wheelchair_accessible',
    'has_shelter',
    'has_bench',
    'has_ticket_machine',
    'has_display',
  ];
  const bools = {};
  for (const key of boolKeys) {
    const res = parseBool(body, key);
    if (!res.ok) return res;
    bools[key] = res.value;
  }

  const x = parseCoord(body, 'x');
  if (!x.ok) return x;
  const y = parseCoord(body, 'y');
  if (!y.ok) return y;

  return {
    ok: true,
    data: {
      name,
      image_url: imageUrl,
      is_transfer: bools.is_transfer,
      x: x.value,
      y: y.value,
      wheelchair_accessible: bools.wheelchair_accessible,
      has_shelter: bools.has_shelter,
      has_bench: bools.has_bench,
      has_ticket_machine: bools.has_ticket_machine,
      has_display: bools.has_display,
    },
  };
}

function parseId(raw) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// GET /api/v1/stops – seznam všech zastávek (200 OK)
router.get('/', (req, res) => {
  const rows = db.prepare(`${SELECT_STOP} ORDER BY id ASC`).all();
  res.status(200).json(rows.map(serializeStop));
});

// GET /api/v1/stops/:id – detail jedné zastávky (200 OK / 404)
router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(404).json({ message: 'Zastávka nenalezena' });
  const row = db.prepare(`${SELECT_STOP} WHERE id = ?`).get(id);
  if (!row) return res.status(404).json({ message: 'Zastávka nenalezena' });
  res.status(200).json(serializeStop(row));
});

// POST /api/v1/stops – vytvoření nové zastávky (201 Created)
router.post('/', (req, res) => {
  const parsed = validateStopBody(req.body);
  if (!parsed.ok) return res.status(400).json({ message: parsed.error });
  const d = parsed.data;

  const info = db
    .prepare(`
      INSERT INTO stops (
        name, image_url, is_transfer, x, y,
        wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      d.name,
      d.image_url,
      d.is_transfer,
      d.x,
      d.y,
      d.wheelchair_accessible,
      d.has_shelter,
      d.has_bench,
      d.has_ticket_machine,
      d.has_display
    );

  const created = db.prepare(`${SELECT_STOP} WHERE id = ?`).get(info.lastInsertRowid);
  res.status(201).json(serializeStop(created));
});

// PUT /api/v1/stops/:id – kompletní nahrazení existující zastávky (200 OK / 404)
router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(404).json({ message: 'Zastávka nenalezena' });

  const existing = db.prepare('SELECT id FROM stops WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ message: 'Zastávka nenalezena' });

  const parsed = validateStopBody(req.body);
  if (!parsed.ok) return res.status(400).json({ message: parsed.error });
  const d = parsed.data;

  db.prepare(`
    UPDATE stops
    SET name = ?, image_url = ?, is_transfer = ?, x = ?, y = ?,
        wheelchair_accessible = ?, has_shelter = ?, has_bench = ?, has_ticket_machine = ?, has_display = ?
    WHERE id = ?
  `).run(
    d.name,
    d.image_url,
    d.is_transfer,
    d.x,
    d.y,
    d.wheelchair_accessible,
    d.has_shelter,
    d.has_bench,
    d.has_ticket_machine,
    d.has_display,
    id
  );

  const updated = db.prepare(`${SELECT_STOP} WHERE id = ?`).get(id);
  res.status(200).json(serializeStop(updated));
});

// DELETE /api/v1/stops/:id – odstranění zastávky (204 No Content / 404)
router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(404).json({ message: 'Zastávka nenalezena' });

  const info = db.prepare('DELETE FROM stops WHERE id = ?').run(id);
  if (info.changes === 0) return res.status(404).json({ message: 'Zastávka nenalezena' });
  res.status(204).send();
});

module.exports = router;
