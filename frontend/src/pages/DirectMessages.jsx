import React, { useEffect, useState, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";
import Header from "../components/Header";
import Footer from "../components/Footer";

const socket = io("http://localhost:8000");

const BG_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqvFdpefJi2hOnOjNhVL78frJ-clk2_NqW8Q&s";

const glassStyle = {
  background: "rgba(255, 255, 255, 0.75)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255, 255, 255, 0.5)",
  boxShadow: "0 24px 64px rgba(0, 0, 0, 0.15)",
};

const DirectMessages = () => {
  const { userId } = useParams();
  const location = useLocation();
  const matchUser = location.state?.matchUser;

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [otherUser, setOtherUser] = useState(matchUser || null);
  const messagesEndRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem("user"));

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (userId) {
      fetchConversation();
      if (!matchUser) {
        fetchUserProfile();
      }
    }

    // Socket event listeners
    socket.on("newDirectMessage", (message) => {
      if ((message.sender === userId && message.receiver === currentUser._id) || (message.sender === currentUser._id && message.receiver === userId)) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => {
      socket.off("newDirectMessage");
    };
  }, [userId]);

  const fetchConversation = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/message/conversation/${userId}`, { headers: { user: JSON.stringify(currentUser) } });
      setMessages(response.data);

      await axios.post("http://localhost:8000/api/message/mark-read", { senderId: userId }, { headers: { user: JSON.stringify(currentUser) } });
    } catch (error) {
      console.error("Error fetching conversation:", error);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/profile/${userId}`, { headers: { user: JSON.stringify(currentUser) } });
      setOtherUser(response.data);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    try {
      const response = await axios.post("http://localhost:8000/api/message/send", { receiverId: userId, content: newMessage, messageType: "text" }, { headers: { user: JSON.stringify(currentUser) } });

      setMessages([...messages, response.data]);
      socket.emit("sendDirectMessage", response.data);

      setNewMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Make sure you're matched with this user.");
    }
  };

  return (
    <>
      <Header />
      <div className="flex flex-col min-h-screen relative overflow-hidden">
        {/* ── Full-screen background ── */}
        <img src={BG_IMAGE} alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex flex-1 container mx-auto my-8 px-4 items-center justify-center">
          {/* ── Chat Container ── */}
          <div className="w-full max-w-4xl flex flex-col rounded-3xl overflow-hidden h-[80vh]" style={glassStyle}>
            {/* Chat Header */}
            <div className="bg-white/40 backdrop-blur-md border-b border-white/50 px-6 py-4 flex items-center space-x-4 shadow-sm">
              <div className="relative">
                <img
                  src={otherUser?.profile?.profilePicture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"}
                  alt={otherUser?.name || "User"}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">{otherUser?.name || "Travel Buddy"}</h2>
                <p className="text-sm font-medium text-gray-600 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {otherUser?.profile?.location || "Location not available"}
                </p>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6" style={{ scrollbarWidth: "thin" }}>
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mb-4 shadow-sm border border-white/50">
                    <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-800 mb-2">Start the Adventure</h3>
                  <p className="text-gray-600 font-medium">Say hello and start planning your trip!</p>
                </div>
              ) : (
                messages.map((msg, index) => {
                  const isMe = msg.sender?._id === currentUser?._id || msg.sender === currentUser?._id || msg.sender === "me";
                  return (
                    <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[75%] px-5 py-3 shadow-md ${
                          isMe ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl rounded-tr-sm" : "bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-tl-sm"
                        }`}>
                        <p className="font-medium text-sm md:text-base leading-relaxed break-words">{msg.content}</p>
                        <p className={`text-[10px] font-semibold mt-2 text-right ${isMe ? "text-blue-200" : "text-gray-400"}`}>
                          {new Date(msg.createdAt || msg.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="bg-white/40 backdrop-blur-md border-t border-white/50 p-4 md:p-6">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-5 py-4 border-2 border-white rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 bg-white/80 font-medium text-gray-800 outline-none shadow-inner"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-gradient-to-br from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-extrabold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed">
                  <span className="hidden md:inline">Send</span>
                  <svg className="w-5 h-5 translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DirectMessages;
