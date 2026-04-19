const express = require("express");
const router = express.Router();
const {
  createEmergency,
  getActiveEmergencies,
  getMyEmergencies,
  getEmergency,
  respondToEmergency,
  updateEmergencyStatus,
  addEmergencyNote,
  deleteEmergency,
} = require("../controllers/emergencyController");
const { protect } = require("../middleware/authMiddleware");

// Routes
router.post("/create", protect, createEmergency); // Create emergency alert
router.get("/active", getActiveEmergencies); // Get all active emergencies (public view)
router.get("/my-emergencies", protect, getMyEmergencies); // Get user's emergencies
router.get("/:emergencyId", getEmergency); // Get single emergency (public view)
router.post("/respond", protect, respondToEmergency); // Respond to emergency
router.put("/update-status", protect, updateEmergencyStatus); // Update emergency status
router.post("/add-note", protect, addEmergencyNote); // Add note to emergency
router.delete("/:emergencyId", protect, deleteEmergency); // Delete emergency

module.exports = router;
