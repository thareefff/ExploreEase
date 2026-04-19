import React, { useState } from "react";
import { FiCheckCircle, FiMail } from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";

/* ── Replace with your own asset import if needed ────────────────── */
const BG_IMAGE = "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&q=80";

const Otp = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const correctOTP = localStorage.getItem("otp");

  const handleChange = (e) => {
    const { value } = e.target;
    if (value.length <= 6 && /^[0-9]*$/.test(value)) {
      setOtp(value);
      setError("");
    }
  };

  const handleSubmit = () => {
    // Compare as strings (both should be strings, but coerce to be safe)
    if (otp.trim() !== String(correctOTP).trim()) {
      setError("Invalid OTP. Please try again.");
      return;
    }
    // Clear OTP from localStorage after successful verification
    localStorage.removeItem("otp");
    navigate("/login");
  };

  const handleResendOtp = () => {
    setError("");
    alert("OTP has been resent to your email!");
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center py-12 px-4">
      <img src={BG_IMAGE} alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.15)" }} />

      <div className="relative z-10 max-w-md w-full">
        <div
          className="w-full relative"
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: "28px",
            boxShadow: "0 32px 64px rgba(0,0,0,0.22), 0 8px 24px rgba(0,0,0,0.12)",
            border: "1px solid rgba(255,255,255,0.60)",
            padding: "48px 42px",
          }}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
              <FiMail className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Verify OTP</h2>
            <p className="text-gray-600 font-medium">We've sent a verification code to your email address.</p>
          </div>

          <div className="space-y-6">
            {error && (
              <div className="flex items-center justify-center gap-2 p-4 rounded-xl mb-6 text-sm font-semibold" style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626" }}>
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

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 text-center uppercase tracking-widest">Enter 6-Digit Code</label>
              <div className="relative">
                <input
                  type="text"
                  value={otp}
                  onChange={handleChange}
                  maxLength="6"
                  placeholder="000000"
                  className="w-full text-center text-3xl font-extrabold tracking-[0.5em] transition-all duration-200 outline-none text-gray-800"
                  style={{
                    padding: "20px 0",
                    borderRadius: "16px",
                    border: "2px solid #d1e3ff",
                    background: "rgba(255,255,255,0.95)",
                  }}
                  onFocus={(e) => {
                    e.target.style.border = "2px solid #3b82f6";
                    e.target.style.boxShadow = "0 0 0 4px rgba(59,130,246,0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.border = "2px solid #d1e3ff";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={otp.length !== 6}
              className="w-full py-5 font-extrabold text-white text-lg transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              style={{
                borderRadius: "16px",
                background: "linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)",
                boxShadow: "0 8px 24px rgba(37,99,235,0.35)",
                marginTop: "32px",
              }}>
              <FiCheckCircle className="w-5 h-5" />
              Verify & Continue
            </button>

            <div className="text-center space-y-2 pt-4">
              <p className="text-gray-600 text-sm font-medium">Didn't receive the code?</p>
              <button onClick={handleResendOtp} className="font-extrabold transition-colors hover:underline" style={{ color: "#f97316" }}>
                Resend OTP
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link to="/" className="text-white/90 hover:text-white font-bold drop-shadow-md transition-colors">
            ← Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Otp;
