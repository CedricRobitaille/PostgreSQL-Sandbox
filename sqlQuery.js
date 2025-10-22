const pool = require("./db");

const { createUser } = require("./queries/createUser");
const { getUsers } = require("./queries/printTable");
const { getUserById } = require("./queries/findById");
const { getUserByAge } = require("./queries/findByAge");
const { updateUser } = require("./queries/updateUser");
const { deleteById } = require("./queries/deleteById")
const { deleteByEmail } = require("./queries/deleteByEmail");



const query = async () => {
  // Create User
  // const newUser = await createUser('Roy', 'larry.shillinburger@aol.com', '22');
  // console.log("User created:", newUser);

  // Get User By ID
  // const user = await (getUserById(2));
  // console.log("Found User by ID:", user);

  // Get User By Age
  // const users = await (getUserByAge(22));
  // console.log("Found User by Age", users);

  // Update User
  // const user = await updateUser("Larry", 22, "larry.shillinburger@aol.com", 4);
  // console.log("Updated User:", user)

  // Delete User By ID
  // const user = await deleteById("4");
  // console.log("Deleted User by ID:", user)

  // Delete User By Email
  const user = await deleteByEmail("larry.shillinburger@aol.com");
  console.log("Deleted User by Email:", user);





  // View Full Users Table
  const table = await getUsers("users");
  console.log(table)
}


query()
  .then(() => {pool.end()});