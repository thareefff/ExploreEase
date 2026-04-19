const Message = require("../models/messageModel");
const User = require("../models/userModel");

// Send a message
exports.sendMessage = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { receiverId, content, messageType } = req.body;

    // Check if users are matched (safe check)
    const sender = await User.findById(senderId);
    if (sender && sender.matches && sender.matches.length > 0) {
      const isMatched = sender.matches.map(id => id.toString()).includes(receiverId);
      if (!isMatched) {
        return res.status(403).json({ message: "You can only message matched users" });
      }
    }

    const message = await Message.create({
      sender: senderId,
      receiver: receiverId,
      content,
      messageType: messageType || "text",
    });

    const populatedMessage = await Message.findById(message._id)
      .populate("sender", "name profile.profilePicture")
      .populate("receiver", "name profile.profilePicture");

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get conversation between two users
exports.getConversation = async (req, res) => {
  try {
    const userId = req.user._id;
    const { otherUserId } = req.params;

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: otherUserId },
        { sender: otherUserId, receiver: userId },
      ],
    })
      .populate("sender", "name profile.profilePicture")
      .populate("receiver", "name profile.profilePicture")
      .sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all conversations for a user
exports.getAllConversations = async (req, res) => {
  try {
    const userId = req.user._id;
    const mongoose = require("mongoose");
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // Get all users that the current user has messaged with
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [{ sender: userObjectId }, { receiver: userObjectId }],
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ["$sender", userObjectId] },
              "$receiver",
              "$sender",
            ],
          },
          lastMessage: { $first: "$$ROOT" },
          unreadCount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ["$receiver", userObjectId] },
                    { $eq: ["$isRead", false] },
                  ],
                },
                1,
                0,
              ],
            },
          },
        },
      },
    ]);

    // Populate user details
    const populatedConversations = await User.populate(conversations, {
      path: "_id",
      select: "name profile.profilePicture",
    });

    res.status(200).json(populatedConversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark messages as read
exports.markAsRead = async (req, res) => {
  try {
    const userId = req.user._id;
    const { senderId } = req.body;

    await Message.updateMany(
      { sender: senderId, receiver: userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.status(200).json({ message: "Messages marked as read" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a message
exports.deleteMessage = async (req, res) => {
  try {
    const userId = req.user._id;
    const { messageId } = req.params;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.sender.toString() !== userId.toString()) {
      return res.status(403).json({ message: "You can only delete your own messages" });
    }

    await Message.findByIdAndDelete(messageId);
    res.status(200).json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
