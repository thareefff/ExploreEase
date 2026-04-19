const express = require("express");
const router = express.Router();
const {
  getProfile,
  getOwnProfile,
  updateProfile,
  updateSwipePreferences,
  getAllUsers,
  searchUsers,
} = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");

// Routes
router.get("/me", protect, getOwnProfile); // Get own profile
router.get("/all", getAllUsers); // Get all users (no auth needed for discovery)
router.get("/search", searchUsers); // Search users (no auth needed)
router.get("/:userId", getProfile); // Get user profile by ID (no auth needed)
router.put("/update", protect, updateProfile); // Update profile
router.put("/swipe-preferences", protect, updateSwipePreferences); // Update swipe preferences

module.exports = router;
