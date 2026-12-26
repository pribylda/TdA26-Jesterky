// Výchozí data databáze (tým + všech 15 zastávek ze souboru public/assets/stops.csv).
const fs = require('node:fs');
const path = require('node:path');

const ASSETS_DIR = path.join(__dirname, '..', '..', 'public', 'assets');
const STOPS_CSV_PATH = path.join(__dirname, 'data', 'stops.csv');
const STOPS_IMAGES_DIR = path.join(ASSETS_DIR, 'stopsImages');

function parseBool(value) {
  return String(value ?? '').trim().toLowerCase() === 'true' ? 1 : 0;
}

function normalizeKey(str) {
  return String(str ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function buildImageMap() {
  const map = new Map();
  if (!fs.existsSync(STOPS_IMAGES_DIR)) return map;
  for (const file of fs.readdirSync(STOPS_IMAGES_DIR)) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp', '.svg'].includes(ext)) continue;
    const base = path.basename(file, ext);
    map.set(normalizeKey(base), '/static/assets/stopsImages/' + encodeURIComponent(file));
  }
  return map;
}

function loadStopsFromCsv() {
  if (!fs.existsSync(STOPS_CSV_PATH)) return [];
  const raw = fs.readFileSync(STOPS_CSV_PATH, 'utf8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const imageMap = buildImageMap();

  return lines.slice(1).map(line => {
    const values = line.split(',');
    const row = {};
    headers.forEach((h, i) => {
      row[h] = values[i] !== undefined ? values[i].trim() : '';
    });

    const csvImage = row.image_url;
    const matchedImage = csvImage || imageMap.get(normalizeKey(row.name)) || null;

    return {
      id: Number(row.id),
      name: row.name,
      image_url: matchedImage,
      is_transfer: parseBool(row.is_transfer),
      x: Number(row.x),
      y: Number(row.y),
      wheelchair_accessible: parseBool(row.wheelchair_accessible),
      has_shelter: parseBool(row.has_shelter),
      has_bench: parseBool(row.has_bench),
      has_ticket_machine: parseBool(row.has_ticket_machine),
      has_display: parseBool(row.has_display),
    };
  });
}

function seed(db) {
  // 1) Tým a jeho členové
  const existingTeam = db.prepare('SELECT id FROM team WHERE name = ?').get('Jesterky');
  let teamId;
  if (existingTeam) {
    teamId = existingTeam.id;
  } else {
    const info = db.prepare('INSERT INTO team (name) VALUES (?)').run('Jesterky');
    teamId = info.lastInsertRowid;
  }

  const insertMember = db.prepare('INSERT OR IGNORE INTO team_members (team_id, name) VALUES (?, ?)');
  for (const name of ['Anna Uhlířová', 'David Přibyl']) {
    insertMember.run(teamId, name);
  }

  // 2) Zastávky z stops.csv (vloží se automaticky, pokud je tabulka prázdná)
  const stopCount = db.prepare('SELECT COUNT(*) AS cnt FROM stops').get().cnt;
  if (stopCount === 0) {
    const stops = loadStopsFromCsv();
    const insertStop = db.prepare(`
      INSERT INTO stops (
        id, name, image_url, is_transfer, x, y,
        wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const s of stops) {
      insertStop.run(
        s.id,
        s.name,
        s.image_url,
        s.is_transfer,
        s.x,
        s.y,
        s.wheelchair_accessible,
        s.has_shelter,
        s.has_bench,
        s.has_ticket_machine,
        s.has_display
      );
    }
  }
}

module.exports = { seed, loadStopsFromCsv };
