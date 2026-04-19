const User = require("../models/userModel");

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get own profile
exports.getOwnProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select("-password");

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      bio,
      age,
      gender,
      profilePicture,
      location,
      interests,
      travelStyle,
      languages,
    } = req.body;

    const updateData = {
      "profile.bio": bio,
      "profile.age": age,
      "profile.gender": gender,
      "profile.profilePicture": profilePicture,
      "profile.location": location,
      "profile.interests": interests,
      "profile.travelStyle": travelStyle,
      "profile.languages": languages,
    };

    // Remove undefined fields
    Object.keys(updateData).forEach(
      (key) => updateData[key] === undefined && delete updateData[key]
    );

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    ).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update swipe preferences
exports.updateSwipePreferences = async (req, res) => {
  try {
    const userId = req.user._id;
    const { ageRangeMin, ageRangeMax, maxDistance, travelStyles } = req.body;

    const updateData = {};
    if (ageRangeMin !== undefined)
      updateData["swipePreferences.ageRange.min"] = ageRangeMin;
    if (ageRangeMax !== undefined)
      updateData["swipePreferences.ageRange.max"] = ageRangeMax;
    if (maxDistance !== undefined)
      updateData["swipePreferences.maxDistance"] = maxDistance;
    if (travelStyles !== undefined)
      updateData["swipePreferences.travelStyles"] = travelStyles;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    ).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users (for admin or discovery)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("name email profile createdAt")
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search users by name or interests
exports.searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { "profile.interests": { $regex: query, $options: "i" } },
        { "profile.location": { $regex: query, $options: "i" } },
      ],
    }).select("name profile email");

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
