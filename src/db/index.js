// Připojení k databázi (SQLite v paměti – data se při restartu ztratí, proto seed).
const { DatabaseSync } = require('node:sqlite'); // vestavěný modul Node.js v22.5+
const { createSchema } = require('./schema');
const { seed } = require('./seed');

const db = new DatabaseSync(':memory:');
db.exec('PRAGMA foreign_keys = ON'); // mazání kurzu smaže i jeho materiály
createSchema(db);
seed(db);

module.exports = db;
