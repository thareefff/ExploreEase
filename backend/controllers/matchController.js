const Match = require("../models/matchModel");
const User = require("../models/userModel");

// Get potential matches for a user based on preferences
exports.getPotentialMatches = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get users that current user has already swiped (safely handle empty arrays)
    const swipedUserIds = [
      ...(user.swipedRight || []),
      ...(user.swipedLeft || []),
      userId,
    ];

    // Find potential matches — return ALL other users if no age preferences set
    const potentialMatches = await User.find({
      _id: { $nin: swipedUserIds },
    })
      .select("name profile")
      .limit(20);

    res.status(200).json(potentialMatches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Swipe right (like)
exports.swipeRight = async (req, res) => {
  try {
    const userId = req.user._id;
    const { targetUserId } = req.body;

    // Update current user's swipedRight array
    await User.findByIdAndUpdate(userId, {
      $addToSet: { swipedRight: targetUserId },
    });

    // Check if target user has also swiped right on current user
    const targetUser = await User.findById(targetUserId);
    const isMatch = targetUser && (targetUser.swipedRight || []).map(id => id.toString()).includes(userId.toString());

    if (isMatch) {
      // Create a match
      const match = await Match.create({
        user1: userId,
        user2: targetUserId,
        status: "matched",
        matchedAt: new Date(),
        swipedBy: userId,
      });

      // Update both users' matches arrays
      await User.findByIdAndUpdate(userId, {
        $addToSet: { matches: targetUserId },
      });
      await User.findByIdAndUpdate(targetUserId, {
        $addToSet: { matches: userId },
      });

      return res.status(200).json({ matched: true, match });
    }

    // Create pending match
    await Match.create({
      user1: userId,
      user2: targetUserId,
      status: "pending",
      swipedBy: userId,
    });

    res.status(200).json({ matched: false });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Swipe left (pass)
exports.swipeLeft = async (req, res) => {
  try {
    const userId = req.user._id;
    const { targetUserId } = req.body;

    // Update current user's swipedLeft array
    await User.findByIdAndUpdate(userId, {
      $addToSet: { swipedLeft: targetUserId },
    });

    // Create rejected match record
    await Match.create({
      user1: userId,
      user2: targetUserId,
      status: "rejected",
      swipedBy: userId,
    });

    res.status(200).json({ message: "Swiped left" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all matches for a user
exports.getMatches = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).populate(
      "matches",
      "name profile email"
    );

    res.status(200).json(user.matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Unmatch a user
exports.unmatch = async (req, res) => {
  try {
    const userId = req.user._id;
    const { matchUserId } = req.body;

    // Remove from both users' matches arrays
    await User.findByIdAndUpdate(userId, {
      $pull: { matches: matchUserId },
    });
    await User.findByIdAndUpdate(matchUserId, {
      $pull: { matches: userId },
    });

    // Update match status
    await Match.updateOne(
      {
        $or: [
          { user1: userId, user2: matchUserId },
          { user1: matchUserId, user2: userId },
        ],
        status: "matched",
      },
      { status: "rejected" }
    );

    res.status(200).json({ message: "Unmatched successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
