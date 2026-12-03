// import mysql from 'mysql2/promise';
const mysql = require("mysql2/promise");
// const mysql = require("mysql2");
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "node-complete",
});
module.exports = pool;
// module.exports = pool.promise();
