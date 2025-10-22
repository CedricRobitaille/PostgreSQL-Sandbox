const pool = require("../db");

const deleteByEmail = async (email) => {
  try {
    const results = await pool.query(
      "DELETE FROM users WHERE email = $1 RETURNING *",
      [email]
    );
    
    if (results.rowCount === 0) {
      console.log(`Could not find any users by the email: ${email}`);
      return null;
    }

    return results.rows;
  } catch (error) {
    console.error("Could not delete user by email:", error.message)
  }
}

module.exports = { deleteByEmail }