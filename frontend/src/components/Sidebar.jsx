import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiHeart,
  FiUsers,
  FiMapPin,
  FiAlertTriangle,
  FiGlobe,
  FiMessageCircle,
  FiSettings,
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
  FiUser,
  FiMap,
  FiShield,
  FiCompass,
} from "react-icons/fi";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const isActive = (path) => location.pathname === path;

  const navigationGroups = [
    {
      title: "Main",
      items: [
        { path: "/dashboard", label: "Dashboard", icon: FiHome },
        { path: "/preference", label: "Preferences", icon: FiSettings },
      ],
    },
    {
      title: "Social",
      items: [
        { path: "/swipe-match", label: "Find Buddies", icon: FiHeart, badge: "New" },
        { path: "/matches", label: "My Matches", icon: FiUsers },
        { path: "/user-profile", label: "My Profile", icon: FiUser },
      ],
    },
    {
      title: "Travel",
      items: [
        { path: "/my-trips", label: "My Trips", icon: FiMapPin },
        { path: "/map", label: "Explore Map", icon: FiMap },
        { path: "/allTrips", label: "All Destinations", icon: FiCompass },
      ],
    },
    {
      title: "Safety & Support",
      items: [
        { path: "/safety-alerts", label: "Safety Alerts", icon: FiShield },
        { path: "/emergency", label: "Emergency", icon: FiAlertTriangle },
      ],
    },
    {
      title: "Tools",
      items: [
        { path: "/translator", label: "Translator", icon: FiGlobe },
        { path: "/chat", label: "Community Chat", icon: FiMessageCircle },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-all duration-300 ease-in-out ${
          isOpen ? "w-80" : "w-20"
        }`}
        style={{
          background: "white",
          boxShadow: "4px 0 32px rgba(29,78,216,0.10)",
        }}
      >
        {/* ── Travel Hero Banner ── */}
        <div
          className="relative overflow-hidden flex-shrink-0"
          style={{ height: isOpen ? "148px" : "76px", transition: "height 0.3s ease" }}
        >
          {/* Placeholder travel image — swap src for your own asset */}
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80"
            alt="Travel background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Blue-to-orange overlay matching ExploreEase palette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(29,78,216,0.85) 0%, rgba(14,165,233,0.70) 55%, rgba(249,115,22,0.55) 100%)",
            }}
          />

          {/* Logo row */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-4">
            {isOpen ? (
              <Link to="/dashboard" className="flex items-center space-x-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
                  style={{ background: "linear-gradient(135deg,#f97316,#fbbf24)" }}
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg font-extrabold text-white drop-shadow tracking-tight leading-tight">
                    ExploreEase
                  </h1>
                  <p className="text-xs text-white/70 font-medium">Travel Together</p>
                </div>
              </Link>
            ) : (
              <Link to="/dashboard" className="mx-auto">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg,#f97316,#fbbf24)" }}
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
              </Link>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg bg-white/20 hover:bg-white/35 transition-colors backdrop-blur-sm"
            >
              {isOpen ? (
                <FiChevronLeft className="w-4 h-4 text-white" />
              ) : (
                <FiChevronRight className="w-4 h-4 text-white" />
              )}
            </button>
          </div>

          {/* Tagline — only when expanded */}
          {isOpen && (
            <p className="relative z-10 px-4 pt-2 text-white/75 text-xs font-medium">
              🌍 &nbsp;Explore · Connect · Adventure
            </p>
          )}
        </div>

        {/* ── User Profile Card ── */}
        {isOpen ? (
          <Link
            to="/user-profile"
            className="mx-3 mt-3 mb-1 flex items-center space-x-3 p-3 rounded-2xl transition-all duration-200 group"
            style={{
              background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
              border: "1px solid #bfdbfe",
            }}
          >
            <div className="relative flex-shrink-0">
              <img
                src={
                  user.profilePicture ||
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
                }
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover"
                style={{ border: "2px solid #93c5fd" }}
              />
              <span
                className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white"
                style={{ background: "#22c55e" }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate group-hover:text-blue-700 transition-colors">
                {user.name || "Traveler"}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {user.city || user.email || "Explorer"}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            to="/user-profile"
            className="flex justify-center mt-3 mb-1"
            title={user.name || "Profile"}
          >
            <div className="relative">
              <img
                src={
                  user.profilePicture ||
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
                }
                alt=""
                className="w-10 h-10 rounded-xl object-cover"
                style={{ border: "2px solid #93c5fd" }}
              />
              <span
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white"
                style={{ background: "#22c55e" }}
              />
            </div>
          </Link>
        )}

        {/* ── Navigation ── */}
        <nav
          className="flex-1 overflow-y-auto py-2 px-2"
          style={{ scrollbarWidth: "none" }}
        >
          {navigationGroups.map((group) => (
            <div key={group.title} className="mb-3">
              {isOpen ? (
                <p className="px-3 mb-1 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  {group.title}
                </p>
              ) : (
                <div className="my-2 mx-3 h-px bg-gray-100" />
              )}

              <ul className="space-y-2.5">
                {group.items.map(({ path, label, icon: Icon, badge }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
                      title={!isOpen ? label : ""}
                      className="relative flex items-center px-3 py-2.5 rounded-xl transition-all duration-200"
                      style={
                        isActive(path)
                          ? {
                              background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                              color: "#1d4ed8",
                            }
                          : { color: "#6b7280" }
                      }
                      onMouseEnter={(e) => {
                        if (!isActive(path)) {
                          e.currentTarget.style.background = "#f0f7ff";
                          e.currentTarget.style.color = "#1d4ed8";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive(path)) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "#6b7280";
                        }
                      }}
                    >
                      {/* Active accent bar */}
                      {isActive(path) && (
                        <span
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 rounded-r-full"
                          style={{
                            background: "linear-gradient(180deg,#1d4ed8,#0ea5e9)",
                          }}
                        />
                      )}

                      <Icon
                        style={{
                          width: "18px",
                          height: "18px",
                          flexShrink: 0,
                          marginLeft: isOpen ? "4px" : "auto",
                          marginRight: isOpen ? "0" : "auto",
                          color: isActive(path) ? "#1d4ed8" : "inherit",
                        }}
                      />

                      {isOpen && (
                        <>
                          <span className="ml-3 text-sm font-semibold flex-1">{label}</span>
                          {badge && (
                            <span
                              className="text-white font-bold rounded-full px-2 py-0.5"
                              style={{
                                background: "linear-gradient(135deg,#f97316,#fbbf24)",
                                fontSize: "10px",
                              }}
                            >
                              {badge}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* ── Mini Explore Banner (expanded only) ── */}
        {isOpen && (
          <div className="mx-3 mb-3 rounded-2xl overflow-hidden relative" style={{ height: "76px" }}>
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&q=80"
              alt="Explore destinations"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 flex items-center px-4"
              style={{
                background:
                  "linear-gradient(90deg,rgba(29,78,216,0.82),rgba(14,165,233,0.50))",
              }}
            >
              <div>
                <p className="text-white text-xs font-bold leading-tight">
                  Ready to explore?
                </p>
                <Link
                  to="/allTrips"
                  className="text-xs font-bold mt-0.5 inline-block"
                  style={{ color: "#fbbf24" }}
                >
                  Browse destinations →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ── Logout ── */}
        <div className="p-3 flex-shrink-0" style={{ borderTop: "1px solid #dbeafe" }}>
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
            className={`w-full flex items-center py-2.5 px-3 rounded-xl font-bold text-sm text-white transition-all duration-200 hover:opacity-90 active:scale-95 ${
              isOpen ? "space-x-3 justify-start" : "justify-center"
            }`}
            style={{
              background: "linear-gradient(135deg,#ef4444,#dc2626)",
              boxShadow: "0 4px 14px rgba(239,68,68,0.25)",
            }}
          >
            <FiLogOut style={{ width: "16px", height: "16px", flexShrink: 0 }} />
            {isOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
