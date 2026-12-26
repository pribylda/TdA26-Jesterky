// Centrální konfigurace aplikace.
module.exports = {
  PORT: Number(process.env.PORT) || 3000,
  BODY_LIMIT: '1mb',
  DB_PATH: process.env.DB_PATH || ':memory:',
  ADMIN_API_KEY: process.env.ADMIN_API_KEY || 'Kyqc49jIM+5+D0Sed8ZQ671gxkd7W/bBTWjDtZ0Zrgk=',
};
