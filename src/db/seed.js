// Výchozí data databáze (název týmu a členové).
function seed(db) {
  const existing = db.prepare('SELECT id FROM team WHERE name = ?').get('Jesterky');
  let teamId;
  if (existing) {
    teamId = existing.id;
  } else {
    const info = db.prepare('INSERT INTO team (name) VALUES (?)').run('Jesterky');
    teamId = info.lastInsertRowid;
  }

  const insertMember = db.prepare('INSERT OR IGNORE INTO team_members (team_id, name) VALUES (?, ?)');
  for (const name of ['Anna Uhlířová', 'David Přibyl']) {
    insertMember.run(teamId, name);
  }
}

module.exports = { seed };
