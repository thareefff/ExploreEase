const express = require("express");
const router = express.Router();
const {
  createSafetyAlert,
  getActiveSafetyAlerts,
  getSafetyAlertsByLocation,
  getSafetyAlert,
  updateSafetyAlert,
  verifySafetyAlert,
  updateAlertStatus,
  deleteSafetyAlert,
} = require("../controllers/safetyAlertController");
const { protect } = require("../middleware/authMiddleware");

// Routes
router.post("/create", protect, createSafetyAlert); // Create safety alert
router.get("/active", getActiveSafetyAlerts); // Get all active safety alerts (public)
router.get("/nearby", getSafetyAlertsByLocation); // Get safety alerts by location (public)
router.get("/:alertId", getSafetyAlert); // Get single safety alert (public)
router.put("/:alertId", protect, updateSafetyAlert); // Update safety alert
router.post("/verify", protect, verifySafetyAlert); // Verify safety alert
router.put("/update-status", protect, updateAlertStatus); // Update alert status
router.delete("/:alertId", protect, deleteSafetyAlert); // Delete safety alert

module.exports = router;
