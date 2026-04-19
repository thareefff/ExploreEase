import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

/* ── Background — swap with your own asset ── */
const BG = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85";

const severityGradient = (severity) => {
  switch (severity) {
    case "critical":
      return "linear-gradient(135deg,#dc2626,#b91c1c)";
    case "warning":
      return "linear-gradient(135deg,#d97706,#b45309)";
    default:
      return "linear-gradient(135deg,#2563eb,#1d4ed8)";
  }
};

const severityAccent = (severity) => {
  switch (severity) {
    case "critical":
      return "#dc2626";
    case "warning":
      return "#d97706";
    default:
      return "#2563eb";
  }
};

const severityBg = (severity) => {
  switch (severity) {
    case "critical":
      return "rgba(254,226,226,0.60)";
    case "warning":
      return "rgba(254,243,199,0.60)";
    default:
      return "rgba(219,234,254,0.60)";
  }
};

const typeIcon = (type) => {
  switch (type) {
    case "weather":
      return "🌩️";
    case "political-unrest":
      return "✊";
    case "health":
      return "🏥";
    case "crime":
      return "🛡️";
    case "travel-advisory":
      return "✈️";
    case "natural-disaster":
      return "🌊";
    default:
      return "📢";
  }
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

const SafetyAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState({ type: "", severity: "" });
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "general",
    severity: "info",
    location: { country: "", city: "" },
    affectedArea: "",
    source: "",
    sourceUrl: "",
    recommendations: [],
  });

  const user = JSON.parse(localStorage.getItem("user")) || { _id: "currentUser" };

  useEffect(() => {
    fetchSafetyAlerts();
  }, [filter]);

  const fetchSafetyAlerts = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.type) params.append("type", filter.type);
      if (filter.severity) params.append("severity", filter.severity);

      const response = await axios.get(`http://localhost:8000/api/safety-alert/active?${params.toString()}`, {
        headers: { user: JSON.stringify(user) },
      });
      setAlerts(response.data);
    } catch (error) {
      console.error("Error fetching safety alerts:", error);
    }
  };

  const handleCreateAlert = async (e) => {
    e.preventDefault();

    setShowCreateForm(false);

    try {
      await axios.post("http://localhost:8000/api/safety-alert/create", formData, {
        headers: { user: JSON.stringify(user) },
      });

      setTimeout(() => {
        alert("Safety alert created successfully!");
        fetchSafetyAlerts();

        setFormData({
          title: "",
          description: "",
          type: "general",
          severity: "info",
          location: { country: "", city: "" },
          affectedArea: "",
          source: "",
          sourceUrl: "",
          recommendations: [],
        });
      }, 300);
    } catch (error) {
      console.error("Error creating safety alert:", error);
      setTimeout(() => {
        alert("Failed to create safety alert");
      }, 300);
    }
  };

  const fmt = (iso) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const focus = (e) => (e.target.style.border = "1.5px solid #3b82f6");
  const blur = (e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)");

  return (
    <>
      <Header />

      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
        {/* ── Travel background ── */}
        <img src={BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.42)" }} />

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
                SAFETY ALERTS & TRAVEL ADVISORIES
              </h1>
              <p style={{ color: "rgba(255,255,255,0.68)", fontSize: "14px", fontWeight: 500 }}>Travel advisories and safety updates from around the globe.</p>
            </div>

            {/* Create Alert button */}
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
                  ✕ Cancel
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
                    background: "linear-gradient(135deg,#ea580c,#d97706)",
                    boxShadow: "0 0 0 3px rgba(234,88,12,0.30), 0 8px 24px rgba(217,119,6,0.45)",
                    border: "2px solid rgba(253,186,116,0.38)",
                    cursor: "pointer",
                  }}>
                  + CREATE ALERT
                </button>
              )}
            </div>
          </div>

          {/* ═══ CONTENT ═══ */}
          <div style={{ padding: "0 16px" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* ── CREATE FORM ── */}
              <div
                style={{
                  overflow: "hidden",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  maxHeight: showCreateForm ? "1000px" : "0",
                  opacity: showCreateForm ? 1 : 0,
                  transform: showCreateForm ? "translateY(0)" : "translateY(-20px)",
                  marginBottom: showCreateForm ? "10px" : "-20px",
                }}>
                <form onSubmit={handleCreateAlert}>
                  <div style={{ ...glass, padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                    <h2 style={{ fontSize: "13px", fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.09em", margin: 0 }}>CREATE A NEW SAFETY ALERT</h2>

                    {/* Title */}
                    <div>
                      <label style={labelStyle}>TITLE:</label>
                      <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} style={inputStyle} required onFocus={focus} onBlur={blur} />
                    </div>

                    {/* Description */}
                    <div>
                      <label style={labelStyle}>DESCRIPTION:</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        style={{ ...inputStyle, resize: "vertical" }}
                        required
                        onFocus={focus}
                        onBlur={blur}
                      />
                    </div>

                    {/* Type + Severity */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                      <div>
                        <label style={labelStyle}>TYPE:</label>
                        <div style={{ position: "relative" }}>
                          <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", paddingRight: "36px", cursor: "pointer", fontWeight: 600 }}
                            required
                            onFocus={focus}
                            onBlur={blur}>
                            <option value="general">📢 General</option>
                            <option value="weather">🌩️ Weather</option>
                            <option value="political-unrest">✊ Political Unrest</option>
                            <option value="health">🏥 Health</option>
                            <option value="crime">🛡️ Crime</option>
                            <option value="travel-advisory">✈️ Travel Advisory</option>
                            <option value="natural-disaster">🌊 Natural Disaster</option>
                          </select>
                          <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "11px", color: "#64748b", pointerEvents: "none" }}>▼</span>
                        </div>
                      </div>
                      <div>
                        <label style={labelStyle}>SEVERITY:</label>
                        <div style={{ display: "flex", gap: "8px" }}>
                          {["info", "warning", "critical"].map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setFormData({ ...formData, severity: s })}
                              style={{
                                flex: 1,
                                padding: "10px 0",
                                borderRadius: "10px",
                                fontSize: "12px",
                                fontWeight: 800,
                                cursor: "pointer",
                                transition: "all 0.15s",
                                ...(formData.severity === s
                                  ? { background: severityGradient(s), color: "#fff", border: "none" }
                                  : { background: "rgba(255,255,255,0.48)", color: "#6b7280", border: "1px solid rgba(209,213,219,0.60)" }),
                              }}>
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Country + City */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                      <div>
                        <label style={labelStyle}>COUNTRY:</label>
                        <input
                          type="text"
                          value={formData.location.country}
                          onChange={(e) => setFormData({ ...formData, location: { ...formData.location, country: e.target.value } })}
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>CITY:</label>
                        <input
                          type="text"
                          value={formData.location.city}
                          onChange={(e) => setFormData({ ...formData, location: { ...formData.location, city: e.target.value } })}
                          style={inputStyle}
                          onFocus={focus}
                          onBlur={blur}
                        />
                      </div>
                    </div>

                    {/* Source */}
                    <div>
                      <label style={labelStyle}>SOURCE:</label>
                      <input type="text" value={formData.source} onChange={(e) => setFormData({ ...formData, source: e.target.value })} style={inputStyle} onFocus={focus} onBlur={blur} />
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
                        background: "linear-gradient(135deg,#ea580c,#d97706)",
                        boxShadow: "0 6px 20px rgba(234,88,12,0.28)",
                        cursor: "pointer",
                      }}>
                      CREATE SAFETY ALERT
                    </button>
                  </div>
                </form>
              </div>

              {/* ── FILTERS ── */}
              <div style={{ ...glass, padding: "20px 24px" }}>
                <h3 style={{ fontSize: "12px", fontWeight: 800, color: "#1e293b", textTransform: "uppercase", letterSpacing: "0.09em", margin: "0 0 14px" }}>🔍 FILTER ALERTS</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "14px" }}>
                  {/* Type filter */}
                  <div>
                    <label style={labelStyle}>TYPE:</label>
                    <div style={{ position: "relative" }}>
                      <select
                        value={filter.type}
                        onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                        style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", paddingRight: "36px", cursor: "pointer", fontWeight: 600 }}
                        onFocus={focus}
                        onBlur={blur}>
                        <option value="">All Types</option>
                        <option value="weather">🌩️ Weather</option>
                        <option value="political-unrest">✊ Political Unrest</option>
                        <option value="health">🏥 Health</option>
                        <option value="crime">🛡️ Crime</option>
                        <option value="travel-advisory">✈️ Travel Advisory</option>
                        <option value="natural-disaster">🌊 Natural Disaster</option>
                        <option value="general">📢 General</option>
                      </select>
                      <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "11px", color: "#64748b", pointerEvents: "none" }}>▼</span>
                    </div>
                  </div>
                  {/* Severity filter */}
                  <div>
                    <label style={labelStyle}>SEVERITY:</label>
                    <div style={{ position: "relative" }}>
                      <select
                        value={filter.severity}
                        onChange={(e) => setFilter({ ...filter, severity: e.target.value })}
                        style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", paddingRight: "36px", cursor: "pointer", fontWeight: 600 }}
                        onFocus={focus}
                        onBlur={blur}>
                        <option value="">All Severities</option>
                        <option value="info">ℹ️ Info</option>
                        <option value="warning">⚠️ Warning</option>
                        <option value="critical">🚨 Critical</option>
                      </select>
                      <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "11px", color: "#64748b", pointerEvents: "none" }}>▼</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── ALERTS LIST ── */}
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {alerts.map((alert) => (
                  <div
                    key={alert._id}
                    style={{
                      ...glass,
                      padding: "22px 24px",
                      borderLeft: `4px solid ${severityAccent(alert.severity)}`,
                      background: severityBg(alert.severity),
                    }}>
                    {/* Top row */}
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "10px" }}>
                      <div>
                        <h2 style={{ fontSize: "17px", fontWeight: 800, color: "#0f172a", margin: "0 0 4px" }}>
                          {typeIcon(alert.type)} {alert.title}
                        </h2>
                        <p style={{ fontSize: "12px", color: "#64748b", fontWeight: 600, margin: 0 }}>
                          📍 {alert.location?.city}
                          {alert.location?.city && alert.location?.country ? ", " : ""}
                          {alert.location?.country}
                          {alert.affectedArea ? ` · ${alert.affectedArea}` : ""}
                        </p>
                      </div>
                      <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                        <span
                          style={{
                            background: severityGradient(alert.severity),
                            color: "#fff",
                            fontSize: "11px",
                            fontWeight: 800,
                            padding: "4px 12px",
                            borderRadius: "20px",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          }}>
                          {alert.severity.toUpperCase()}
                        </span>
                        <span
                          style={{
                            background: "rgba(255,255,255,0.60)",
                            color: "#475569",
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "4px 12px",
                            borderRadius: "20px",
                            border: "1px solid rgba(219,234,254,0.80)",
                            textTransform: "capitalize",
                          }}>
                          {alert.type.replace("-", " ")}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p style={{ color: "#374151", fontSize: "14px", lineHeight: 1.6, marginBottom: "14px" }}>{alert.description}</p>

                    {/* Recommendations */}
                    {alert.recommendations?.length > 0 && (
                      <div
                        style={{
                          background: "rgba(255,255,255,0.55)",
                          borderRadius: "14px",
                          padding: "14px 16px",
                          marginBottom: "14px",
                          border: "1px solid rgba(219,234,254,0.60)",
                        }}>
                        <p style={{ fontSize: "12px", fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>Recommendations:</p>
                        <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                          {alert.recommendations.map((rec, i) => (
                            <li key={i} style={{ color: "#374151", fontSize: "13px", lineHeight: 1.5 }}>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Footer */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        {alert.source && <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 600 }}>📰 {alert.source}</span>}
                        {alert.isVerified && <span style={{ fontSize: "12px", color: "#16a34a", fontWeight: 700 }}>✓ Verified</span>}
                      </div>
                      <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: 600 }}>🕐 Posted: {fmt(alert.createdAt)}</span>
                    </div>
                  </div>
                ))}

                {alerts.length === 0 && (
                  <div style={{ ...glass, padding: "48px", textAlign: "center" }}>
                    <p style={{ fontSize: "32px", marginBottom: "8px" }}>🔍</p>
                    <p style={{ fontSize: "16px", fontWeight: 700, color: "#475569", marginBottom: "4px" }}>No safety alerts found</p>
                    <p style={{ fontSize: "13px", color: "#94a3b8" }}>Try adjusting your filters</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default SafetyAlerts;
