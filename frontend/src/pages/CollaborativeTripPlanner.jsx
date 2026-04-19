import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";
import Header from "../components/Header";
import Footer from "../components/Footer";

const socket = io("http://localhost:8000");

const BG = "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85";

const glass = {
  background: "rgba(255,255,255,0.62)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.52)",
  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
  borderRadius: "20px",
};

const glassDark = {
  background: "rgba(255,255,255,0.50)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.42)",
  boxShadow: "0 8px 28px rgba(0,0,0,0.10)",
  borderRadius: "16px",
};

const inputStyle = {
  width: "100%",
  padding: "9px 13px",
  borderRadius: "10px",
  border: "1.5px solid rgba(219,234,254,0.80)",
  background: "rgba(255,255,255,0.68)",
  fontSize: "13px",
  outline: "none",
  color: "#1e293b",
  fontFamily: "inherit",
  boxSizing: "border-box",
};

const labelStyle = {
  display: "block",
  fontSize: "10px",
  fontWeight: 800,
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.09em",
  marginBottom: "6px",
};

const focus = (e) => (e.target.style.border = "1.5px solid #3b82f6");
const blur = (e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)");

const budgetIcon = (cat) => {
  if (cat.includes("Flight")) return "✈️";
  if (cat.includes("Food")) return "🍔";
  if (cat.includes("Accommodation")) return "🏨";
  return "🎟️";
};

