// Připojení k databázi (vestavěný modul node:sqlite, Node.js v22.5+).
// Při každém startu se automaticky spustí migrace a výchozí seed data.
const { DatabaseSync } = require('node:sqlite');
const { DB_PATH } = require('../config');
const { runMigrations } = require('./migrations');
const { seed } = require('./seed');

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON');
runMigrations(db);
seed(db);

module.exports = db;
