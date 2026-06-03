const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',        // change to your MySQL password
  database: 'hrms_db',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
