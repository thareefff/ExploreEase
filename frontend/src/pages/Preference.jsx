import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import {
  FaPlus,
  FaSpinner,
  FaMapMarkerAlt,
  FaUsers,
  FaRupeeSign,
  FaHotel,
  FaRoad,
} from "react-icons/fa";
import { FaCcVisa } from "react-icons/fa6";
import { GiDuration } from "react-icons/gi";


const BG = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=85";

const glass = {
  background: "rgba(255,255,255,0.62)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.52)",
  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
  borderRadius: "20px",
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

const prefIcons = {
  Beaches: "🏖️", Waterfalls: "💧", Mountains: "🏔️",
  Temples: "🛕", Forests: "🌲", "Historical Sites": "🏛️",
  Deserts: "🏜️", "Wildlife Safaris": "🦁",
};

const travelOptions = [
  "Beaches", "Waterfalls", "Mountains", "Temples",
  "Forests", "Historical Sites", "Deserts", "Wildlife Safaris",
];

const onFocus = (e) => (e.target.style.border = "1.5px solid #3b82f6");
const onBlur  = (e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)");

const Preference = () => {
  const user   = JSON.parse(localStorage.getItem("user")) || { _id: "currentUser" };
  const userId = user?._id;

  const [isModalOpen, setModalOpen] = useState(false);
  const [formData, setFormData]     = useState({ groupSize: "", budget: "", startingLocation: "", travelPreferences: [], userId });
  const [isLoading, setLoading]     = useState(false);
  const [loading, setisLoading]     = useState(false);
  const [trips, setTrips]           = useState([]);
  const [mlResponse, setMlResponse] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (option) => {
    setFormData((prev) => {
      const isSelected = prev.travelPreferences.includes(option);
      return {
        ...prev,
        travelPreferences: isSelected
          ? prev.travelPreferences.filter((item) => item !== option)
          : [...prev.travelPreferences, option],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:8000/trip/addTrip", formData);
      alert("Preferences saved successfully!");
      setFormData({
        groupSize: "",
        budget: "",
        startingLocation: "",
        travelPreferences: [],
        userId,
      });
      setModalOpen(false);
      getUser();
    } catch (error) {
      console.error("Error submitting preferences:", error);
      alert("Failed to save preferences. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (trip) => {
    try {
      setLoading(true);

      const requestData = {
        budget: trip.budget.toString(),
        starting_location: trip.startingLocation,
        group_size: trip.groupSize,
        preference_type: trip.travelPreferences.join(", "),
      };

      const response = await axios.post(
        "http://localhost:8001/recommend_travel",
        requestData
      );

      let jsonResponse;
      try {
        // Try direct parse first
        jsonResponse = JSON.parse(response.data.recommendation);
      } catch {
        // Fallback: extract JSON array from raw string
        const match = response.data.recommendation.match(/\[[\s\S]*\]/);
        if (match) {
          jsonResponse = JSON.parse(match[0]);
        } else {
          throw new Error("Could not parse ML response as JSON");
        }
      }
      console.log("Parsed Response:", jsonResponse);
      setMlResponse(Array.isArray(jsonResponse) ? jsonResponse : [jsonResponse]);
    } catch (error) {
      console.error("Error fetching ML response:", error);
      alert("Failed to fetch details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveTrip = async (tripId) => {
    console.log(tripId);
    try {
      setisLoading(true);
      await axios.post("http://localhost:8000/trip/removeTrip", {
        tripId,
        userId,
      });
      setMlResponse(null); 
      getUser();
    } catch (error) {
      console.log(error);
    } finally {
      setisLoading(false);
    }
  };

  const getUser = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:8000/user/singleUser",
        {
          id: userId,
        }
      );
      setTrips(data?.trips || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <>
      <Header />

      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>

        {/* ── Background ── */}
        <img src={BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.42)" }} />

        <div style={{ position: "relative", zIndex: 10, paddingBottom: 64 }}>

          {/* ═══ HERO ═══ */}
          <div style={{ padding: "40px 48px 32px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
            <div>
              <h1 style={{
                fontSize: "clamp(22px,3.5vw,44px)", fontWeight: 900, color: "#fff",
                lineHeight: 1.15, margin: 0, textTransform: "uppercase",
                textShadow: "0 2px 12px rgba(0,0,0,0.30)", letterSpacing: "0.01em",
              }}>
                MY TRAVEL PREFERENCES
              </h1>
            
              <p style={{ color: "rgba(255,255,255,0.68)", fontSize: 14, fontWeight: 500 }}>
                Save your preferences and discover personalised travel destinations.
              </p>
            </div>

            {/* Add Trip button */}
            <button
              onClick={() => setModalOpen(true)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "16px 32px", borderRadius: 16,
                fontWeight: 900, color: "#fff", fontSize: 13,
                textTransform: "uppercase", letterSpacing: "0.08em",
                background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                boxShadow: "0 0 0 3px rgba(29,78,216,0.28), 0 8px 24px rgba(29,78,216,0.40)",
                border: "2px solid rgba(147,197,253,0.38)",
                cursor: "pointer", flexShrink: 0,
              }}
            >
              <FaPlus style={{ fontSize: 13 }} /> ADD TRIP
            </button>
          </div>

          <div style={{ padding: "0 16px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>

              {/* ═══ PREFERENCE CARDS ═══ */}
              {trips.length > 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 18 }}>
                  {trips.map((trip) => (
                    <div key={trip._id}
                      style={{ ...glass, padding: 22, display: "flex", flexDirection: "column", gap: 14, transition: "transform 0.18s, box-shadow 0.18s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 48px rgba(29,78,216,0.18)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = glass.boxShadow; }}
                    >
                      {/* Location */}
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg,#eff6ff,#dbeafe)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <FaMapMarkerAlt style={{ color: "#1d4ed8", fontSize: 16 }} />
                        </div>
                        <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", margin: 0 }}>{trip.startingLocation}</h3>
                      </div>

                      {/* Group size + Budget */}
                      <div style={{ display: "flex", gap: 10 }}>
                        <div style={{ flex: 1, background: "rgba(239,246,255,0.70)", border: "1px solid rgba(219,234,254,0.70)", borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                          <FaUsers style={{ color: "#1d4ed8", flexShrink: 0 }} />
                          <div>
                            <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>Group Size</p>
                            <p style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", margin: 0 }}>{trip.groupSize}</p>
                          </div>
                        </div>
                        <div style={{ flex: 1, background: "rgba(240,253,244,0.70)", border: "1px solid rgba(187,247,208,0.70)", borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                          <FaRupeeSign style={{ color: "#16a34a", flexShrink: 0 }} />
                          <div>
                            <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>Budget</p>
                            <p style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", margin: 0 }}>₹{trip.budget}</p>
                          </div>
                        </div>
                      </div>

                      {/* Preferences */}
                      <div>
                        <p style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 8 }}>Preferences</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {trip.travelPreferences.map((pref, i) => (
                            <span key={i} style={{ fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20, background: "linear-gradient(135deg,#eff6ff,#dbeafe)", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
                              {prefIcons[pref] || "✦"} {pref}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Buttons */}
                      <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
                        <button onClick={() => handleViewDetails(trip)}
                          style={{
                            flex: 1, padding: "10px 0", borderRadius: 12, border: "none",
                            fontWeight: 800, color: "#fff", fontSize: 13, cursor: "pointer",
                            background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                            boxShadow: "0 4px 12px rgba(29,78,216,0.25)",
                            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                          }}
                        >
                          {isLoading
                            ? <FaSpinner style={{ animation: "spin 0.8s linear infinite" }} />
                            : "View Details"
                          }
                        </button>
                        <button onClick={() => handleRemoveTrip(trip?._id)}
                          style={{
                            padding: "10px 16px", borderRadius: 12, cursor: "pointer",
                            background: "rgba(254,242,242,0.80)", color: "#dc2626",
                            border: "1.5px solid rgba(254,202,202,0.80)",
                            fontWeight: 800, fontSize: 12,
                            display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                          }}
                        >
                          {loading
                            ? <FaSpinner style={{ animation: "spin 0.8s linear infinite" }} />
                            : "✕ Remove"
                          }
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Empty state */
                <div style={{ ...glass, padding: "56px 32px", textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
                  <p style={{ fontSize: 42, marginBottom: 12 }}>🗺️</p>
                  <p style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginBottom: 6 }}>No Preferences Yet</p>
                  <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24, lineHeight: 1.6 }}>Add your travel preferences to get personalised recommendations!</p>
                  <button onClick={() => setModalOpen(true)}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 8,
                      padding: "13px 28px", borderRadius: 14, border: "none",
                      fontWeight: 800, color: "#fff", fontSize: 13,
                      background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                      boxShadow: "0 6px 20px rgba(29,78,216,0.28)", cursor: "pointer",
                    }}
                  >
                    <FaPlus /> Add Your First Trip
                  </button>
                </div>
              )}

              {/* ═══ ML RECOMMENDATIONS ═══ */}
              {mlResponse && (
                <div>
                  <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <h2 style={{ fontSize: "clamp(20px,3vw,34px)", fontWeight: 900, color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.30)", margin: "0 0 6px" }}>
                      ✨ Recommended Travel Destinations
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, fontWeight: 500 }}>
                      Personalised suggestions based on your preferences
                    </p>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 20 }}>
                    {mlResponse.map((destination, idx) => (
                      <div key={`${destination.recommended_destinations.name}-${idx}`}
                        style={{ ...glass, overflow: "hidden", display: "flex", flexDirection: "column" }}
                      >
                        {/* Card header */}
                        <div style={{ background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", padding: "18px 22px", display: "flex", alignItems: "center", gap: 10 }}>
                          <FaMapMarkerAlt style={{ color: "#fff", fontSize: 18, flexShrink: 0 }} />
                          <h3 style={{ fontSize: 17, fontWeight: 900, color: "#fff", margin: 0 }}>
                            {destination.recommended_destinations.name}
                          </h3>
                        </div>

                        <div style={{ padding: "18px 22px", display: "flex", flexDirection: "column", gap: 16 }}>

                          {/* Description */}
                          <p style={{ fontSize: 13, color: "#4b5563", lineHeight: 1.65, margin: 0 }}>
                            {destination.recommended_destinations.description}
                          </p>

                          {/* Highlights */}
                          <div>
                            <p style={labelStyle}>✨ Highlights</p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                              {destination.recommended_destinations.highlights.map((h, i) => (
                                <span key={i} style={{ fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20, background: "linear-gradient(135deg,#eff6ff,#dbeafe)", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
                                  {h}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Best Time to Visit */}
                          <div style={{ background: "rgba(254,243,199,0.58)", border: "1px solid rgba(253,230,138,0.65)", borderRadius: 14, padding: "14px 16px" }}>
                            <p style={{ ...labelStyle, color: "#b45309", marginBottom: 10 }}>📅 Best Time to Visit</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "#475569", fontWeight: 600 }}>
                              <p style={{ margin: 0 }}>🟢 <strong>Peak:</strong> {destination.best_time_to_visit.peak_season}</p>
                              <p style={{ margin: 0 }}>🟡 <strong>Off-Peak:</strong> {destination.best_time_to_visit.off_peak_season}</p>
                              <p style={{ margin: 0 }}>📆 <strong>Best Months:</strong> {destination.best_time_to_visit.recommended_months.join(", ")}</p>
                              <p style={{ margin: 0 }}>🌤️ <strong>Weather:</strong> {destination.best_time_to_visit.weather}</p>
                            </div>
                          </div>

                          {/* Estimated Costs */}
                          <div>
                            <p style={labelStyle}>💰 Estimated Costs</p>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                              {[
                                { label: "Flights",       val: destination.estimated_costs.flights },
                                { label: "Accommodation", val: destination.estimated_costs.accommodation },
                                { label: "Daily Expenses",val: destination.estimated_costs.daily_expenses },
                                { label: "Total Cost",    val: destination.estimated_costs.total_cost, highlight: true },
                              ].map((item) => (
                                <div key={item.label} style={{
                                  background: item.highlight ? "linear-gradient(135deg,#eff6ff,#dbeafe)" : "rgba(255,255,255,0.65)",
                                  border: item.highlight ? "1px solid #bfdbfe" : "1px solid rgba(219,234,254,0.65)",
                                  borderRadius: 12, padding: "10px 12px",
                                }}>
                                  <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", margin: "0 0 4px" }}>{item.label}</p>
                                  <p style={{ fontSize: 15, fontWeight: 900, color: item.highlight ? "#1d4ed8" : "#059669", margin: 0, display: "flex", alignItems: "center", gap: 2 }}>
                                    <FaRupeeSign style={{ fontSize: 11 }} />{item.val.toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Accommodation */}
                          <div>
                            <p style={labelStyle}><FaHotel style={{ display: "inline", marginRight: 5 }} />Accommodation</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                              {destination.accommodation.map((acc, i) => (
                                <div key={i} style={{ background: "rgba(255,255,255,0.65)", border: "1px solid rgba(219,234,254,0.65)", borderRadius: 12, padding: "12px 14px" }}>
                                  <div style={{ display: "flex", justifyItems: "space-between", alignItems: "center", marginBottom: 6 }}>
                                    <span style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{acc.type}</span>
                                    <span style={{ fontSize: 11, fontWeight: 700, color: "#059669" }}>{acc.price_range}</span>
                                  </div>
                                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                                    {acc.suggested_options.map((option, j) => (
                                      <a key={j} href={`http://maps.google.com/?q=${option}`} target="_blank" rel="noopener noreferrer"
                                        style={{ fontSize: 11, fontWeight: 700, color: "#1d4ed8", textDecoration: "none", background: "rgba(239,246,255,0.80)", border: "1px solid #bfdbfe", padding: "2px 10px", borderRadius: 20 }}>
                                        {option}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Travel Logistics */}
                          <div style={{ background: "rgba(240,253,244,0.58)", border: "1px solid rgba(187,247,208,0.65)", borderRadius: 14, padding: "14px 16px" }}>
                            <p style={{ ...labelStyle, color: "#15803d", marginBottom: 10 }}>🚗 Travel Logistics</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 12, color: "#374151", fontWeight: 600 }}>
                              <p style={{ margin: 0, display: "flex", gap: 8, alignItems: "flex-start" }}>
                                <FaRoad style={{ color: "#64748b", flexShrink: 0, marginTop: 2 }} />
                                <span><strong>Transport:</strong> {destination.travel_logistics.recommended_transport}</span>
                              </p>
                              <p style={{ margin: 0, display: "flex", gap: 8, alignItems: "flex-start" }}>
                                <FaRoad style={{ color: "#64748b", flexShrink: 0, marginTop: 2 }} />
                                <span><strong>Local:</strong> {destination.travel_logistics.local_transportation}</span>
                              </p>
                              <p style={{ margin: 0, display: "flex", gap: 8, alignItems: "flex-start" }}>
                                <GiDuration style={{ color: "#64748b", flexShrink: 0, marginTop: 2 }} />
                                <span><strong>Duration:</strong> {destination.travel_logistics.travel_duration}</span>
                              </p>
                              <p style={{ margin: 0, display: "flex", gap: 8, alignItems: "flex-start" }}>
                                <FaCcVisa style={{ color: "#64748b", flexShrink: 0, marginTop: 2 }} />
                                <span><strong>Visa:</strong> {destination.travel_logistics.visa_requirements}</span>
                              </p>
                            </div>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* ═══ ADD TRIP MODAL ═══ */}
      {isModalOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyItems: "center", padding: 16 }}>
          {/* Backdrop */}
          <div onClick={() => setModalOpen(false)}
            style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.62)", backdropFilter: "blur(7px)" }} />

          {/* Modal card */}
          <div style={{ ...glass, position: "relative", zIndex: 10, width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto", padding: 32 }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 900, color: "#0f172a", margin: 0, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                🌍 User Preferences
              </h2>
              <button onClick={() => setModalOpen(false)}
                style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: "rgba(241,245,249,0.80)", color: "#64748b", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>

              {/* Group Size */}
              <div>
                <label style={labelStyle}>Group Size</label>
                <input type="number" name="groupSize" value={formData.groupSize} onChange={handleInputChange}
                  placeholder="Enter group size" style={inputStyle} required onFocus={onFocus} onBlur={onBlur} />
              </div>

              {/* Budget */}
              <div>
                <label style={labelStyle}>Budget</label>
                <input type="text" name="budget" value={formData.budget} onChange={handleInputChange}
                  placeholder="Enter budget" style={inputStyle} required onFocus={onFocus} onBlur={onBlur} />
              </div>

              {/* Starting Location */}
              <div>
                <label style={labelStyle}>Starting Location</label>
                <input type="text" name="startingLocation" value={formData.startingLocation} onChange={handleInputChange}
                  placeholder="Enter starting location" style={inputStyle} required onFocus={onFocus} onBlur={onBlur} />
              </div>

              {/* Travel Preferences */}
              <div>
                <label style={labelStyle}>Travel Preferences</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {travelOptions.map((option) => {
                    const checked = formData.travelPreferences.includes(option);
                    return (
                      <label key={option}
                        style={{
                          display: "flex", alignItems: "center", gap: 10,
                          padding: "10px 14px", borderRadius: 12, cursor: "pointer", transition: "all 0.15s",
                          background: checked ? "linear-gradient(135deg,#eff6ff,#dbeafe)" : "rgba(255,255,255,0.55)",
                          border: checked ? "1.5px solid #93c5fd" : "1.5px solid rgba(219,234,254,0.70)",
                        }}
                      >
                        <input type="checkbox" checked={checked} onChange={() => handleCheckboxChange(option)}
                          style={{ width: 16, height: 16, accentColor: "#1d4ed8", flexShrink: 0 }} />
                        <span style={{ fontSize: 13, fontWeight: checked ? 700 : 500, color: checked ? "#1d4ed8" : "#374151" }}>
                          {prefIcons[option] || "✦"} {option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <button type="submit" disabled={isLoading}
                style={{
                  width: "100%", padding: 14, borderRadius: 14, border: "none",
                  fontWeight: 800, color: "#fff", fontSize: 13,
                  textTransform: "uppercase", letterSpacing: "0.07em",
                  background: isLoading ? "#94a3b8" : "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                  boxShadow: isLoading ? "none" : "0 6px 20px rgba(29,78,216,0.28)",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}
              >
                {isLoading
                  ? <><FaSpinner style={{ animation: "spin 0.8s linear infinite" }} /> Saving…</>
                  : "Submit Preferences"
                }
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </>
  );
};

export default Preference;