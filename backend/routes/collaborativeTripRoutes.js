const express = require("express");
const router = express.Router();
const {
  createCollaborativeTrip,
  getMyCollaborativeTrips,
  getCollaborativeTrip,
  addParticipant,
  removeParticipant,
  addItineraryActivity,
  voteOnItem,
  addAccommodation,
  addTransportation,
  sendTripMessage,
  addPackingItem,
  updateTripStatus,
  deleteCollaborativeTrip,
} = require("../controllers/collaborativeTripController");
const { protect } = require("../middleware/authMiddleware");

// Routes (all protected)
router.post("/create", protect, createCollaborativeTrip); // Create collaborative trip
router.get("/my-trips", protect, getMyCollaborativeTrips); // Get user's collaborative trips
router.get("/:tripId", protect, getCollaborativeTrip); // Get single collaborative trip

// Participant management
router.post("/add-participant", protect, addParticipant); // Add participant to trip
router.post("/remove-participant", protect, removeParticipant); // Remove participant from trip

// Trip planning features
router.post("/add-itinerary", protect, addItineraryActivity); // Add itinerary activity
router.post("/add-accommodation", protect, addAccommodation); // Add accommodation suggestion
router.post("/add-transportation", protect, addTransportation); // Add transportation option
router.post("/vote", protect, voteOnItem); // Vote on activity/accommodation

// Packing list
router.post("/add-packing-item", protect, addPackingItem); // Add packing list item

// Chat within trip
router.post("/send-message", protect, sendTripMessage); // Send chat message in trip

// Trip management
router.put("/update-status", protect, updateTripStatus); // Update trip status
router.delete("/:tripId", protect, deleteCollaborativeTrip); // Delete collaborative trip

module.exports = router;
