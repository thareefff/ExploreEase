import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FiEdit2, FiX, FiSave, FiMapPin, FiUser, FiGlobe, FiHeart, FiChevronDown } from "react-icons/fi";

/* ── Hero background placeholder — swap with your own asset ── */
const HERO_BG = "https://static.vecteezy.com/system/resources/previews/058/134/428/non_2x/crystal-clear-turquoise-waters-and-lush-greenery-in-serene-tropical-cove-photo.jpeg";

/* ── Design tokens ── */
const glass = {
  background: "rgba(255,255,255,0.62)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.52)",
  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
  borderRadius: "24px",
};

const card = {
  background: "rgba(255,255,255,0.88)",
  border: "1px solid #dbeafe",
  boxShadow: "0 2px 16px rgba(29,78,216,0.07)",
  borderRadius: "24px",
};

const inputStyle = {
  width: "100%",
  padding: "11px 16px",
  borderRadius: "12px",
  border: "1.5px solid rgba(219,234,254,0.80)",
  background: "rgba(255,255,255,0.68)",
  fontSize: "14px",
  outline: "none",
  color: "#1e293b",
  fontFamily: "inherit",
  boxSizing: "border-box",
  transition: "border 0.2s",
};

const labelStyle = {
  display: "block",
  fontSize: "11px",
  fontWeight: 800,
  color: "#64748b",
  marginBottom: "7px",
  textTransform: "uppercase",
  letterSpacing: "0.09em",
};

const iFocus = (e) => (e.target.style.border = "1.5px solid #3b82f6");
const iBlur = (e) => (e.target.style.border = "1.5px solid rgba(219,234,254,0.80)");

