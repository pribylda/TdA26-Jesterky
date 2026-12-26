// Definice schématu databáze SQLite.
function createSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS team (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      team_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      UNIQUE(team_id, name),
      FOREIGN KEY (team_id) REFERENCES team(id) ON DELETE CASCADE
    );
  `);
}

module.exports = { createSchema };
