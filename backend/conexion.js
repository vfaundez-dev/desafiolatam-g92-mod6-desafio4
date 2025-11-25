const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  database: 'likeme',
  user: 'postgres',
  password: 'asdf1234',
  port: 5432,
  allowExitOnIdle: true,
});

module.exports = pool;