const CollaborativeTripPlanner = () => {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);
  const [activeTab, setActiveTab] = useState("chat");
  const [chatMessage, setChatMessage] = useState("");
  const [newActivity, setNewActivity] = useState({ day: 1, time: "", activity: "", location: "", cost: "" });
  const [newAccommodation, setNewAccommodation] = useState({ name: "", type: "hotel", location: "", pricePerNight: "" });
  const [generatingItinerary, setGeneratingItinerary] = useState(false);
  const [itineraryDays, setItineraryDays] = useState(3);
  const [itineraryInterests, setItineraryInterests] = useState("");

  const user = JSON.parse(localStorage.getItem("user")) || { _id: "currentUser", name: "You" };

  useEffect(() => {
    if (tripId) {
      fetchTrip();
    }

    socket.on("tripUpdate", (updatedTrip) => {
      if (updatedTrip._id === tripId) {
        setTrip(updatedTrip);
      }
    });

    return () => {
      socket.off("tripUpdate");
    };
  }, [tripId]);

  const fetchTrip = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/collaborative-trip/${tripId}`, {
        headers: { user: JSON.stringify(user) },
      });
      setTrip(response.data);
    } catch (error) {
      console.error("Error fetching trip:", error);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (chatMessage.trim() === "") return;

    try {
      const response = await axios.post(
        "http://localhost:8000/api/collaborative-trip/send-message",
        {
          tripId,
          content: chatMessage,
          messageType: "text",
        },
        {
          headers: { user: JSON.stringify(user) },
        },
      );

      setTrip(response.data);
      socket.emit("tripUpdate", response.data);
      setChatMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const generateAIItinerary = async () => {
    if (!trip) return;
    const destination = `${trip.destination?.city || ""}, ${trip.destination?.country || ""}`;
    if (!destination.trim() || destination === ", ") {
      alert("Please set a destination for this trip before generating an itinerary.");
      return;
    }
    setGeneratingItinerary(true);
    try {
      const response = await axios.post("http://localhost:8001/generate-itinerary", {
        destination,
        duration_days: itineraryDays,
        budget: trip.budget?.total ? `$${trip.budget.total}` : "moderate",
        interests: itineraryInterests,
        group_size: trip.participants?.length || 1,
      });

      const itineraryData = response.data.itinerary;
      const days = Array.isArray(itineraryData) ? itineraryData : [];

      // Auto-add each day's activities to the trip
      for (const dayData of days) {
        for (const act of (dayData.activities || [])) {
          await axios.post(
            "http://localhost:8000/api/collaborative-trip/add-itinerary",
            {
              tripId,
              day: dayData.day,
              activity: {
                time: act.time || "09:00",
                activity: act.activity || act.name || "",
                location: act.location || "",
                cost: parseFloat(act.cost) || 0,
              },
            },
            { headers: { user: JSON.stringify(user) } }
          );
        }
      }

      await fetchTrip();
      alert(`✅ AI generated a ${itineraryDays}-day itinerary for ${destination} and added it to your trip!`);
    } catch (error) {
      console.error("Error generating itinerary:", error);
      alert("Failed to generate itinerary. Make sure the ML service is running on port 8001.");
    } finally {
      setGeneratingItinerary(false);
    }
  };

  const addActivity = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8000/api/collaborative-trip/add-itinerary",
        {
          tripId,
          day: parseInt(newActivity.day),
          activity: {
            time: newActivity.time,
            activity: newActivity.activity,
            location: newActivity.location,
            cost: parseFloat(newActivity.cost) || 0,
          },
        },
        {
          headers: { user: JSON.stringify(user) },
        },
      );

      setTrip(response.data);
      socket.emit("tripUpdate", response.data);
      alert("Activity added successfully!");

      setNewActivity({
        day: 1,
        time: "",
        activity: "",
        location: "",
        cost: "",
      });
    } catch (error) {
      console.error("Error adding activity:", error);
      alert("Failed to add activity");
    }
  };

  const addAccommodation = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8000/api/collaborative-trip/add-accommodation",
        {
          tripId,
          accommodation: {
            name: newAccommodation.name,
            type: newAccommodation.type,
            location: newAccommodation.location,
            pricePerNight: parseFloat(newAccommodation.pricePerNight) || 0,
          },
        },
        {
          headers: { user: JSON.stringify(user) },
        },
      );

      setTrip(response.data);
      socket.emit("tripUpdate", response.data);
      alert("Accommodation added successfully!");

      setNewAccommodation({
        name: "",
        type: "hotel",
        location: "",
        pricePerNight: "",
      });
    } catch (error) {
      console.error("Error adding accommodation:", error);
      alert("Failed to add accommodation");
    }
  };

  const voteOnAccommodation = async (accommodationId, vote) => {
    try {
      const response = await axios.post(
        "http://localhost:8000/api/collaborative-trip/vote",
        {
          tripId,
          itemType: "accommodation",
          itemId: accommodationId,
          vote,
        },
        {
          headers: { user: JSON.stringify(user) },
        },
      );

      setTrip(response.data);
      socket.emit("tripUpdate", response.data);
    } catch (error) {
      console.error("Error voting:", error);
    }
  };

  /* ── Loading ── */
  if (!trip)
    return (
      <>
        <Header />
        <div style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <img src={BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.45)" }} />
          <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: "4px solid rgba(219,234,254,0.5)",
                borderTopColor: "#1d4ed8",
                animation: "spin 0.9s linear infinite",
                margin: "0 auto 16px",
              }}
            />
            <p style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Loading trip details…</p>
          </div>
        </div>
        <Footer />
      </>
    );

  const TABS = [
    { key: "chat", label: "💬 Chat & Planning" },
    { key: "itinerary", label: "📅 Itinerary" },
    { key: "accommodation", label: "🏨 Accommodations" },
    { key: "budget", label: "💰 Budget" },
  ];

  return (
    <>
      <Header />

      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
        {/* ── Background ── */}
        <img src={BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.44)" }} />

        <div style={{ position: "relative", zIndex: 10, paddingBottom: 64 }}>
          {/* ═══ HERO / TRIP HEADER ═══ */}
          <div style={{ padding: "36px 48px 28px" }}>
            <p style={{ fontSize: 11, fontWeight: 800, color: "#fde68a", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>
              📍 {trip.destination?.city}, {trip.destination?.country}
            </p>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div>
                <h1 style={{ fontSize: "clamp(24px,4vw,46px)", fontWeight: 900, color: "#fff", margin: 0, textShadow: "0 2px 12px rgba(0,0,0,0.32)", lineHeight: 1.15 }}>{trip.tripName}</h1>
                <p style={{ fontStyle: "italic", color: "#fde68a", fontSize: 22, fontFamily: "Georgia,serif", margin: "4px 0 8px" }}>Explore the World</p>
                <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 14, fontWeight: 500, maxWidth: 560 }}>{trip.description}</p>
              </div>
              {/* Status + participant count */}
              <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
                <span
                  style={{
                    padding: "8px 20px",
                    borderRadius: 12,
                    fontSize: 11,
                    fontWeight: 900,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    background: "linear-gradient(135deg,#f97316,#fbbf24)",
                    color: "#fff",
                    boxShadow: "0 4px 14px rgba(249,115,22,0.35)",
                  }}>
                  {trip.status}
                </span>
                <span
                  style={{
                    padding: "8px 20px",
                    borderRadius: 12,
                    fontSize: 11,
                    fontWeight: 800,
                    background: "rgba(255,255,255,0.20)",
                    backdropFilter: "blur(10px)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.30)",
                  }}>
                  👥 {trip.participants.length} members
                </span>
              </div>
            </div>
          </div>

          <div style={{ padding: "0 16px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              {/* ═══ TABS ═══ */}
              <div style={{ ...glass, padding: "6px 8px", display: "flex", gap: 4, marginBottom: 20, overflowX: "auto" }}>
                {TABS.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    style={{
                      flex: "1 1 auto",
                      padding: "11px 18px",
                      borderRadius: 13,
                      fontSize: 13,
                      fontWeight: 700,
                      border: "none",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "all 0.18s",
                      ...(activeTab === t.key
                        ? { background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", color: "#fff", boxShadow: "0 4px 14px rgba(29,78,216,0.30)" }
                        : { background: "transparent", color: "#475569" }),
                    }}>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* ═══ MAIN LAYOUT ═══ */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, alignItems: "start" }}>
                {/* ── LEFT: Tab content ── */}
                <div>
                  {/* ══ CHAT TAB ══ */}
                  {activeTab === "chat" && (
                    <div style={{ ...glass, display: "flex", flexDirection: "column", height: 580 }}>
                      <div style={{ padding: "18px 22px", borderBottom: "1px solid rgba(219,234,254,0.60)" }}>
                        <h2 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", margin: 0 }}>💬 Trip Planning Chat</h2>
                        <p style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>Discuss and plan your trip in real-time with your travel buddies</p>
                      </div>

                      {/* Messages */}
                      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
                        {trip.chatMessages.map((msg, i) => {
                          const isMe = msg.sender._id === user._id || msg.sender === user._id;
                          return (
                            <div key={i} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
                              <div
                                style={{
                                  maxWidth: "72%",
                                  padding: "10px 14px",
                                  borderRadius: 16,
                                  borderBottomRightRadius: isMe ? 4 : 16,
                                  borderBottomLeftRadius: isMe ? 16 : 4,
                                  background: isMe ? "linear-gradient(135deg,#1d4ed8,#0ea5e9)" : "rgba(255,255,255,0.78)",
                                  color: isMe ? "#fff" : "#1e293b",
                                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                                  border: isMe ? "none" : "1px solid rgba(219,234,254,0.70)",
                                }}>
                                {!isMe && <p style={{ fontSize: 10, fontWeight: 800, color: "#1d4ed8", marginBottom: 4 }}>{msg.sender.name || "Unknown"}</p>}
                                <p style={{ fontSize: 13, margin: 0, lineHeight: 1.5 }}>{msg.content}</p>
                                <p style={{ fontSize: 10, marginTop: 6, textAlign: "right", color: isMe ? "rgba(255,255,255,0.65)" : "#94a3b8" }}>
                                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Input */}
                      <form onSubmit={sendMessage} style={{ padding: "14px 18px", borderTop: "1px solid rgba(219,234,254,0.60)", display: "flex", gap: 10 }}>
                        <input
                          type="text"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="Share ideas, ask questions…"
                          style={{ ...inputStyle, flex: 1, borderRadius: 50, padding: "10px 18px" }}
                          onFocus={focus}
                          onBlur={blur}
                        />
                        <button
                          type="submit"
                          style={{
                            padding: "10px 22px",
                            borderRadius: 50,
                            border: "none",
                            fontWeight: 800,
                            color: "#fff",
                            fontSize: 13,
                            cursor: "pointer",
                            background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                            boxShadow: "0 4px 12px rgba(29,78,216,0.28)",
                          }}>
                          Send
                        </button>
                      </form>
                    </div>
                  )}

                  {/* ══ ITINERARY TAB ══ */}
                  {activeTab === "itinerary" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {/* ── AI Itinerary Generator ── */}
                      <div style={{ ...glass, padding: "22px 24px", background: "rgba(239,246,255,0.75)" }}>
                        <h3 style={{ fontSize: 13, fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 14px" }}>🤖 Generate with Gemini AI</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "100px 1fr auto", gap: 10, alignItems: "flex-end" }}>
                          <div>
                            <label style={labelStyle}>Days</label>
                            <input
                              type="number" min="1" max="14"
                              value={itineraryDays}
                              onChange={(e) => setItineraryDays(parseInt(e.target.value) || 3)}
                              style={inputStyle}
                              onFocus={focus} onBlur={blur}
                            />
                          </div>
                          <div>
                            <label style={labelStyle}>Interests (optional)</label>
                            <input
                              type="text"
                              placeholder="e.g. food, museums, adventure"
                              value={itineraryInterests}
                              onChange={(e) => setItineraryInterests(e.target.value)}
                              style={inputStyle}
                              onFocus={focus} onBlur={blur}
                            />
                          </div>
                          <button
                            onClick={generateAIItinerary}
                            disabled={generatingItinerary}
                            style={{
                              padding: "9px 22px", borderRadius: 12, border: "none",
                              fontWeight: 800, color: "#fff", fontSize: 13, cursor: generatingItinerary ? "not-allowed" : "pointer",
                              background: generatingItinerary ? "#94a3b8" : "linear-gradient(135deg,#7c3aed,#6366f1)",
                              boxShadow: generatingItinerary ? "none" : "0 4px 12px rgba(124,58,237,0.30)",
                              whiteSpace: "nowrap",
                            }}>
                            {generatingItinerary ? "Generating…" : "✨ Generate"}
                          </button>
                        </div>
                        <p style={{ fontSize: 11, color: "#64748b", marginTop: 8, fontWeight: 500 }}>
                          Destination: <strong>{trip.destination?.city}, {trip.destination?.country}</strong> · Activities will be auto-added to the itinerary
                        </p>
                      </div>

                      {/* Add activity form */}
                      <div style={{ ...glass, padding: "22px 24px" }}>
                        <h3 style={{ fontSize: 13, fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 16px" }}>➕ Add New Activity</h3>
                        <form onSubmit={addActivity}>
                          <div style={{ display: "grid", gridTemplateColumns: "80px 100px 1fr 1fr", gap: 10, marginBottom: 10 }}>
                            <div>
                              <label style={labelStyle}>Day</label>
                              <input
                                type="number"
                                min="1"
                                value={newActivity.day}
                                onChange={(e) => setNewActivity({ ...newActivity, day: e.target.value })}
                                style={inputStyle}
                                required
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <div>
                              <label style={labelStyle}>Time</label>
                              <input
                                type="time"
                                value={newActivity.time}
                                onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })}
                                style={inputStyle}
                                required
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <div>
                              <label style={labelStyle}>Activity</label>
                              <input
                                type="text"
                                placeholder="e.g. Louvre Museum"
                                value={newActivity.activity}
                                onChange={(e) => setNewActivity({ ...newActivity, activity: e.target.value })}
                                style={inputStyle}
                                required
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <div>
                              <label style={labelStyle}>Est. Cost ($)</label>
                              <input
                                type="number"
                                placeholder="0"
                                value={newActivity.cost}
                                onChange={(e) => setNewActivity({ ...newActivity, cost: e.target.value })}
                                style={inputStyle}
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
                            <div style={{ flex: 1 }}>
                              <label style={labelStyle}>Location</label>
                              <input
                                type="text"
                                placeholder="Address or area"
                                value={newActivity.location}
                                onChange={(e) => setNewActivity({ ...newActivity, location: e.target.value })}
                                style={inputStyle}
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <button
                              type="submit"
                              style={{
                                padding: "9px 28px",
                                borderRadius: 12,
                                border: "none",
                                fontWeight: 800,
                                color: "#fff",
                                fontSize: 13,
                                cursor: "pointer",
                                background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                                boxShadow: "0 4px 12px rgba(29,78,216,0.25)",
                                marginBottom: 1,
                              }}>
                              Add
                            </button>
                          </div>
                        </form>
                      </div>

                      {/* Itinerary days */}
                      {trip.itinerary.map((day) => (
                        <div key={day._id} style={{ ...glass, overflow: "hidden" }}>
                          <div style={{ padding: "12px 20px", borderBottom: "1px solid rgba(219,234,254,0.55)", background: "linear-gradient(135deg,rgba(239,246,255,0.70),rgba(219,234,254,0.50))" }}>
                            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#1d4ed8", margin: 0 }}>Day {day.day}</h3>
                          </div>
                          {day.activities.map((act, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "14px 20px",
                                gap: 12,
                                borderBottom: idx < day.activities.length - 1 ? "1px solid rgba(219,234,254,0.45)" : "none",
                              }}>
                              <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
                                  <span style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)", color: "#1d4ed8", fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 8 }}>
                                    {act.time}
                                  </span>
                                  <p style={{ fontSize: 14, fontWeight: 800, color: "#0f172a", margin: 0 }}>{act.activity}</p>
                                </div>
                                <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#64748b", fontWeight: 600 }}>
                                  {act.location && <span>📍 {act.location}</span>}
                                  {act.cost > 0 && <span style={{ color: "#059669" }}>💰 ${act.cost}</span>}
                                </div>
                              </div>
                              <span
                                style={{
                                  fontSize: 11,
                                  fontWeight: 700,
                                  color: "#94a3b8",
                                  background: "rgba(255,255,255,0.70)",
                                  border: "1px solid rgba(219,234,254,0.70)",
                                  padding: "4px 12px",
                                  borderRadius: 20,
                                  flexShrink: 0,
                                }}>
                                {act.votes?.length || 0} interested
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}

                      {trip.itinerary.length === 0 && (
                        <div style={{ ...glass, padding: 48, textAlign: "center" }}>
                          <p style={{ fontSize: 32, marginBottom: 8 }}>🗺️</p>
                          <p style={{ color: "#64748b", fontWeight: 600, fontSize: 14 }}>No activities added yet. Start planning your days!</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ══ ACCOMMODATIONS TAB ══ */}
                  {activeTab === "accommodation" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {/* Add accommodation form */}
                      <div style={{ ...glass, padding: "22px 24px" }}>
                        <h3 style={{ fontSize: 13, fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 16px" }}>🏨 Suggest an Accommodation</h3>
                        <form onSubmit={addAccommodation}>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 140px", gap: 12, marginBottom: 12 }}>
                            <div>
                              <label style={labelStyle}>Name</label>
                              <input
                                type="text"
                                placeholder="e.g. Hilton City Center"
                                value={newAccommodation.name}
                                onChange={(e) => setNewAccommodation({ ...newAccommodation, name: e.target.value })}
                                style={inputStyle}
                                required
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <div>
                              <label style={labelStyle}>Type</label>
                              <div style={{ position: "relative" }}>
                                <select
                                  value={newAccommodation.type}
                                  onChange={(e) => setNewAccommodation({ ...newAccommodation, type: e.target.value })}
                                  style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", paddingRight: 32, cursor: "pointer", fontWeight: 600 }}
                                  onFocus={focus}
                                  onBlur={blur}>
                                  <option value="hotel">Hotel</option>
                                  <option value="hostel">Hostel</option>
                                  <option value="airbnb">Airbnb</option>
                                  <option value="resort">Resort</option>
                                </select>
                                <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", fontSize: 10, color: "#64748b", pointerEvents: "none" }}>▼</span>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 140px 110px", gap: 12, alignItems: "flex-end" }}>
                            <div>
                              <label style={labelStyle}>Location</label>
                              <input
                                type="text"
                                placeholder="Neighborhood or address"
                                value={newAccommodation.location}
                                onChange={(e) => setNewAccommodation({ ...newAccommodation, location: e.target.value })}
                                style={inputStyle}
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <div>
                              <label style={labelStyle}>Price / Night ($)</label>
                              <input
                                type="number"
                                placeholder="0"
                                value={newAccommodation.pricePerNight}
                                onChange={(e) => setNewAccommodation({ ...newAccommodation, pricePerNight: e.target.value })}
                                style={inputStyle}
                                onFocus={focus}
                                onBlur={blur}
                              />
                            </div>
                            <button
                              type="submit"
                              style={{
                                padding: "9px 0",
                                borderRadius: 12,
                                border: "none",
                                width: "100%",
                                fontWeight: 800,
                                color: "#fff",
                                fontSize: 13,
                                cursor: "pointer",
                                background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                                boxShadow: "0 4px 12px rgba(29,78,216,0.25)",
                              }}>
                              Add
                            </button>
                          </div>
                        </form>
                      </div>

                      {/* Accommodation cards */}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
                        {trip.accommodations.map((acc) => {
                          const ups = acc.votes?.filter((v) => v.vote === "up").length || 0;
                          const downs = acc.votes?.filter((v) => v.vote === "down").length || 0;
                          return (
                            <div key={acc._id} style={{ ...glass, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", margin: 0, flex: 1, paddingRight: 10, lineHeight: 1.3 }}>{acc.name}</h3>
                                <span
                                  style={{
                                    fontSize: 10,
                                    fontWeight: 800,
                                    padding: "3px 10px",
                                    borderRadius: 20,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.06em",
                                    flexShrink: 0,
                                    background: acc.status === "selected" ? "#dcfce7" : "rgba(241,245,249,0.80)",
                                    color: acc.status === "selected" ? "#16a34a" : "#64748b",
                                    border: acc.status === "selected" ? "1px solid #bbf7d0" : "1px solid rgba(219,234,254,0.70)",
                                  }}>
                                  {acc.status}
                                </span>
                              </div>
                              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                                <span
                                  style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: "#475569",
                                    background: "rgba(241,245,249,0.70)",
                                    border: "1px solid rgba(219,234,254,0.60)",
                                    padding: "2px 10px",
                                    borderRadius: 8,
                                    display: "inline-block",
                                    width: "fit-content",
                                    textTransform: "capitalize",
                                  }}>
                                  {acc.type}
                                </span>
                                <p style={{ fontSize: 12, color: "#64748b", fontWeight: 600, margin: 0 }}>📍 {acc.location || "Location not provided"}</p>
                                <p style={{ fontSize: 18, fontWeight: 900, color: "#059669", margin: 0 }}>
                                  ${acc.pricePerNight} <span style={{ fontSize: 11, fontWeight: 500, color: "#94a3b8" }}>/night</span>
                                </p>
                              </div>
                              {/* Voting */}
                              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(219,234,254,0.55)", paddingTop: 12 }}>
                                <span style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em" }}>Group Vote</span>
                                <div style={{ display: "flex", gap: 8 }}>
                                  <button
                                    onClick={() => voteOnAccommodation(acc._id, "down")}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 4,
                                      padding: "6px 14px",
                                      borderRadius: 20,
                                      border: "1.5px solid #fecaca",
                                      background: "#fff5f5",
                                      cursor: "pointer",
                                      fontWeight: 800,
                                      fontSize: 12,
                                      color: "#dc2626",
                                    }}>
                                    👎 {downs}
                                  </button>
                                  <button
                                    onClick={() => voteOnAccommodation(acc._id, "up")}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 4,
                                      padding: "6px 14px",
                                      borderRadius: 20,
                                      border: "1.5px solid #bbf7d0",
                                      background: "#f0fdf4",
                                      cursor: "pointer",
                                      fontWeight: 800,
                                      fontSize: 12,
                                      color: "#16a34a",
                                    }}>
                                    👍 {ups}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        {trip.accommodations.length === 0 && (
                          <div style={{ gridColumn: "1/-1", ...glass, padding: 48, textAlign: "center" }}>
                            <p style={{ fontSize: 32, marginBottom: 8 }}>🏨</p>
                            <p style={{ color: "#64748b", fontWeight: 600, fontSize: 14 }}>No accommodations suggested yet.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* ══ BUDGET TAB ══ */}
                  {activeTab === "budget" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {/* Total + Per Person */}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <div style={{ ...glass, padding: "28px", textAlign: "center" }}>
                          <p style={{ fontSize: 11, fontWeight: 800, color: "#1d4ed8", textTransform: "uppercase", letterSpacing: "0.10em", marginBottom: 8 }}>Total Budget</p>
                          <p style={{ fontSize: 42, fontWeight: 900, color: "#1d4ed8", margin: 0, lineHeight: 1 }}>${trip.budget?.total || 0}</p>
                        </div>
                        <div style={{ ...glass, padding: "28px", textAlign: "center" }}>
                          <p style={{ fontSize: 11, fontWeight: 800, color: "#0ea5e9", textTransform: "uppercase", letterSpacing: "0.10em", marginBottom: 8 }}>Per Person</p>
                          <p style={{ fontSize: 42, fontWeight: 900, color: "#0ea5e9", margin: 0, lineHeight: 1 }}>${trip.budget?.perPerson || 0}</p>
                        </div>
                      </div>

                      {/* Breakdown */}
                      <div style={{ ...glass, padding: "22px 24px" }}>
                        <h3
                          style={{
                            fontSize: 13,
                            fontWeight: 800,
                            color: "#1e293b",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            margin: "0 0 16px",
                            paddingBottom: 12,
                            borderBottom: "1px solid rgba(219,234,254,0.55)",
                          }}>
                          Estimated Breakdown
                        </h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                          {trip.budget?.breakdown?.map((item, i) => (
                            <div
                              key={i}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "14px 16px",
                                borderRadius: 14,
                                background: "rgba(255,255,255,0.70)",
                                border: "1px solid rgba(219,234,254,0.65)",
                                gap: 12,
                              }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                                <span style={{ fontSize: 24, flexShrink: 0 }}>{budgetIcon(item.category)}</span>
                                <div>
                                  <p style={{ fontSize: 14, fontWeight: 800, color: "#0f172a", margin: 0 }}>{item.category}</p>
                                  <p style={{ fontSize: 11, color: "#94a3b8", margin: 0, fontWeight: 500 }}>{item.notes}</p>
                                </div>
                              </div>
                              <p style={{ fontSize: 18, fontWeight: 900, color: "#1d4ed8", margin: 0, flexShrink: 0 }}>${item.amount}</p>
                            </div>
                          ))}
                          {(!trip.budget?.breakdown || trip.budget.breakdown.length === 0) && (
                            <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 14, padding: "24px 0" }}>No budget breakdown added yet.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── RIGHT SIDEBAR: Trip Members ── */}
                <div style={{ position: "sticky", top: 16 }}>
                  <div style={{ ...glass, padding: "22px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                      <h3 style={{ fontSize: 14, fontWeight: 800, color: "#0f172a", margin: 0 }}>Trip Members</h3>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          color: "#1d4ed8",
                          background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                          border: "1px solid #bfdbfe",
                          padding: "3px 10px",
                          borderRadius: 20,
                        }}>
                        {trip.participants.length}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {trip.participants.map((p) => (
                        <div
                          key={p._id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "8px 10px",
                            borderRadius: 14,
                            background: "rgba(255,255,255,0.55)",
                            border: "1px solid rgba(219,234,254,0.55)",
                          }}>
                          <div style={{ position: "relative", flexShrink: 0 }}>
                            <img
                              src={p.user.profile?.profilePicture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"}
                              alt={p.user.name}
                              style={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(255,255,255,0.80)", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}
                            />
                            {p.role === "admin" && (
                              <div
                                style={{
                                  position: "absolute",
                                  bottom: -2,
                                  right: -2,
                                  width: 18,
                                  height: 18,
                                  borderRadius: "50%",
                                  background: "linear-gradient(135deg,#f97316,#fbbf24)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: 9,
                                  border: "1.5px solid #fff",
                                }}>
                                ★
                              </div>
                            )}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {p.user.name} {p.user._id === user._id ? "(You)" : ""}
                            </p>
                            <p style={{ fontSize: 11, color: "#64748b", fontWeight: 600, margin: 0, textTransform: "capitalize" }}>{p.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      style={{
                        width: "100%",
                        marginTop: 14,
                        padding: "10px 0",
                        borderRadius: 14,
                        border: "1.5px dashed rgba(147,197,253,0.70)",
                        fontWeight: 700,
                        fontSize: 13,
                        color: "#1d4ed8",
                        background: "transparent",
                        cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,246,255,0.70)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      + Invite Friends
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default CollaborativeTripPlanner;
