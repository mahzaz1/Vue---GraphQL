const path = require("path");
const { readJSON, writeJSON } = require("../utils/fileHandler");

const usersFilePath = path.join(__dirname, "users.json");

function getAllUsers() {
  return readJSON(usersFilePath);
}

function getUserById(id) {
  const users = getAllUsers();
  console.log("users", users);
  return users.find((u) => u.id === id);
}

function createUser({ name, age, isMarried, email, password }) {
  const users = getAllUsers();

  const newUser = {
    id: (users.length + 1).toString(),
    name,
    age,
    isMarried,
    email,
    password,
  };

  users.push(newUser);
  writeJSON(usersFilePath, users);
  return newUser;
}

function loginUser(email, password) {
  const users = getAllUsers();
  const user = users.find((u) => u.email === email);
  if (!user) throw new Error("User not found");
  if (user.password !== password) throw new Error("Invalid password");
  return user;
}

module.exports = { getAllUsers, getUserById, createUser, loginUser };