const UserProfile = () => {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwnProfile, setIsOwn] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const endpoint = userId ? `http://localhost:8000/api/profile/${userId}` : "http://localhost:8000/api/profile/me";
      const response = await axios.get(endpoint, {
        headers: { user: JSON.stringify(currentUser) },
      });
      setProfile(response.data);
      setFormData({
        bio: response.data.profile?.bio || "",
        age: response.data.profile?.age || "",
        gender: response.data.profile?.gender || "",
        location: response.data.profile?.location || "",
        interests: response.data.profile?.interests || [],
        travelStyle: response.data.profile?.travelStyle || "",
        languages: response.data.profile?.languages || [],
      });
      setIsOwn(!userId || userId === currentUser._id);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put("http://localhost:8000/api/profile/update", formData, { headers: { user: JSON.stringify(currentUser) } });
      setProfile(res.data);
      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArrayInput = (name, value) => {
    const array = value.split(",").map((item) => item.trim());
    setFormData({ ...formData, [name]: array });
  };

  /* ── Loading state ── */
  if (loading)
    return (
      <>
        <Header />
        <div style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <img src={HERO_BG} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.45)" }} />
          <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: "4px solid rgba(219,234,254,0.4)",
                borderTopColor: "#1d4ed8",
                animation: "spin 0.9s linear infinite",
                margin: "0 auto 16px",
              }}
            />
            <p style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>Loading profile…</p>
          </div>
        </div>
        <Footer />
        <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
      </>
    );

  const p = profile?.profile || {};
  const name = profile?.name || "Traveler";
  const email = profile?.email || "";
  const avatar = p.profilePicture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&q=80";

  return (
    <>
      <Header />

      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
        {/* ── Full-page background ── */}
        <img src={HERO_BG} alt="Profile background" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,22,60,0.44)" }} />

        <div style={{ position: "relative", zIndex: 10, paddingBottom: 64 }}>
          {/* ═══ HERO strip ═══ */}
          <div style={{ padding: "40px 48px 110px", position: "relative" }}>
            <h1
              style={{
                fontSize: "clamp(22px,3.5vw,44px)",
                fontWeight: 900,
                color: "#fff",
                margin: 0,
                textShadow: "0 2px 12px rgba(0,0,0,0.30)",
                lineHeight: 1.15,
              }}>
              {isOwnProfile ? name : `${name}'s Profile`}
            </h1>

            {/* Edit / Cancel */}
            {isOwnProfile && (
              <button
                onClick={() => setEditing(!editing)}
                style={{
                  position: "absolute",
                  top: 40,
                  right: 48,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 22px",
                  borderRadius: 14,
                  fontWeight: 800,
                  fontSize: 13,
                  cursor: "pointer",
                  border: "1.5px solid rgba(255,255,255,0.35)",
                  color: "#fff",
                  transition: "all 0.18s",
                  background: editing ? "rgba(239,68,68,0.80)" : "rgba(255,255,255,0.18)",
                  backdropFilter: "blur(10px)",
                }}>
                {editing ? (
                  <>
                    <FiX style={{ width: 14, height: 14 }} /> Cancel
                  </>
                ) : (
                  <>
                    <FiEdit2 style={{ width: 14, height: 14 }} /> Edit Profile
                  </>
                )}
              </button>
            )}
          </div>

          <div style={{ padding: "0 16px" }}>
            <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
              {/* ═══ PROFILE CARD  */}
              <div style={{ ...glass, padding: "28px 32px", marginTop: -72 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
                  {/* Avatar */}
                  <div style={{ position: "relative", flexShrink: 0, marginTop: -56 }}>
                    <img
                      src={avatar}
                      alt={name}
                      style={{
                        width: 190,
                        height: 190,
                        borderRadius: 100,
                        objectFit: "cover",
                        boxShadow: "0 10px 32px rgba(29,78,216,0.22)",
                        display: "block",
                      }}
                    />
                    <span style={{ position: "absolute", bottom: 8, right: 8, width: 16, height: 16, borderRadius: "50%", background: "#22c55e", border: "3px solid #fff", display: "block" }} />
                  </div>

                  {/* Name / stats */}
                  <div style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                      <div>
                        <h2 style={{ fontSize: 26, fontWeight: 900, color: "#0f172a", margin: 0, lineHeight: 1.2 }}>{isOwnProfile ? name : `${name}'s Profile`}</h2>
                        {(p.location || email) && (
                          <p style={{ display: "flex", alignItems: "center", gap: 5, color: "#64748b", fontSize: 13, fontWeight: 600, margin: "6px 0 0" }}>
                            <FiMapPin style={{ width: 13, height: 13 }} />
                            {p.location || email}
                          </p>
                        )}
                      </div>
                      {p.travelStyle && (
                        <span
                          style={{
                            padding: "8px 20px",
                            borderRadius: 20,
                            color: "#fff",
                            fontWeight: 800,
                            fontSize: 13,
                            flexShrink: 0,
                            background: "linear-gradient(135deg,#f97316,#fbbf24)",
                            boxShadow: "0 4px 14px rgba(249,115,22,0.28)",
                          }}>
                          ✈ {p.travelStyle}
                        </span>
                      )}
                    </div>

                    {/* Stats row */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 28, marginTop: 18, paddingTop: 16, borderTop: "1px solid #e0eaff" }}>
                      {[
                        { label: "Age", val: p.age ? `${p.age} yrs` : "—" },
                        { label: "Gender", val: p.gender || "—" },
                        { label: "Email", val: email || "—" },
                        { label: "Phone", val: profile?.phone || "—" },
                      ].map(({ label, val }) => (
                        <div key={label}>
                          <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.10em", margin: "0 0 3px" }}>{label}</p>
                          <p style={{ fontSize: 13, fontWeight: 800, color: "#1e293b", margin: 0, maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{val}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ═══ EDIT FORM ═══ */}
              {editing && (
                <form onSubmit={handleUpdateProfile} style={{ ...card, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
                  <h2 style={{ fontSize: 15, fontWeight: 900, color: "#0f172a", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>✏️ Edit Your Profile</h2>

                  {/* Bio */}
                  <div>
                    <label style={labelStyle}>Bio</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      rows={4}
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={iFocus}
                      onBlur={iBlur}
                      placeholder="Tell other travelers about yourself…"
                    />
                  </div>

                  {/* Age + Gender */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={labelStyle}>Age</label>
                      <input type="number" name="age" value={formData.age} onChange={handleInputChange} style={inputStyle} onFocus={iFocus} onBlur={iBlur} />
                    </div>
                    <div>
                      <label style={labelStyle}>Gender</label>
                      <div style={{ position: "relative" }}>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleInputChange}
                          style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", paddingRight: 36, cursor: "pointer" }}
                          onFocus={iFocus}
                          onBlur={iBlur}>
                          <option value="">Select</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                        <FiChevronDown style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b", pointerEvents: "none", width: 14, height: 14 }} />
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label style={labelStyle}>Location</label>
                    <input type="text" name="location" value={formData.location} onChange={handleInputChange} style={inputStyle} placeholder="City, Country" onFocus={iFocus} onBlur={iBlur} />
                  </div>

                  {/* Travel Style */}
                  <div>
                    <label style={labelStyle}>Travel Style</label>
                    <div style={{ position: "relative" }}>
                      <select
                        name="travelStyle"
                        value={formData.travelStyle}
                        onChange={handleInputChange}
                        style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", paddingRight: 36, cursor: "pointer" }}
                        onFocus={iFocus}
                        onBlur={iBlur}>
                        <option value="">Select</option>
                        <option value="adventure">Adventure</option>
                        <option value="relaxation">Relaxation</option>
                        <option value="cultural">Cultural</option>
                        <option value="food">Food</option>
                        <option value="budget">Budget</option>
                        <option value="luxury">Luxury</option>
                      </select>
                      <FiChevronDown style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b", pointerEvents: "none", width: 14, height: 14 }} />
                    </div>
                  </div>

                  {/* Interests */}
                  <div>
                    <label style={labelStyle}>
                      Interests <span style={{ color: "#94a3b8", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.interests.join(", ")}
                      onChange={(e) => handleArrayInput("interests", e.target.value)}
                      style={inputStyle}
                      placeholder="hiking, photography, food…"
                      onFocus={iFocus}
                      onBlur={iBlur}
                    />
                  </div>

                  {/* Languages */}
                  <div>
                    <label style={labelStyle}>
                      Languages <span style={{ color: "#94a3b8", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.languages.join(", ")}
                      onChange={(e) => handleArrayInput("languages", e.target.value)}
                      style={inputStyle}
                      placeholder="English, Spanish…"
                      onFocus={iFocus}
                      onBlur={iBlur}
                    />
                  </div>

                  {/* Save */}
                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      padding: "14px 0",
                      borderRadius: 16,
                      border: "none",
                      fontWeight: 900,
                      color: "#fff",
                      fontSize: 13,
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                      boxShadow: "0 6px 20px rgba(29,78,216,0.28)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}>
                    <FiSave style={{ width: 15, height: 15 }} /> Save Changes
                  </button>
                </form>
              )}

              {/* ═══ VIEW MODE ═══ */}
              {!editing && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16, paddingBottom: 16 }}>
                  {/* Bio — full width */}
                  <div style={{ ...card, padding: "24px 28px", gridColumn: "1 / -1" }}>
                    <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.10em", marginBottom: 12 }}>About</p>
                    <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.75, margin: 0 }}>{p.bio || "No bio available."}</p>
                  </div>

                  {/* Interests */}
                  <div style={{ ...card, padding: "24px 28px" }}>
                    <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.10em", marginBottom: 14 }}>Interests</p>
                    {p.interests?.length > 0 ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {p.interests.map((item, i) => (
                          <span
                            key={i}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              fontSize: 13,
                              fontWeight: 700,
                              padding: "6px 14px",
                              borderRadius: 20,
                              background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                              color: "#1d4ed8",
                              border: "1px solid #bfdbfe",
                            }}>
                            <FiHeart style={{ width: 11, height: 11 }} /> {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p style={{ color: "#94a3b8", fontSize: 13 }}>No interests added yet.</p>
                    )}
                  </div>

                  {/* Languages */}
                  <div style={{ ...card, padding: "24px 28px" }}>
                    <p style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.10em", marginBottom: 14 }}>Languages</p>
                    {p.languages?.length > 0 ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {p.languages.map((lang, i) => (
                          <span
                            key={i}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              fontSize: 13,
                              fontWeight: 700,
                              padding: "6px 14px",
                              borderRadius: 20,
                              background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                              color: "#16a34a",
                              border: "1px solid #bbf7d0",
                            }}>
                            <FiGlobe style={{ width: 11, height: 11 }} /> {lang}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p style={{ color: "#94a3b8", fontSize: 13 }}>No languages added yet.</p>
                    )}
                  </div>

                  {/* Travel Style — */}
                  {p.travelStyle && (
                    <div
                      style={{
                        ...card,
                        padding: "24px 28px",
                        gridColumn: "1 / -1",
                        display: "flex",
                        alignItems: "center",
                        gap: 20,
                        background: "linear-gradient(135deg,rgba(249,115,22,0.07),rgba(251,191,36,0.09))",
                        border: "1px solid rgba(249,115,22,0.20)",
                        boxShadow: "0 2px 16px rgba(249,115,22,0.07)",
                      }}>
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 18,
                          flexShrink: 0,
                          background: "linear-gradient(135deg,#f97316,#fbbf24)",
                          boxShadow: "0 6px 18px rgba(249,115,22,0.30)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 24,
                        }}>
                        ✈
                      </div>
                      <div>
                        <p style={{ fontSize: 10, fontWeight: 800, color: "#f97316", textTransform: "uppercase", letterSpacing: "0.10em", marginBottom: 4 }}>Travel Style</p>
                        <p style={{ fontSize: 20, fontWeight: 900, color: "#0f172a", margin: 0, textTransform: "capitalize" }}>{p.travelStyle}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </>
  );
};

export default UserProfile;
