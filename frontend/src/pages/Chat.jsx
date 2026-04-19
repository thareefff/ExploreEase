import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Connect to the backend
const socket = io("http://localhost:8000");

const CHAT_STORAGE_KEY = "exploreease_chat_history";
const BG_IMAGE = "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&q=80";

const glassStyle = {
  background: "rgba(255, 255, 255, 0.75)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255, 255, 255, 0.5)",
  boxShadow: "0 24px 64px rgba(0, 0, 0, 0.15)",
};

const Chat = () => {
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [activeUsers, setActiveUsers] = useState([]);
  const chatEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  // Retrieve user details from local storage
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Om Bukkawar" };
  const username = user.name;

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  useEffect(() => {
    const savedMessages = localStorage.getItem(CHAT_STORAGE_KEY);
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        setChatMessages(parsed);
      } catch (error) {
        console.error("Error loading chat history from localStorage:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (chatMessages.length > 0) {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatMessages));
    }
  }, [chatMessages]);

  useEffect(() => {
    socket.emit("addUser", username);

    socket.on("chatHistory", (history) => {
      if (history && history.length > 0) {
        setChatMessages(history);
        localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history));
      }
      setIsLoadingHistory(false);
    });

    // Listen for new messages from the server
    socket.on("receiveMessage", (newMessage) => {
      setChatMessages((prevMessages) => {
        const messageExists = prevMessages.some(
          (msg) => msg.content === newMessage.content && msg.username === newMessage.username && Math.abs(new Date(msg.timestamp || 0) - new Date(newMessage.timestamp || 0)) < 1000,
        );

        if (messageExists) {
          return prevMessages;
        }

        return [...prevMessages, newMessage];
      });
    });

    // Listen for the active users list from the server
    socket.on("activeUsers", (users) => {
      setActiveUsers(users);
    });

    const historyTimeout = setTimeout(() => {
      setIsLoadingHistory(false);
    }, 2000);

    return () => {
      socket.off("chatHistory");
      socket.off("receiveMessage");
      socket.off("activeUsers");
      clearTimeout(historyTimeout);
    };
  }, [username]);

  const sendMessage = () => {
    if (message.trim() !== "") {
      const newMessage = {
        content: message,
        username,
        timestamp: new Date().toISOString(),
      };

      // Send message to the server
      socket.emit("sendMessage", newMessage);

      setMessage("");
    }
  };

  return (
    <>
      <Header />
      <div className="flex flex-col min-h-screen relative overflow-hidden">
        <img src={BG_IMAGE} alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 flex flex-1 container mx-auto my-8 gap-6 px-4">
          <div className="hidden md:block w-1/4 rounded-3xl overflow-hidden p-6 flex flex-col" style={glassStyle}>
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-1 flex items-center tracking-tight">
                <svg className="w-6 h-6 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                Travelers
              </h2>
              <p className="text-sm font-medium text-gray-500">{activeUsers.length} online now</p>
            </div>

            <ul className="space-y-3 flex-1 overflow-y-auto pr-2" style={{ scrollbarWidth: "thin" }}>
              {activeUsers.map((user, index) => (
                <li key={index} className="p-3 rounded-2xl bg-white/60 border border-white/50 transition-all duration-200 hover:shadow-md hover:bg-white/80 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-extrabold shadow-inner">
                      {user.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800 text-sm">{user}</p>
                      <div className="flex items-center space-x-1.5 mt-0.5 text-xs text-green-600 font-semibold">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span>Online</span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Chat Section ── */}
          <div className="flex flex-col flex-1 rounded-3xl overflow-hidden" style={glassStyle}>
            {/* Chat Header */}
            <div className="bg-white/40 backdrop-blur-md border-b border-white/50 px-8 py-5">
              <h2 className="text-xl font-extrabold text-gray-900 flex items-center tracking-tight">
                <svg className="w-6 h-6 mr-2 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                    clipRule="evenodd"
                  />
                </svg>
                Community Lounge
              </h2>
            </div>

            {/* Messages Area */}
            <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-6 md:p-8" style={{ scrollbarWidth: "thin" }}>
              {chatMessages.length === 0 && !isLoadingHistory ? (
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
                  <h3 className="text-xl font-extrabold text-gray-800 mb-2">No messages yet</h3>
                  <p className="text-gray-600 font-medium">Start the conversation by sending a message!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {chatMessages.map((msg, index) => {
                    const isMe = msg.username === username;
                    return (
                      <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[80%] md:max-w-[70%] p-4 shadow-md ${
                            isMe ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl rounded-tr-sm" : "bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-tl-sm"
                          }`}>
                          <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-1.5 ${isMe ? "text-blue-200" : "text-orange-500"}`}>{msg.username}</div>
                          <p className="font-medium text-sm md:text-base leading-relaxed break-words">{msg.content}</p>
                          <div className={`text-[10px] font-semibold mt-2 text-right ${isMe ? "text-blue-300" : "text-gray-400"}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={chatEndRef} />
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 bg-white/40 backdrop-blur-md border-t border-white/50">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 px-5 py-4 border-2 border-white rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 bg-white/80 font-medium text-gray-800 outline-none shadow-inner"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button
                  className="bg-gradient-to-br from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-extrabold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                  onClick={sendMessage}>
                  <span className="hidden md:inline">Send</span>
                  <svg className="w-5 h-5 translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Chat;
