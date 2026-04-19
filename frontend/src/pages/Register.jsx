import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff } from "react-icons/fi";

/* ── Replace with your own asset import if needed ────────────────── */
const BG_IMAGE = "https://w0.peakpx.com/wallpaper/289/387/HD-wallpaper-positano-amalfi-coast-mediterranean-sea-sunset-evening-seascape-campania-italy.jpg";

const PaperPlane = ({ size = 40, color = "#60a5fa", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Compass = ({ size = 56, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="10" stroke="#d4a017" strokeWidth="1.5" opacity="0.6" />
    <circle cx="12" cy="12" r="7" stroke="#d4a017" strokeWidth="1" opacity="0.4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M9 9l6 6M15 9l-6 6" stroke="#d4a017" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    <circle cx="12" cy="12" r="1.5" fill="#d4a017" opacity="0.7" />
  </svg>
);

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const registerResponse = await axios.post("http://localhost:8000/user/register", { name, email, password, phone });

      const otpResponse = await axios.post("http://localhost:8000/send-otp", {
        email,
      });

      if (otpResponse.data.success) {
        localStorage.setItem("otp", otpResponse.data.otp);
        alert("We have sent an OTP to your email address.");
        navigate("/otp");
      } else {
        setError("Failed to send OTP. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.error || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col">
      <img src={BG_IMAGE} alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.10)" }} />

      {/* ── Top nav bar ── */}
      <div className="relative z-20 flex items-center justify-between px-8 py-5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(135deg,#f97316,#fbbf24)" }}>
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <span className="text-2xl font-extrabold text-white drop-shadow-md tracking-tight">ExploreEase</span>
        </Link>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="absolute hidden md:block" style={{ top: "18%", left: "26%", transform: "rotate(-20deg)" }}>
          <PaperPlane size={48} color="#93c5fd" style={{ opacity: 0.85 }} />
        </div>
        <div className="absolute hidden md:block" style={{ bottom: "20%", left: "22%", transform: "rotate(10deg)" }}>
          <PaperPlane size={36} color="#60a5fa" style={{ opacity: 0.7 }} />
        </div>
        <div className="absolute hidden md:block" style={{ top: "12%", right: "24%" }}>
          <Compass size={80} />
        </div>
        <div className="absolute hidden md:block" style={{ bottom: "8%", right: "18%" }}>
          <Compass size={60} />
        </div>
        <div className="absolute hidden md:block" style={{ top: "42%", right: "28%", transform: "rotate(30deg)" }}>
          <PaperPlane size={36} color="#fbbf24" style={{ opacity: 0.8 }} />
        </div>

        {/* ── The form card ── */}
        <div
          className="w-full relative"
          style={{
            maxWidth: "550px",
            background: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: "28px",
            boxShadow: "0 32px 64px rgba(0,0,0,0.22), 0 8px 24px rgba(0,0,0,0.12)",
            border: "1px solid rgba(255,255,255,0.60)",
            padding: "13px 42px",
          }}>
          <div className="absolute -top-4 -right-4 opacity-70">
            <Compass size={56} />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <PaperPlane size={40} color="#3b82f6" />
            </div>
            <h2 className="font-extrabold text-gray-900 leading-tight" style={{ fontSize: "32px" }}>
              Create Account
            </h2>
            <p className="text-gray-600 text-base mt-3 leading-relaxed">
              Join the ExploreEase community and start
              <br />
              planning your adventure today.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 p-4 rounded-xl mb-6 text-base font-semibold" style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626" }}>
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="relative">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <FiUser className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full outline-none font-medium text-gray-800 transition-all duration-200"
                style={{
                  padding: "16px 20px",
                  paddingLeft: "48px",
                  borderRadius: "16px",
                  border: "1.5px solid #d1e3ff",
                  background: "rgba(255,255,255,0.95)",
                  fontSize: "16px",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1.5px solid #3b82f6";
                  e.target.style.boxShadow = "0 0 0 4px rgba(59,130,246,0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1.5px solid #d1e3ff";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Email Address */}
            <div className="relative">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <FiMail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full outline-none font-medium text-gray-800 transition-all duration-200"
                style={{
                  padding: "16px 20px",
                  paddingLeft: "48px",
                  borderRadius: "16px",
                  border: "1.5px solid #d1e3ff",
                  background: "rgba(255,255,255,0.95)",
                  fontSize: "16px",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1.5px solid #3b82f6";
                  e.target.style.boxShadow = "0 0 0 4px rgba(59,130,246,0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1.5px solid #d1e3ff";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Phone Number */}
            <div className="relative">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <FiPhone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number (Optional)"
                className="w-full outline-none font-medium text-gray-800 transition-all duration-200"
                style={{
                  padding: "16px 20px",
                  paddingLeft: "48px",
                  borderRadius: "16px",
                  border: "1.5px solid #d1e3ff",
                  background: "rgba(255,255,255,0.95)",
                  fontSize: "16px",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1.5px solid #3b82f6";
                  e.target.style.boxShadow = "0 0 0 4px rgba(59,130,246,0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1.5px solid #d1e3ff";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                  <FiLock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full outline-none font-medium text-gray-800 transition-all duration-200"
                  style={{
                    padding: "16px 20px",
                    paddingLeft: "48px",
                    paddingRight: "50px",
                    borderRadius: "16px",
                    border: "1.5px solid #d1e3ff",
                    background: "rgba(255,255,255,0.95)",
                    fontSize: "16px",
                  }}
                  onFocus={(e) => {
                    e.target.style.border = "1.5px solid #3b82f6";
                    e.target.style.boxShadow = "0 0 0 4px rgba(59,130,246,0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.border = "1.5px solid #d1e3ff";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ color: "#9ca3af" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#3b82f6")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}>
                    {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl font-extrabold text-white text-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              style={{
                background: loading ? "#93c5fd" : "linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)",
                boxShadow: loading ? "none" : "0 8px 24px rgba(37,99,235,0.35)",
                marginTop: "32px",
              }}>
              {loading ? (
                <>
                  <div className="w-5 h-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  Creating Account…
                </>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Sign in link */}
            <p className="text-center text-gray-700 text-base font-medium pt-5">
              Already have an account?{" "}
              <Link to="/login" className="font-extrabold transition-colors hover:underline" style={{ color: "#f97316" }}>
                [Sign In]
              </Link>
            </p>
          </form>
          <div className="text-center mt-6">
            <Link to="/" className="text-neutral-600 hover:text-neutral-900 transition-colors text-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
