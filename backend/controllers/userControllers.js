const User = require("../models/userModel");

// Get all registered customers
const getAllUsers = async (req, res) => {
  try {
    // Finds all users and excludes the password field for security
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

module.exports = { getAllUsers };