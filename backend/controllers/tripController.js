const Trip = require("../models/tripModel");
const User = require("../models/userModel");

// Add a Trip for a Specific User
const addTrip = async (req, res) => {
  try {
    const { userId, groupSize, budget, startingLocation, travelPreferences } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const savedTrip = await Trip.create({
      groupSize,
      budget,
      startingLocation,
      travelPreferences,
      user: userId,
    });

    await User.findByIdAndUpdate(userId, { $addToSet: { trips: savedTrip._id } });

    res.status(201).json({ message: "Trip added successfully", trip: savedTrip });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Remove a Trip for a Specific User
const removeTrip = async (req, res) => {
  try {
    const { userId, tripId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    await User.findByIdAndUpdate(userId, { $pull: { trips: tripId } });

    const deletedTrip = await Trip.findByIdAndDelete(tripId);
    if (!deletedTrip) return res.status(404).json({ message: "Trip not found" });

    res.status(200).json({ message: "Trip removed successfully", trip: deletedTrip });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update a Trip for a Specific User
const updateTrip = async (req, res) => {
  try {
    const { userId, tripId, groupSize, budget, startingLocation, travelPreferences } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const trips = user.trips || [];
    if (!trips.map((t) => t.toString()).includes(tripId)) {
      return res.status(403).json({ message: "Unauthorized access to this trip" });
    }

    const updatedTrip = await Trip.findByIdAndUpdate(
      tripId,
      { $set: { groupSize, budget, startingLocation, travelPreferences } },
      { new: true }
    );

    if (!updatedTrip) return res.status(404).json({ message: "Trip not found" });

    res.status(200).json({ message: "Trip updated successfully", trip: updatedTrip });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all trips
const getAllTrips = async (req, res) => {
  try {
    const allTrips = await Trip.find({});
    return res.status(200).json({ allTrips });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { addTrip, removeTrip, updateTrip, getAllTrips };
