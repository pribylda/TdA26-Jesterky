// Výchozí data databáze (tým + ukázkové zastávky kampusu Think different Academy).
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

  // 2) Zastávky kampusu (vloží se pouze pokud je tabulka prázdná)
  const stopCount = db.prepare('SELECT COUNT(*) AS cnt FROM stops').get().cnt;
  if (stopCount === 0) {
    const insertStop = db.prepare(`
      INSERT INTO stops (
        name, image_url, is_transfer, x, y,
        wheelchair_accessible, has_shelter, has_bench, has_ticket_machine, has_display
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const defaultStops = [
      ['Hlavní brána',      '/static/assets/stops/main-gate.svg',   1, 100, 200, 1, 1, 1, 1, 1],
      ['Koleje Sever',      '/static/assets/stops/dorm-north.svg',  0, 240, 110, 1, 1, 1, 0, 1],
      ['Laboratoře AI',     '/static/assets/stops/ai-labs.svg',     1, 380, 220, 1, 1, 0, 1, 1],
      ['Eventová hala',     '/static/assets/stops/event-hall.svg',  1, 520, 160, 1, 1, 1, 1, 1],
      ['Akademická knihovna','/static/assets/stops/library.svg',    0, 290, 320, 1, 1, 1, 0, 1],
      ['Studentská menza',  '/static/assets/stops/canteen.svg',     0, 440, 340, 1, 0, 1, 0, 0],
    ];

    for (const s of defaultStops) {
      insertStop.run(...s);
    }
  }
}

module.exports = { seed };
