const CollaborativeTrip = require("../models/collaborativeTripModel");
const { newId } = require("../utils/localDb");

// Helper: save mutated trip doc back to local DB
const saveTrip = (trip) => CollaborativeTrip._col._saveDoc(trip);

// Helper: fetch trip + populate participants
const fetchPopulated = (tripId) =>
  CollaborativeTrip.findById(tripId).populate("participants.user", "name profile email");

// Create collaborative trip
exports.createCollaborativeTrip = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripName, description, destination, dates, budget, settings } = req.body;

    const trip = await CollaborativeTrip.create({
      tripName,
      description,
      destination: destination || {},
      dates: dates || {},
      budget: budget || {},
      settings: settings || { isPrivate: false, allowInvites: true, requireApproval: false },
      participants: [{ user: userId, role: "creator", joinedAt: new Date().toISOString() }],
      itinerary: [],
      accommodations: [],
      transportation: [],
      packingList: [],
      chatMessages: [],
      status: "planning",
    });

    const populatedTrip = await CollaborativeTrip.findById(trip._id).populate(
      "participants.user",
      "name profile email"
    );

    res.status(201).json(populatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all user's collaborative trips
exports.getMyCollaborativeTrips = async (req, res) => {
  try {
    const userId = req.user._id;

    const trips = await CollaborativeTrip.find({
      "participants.user": userId,
    })
      .populate("participants.user", "name profile email")
      .sort({ createdAt: -1 });

    res.status(200).json(trips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single collaborative trip
exports.getCollaborativeTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const userId = req.user._id;

    const trip = await CollaborativeTrip.findById(tripId)
      .populate("participants.user", "name profile email")
      .populate("chatMessages.sender", "name profile.profilePicture");

    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const isParticipant = trip.participants.some(
      (p) => {
        const pId = p.user?._id || p.user;
        return pId && pId.toString() === userId.toString();
      }
    );

    if (!isParticipant && trip.settings?.isPrivate) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add participant to trip
exports.addParticipant = async (req, res) => {
  try {
    const { tripId, userId: newUserId, role } = req.body;
    const currentUserId = req.user._id;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const currentParticipant = trip.participants.find(
      (p) => p.user.toString() === currentUserId.toString()
    );
    if (!currentParticipant || currentParticipant.role === "viewer") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const exists = trip.participants.some((p) => p.user.toString() === newUserId);
    if (exists) return res.status(400).json({ message: "User already a participant" });

    trip.participants.push({ user: newUserId, role: role || "collaborator", joinedAt: new Date().toISOString() });
    saveTrip(trip);

    const updatedTrip = await fetchPopulated(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove participant from trip
exports.removeParticipant = async (req, res) => {
  try {
    const { tripId, userId: removeUserId } = req.body;
    const currentUserId = req.user._id;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const creator = trip.participants.find((p) => p.role === "creator");
    if (!creator || creator.user.toString() !== currentUserId.toString()) {
      return res.status(403).json({ message: "Only creator can remove participants" });
    }

    trip.participants = trip.participants.filter(
      (p) => p.user.toString() !== removeUserId.toString()
    );
    saveTrip(trip);

    const updatedTrip = await fetchPopulated(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add itinerary activity
exports.addItineraryActivity = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, day, activity } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    if (!trip.itinerary) trip.itinerary = [];

    let dayEntry = trip.itinerary.find((d) => d.day === day);
    if (!dayEntry) {
      dayEntry = { _id: newId(), day, activities: [] };
      trip.itinerary.push(dayEntry);
    }

    if (!dayEntry.activities) dayEntry.activities = [];
    dayEntry.activities.push({
      _id: newId(),
      ...activity,
      addedBy: userId,
      votes: [],
    });

    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId).populate(
      "participants.user", "name profile"
    );
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Vote on accommodation
exports.voteOnItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, itemType, itemId, vote } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    let item;
    if (itemType === "accommodation") {
      if (!trip.accommodations) trip.accommodations = [];
      item = trip.accommodations.find((a) => a._id && a._id.toString() === itemId);
    }

    if (!item) return res.status(404).json({ message: "Item not found" });

    if (!item.votes) item.votes = [];
    item.votes = item.votes.filter((v) => v.user.toString() !== userId.toString());
    item.votes.push({ user: userId, vote, _id: newId() });

    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add accommodation suggestion
exports.addAccommodation = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, accommodation } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    if (!trip.accommodations) trip.accommodations = [];
    trip.accommodations.push({
      _id: newId(),
      ...accommodation,
      addedBy: userId,
      votes: [],
      status: "suggested",
    });

    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add transportation option
exports.addTransportation = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, transportation } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    if (!trip.transportation) trip.transportation = [];
    trip.transportation.push({
      _id: newId(),
      ...transportation,
      addedBy: userId,
      status: "suggested",
    });

    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Send chat message in trip
exports.sendTripMessage = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, content, messageType, poll } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    if (!trip.chatMessages) trip.chatMessages = [];

    const message = {
      _id: newId(),
      sender: userId,
      content,
      messageType: messageType || "text",
      timestamp: new Date().toISOString(),
    };

    if (messageType === "poll" && poll) {
      message.poll = { question: poll.question, options: poll.options, votes: [] };
    }

    trip.chatMessages.push(message);
    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId).populate(
      "chatMessages.sender", "name profile.profilePicture"
    );
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add to packing list
exports.addPackingItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, item, category, assignedTo } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    if (!trip.packingList) trip.packingList = [];
    trip.packingList.push({
      _id: newId(),
      item,
      category,
      addedBy: userId,
      assignedTo: assignedTo || userId,
      isPacked: false,
    });

    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update trip status
exports.updateTripStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId, status } = req.body;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const creator = trip.participants.find((p) => p.role === "creator");
    if (!creator || creator.user.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Only creator can update trip status" });
    }

    trip.status = status;
    saveTrip(trip);

    const updatedTrip = await CollaborativeTrip.findById(tripId);
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete collaborative trip
exports.deleteCollaborativeTrip = async (req, res) => {
  try {
    const userId = req.user._id;
    const { tripId } = req.params;

    const trip = await CollaborativeTrip._col.findById(tripId)._resolve();
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const creator = trip.participants.find((p) => p.role === "creator");
    if (!creator || creator.user.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Only creator can delete trip" });
    }

    await CollaborativeTrip.findByIdAndDelete(tripId);
    res.status(200).json({ message: "Trip deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
