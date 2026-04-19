const express = require("express");
const router = express.Router();
const {
  sendMessage,
  getConversation,
  getAllConversations,
  markAsRead,
  deleteMessage,
} = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware");

// Routes (all protected)
router.post("/send", protect, sendMessage); // Send a message
router.get("/conversation/:otherUserId", protect, getConversation); // Get conversation with a user
router.get("/conversations", protect, getAllConversations); // Get all conversations
router.post("/mark-read", protect, markAsRead); // Mark messages as read
router.delete("/:messageId", protect, deleteMessage); // Delete a message

module.exports = router;
