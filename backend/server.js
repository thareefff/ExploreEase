// Import necessary modules
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer"); // Import nodemailer
const userRoutes = require("./routes/userRoutes");
const tripRoutes = require("./routes/tripRoutes");

// Module 2 Routes - Swipe Matchmaking & Messaging
const matchRoutes = require("./routes/matchRoutes");
const messageRoutes = require("./routes/messageRoutes");
const profileRoutes = require("./routes/profileRoutes");

// Module 3 Routes - Emergency, Safety & Collaborative Planning
const emergencyRoutes = require("./routes/emergencyRoutes");
const safetyAlertRoutes = require("./routes/safetyAlertRoutes");
const collaborativeTripRoutes = require("./routes/collaborativeTripRoutes");

const http = require("http");
const { Server } = require("socket.io");
const ChatMessage = require("./models/chatMessageModel");

// Local JSON database — no connection needed, files auto-load from /backend/data/

// Initialize the Express app
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Middleware setup
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const activeUsers = {}; // Store active users with their socket IDs

io.on("connection", async (socket) => {
  console.log(`New client connected: ${socket.id}`);

  socket.on("addUser", (username) => {
    activeUsers[socket.id] = username;
    io.emit("activeUsers", Object.values(activeUsers));
  });

  // Send chat history from database
  try {
    const chatHistory = await ChatMessage.find()
      .sort({ createdAt: 1 })
      .limit(100)
      .lean();
    socket.emit("chatHistory", chatHistory);
  } catch (error) {
    console.error("Error fetching chat history:", error);
    socket.emit("chatHistory", []);
  }

  socket.on("sendMessage", async (msg) => {
    try {
      const message = {
        ...msg,
        sender: msg.username,
        username: msg.username,
        content: msg.content,
      };

      // Save message to local JSON database
      const savedMessage = await ChatMessage.create(message);

      // Emit the saved message with its ID and timestamp
      io.emit("receiveMessage", savedMessage);
    } catch (error) {
      console.error("Error saving message:", error);
    }
  });

  socket.on("disconnect", () => {
    delete activeUsers[socket.id];
    io.emit("activeUsers", Object.values(activeUsers));
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Define Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ayushtiwari.creatorslab@gmail.com", // Replace with your email
    pass: "tecx bcym vxdz dtni", // Replace with your email password or app password
  },
});

// Route to send OTP email
app.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  // Generate a random 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  const mailOptions = {
    from: "ayushtiwari.creatorslab@gmail.com", // Replace with your email
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP code is ${otp}. It is valid for 10 minutes.`,
  };

  try {
    // Send email
    await transporter.sendMail(mailOptions);

    // Return the OTP so the frontend can store it in localStorage for verification
    res.status(200).json({ success: true, message: "OTP sent successfully", otp: otp.toString() });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send OTP. Please try again." });
  }
});

// Define a sample route
app.get("/", (req, res) => {
  res.send("Welcome to the Express server!");
});

// Existing routes
app.use("/user", userRoutes);
app.use("/trip", tripRoutes);

// Module 2 Routes - Swipe Matchmaking & Messaging
app.use("/api/match", matchRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/profile", profileRoutes);

// Module 3 Routes - Emergency, Safety & Collaborative Planning
app.use("/api/emergency", emergencyRoutes);
app.use("/api/safety-alert", safetyAlertRoutes);
app.use("/api/collaborative-trip", collaborativeTripRoutes);

// Start the server
const PORT = 8000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
