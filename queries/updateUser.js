const pool = require("../db");

const updateUser = async (name, age, email, id) => {
  try {
    const result = await pool.query(
      "UPDATE users SET name = $1, age = $2, email = $3 WHERE id = $4  RETURNING *",
      [name, age, email, id]
    )
    return result.rows;
  } catch (error) {
    console.log("Error updating user:", error.message);
  }
}

module.exports = { updateUser }