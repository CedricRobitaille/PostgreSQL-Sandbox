const pool = require("../db");

// Function to create a new users

const getUsers = async (table) => {
  try {
    const results = await pool.query(
      `SELECT * FROM users`
    );
    return results.rows;
  } catch (error) {
    console.log("Error selecting from table:", error.message)
  }
}

module.exports = { getUsers };