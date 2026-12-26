// Připojení k databázi (vestavěný modul node:sqlite, Node.js v22.5+).
const { DatabaseSync } = require('node:sqlite');
const { DB_PATH } = require('../config');
const { createSchema } = require('./schema');
const { seed } = require('./seed');

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON');
createSchema(db);
seed(db);

module.exports = db;
