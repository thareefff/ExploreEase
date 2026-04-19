const Emergency = require("../models/emergencyModel");
const { newId } = require("../utils/localDb");

const saveEmergency = (em) => Emergency._col._saveDoc(em);

// Create emergency alert
exports.createEmergency = async (req, res) => {
  try {
    const userId = req.user._id;
    const { type, description, location, severity, contactNumber, emergencyContacts } = req.body;

    const emergency = await Emergency.create({
      user: userId,
      type,
      description,
      location: location || {},
      severity: severity || "medium",
      contactNumber,
      emergencyContacts: emergencyContacts || [],
      status: "active",
      responders: [],
      notes: [],
    });

    const populatedEmergency = await Emergency.findById(emergency._id).populate(
      "user", "name phone email profile"
    );

    res.status(201).json(populatedEmergency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all active emergencies
exports.getActiveEmergencies = async (req, res) => {
  try {
    const emergencies = await Emergency.find({ status: "active" })
      .populate("user", "name phone email profile")
      .sort({ createdAt: -1 });

    res.status(200).json(emergencies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's emergencies
exports.getMyEmergencies = async (req, res) => {
  try {
    const userId = req.user._id;
    const emergencies = await Emergency.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json(emergencies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single emergency
exports.getEmergency = async (req, res) => {
  try {
    const { emergencyId } = req.params;
    const emergency = await Emergency.findById(emergencyId)
      .populate("user", "name phone email profile");

    if (!emergency) return res.status(404).json({ message: "Emergency not found" });

    res.status(200).json(emergency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Respond to emergency
exports.respondToEmergency = async (req, res) => {
  try {
    const userId = req.user._id;
    const { emergencyId, status } = req.body;

    const emergency = await Emergency._col.findById(emergencyId)._resolve();
    if (!emergency) return res.status(404).json({ message: "Emergency not found" });

    if (!emergency.responders) emergency.responders = [];
    const existingResponder = emergency.responders.find(
      (r) => r.user.toString() === userId.toString()
    );

    if (existingResponder) {
      existingResponder.status = status;
    } else {
      emergency.responders.push({ _id: newId(), user: userId, respondedAt: new Date().toISOString(), status });
    }

    saveEmergency(emergency);

    const updated = await Emergency.findById(emergencyId).populate("user", "name phone email profile");
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update emergency status
exports.updateEmergencyStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const { emergencyId, status } = req.body;

    const emergency = await Emergency._col.findById(emergencyId)._resolve();
    if (!emergency) return res.status(404).json({ message: "Emergency not found" });

    if (emergency.user.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    emergency.status = status;
    if (status === "resolved") emergency.resolvedAt = new Date().toISOString();
    saveEmergency(emergency);

    const updated = await Emergency.findById(emergencyId).populate("user", "name phone email profile");
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add note to emergency
exports.addEmergencyNote = async (req, res) => {
  try {
    const userId = req.user._id;
    const { emergencyId, content } = req.body;

    const emergency = await Emergency._col.findById(emergencyId)._resolve();
    if (!emergency) return res.status(404).json({ message: "Emergency not found" });

    if (!emergency.notes) emergency.notes = [];
    emergency.notes.push({ _id: newId(), content, addedBy: userId, addedAt: new Date().toISOString() });
    saveEmergency(emergency);

    const updated = await Emergency.findById(emergencyId).populate("user", "name phone email profile");
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete emergency
exports.deleteEmergency = async (req, res) => {
  try {
    const userId = req.user._id;
    const { emergencyId } = req.params;

    const emergency = await Emergency._col.findById(emergencyId)._resolve();
    if (!emergency) return res.status(404).json({ message: "Emergency not found" });

    if (emergency.user.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Emergency.findByIdAndDelete(emergencyId);
    res.status(200).json({ message: "Emergency deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
