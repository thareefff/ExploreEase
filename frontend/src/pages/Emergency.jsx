import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

/* ── Background — swap with your own asset ── */
const BG = "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1600&q=85";

const severityStyle = (severity) => {
  switch (severity) {
    case "critical":
      return { background: "linear-gradient(135deg,#dc2626,#b91c1c)", color: "#fff" };
    case "high":
      return { background: "linear-gradient(135deg,#ea580c,#c2410c)", color: "#fff" };
    case "medium":
      return { background: "linear-gradient(135deg,#d97706,#b45309)", color: "#fff" };
    default:
      return { background: "linear-gradient(135deg,#2563eb,#1d4ed8)", color: "#fff" };
  }
};

const statusStyle = (status) => (status === "active" ? { background: "#dc2626", color: "#fff" } : { background: "#16a34a", color: "#fff" });

const typeLabel = (type) => {
  switch (type) {
    case "medical":
      return "Medical";
    case "accident":
      return "Accident";
    case "theft":
      return "Crime";
    case "lost":
      return "Lost Property";
    case "natural-disaster":
      return "Natural Disaster";
    case "harassment":
      return "Harassment";
    default:
      return "Other";
  }
};

const typeIcon = (type) => {
  switch (type) {
    case "medical":
      return "🚑";
    case "accident":
      return "🚗💥";
    case "theft":
      return "🎒";
    case "lost":
      return "👜";
    default:
      return "⚠️";
  }
};

const cardTitle = (em) => {
  const d = em.description?.toLowerCase() || "";
  if (d.includes("wallet")) return "Lost Wallet";
  if (d.includes("backpack")) return "Stolen Backpack";
  return typeLabel(em.type);
};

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

