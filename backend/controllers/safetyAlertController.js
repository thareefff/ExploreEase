const SafetyAlert = require("../models/safetyAlertModel");

// Create safety alert
exports.createSafetyAlert = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      title,
      description,
      type,
      severity,
      location,
      affectedArea,
      validFrom,
      validUntil,
      source,
      sourceUrl,
      recommendations,
    } = req.body;

    const alert = await SafetyAlert.create({
      title,
      description,
      type,
      severity,
      location,
      affectedArea,
      validFrom,
      validUntil,
      source,
      sourceUrl,
      recommendations,
      createdBy: userId,
      status: "active",
    });

    const populatedAlert = await SafetyAlert.findById(alert._id).populate(
      "createdBy",
      "name profile"
    );

    res.status(201).json(populatedAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all active safety alerts
exports.getActiveSafetyAlerts = async (req, res) => {
  try {
    const { type, severity, country, city } = req.query;

    const query = { status: "active" };

    if (type) query.type = type;
    if (severity) query.severity = severity;
    if (country) query["location.country"] = country;
    if (city) query["location.city"] = city;

    // Only show alerts that are currently valid
    query.validFrom = { $lte: new Date() };
    query.$or = [
      { validUntil: { $gte: new Date() } },
      { validUntil: null },
    ];

    const alerts = await SafetyAlert.find(query)
      .populate("createdBy", "name profile")
      .populate("verifiedBy", "name")
      .sort({ severity: -1, createdAt: -1 });

    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get safety alerts by location (nearby)
exports.getSafetyAlertsByLocation = async (req, res) => {
  try {
    const { lat, lng, radius } = req.query; // radius in km

    if (!lat || !lng) {
      return res.status(400).json({ message: "Latitude and longitude required" });
    }

    const alerts = await SafetyAlert.find({
      status: "active",
      "location.coordinates": {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseFloat(radius || 100) * 1000, // Convert km to meters
        },
      },
      validFrom: { $lte: new Date() },
      $or: [
        { validUntil: { $gte: new Date() } },
        { validUntil: null },
      ],
    })
      .populate("createdBy", "name profile")
      .sort({ severity: -1, createdAt: -1 });

    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single safety alert
exports.getSafetyAlert = async (req, res) => {
  try {
    const { alertId } = req.params;

    const alert = await SafetyAlert.findById(alertId)
      .populate("createdBy", "name profile")
      .populate("verifiedBy", "name");

    if (!alert) {
      return res.status(404).json({ message: "Safety alert not found" });
    }

    res.status(200).json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update safety alert
exports.updateSafetyAlert = async (req, res) => {
  try {
    const userId = req.user._id;
    const { alertId } = req.params;
    const updateData = req.body;

    const alert = await SafetyAlert.findById(alertId);
    if (!alert) {
      return res.status(404).json({ message: "Safety alert not found" });
    }

    // Only creator can update (or add admin check here)
    if (alert.createdBy.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedAlert = await SafetyAlert.findByIdAndUpdate(
      alertId,
      { $set: updateData },
      { new: true }
    )
      .populate("createdBy", "name profile")
      .populate("verifiedBy", "name");

    res.status(200).json(updatedAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify safety alert (admin or trusted users)
exports.verifySafetyAlert = async (req, res) => {
  try {
    const userId = req.user._id;
    const { alertId } = req.body;

    // Add admin check here if needed
    const alert = await SafetyAlert.findByIdAndUpdate(
      alertId,
      {
        isVerified: true,
        verifiedBy: userId,
      },
      { new: true }
    )
      .populate("createdBy", "name profile")
      .populate("verifiedBy", "name");

    if (!alert) {
      return res.status(404).json({ message: "Safety alert not found" });
    }

    res.status(200).json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update alert status
exports.updateAlertStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const { alertId, status } = req.body;

    const alert = await SafetyAlert.findById(alertId);
    if (!alert) return res.status(404).json({ message: "Safety alert not found" });

    if (alert.createdBy.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedAlert = await SafetyAlert.findByIdAndUpdate(
      alertId,
      { $set: { status } },
      { new: true }
    );

    res.status(200).json(updatedAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete safety alert
exports.deleteSafetyAlert = async (req, res) => {
  try {
    const userId = req.user._id;
    const { alertId } = req.params;

    const alert = await SafetyAlert.findById(alertId);
    if (!alert) {
      return res.status(404).json({ message: "Safety alert not found" });
    }

    // Only creator can delete (or add admin check)
    if (alert.createdBy.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await SafetyAlert.findByIdAndDelete(alertId);
    res.status(200).json({ message: "Safety alert deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
