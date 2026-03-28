// routes/user.js
import express from "express";
import User from "../models/user.js";

const router = express.Router();

// GET all registered customers
router.get("/all", async (req, res) => {
  try {
    // Finds all users where role is "user" (customers)
    // Excludes password field for security
    const users = await User.find({ role: "user" }).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
});

export default router;