const Emergency = () => {
  const [emergencies, setEmergencies] = useState([]);
  const [myEmergencies, setMyEmergencies] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    type: "medical",
    description: "",
    severity: "medium",
    contactNumber: "",
    location: { address: "", coordinates: { lat: "", lng: "" } },
  });

  const user = JSON.parse(localStorage.getItem("user")) || { _id: "currentUser123" };

  useEffect(() => {
    fetchActiveEmergencies();
    fetchMyEmergencies();
  }, []);

  const fetchActiveEmergencies = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/emergency/active", {
        headers: { user: JSON.stringify(user) },
      });
      setEmergencies(response.data);
    } catch (error) {
      console.error("Error fetching emergencies:", error);
    }
  };

  const fetchMyEmergencies = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/emergency/my-emergencies", {
        headers: { user: JSON.stringify(user) },
      });
      setMyEmergencies(response.data);
    } catch (error) {
      console.error("Error fetching my emergencies:", error);
    }
  };

  const handleCreateEmergency = async (e) => {
    e.preventDefault();

    setShowCreateForm(false);

    try {
      await axios.post("http://localhost:8000/api/emergency/create", formData, {
        headers: { user: JSON.stringify(user) },
      });

      setTimeout(() => {
        alert("Emergency alert created successfully!");
        fetchActiveEmergencies();
        fetchMyEmergencies();

        // Reset form
        setFormData({
          type: "medical",
          description: "",
          severity: "medium",
          contactNumber: "",
          location: { address: "", coordinates: { lat: "", lng: "" } },
        });
      }, 400);
    } catch (error) {
      console.error("Error creating emergency:", error);
      setTimeout(() => {
        alert("Failed to create emergency alert");
      }, 400);
    }
  };

  const handleRespondToEmergency = async (emergencyId) => {
    try {
      await axios.post(
        "http://localhost:8000/api/emergency/respond",
        { emergencyId, status: "on-way" },
        {
          headers: { user: JSON.stringify(user) },
        },
      );
      alert("Response registered! The person in need has been notified.");
      fetchActiveEmergencies();
    } catch (error) {
      console.error("Error responding to emergency:", error);
      alert("Failed to register response.");
    }
  };

  const fmt = (iso) =>
    new Date(iso).toLocaleString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  return (
    <>
      <Header />

      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
        {/* ── Travel background ── */}
        <img src={BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.38)" }} />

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
                EMERGENCY PORTAL
              </h1>

              <p style={{ color: "rgba(255,255,255,0.68)", fontSize: "14px", fontWeight: 500 }}>Localized assistance and reported situations near you.</p>
            </div>

            {/* Report Emergency button */}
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
                  ✕ Cancel Report
                </button>
              ) : (
                <button
                  onClick={() => setShowCreateForm(true)}
                  style={{
                    padding: "16px 32px",
                    borderRadius: "16px",
                    fontWeight: 900,
                    color: "#fff",
                    fontSize: "13px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    background: "linear-gradient(135deg,#dc2626,#b91c1c)",
                    boxShadow: "0 0 0 3px rgba(239,68,68,0.35), 0 8px 24px rgba(185,28,28,0.50)",
                    border: "2px solid rgba(252,165,165,0.38)",
                    cursor: "pointer",
                  }}>
                  REPORT EMERGENCY
                </button>
              )}
            </div>
          </div>

          {/* ═══ CONTENT ═══ */}
          <div style={{ padding: "0 16px md:0 40px" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* ── FORM ── */}
              <div
                style={{
                  overflow: "hidden",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  maxHeight: showCreateForm ? "1000px" : "0",
                  opacity: showCreateForm ? 1 : 0,
                  transform: showCreateForm ? "translateY(0)" : "translateY(-20px)",
                  marginBottom: showCreateForm ? "10px" : "-20px",
                }}>
                <form onSubmit={handleCreateEmergency}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "20px" }}>
                    {/* LEFT card */}
                    <div style={{ ...glass, padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                      <h2
                        style={{
                          fontSize: "12px",
                          fontWeight: 800,
                          color: "#1e293b",
                          textTransform: "uppercase",
                          letterSpacing: "0.09em",
                          margin: 0,
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}>
                        CREATE EMERGENCY ALERT <span style={{ color: "#60a5fa", fontSize: "16px" }}>⋯</span>
                      </h2>

                      {/* Report title */}
                      <div>
                        <label style={labelStyle}>REPORT TITLE:</label>
                        <input
                          type="text"
                          placeholder="e.g. Missing Hiking Companion"
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                          onBlur={(e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)")}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <label style={labelStyle}>DESCRIPTION:</label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows={4}
                          style={{ ...inputStyle, resize: "vertical" }}
                          required
                          onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                          onBlur={(e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)")}
                        />
                      </div>

                      {/* Severity button group */}
                      <div>
                        <label style={{ ...labelStyle, display: "flex", alignItems: "center", justifyItems: "space-between" }}>
                          <span>SEVERITY:</span>
                        </label>
                        <div style={{ display: "flex", gap: "8px" }}>
                          {["critical", "high", "medium", "low"].map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setFormData({ ...formData, severity: s })}
                              style={{
                                flex: 1,
                                padding: "8px 0",
                                borderRadius: "10px",
                                fontSize: "12px",
                                fontWeight: 800,
                                cursor: "pointer",
                                transition: "all 0.15s",
                                ...(formData.severity === s
                                  ? { ...severityStyle(s), border: "none" }
                                  : { background: "rgba(255,255,255,0.48)", color: "#6b7280", border: "1px solid rgba(209,213,219,0.60)" }),
                              }}>
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Type of emergency */}
                      <div>
                        <label style={labelStyle}>TYPE OF EMERGENCY:</label>
                        <div style={{ position: "relative" }}>
                          <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            required
                            style={{
                              ...inputStyle,
                              appearance: "none",
                              WebkitAppearance: "none",
                              paddingRight: "40px",
                              cursor: "pointer",
                              fontWeight: 600,
                            }}
                            onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                            onBlur={(e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)")}>
                            <option value="medical">🚑 Medical</option>
                            <option value="accident">🚗 Accident</option>
                            <option value="lost">👜 Lost Property</option>
                            <option value="theft">🛡️ Crime / Theft</option>
                            <option value="natural-disaster">🌊 Natural Disaster</option>
                            <option value="harassment">🚨 Harassment</option>
                            <option value="other">❓ Other</option>
                          </select>
                          <span
                            style={{
                              position: "absolute",
                              right: "14px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              fontSize: "12px",
                              color: "#64748b",
                              pointerEvents: "none",
                            }}>
                            ▼
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* RIGHT card */}
                    <div style={{ ...glass, padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                      <h2
                        style={{
                          fontSize: "12px",
                          fontWeight: 800,
                          color: "#1e293b",
                          textTransform: "uppercase",
                          letterSpacing: "0.09em",
                          margin: 0,
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}>
                        LOCATION &amp; CONTACT <span style={{ fontSize: "18px" }}>🗺️</span>
                      </h2>

                      {/* Last known location */}
                      <div>
                        <label style={labelStyle}>LOCATION ADDRESS:</label>
                        <input
                          type="text"
                          value={formData.location.address}
                          onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
                          style={inputStyle}
                          required
                          onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                          onBlur={(e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)")}
                        />
                      </div>

                      {/* Contact */}
                      <div>
                        <label style={labelStyle}>CONTACT PHONE NUMBER:</label>
                        <input
                          type="tel"
                          value={formData.contactNumber}
                          onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          style={inputStyle}
                          required
                          onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                          onBlur={(e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)")}
                        />
                      </div>

                      <div style={{ flex: 1 }} />

                      {/* Submit + Cancel */}
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button
                          type="submit"
                          style={{
                            flex: 1,
                            padding: "14px",
                            borderRadius: "16px",
                            border: "none",
                            fontWeight: 800,
                            color: "#fff",
                            fontSize: "13px",
                            textTransform: "uppercase",
                            letterSpacing: "0.07em",
                            background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                            boxShadow: "0 6px 20px rgba(29,78,216,0.30)",
                            cursor: "pointer",
                          }}>
                          SUBMIT REPORT
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowCreateForm(false)}
                          style={{
                            padding: "14px 20px",
                            borderRadius: "16px",
                            fontWeight: 700,
                            fontSize: "13px",
                            background: "rgba(148,163,184,0.40)",
                            color: "#374151",
                            border: "1px solid rgba(203,213,225,0.60)",
                            cursor: "pointer",
                          }}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              {/* ── MAIN GRID ── */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "20px" }}>
                {/* Active Situations */}
                <div style={{ ...glass, padding: "24px" }}>
                  <h2 style={{ fontSize: "13px", fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "18px" }}>ACTIVE SITUATIONS NEAR YOU</h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {emergencies.map((em) => (
                      <div
                        key={em._id}
                        style={{
                          background: "rgba(255,255,255,0.78)",
                          borderRadius: "18px",
                          padding: "18px",
                          border: "1px solid rgba(219,234,254,0.70)",
                          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                        }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                          <span
                            style={{
                              ...severityStyle(em.severity),
                              fontSize: "11px",
                              fontWeight: 800,
                              padding: "5px 12px",
                              borderRadius: "20px",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
                            }}>
                            {em.severity.toUpperCase()} {typeLabel(em.type).toUpperCase()}
                          </span>
                          <span style={{ fontSize: "22px" }}>{typeIcon(em.type)}</span>
                        </div>

                        <p style={{ color: "#374151", fontSize: "13px", lineHeight: 1.55, marginBottom: "12px" }}>{em.description}</p>

                        <div style={{ marginBottom: "14px", display: "flex", flexDirection: "column", gap: "5px" }}>
                          <p style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#64748b", fontWeight: 500, margin: 0 }}>
                            📍 {em.location?.address || "Not specified"}
                          </p>
                          <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "12px", color: "#64748b", fontWeight: 500, flexWrap: "wrap" }}>
                            <span>📞 {em.contactNumber}</span>
                            <span>🕐 Reported: {fmt(em.createdAt)}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleRespondToEmergency(em._id)}
                          style={{
                            width: "100%",
                            padding: "11px",
                            borderRadius: "14px",
                            border: "none",
                            fontWeight: 800,
                            color: "#fff",
                            fontSize: "13px",
                            background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                            boxShadow: "0 4px 14px rgba(29,78,216,0.28)",
                            cursor: "pointer",
                          }}>
                          I Can Help
                        </button>
                      </div>
                    ))}
                    {emergencies.length === 0 && <p style={{ textAlign: "center", color: "#597090", fontSize: "14px", padding: "32px 0" }}>No active emergencies nearby</p>}
                  </div>
                </div>

                {/* My Emergency Reports */}
                <div style={{ ...glass, padding: "24px" }}>
                  <h2 style={{ fontSize: "13px", fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "18px" }}>MY EMERGENCY REPORTS</h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {myEmergencies.map((em) => (
                      <div
                        key={em._id}
                        style={{
                          background: "rgba(255,255,255,0.78)",
                          borderRadius: "18px",
                          padding: "18px",
                          border: "1px solid rgba(219,234,254,0.70)",
                          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                        }}>
                        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                          <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#111827", margin: 0 }}>{cardTitle(em)}</h3>
                          <span style={{ ...severityStyle(em.severity), fontSize: "11px", fontWeight: 800, padding: "3px 10px", borderRadius: "20px", textTransform: "uppercase" }}>
                            {em.severity.toUpperCase()}
                          </span>
                          <span style={{ ...statusStyle(em.status), marginLeft: "auto", fontSize: "11px", fontWeight: 800, padding: "3px 10px", borderRadius: "20px", textTransform: "uppercase" }}>
                            {em.status?.toUpperCase()}
                          </span>
                        </div>

                        <p style={{ color: "#4b5563", fontSize: "13px", lineHeight: 1.55, marginBottom: "12px" }}>{em.description}</p>

                        <div style={{ display: "flex", alignItems: "center", gap: "20px", fontSize: "12px", color: "#94a3b8", fontWeight: 500, flexWrap: "wrap" }}>
                          <span>👥 Responders: {em.responders?.length || 0}</span>
                          <span>📅 Created: {fmt(em.createdAt)}</span>
                        </div>
                      </div>
                    ))}
                    {myEmergencies.length === 0 && <p style={{ textAlign: "center", color: "#597090", fontSize: "14px", padding: "32px 0" }}>You haven't reported any emergencies</p>}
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

export default Emergency;
