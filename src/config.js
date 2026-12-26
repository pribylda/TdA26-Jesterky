// Centrální konfigurace aplikace.
module.exports = {
  PORT: Number(process.env.PORT) || 3000,
  BODY_LIMIT: '1mb',
  DB_PATH: process.env.DB_PATH || ':memory:',
};
