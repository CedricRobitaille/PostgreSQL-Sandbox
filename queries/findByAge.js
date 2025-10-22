const pool = require("../db");

const getUserByAge = async (age) => {
  const results = await pool.query("SELECT * FROM users WHERE age = $1", [age])
  return results.rows;
}

module.exports = { getUserByAge }