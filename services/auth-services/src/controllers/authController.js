const { createUser, findUserByUsername, addUser } = require("../models/user");

// Register a new user
function register(req, res) {
  const { username, password } = req.body;

  // Simple validation
  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required",
    });
  }

  // Check if user already exists
  const existingUser = findUserByUsername(username);
  if (existingUser) {
    return res.status(409).json({
      message: "User already exists",
    });
  }

  // Create and save new user
  const newUser = createUser(username, password);
  addUser(newUser);

  // Send success response (don't send password back)
  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: newUser.id,
      username: newUser.username,
    },
  });
}

// Login user
function login(req, res) {
  const { username, password } = req.body;

  // Simple validation
  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required",
    });
  }

  // Find user
  const user = findUserByUsername(username);
  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  // Check password (simple comparison, no hashing)
  if (user.password !== password) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  // Success - send user info
  res.status(200).json({
    message: "Login successful",
    user: {
      id: user.id,
      username: user.username,
    },
  });
}

module.exports = {
  register,
  login,
};
