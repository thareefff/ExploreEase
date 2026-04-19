const express = require("express");
const router = express.Router();
const {
  getPotentialMatches,
  swipeRight,
  swipeLeft,
  getMatches,
  unmatch,
} = require("../controllers/matchController");
const { protect } = require("../middleware/authMiddleware");

// Routes (all protected — require user header)
router.get("/potential", protect, getPotentialMatches); // Get potential matches
router.post("/swipe-right", protect, swipeRight); // Swipe right (like)
router.post("/swipe-left", protect, swipeLeft); // Swipe left (pass)
router.get("/my-matches", protect, getMatches); // Get all matches
router.post("/unmatch", protect, unmatch); // Unmatch a user

module.exports = router;
