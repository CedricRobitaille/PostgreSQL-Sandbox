const pool = require("../db");

// Function to create a new users

const createUser = async (name, email, age) => {
  try {
    const results = await pool.query(
      // Parameterized Query ($1, $2, $3)
      // Placeholders for Name, Email, and Age
      // This prevents SQL injections!
      `INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *`,
      [name, email, age]
      // RETURN * immediately returns the value that was just input.
      // Good for testing and auth.
    );
    return results.rows
  } catch (error) {
    console.log("Error inserting user:", error.message)
  }
}

module.exports = { createUser };