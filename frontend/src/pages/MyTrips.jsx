import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiMapPin, FiCalendar, FiUsers, FiDollarSign, FiX } from "react-icons/fi";
import Layout from "../components/Layout";

const glass = {
  background: "rgba(255,255,255,0.60)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.52)",
  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
  borderRadius: "24px",
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1.5px solid rgba(219,234,254,0.80)",
  background: "rgba(255,255,255,0.68)",
  fontSize: "14px",
  outline: "none",
  color: "#1e293b",
  fontFamily: "inherit",
  boxSizing: "border-box",
};

const labelStyle = {
  display: "block",
  fontSize: "11px",
  fontWeight: 800,
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.09em",
  marginBottom: "8px",
};

const statusConfig = (status) => {
  switch (status) {
    case "planning":
      return { bg: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", label: "Planning" };
    case "confirmed":
      return { bg: "linear-gradient(135deg,#f97316,#fbbf24)", label: "Confirmed" };
    case "ongoing":
      return { bg: "linear-gradient(135deg,#059669,#34d399)", label: "Ongoing" };
    case "completed":
      return { bg: "linear-gradient(135deg,#64748b,#94a3b8)", label: "Completed" };
    default:
      return { bg: "linear-gradient(135deg,#64748b,#94a3b8)", label: status };
  }
};

const tripImages = [
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
  "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80",
];

const BG = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=85";

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    tripName: "",
    description: "",
    destination: { country: "", city: "" },
    dates: { startDate: "", endDate: "" },
    budget: { total: "", perPerson: "" },
  });

  const user = JSON.parse(localStorage.getItem("user")) || { _id: "currentUser" };
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyTrips();
  }, []);

  const fetchMyTrips = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/collaborative-trip/my-trips", {
        headers: { user: JSON.stringify(user) },
      });
      setTrips(response.data);
    } catch (error) {
      console.error("Error fetching trips:", error);
    }
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();

    setShowCreateForm(false);

    try {
      const response = await axios.post("http://localhost:8000/api/collaborative-trip/create", formData, {
        headers: { user: JSON.stringify(user) },
      });

      setTimeout(() => {
        alert("Trip created successfully!");
        setFormData({
          tripName: "",
          description: "",
          destination: { country: "", city: "" },
          dates: { startDate: "", endDate: "" },
          budget: { total: "", perPerson: "" },
        });
        navigate(`/collaborative-trip/${response.data._id}`);
      }, 400);
    } catch (error) {
      console.error("Error creating trip:", error);
      setTimeout(() => {
        alert("Failed to create trip");
      }, 400);
    }
  };

  const focus = (e) => (e.target.style.border = "1.5px solid #3b82f6");
  const blur = (e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)");

  const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");

  return (
    <Layout>
      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
        {/* ── Background ── */}
        <img src={BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.40)" }} />

        <div style={{ position: "relative", zIndex: 10, paddingBottom: "64px" }}>
          {/* ═══ HERO ═══ */}
          <div style={{ padding: "40px 48px 32px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <h1
                style={{
                  fontSize: "clamp(22px,3.5vw,44px)",
                  fontWeight: 900,
                  color: "#fff",
                  lineHeight: 1.15,
                  margin: 0,
                  textTransform: "uppercase",
                  textShadow: "0 2px 12px rgba(0,0,0,0.30)",
                  letterSpacing: "0.01em",
                }}>
                MY COLLABORATIVE TRIPS
              </h1>

              <p style={{ color: "rgba(255,255,255,0.68)", fontSize: "14px", fontWeight: 500 }}>Plan amazing adventures together with friends and travel buddies.</p>
            </div>

            {/* Create Trip button */}
            <div style={{ flexShrink: 0 }}>
              {showCreateForm ? (
                <button
                  onClick={() => setShowCreateForm(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "14px 28px",
                    borderRadius: "16px",
                    fontWeight: 700,
                    color: "#fff",
                    fontSize: "14px",
                    background: "rgba(100,116,139,0.55)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.28)",
                    cursor: "pointer",
                  }}>
                  <FiX style={{ width: 16, height: 16 }} /> Cancel
                </button>
              ) : (
                <button
                  onClick={() => setShowCreateForm(true)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "16px 32px",
                    borderRadius: "16px",
                    fontWeight: 900,
                    color: "#fff",
                    fontSize: "13px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                    boxShadow: "0 0 0 3px rgba(29,78,216,0.28), 0 8px 24px rgba(29,78,216,0.40)",
                    border: "2px solid rgba(147,197,253,0.38)",
                    cursor: "pointer",
                  }}>
                  <FiPlus style={{ width: 16, height: 16 }} /> CREATE NEW TRIP
                </button>
              )}
            </div>
          </div>

          <div style={{ padding: "0 16px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* ── CREATE FORM  ── */}
              <div
                style={{
                  overflow: "hidden",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  maxHeight: showCreateForm ? "1000px" : "0",
                  opacity: showCreateForm ? 1 : 0,
                  transform: showCreateForm ? "translateY(0)" : "translateY(-20px)",
                  marginBottom: showCreateForm ? "10px" : "-20px",
                }}>
                <form onSubmit={handleCreateTrip}>
                  <div style={{ ...glass, padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                    <h2 style={{ fontSize: "13px", fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.09em", margin: 0 }}>✈️ CREATE COLLABORATIVE TRIP</h2>

                    {/* Trip Name */}
                    <div>
                      <label style={labelStyle}>TRIP NAME:</label>
                      <input
                        type="text"
                        value={formData.tripName}
                        onChange={(e) => setFormData({ ...formData, tripName: e.target.value })}
                        placeholder="e.g., Summer Europe Adventure"
                        style={inputStyle}
                        required
                        onFocus={focus}
                        onBlur={blur}
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label style={labelStyle}>DESCRIPTION:</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        placeholder="Brief description of the trip..."
                        style={{ ...inputStyle, resize: "vertical" }}
                        onFocus={focus}
                        onBlur={blur}
                      />
                    </div>

                    {/* Country + City */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "14px" }}>
                      <div>
                        <label style={labelStyle}>COUNTRY:</label>
                        <input
                          type="text"
                          value={formData.destination.country}
                          onChange={(e) => setFormData({ ...formData, destination: { ...formData.destination, country: e.target.value } })}
                          placeholder="e.g., France"
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>CITY:</label>
                        <input
                          type="text"
                          value={formData.destination.city}
                          onChange={(e) => setFormData({ ...formData, destination: { ...formData.destination, city: e.target.value } })}
                          placeholder="e.g., Paris"
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                    </div>

                    {/* Start + End Date */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "14px" }}>
                      <div>
                        <label style={labelStyle}>START DATE:</label>
                        <input
                          type="date"
                          value={formData.dates.startDate}
                          onChange={(e) => setFormData({ ...formData, dates: { ...formData.dates, startDate: e.target.value } })}
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>END DATE:</label>
                        <input
                          type="date"
                          value={formData.dates.endDate}
                          onChange={(e) => setFormData({ ...formData, dates: { ...formData.dates, endDate: e.target.value } })}
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                    </div>

                    {/* Total Budget + Per Person */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "14px" }}>
                      <div>
                        <label style={labelStyle}>TOTAL BUDGET ($):</label>
                        <input
                          type="number"
                          value={formData.budget.total}
                          onChange={(e) => setFormData({ ...formData, budget: { ...formData.budget, total: e.target.value } })}
                          placeholder="e.g., 5000"
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>BUDGET PER PERSON ($):</label>
                        <input
                          type="number"
                          value={formData.budget.perPerson}
                          onChange={(e) => setFormData({ ...formData, budget: { ...formData.budget, perPerson: e.target.value } })}
                          placeholder="e.g., 1000"
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      style={{
                        width: "100%",
                        padding: "14px",
                        borderRadius: "16px",
                        border: "none",
                        fontWeight: 800,
                        color: "#fff",
                        fontSize: "13px",
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                        boxShadow: "0 6px 20px rgba(29,78,216,0.28)",
                        cursor: "pointer",
                      }}>
                      CREATE TRIP
                    </button>
                  </div>
                </form>
              </div>

              {/* ── TRIPS GRID ── */}
              {trips.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" }}>
                  {trips.map((trip, index) => {
                    const st = statusConfig(trip.status);
                    return (
                      <div
                        key={trip._id}
                        onClick={() => navigate(`/collaborative-trip/${trip._id}`)}
                        style={{
                          ...glass,
                          cursor: "pointer",
                          overflow: "hidden",
                          transition: "transform 0.20s, box-shadow 0.20s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "translateY(-4px) scale(1.01)";
                          e.currentTarget.style.boxShadow = "0 24px 56px rgba(29,78,216,0.18)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "translateY(0) scale(1)";
                          e.currentTarget.style.boxShadow = glass.boxShadow;
                        }}>
                        {/* ── Card image ── */}
                        <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                          <img
                            src={tripImages[index % tripImages.length]}
                            alt={trip.tripName}
                            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                            onMouseEnter={(e) => (e.target.style.transform = "scale(1.08)")}
                            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                          />
                          {/* Dark gradient */}
                          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.72) 0%,rgba(0,0,0,0.10) 55%,transparent 100%)" }} />

                          {/* Status badge */}
                          <span
                            style={{
                              position: "absolute",
                              top: "12px",
                              right: "12px",
                              background: st.bg,
                              color: "#fff",
                              fontSize: "11px",
                              fontWeight: 800,
                              padding: "4px 12px",
                              borderRadius: "20px",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.22)",
                            }}>
                            {st.label}
                          </span>

                          {/* Trip name + location over image */}
                          <div style={{ position: "absolute", bottom: "12px", left: "14px", right: "14px" }}>
                            <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#fff", margin: "0 0 3px", lineHeight: 1.2, textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}>{trip.tripName}</h3>
                            <p style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "rgba(255,255,255,0.82)", fontWeight: 600, margin: 0 }}>
                              <FiMapPin style={{ width: 12, height: 12 }} />
                              {trip.destination?.city}, {trip.destination?.country}
                            </p>
                          </div>
                        </div>

                        {/* ── Card body ── */}
                        <div style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", gap: "12px" }}>
                          {/* Description */}
                          <p
                            style={{
                              color: "#4b5563",
                              fontSize: "13px",
                              lineHeight: 1.55,
                              margin: 0,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}>
                            {trip.description || "No description provided"}
                          </p>

                          {/* Meta pills row */}
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            {trip.dates?.startDate && (
                              <div style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "12px", color: "#64748b", fontWeight: 600 }}>
                                <FiCalendar style={{ width: 13, height: 13, color: "#1d4ed8", flexShrink: 0 }} />
                                {fmtDate(trip.dates.startDate)} — {fmtDate(trip.dates.endDate)}
                              </div>
                            )}
                            <div style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "12px", color: "#64748b", fontWeight: 600 }}>
                              <FiUsers style={{ width: 13, height: 13, color: "#1d4ed8", flexShrink: 0 }} />
                              {trip.participants?.length || 1} participants
                            </div>
                            {trip.budget?.total && (
                              <div style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "12px", color: "#64748b", fontWeight: 600 }}>
                                <FiDollarSign style={{ width: 13, height: 13, color: "#1d4ed8", flexShrink: 0 }} />${trip.budget.total} total budget
                              </div>
                            )}
                          </div>

                          {/* View Details button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/collaborative-trip/${trip._id}`);
                            }}
                            style={{
                              width: "100%",
                              padding: "10px",
                              borderRadius: "12px",
                              border: "none",
                              fontWeight: 700,
                              fontSize: "13px",
                              background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                              color: "#1d4ed8",
                              cursor: "pointer",
                              transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "linear-gradient(135deg,#1d4ed8,#0ea5e9)";
                              e.currentTarget.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "linear-gradient(135deg,#eff6ff,#dbeafe)";
                              e.currentTarget.style.color = "#1d4ed8";
                            }}>
                            View Details →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── Empty state ── */}
              {trips.length === 0 && !showCreateForm && (
                <div style={{ ...glass, padding: "64px 32px", textAlign: "center", maxWidth: "520px", margin: "0 auto" }}>
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "24px",
                      background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px",
                    }}>
                    <FiMapPin style={{ width: 36, height: 36, color: "#1d4ed8" }} />
                  </div>
                  <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>No Trips Yet</h3>
                  <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "24px" }}>Start planning your next adventure with friends!</p>
                  <button
                    onClick={() => setShowCreateForm(true)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "14px 28px",
                      borderRadius: "16px",
                      border: "none",
                      fontWeight: 800,
                      color: "#fff",
                      fontSize: "13px",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                      boxShadow: "0 6px 20px rgba(29,78,216,0.28)",
                      cursor: "pointer",
                    }}>
                    <FiPlus style={{ width: 16, height: 16 }} /> CREATE YOUR FIRST TRIP
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MyTrips;
