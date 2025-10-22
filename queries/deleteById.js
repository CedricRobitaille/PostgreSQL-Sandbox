const pool = require("../db");

const deleteById = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING *",
      [id]
    )

    if (result.rowCount === 0) {
      console.log("A user was not found at that ID");
      return null;
    }

    return result.rows;
  } catch (error) {
    console.error("Error deleting user:", error.message)
  }
}

module.exports = { deleteById }