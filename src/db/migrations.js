// Definice migrací databáze SQLite – zajišťuje opakované a automatické
// vytvoření schématu v novém prostředí bez ručního zásahu.
const migrations = [
  {
    id: '001_initial_team',
    up(db) {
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
    },
  },
  {
    id: '002_create_stops',
    up(db) {
      db.exec(`
        CREATE TABLE IF NOT EXISTS stops (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL CHECK(length(name) <= 255),
          image_url TEXT DEFAULT NULL CHECK(image_url IS NULL OR length(image_url) <= 255),
          is_transfer INTEGER NOT NULL DEFAULT 0 CHECK(is_transfer IN (0, 1)),
          x REAL NOT NULL DEFAULT 0,
          y REAL NOT NULL DEFAULT 0,
          wheelchair_accessible INTEGER NOT NULL DEFAULT 0 CHECK(wheelchair_accessible IN (0, 1)),
          has_shelter INTEGER NOT NULL DEFAULT 0 CHECK(has_shelter IN (0, 1)),
          has_bench INTEGER NOT NULL DEFAULT 0 CHECK(has_bench IN (0, 1)),
          has_ticket_machine INTEGER NOT NULL DEFAULT 0 CHECK(has_ticket_machine IN (0, 1)),
          has_display INTEGER NOT NULL DEFAULT 0 CHECK(has_display IN (0, 1))
        );
      `);
    },
  },
];

function runMigrations(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const hasMigration = db.prepare('SELECT 1 FROM schema_migrations WHERE id = ?');
  const markMigration = db.prepare('INSERT INTO schema_migrations (id) VALUES (?)');

  for (const m of migrations) {
    if (!hasMigration.get(m.id)) {
      db.exec('BEGIN');
      try {
        m.up(db);
        markMigration.run(m.id);
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    }
  }
}

module.exports = { runMigrations, migrations };
