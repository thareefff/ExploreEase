import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiMenu, FiBell, FiSearch, FiArrowLeft, FiMapPin } from "react-icons/fi";

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const navigate = useNavigate();
  const location = useLocation();
  
  // Pages that should show back button
  const showBackButton = !["/dashboard", "/home"].includes(location.pathname);
  
  return (
    <header
      className="sticky top-0 z-30"
      style={{
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(219,234,254,0.8)",
        boxShadow: "0 2px 20px rgba(29,78,216,0.06)",
      }}
    >
      <div className="flex items-center justify-between px-5 py-3">

        {/* ── Left ── */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-xl transition-colors hover:bg-blue-50"
          >
            <FiMenu className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex items-center space-x-2 lg:hidden">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shadow"
              style={{ background: "linear-gradient(135deg, #f97316, #fbbf24)" }}
            >
              <FiMapPin className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-gray-900">
              ExploreEase
            </span>
          </div>

          {/* Back button */}
          {showBackButton && (
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          {/* Search bar */}
          <div
            className="hidden md:flex items-center rounded-xl px-4 py-2.5 w-80 lg:w-96 transition-all duration-200 group"
            style={{
              background: "#f0f7ff",
              border: "1.5px solid #dbeafe",
            }}
            onFocus={(e) => {
              e.currentTarget.style.border = "1.5px solid #3b82f6";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.1)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.border = "1.5px solid #dbeafe";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <FiSearch className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search destinations, trips, buddies..."
              className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 font-medium"
            />
          </div>
        </div>

        {/* ── Right ── */}
        <div className="flex items-center space-x-2">

          {/* Mobile search icon */}
          <button className="md:hidden p-2 rounded-xl hover:bg-blue-50 transition-colors">
            <FiSearch className="w-5 h-5 text-gray-500" />
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl hover:bg-blue-50 transition-colors group">
            <FiBell className="w-5 h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border-2 border-white"
              style={{ background: "#f97316" }}
            />
          </button>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-gray-200 mx-1" />

          {/* User Avatar + Name */}
          <button
            onClick={() => navigate("/user-profile")}
            className="flex items-center space-x-2.5 px-2 py-1.5 rounded-xl hover:bg-blue-50 transition-all duration-200 group"
          >
            <img
              src={
                user.profilePicture ||
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
              }
              alt={user.name || "User"}
              className="w-9 h-9 rounded-xl object-cover shadow-sm"
              style={{ ring: "2px solid #dbeafe" }}
            />
            <div className="hidden lg:block text-left">
              <p className="text-sm font-bold text-gray-900 leading-tight group-hover:text-blue-700 transition-colors">
                {user.name || "Traveler"}
              </p>
              <p className="text-xs text-gray-400 leading-tight">
                {user.city || "Explorer"}
              </p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;