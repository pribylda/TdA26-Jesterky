const router = require('express').Router();
const db = require('../db');
const { requireAdminApiKey } = require('../middleware/auth');

const SELECT_STOP = `
  SELECT id, name, image_url, is_transfer, x, y,
         wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
  FROM stops
`;

const ALLOWED_INPUT_KEYS = new Set([
  'name',
  'image_url',
  'wheelchair_accessible',
  'has_shelter',
  'has_ticket_machine',
]);

const REQUIRED_BOOL_KEYS = [
  'wheelchair_accessible',
  'has_shelter',
  'has_ticket_machine',
];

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

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateStopBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Tělo požadavku musí být JSON objekt.' };
  }

  // Odmítnout pole, která nejsou součástí specifikace StopInput
  for (const key of Object.keys(body)) {
    if (!ALLOWED_INPUT_KEYS.has(key)) {
      return { ok: false, error: `Neznámé pole "${key}".` };
    }
  }

  // name – povinný neprázdný řetězec max. 255 znaků
  if (typeof body.name !== 'string') {
    return { ok: false, error: 'Pole "name" je povinný textový řetězec.' };
  }
  const name = body.name.trim();
  if (name.length === 0 || name.length > 255) {
    return { ok: false, error: 'Pole "name" musí být neprázdný text o délce nejvýše 255 znaků.' };
  }

  // image_url – nepovinné, může být null nebo platná URL (max. 255 znaků)
  let imageUrl = null;
  if (body.image_url !== undefined && body.image_url !== null) {
    if (typeof body.image_url !== 'string') {
      return { ok: false, error: 'Pole "image_url" musí být platná URL nebo null.' };
    }
    const trimmed = body.image_url.trim();
    if (trimmed.length === 0 || trimmed.length > 255 || !isValidHttpUrl(trimmed)) {
      return { ok: false, error: 'Pole "image_url" musí obsahovat platnou HTTP/HTTPS URL o délce nejvýše 255 znaků.' };
    }
    imageUrl = trimmed;
  }

  // Povinná boolean pole
  const bools = {};
  for (const key of REQUIRED_BOOL_KEYS) {
    if (typeof body[key] !== 'boolean') {
      return { ok: false, error: `Pole "${key}" je povinné a musí být boolean (true/false).` };
    }
    bools[key] = body[key] ? 1 : 0;
  }

  return {
    ok: true,
    data: {
      name,
      image_url: imageUrl,
      wheelchair_accessible: bools.wheelchair_accessible,
      has_shelter: bools.has_shelter,
      has_ticket_machine: bools.has_ticket_machine,
    },
  };
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

// GET /api/v1/stops – seznam všech zastávek (200 OK)
router.get('/', (req, res) => {
  const rows = db.prepare(`${SELECT_STOP} ORDER BY id ASC`).all();
  res.status(200).json(rows.map(serializeStop));
});

// GET /api/v1/stops/:id – detail jedné zastávky (200 OK / 400 / 404)
router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Neplatné ID zastávky.' });
  const row = db.prepare(`${SELECT_STOP} WHERE id = ?`).get(id);
  if (!row) return res.status(404).json({ error: 'Zastávka nenalezena.' });
  res.status(200).json(serializeStop(row));
});

// POST /api/v1/stops – vytvoření nové zastávky (201 Created / 400 / 401)
router.post('/', requireAdminApiKey, (req, res) => {
  const parsed = validateStopBody(req.body);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });
  const d = parsed.data;

  const info = db
    .prepare(`
      INSERT INTO stops (
        name, image_url, is_transfer, x, y,
        wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
      ) VALUES (?, ?, 0, 0, 0, ?, ?, 0, ?, 0)
    `)
    .run(d.name, d.image_url, d.wheelchair_accessible, d.has_shelter, d.has_ticket_machine);

  const created = db.prepare(`${SELECT_STOP} WHERE id = ?`).get(info.lastInsertRowid);
  res.status(201).json(serializeStop(created));
});

// PUT /api/v1/stops/:id – kompletní nahrazení existující zastávky (200 OK / 400 / 401 / 404)
router.put('/:id', requireAdminApiKey, (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Neplatné ID zastávky.' });

  const existing = db.prepare('SELECT id FROM stops WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Zastávka nenalezena.' });

  const parsed = validateStopBody(req.body);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });
  const d = parsed.data;

  db.prepare(`
    UPDATE stops
    SET name = ?, image_url = ?, wheelchair_accessible = ?, has_shelter = ?, has_ticket_machine = ?
    WHERE id = ?
  `).run(d.name, d.image_url, d.wheelchair_accessible, d.has_shelter, d.has_ticket_machine, id);

  const updated = db.prepare(`${SELECT_STOP} WHERE id = ?`).get(id);
  res.status(200).json(serializeStop(updated));
});

// DELETE /api/v1/stops/:id – odstranění zastávky (204 No Content / 400 / 401 / 404)
router.delete('/:id', requireAdminApiKey, (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Neplatné ID zastávky.' });

  const info = db.prepare('DELETE FROM stops WHERE id = ?').run(id);
  if (info.changes === 0) return res.status(404).json({ error: 'Zastávka nenalezena.' });
  res.status(204).send();
});

module.exports = router;
