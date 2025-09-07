const { Pool } = require("pg");
const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD || "Rohit@123",
  database: process.env.PGDATABASE || "assessment_db",
  port: +(process.env.PGPORT || 5432)
});
module.exports = pool;
