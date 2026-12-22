// Creates the tables and loads the starting data:  npm run db:init
const fs = require('fs');
const path = require('path');
const pool = require('../config/db');

const dir = path.join(__dirname, '..', '..', 'Database');

(async () => {
  try {
    for (const file of ['schema.sql', 'seed.sql']) {
      await pool.query(fs.readFileSync(path.join(dir, file), 'utf8'));
      console.log(`✔ ${file} done`);
    }
    const { rows } = await pool.query('SELECT (SELECT count(*) FROM provinces) AS provinces, (SELECT count(*) FROM hotels) AS hotels, (SELECT count(*) FROM rooms) AS rooms');
    console.log('Rows:', rows[0]);
  } catch (err) {
    console.error('✖ Database setup failed:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
