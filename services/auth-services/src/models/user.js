// Simple in-memory user storage
const users = [];

// Simple user object creator
function createUser(username, password) {
  return {
    id: users.length + 1,
    username: username,
    password: password, // In a real app, hash this!
    createdAt: new Date(),
  };
}

// Find user by username
function findUserByUsername(username) {
  return users.find((user) => user.username === username);
}

// Add user to array
function addUser(user) {
  users.push(user);
  return user;
}

module.exports = {
  users,
  createUser,
  findUserByUsername,
  addUser,
};
