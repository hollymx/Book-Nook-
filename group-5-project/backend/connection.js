const mysql = require('mysql2/promise');
require('dotenv').config();

const {
  DB_NAME,
  DB_NAME_TEST,
  NODE_ENV
} = process.env;

const database = NODE_ENV === 'test'
  ? (DB_NAME_TEST || `${DB_NAME}_test`)
  : DB_NAME;

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
