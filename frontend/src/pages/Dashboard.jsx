import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { FiHeart, FiUsers, FiMapPin, FiCalendar, FiMessageCircle, FiArrowRight, FiCompass, FiStar, FiSearch, FiPlus, FiTrash2, FiUser } from "react-icons/fi";

/* ─────────────────────────────────────────
   REPLACE these placeholder URLs with your
   own imported assets, e.g.:
     import heroBg from "../assets/dashboard-hero.jpg";
   then use  src={heroBg}  on the <img> tags.
───────────────────────────────────────── */
const HERO_BG = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85";
const DEST_1 = "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&q=80"; // Kyoto
const DEST_2 = "https://res.cloudinary.com/enchanting/q_80,f_auto,c_fit,w_640,h_480/exodus-web/2024/10/AdobeStock_402537784.jpeg"; // Swiss Alps
const DEST_3 = "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=500&q=80"; // Morocco
const POP_1 = "https://images.unsplash.com/photo-1558642084-fd07fae5282e?w=400&q=80";
const POP_2 = "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80";
const POP_3 = "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80";
const AVATAR_1 = "https://i.pravatar.cc/40?img=47";
const AVATAR_2 = "https://i.pravatar.cc/40?img=12";
const AVATAR_3 = "https://i.pravatar.cc/40?img=33";

const categories = ["Beach", "Adventure", "Culture", "Foods", "Solo"];

const featuredDestinations = [
  { name: "Kyoto, Japan", tag: "Top Solo", price: "$1,200", rating: "4.9", img: DEST_1, travelers: 24 },
  { name: "Swiss Alps, Switzerland", tag: "Getaway", price: "$1,800", rating: "4.8", img: DEST_2, travelers: 18 },
  { name: "Marrakech, Morocco", tag: "Culture", price: "$900", rating: "4.7", img: DEST_3, travelers: 31 },
];

const popularNow = [
  { name: "Pariso Gatpaan", sub: "Elite collection", img: POP_1, avatar: AVATAR_1, likes: 21 },
  { name: "Maldives Retreat", sub: "Elite collection", img: POP_2, avatar: AVATAR_2, likes: 34 },
  { name: "New York Adventure", sub: "Elite collection", img: POP_3, avatar: AVATAR_3, likes: 19 },
];

const recentActivity = [
  { title: "New match with Sarah!", time: "2 hours ago", type: "match" },
  { title: "Trip to Paris confirmed", time: "1 day ago", type: "trip" },
  { title: "Message from Michael", time: "2 days ago", type: "message" },
];

const activityMeta = {
  match: { icon: FiHeart, bg: "linear-gradient(135deg,#ef4444,#f97316)" },
  trip: { icon: FiMapPin, bg: "linear-gradient(135deg,#1d4ed8,#0ea5e9)" },
  message: { icon: FiMessageCircle, bg: "linear-gradient(135deg,#16a34a,#22c55e)" },
};

const quickActions = [
  { title: "Find Buddies", icon: FiHeart, gradient: "linear-gradient(135deg,#ef4444,#f97316)", shadow: "rgba(239,68,68,0.28)", link: "/swipe-match", badge: "New" },
  { title: "My Matches", icon: FiUsers, gradient: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", shadow: "rgba(29,78,216,0.22)", link: "/matches" },
  { title: "Plan a Trip", icon: FiMapPin, gradient: "linear-gradient(135deg,#16a34a,#22c55e)", shadow: "rgba(22,163,74,0.22)", link: "/my-trips" },
  { title: "Explore Map", icon: FiCompass, gradient: "linear-gradient(135deg,#7c3aed,#6366f1)", shadow: "rgba(124,58,237,0.22)", link: "/map" },
];

const stats = [
  { label: "Matches", value: "12", icon: FiHeart, color: "#ef4444" },
  { label: "Trips", value: "5", icon: FiMapPin, color: "#1d4ed8" },
  { label: "Messages", value: "48", icon: FiMessageCircle, color: "#16a34a" },
];

const tagStyle = { background: "linear-gradient(135deg,#f97316,#fbbf24)", color: "white" };

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [activeCategory, setActiveCategory] = useState("Beach");

  return (
    <Layout>
      <div style={{ background: "#f0f7ff", minHeight: "100vh" }}>
        {/* ══════════════════════════════════════════
            HERO — full-width travel image + title
        ══════════════════════════════════════════ */}
        <div className="relative w-full overflow-hidden" style={{ height: "500px" }}>
          {/* ↓ Replace src with your own asset */}
          <img src={HERO_BG} alt="Hero travel background — replace with your asset" className="absolute inset-0 w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, rgba(10,40,120,0.55) 0%, rgba(14,90,200,0.45) 40%, rgba(14,165,233,0.30) 70%, rgba(240,247,255,1) 100%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center justify-center h-full pb-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-3 leading-tight" style={{ textShadow: "0 2px 16px rgba(0,0,0,0.35)" }}>
              Discover Destinations
            </h1>
            <p className="text-white/80 text-base font-medium mb-6">Find your perfect travel companion and explore the world</p>

            {/* Quick stat pills */}
            <div className="flex items-center gap-3 flex-wrap justify-center">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md"
                  style={{ background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.30)" }}>
                  <s.icon style={{ width: 14, height: 14, color: "white" }} />
                  <span className="text-white font-bold text-sm">{s.value}</span>
                  <span className="text-white/70 text-xs">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            FEATURED DESTINATIONS — overlapping cards
        ══════════════════════════════════════════ */}
        <div className="px-6 md:px-10 -mt-24 relative z-10 max-w-[95rem] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {featuredDestinations.map((dest, i) => (
              <Link
                key={i}
                to="/allTrips"
                className="group relative rounded-3xl overflow-hidden cursor-pointer flex-shrink-0 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  height: "260px",
                  boxShadow: "0 8px 32px rgba(29,78,216,0.18)",
                }}>
                <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,20,60,0.80) 0%, transparent 55%)" }} />
                {/* Tag top-left */}
                <span className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full" style={tagStyle}>
                  {dest.tag}
                </span>
                {/* Bottom info */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <p className="text-white font-extrabold text-base leading-tight drop-shadow">{dest.name}</p>
                    <p className="text-white/70 text-xs mt-0.5 flex items-center gap-1">
                      <FiUsers style={{ width: 12, height: 12 }} /> {dest.travelers} travelers
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5">
                      <FiStar style={{ width: 11, height: 11, color: "#fbbf24", fill: "#fbbf24" }} />
                      <span className="text-white text-xs font-bold">{dest.rating}</span>
                    </div>
                    <span className="text-white font-extrabold text-sm">{dest.price}</span>
                  </div>
                </div>
                {/* Action icons bottom-right */}
                <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-7 h-7 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center hover:bg-white/40">
                    <FiHeart style={{ width: 13, height: 13, color: "white" }} />
                  </button>
                  <button className="w-7 h-7 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center hover:bg-white/40">
                    <FiUser style={{ width: 13, height: 13, color: "white" }} />
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            POPULAR NOW — category tabs + grid
        ══════════════════════════════════════════ */}
        <div className="px-6 md:px-10 mt-10 max-w-[95rem] mx-auto">
          {/* Section header */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h2 className="text-xl font-extrabold text-gray-900">Popular Now</h2>
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200"
                  style={
                    activeCategory === cat
                      ? { background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", color: "white", boxShadow: "0 4px 12px rgba(29,78,216,0.28)" }
                      : { background: "white", color: "#6b7280", border: "1px solid #e5e7eb" }
                  }>
                  {cat}
                </button>
              ))}
              <button className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-gray-200 hover:bg-blue-50 transition-colors">
                <FiSearch style={{ width: 14, height: 14, color: "#6b7280" }} />
              </button>
            </div>
          </div>

          {/* Popular grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
            {popularNow.map((item, i) => (
              <Link
                key={i}
                to="/allTrips"
                className="group bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ boxShadow: "0 2px 16px rgba(29,78,216,0.08)", border: "1px solid #e0eaff" }}>
                <div className="relative overflow-hidden" style={{ height: "230px" }}>
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(10,20,60,0.55) 0%,transparent 55%)" }} />
                  <button className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/80">
                    <FiTrash2 style={{ width: 12, height: 12, color: "white" }} />
                  </button>
                </div>
                <div className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={item.avatar} alt="" className="w-7 h-7 rounded-full object-cover" style={{ border: "2px solid #dbeafe" }} />
                    <div>
                      <p className="font-bold text-gray-900 text-sm leading-tight">{item.name}</p>
                      <p className="text-gray-400 text-xs">{item.sub}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-600 transition-colors">
                    <FiHeart style={{ width: 13, height: 13 }} />
                    {item.likes}
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            BOTTOM SECTION — Quick Actions
        ══════════════════════════════════════════ */}
        <div className="px-6 md:px-10 pb-12 max-w-[95rem] mx-auto">
          {/* Quick Actions */}
          <div className="mb-10">
            <h2 className="text-lg font-extrabold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, i) => (
                <Link
                  key={i}
                  to={action.link}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-start transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-blue-100/60 overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    style={{ background: `linear-gradient(135deg, ${action.shadow}15, transparent)` }}
                  />

                  {action.badge && (
                    <span
                      className="absolute top-3 right-3 text-white font-bold rounded-full px-2 py-0.5 text-[10px] tracking-wide shadow-sm"
                      style={{ background: "linear-gradient(135deg,#f97316,#fbbf24)" }}>
                      {action.badge}
                    </span>
                  )}
                  <div
                    className="relative w-11 h-11 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                    style={{ background: action.gradient, boxShadow: `0 6px 16px ${action.shadow}` }}>
                    <action.icon style={{ width: 20, height: 20, color: "white" }} />
                  </div>
                  <p className="relative font-bold text-gray-900 text-sm leading-snug mb-1">{action.title}</p>
                  {action.description && <p className="relative text-[11px] text-gray-500 leading-tight">{action.description}</p>}
                  <div className="relative mt-3 flex items-center text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: action.shadow }}>
                    <span>Get started</span>
                    <svg className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Recent Activity */}
            <div className="lg:col-span-1 bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 16px rgba(29,78,216,0.08)", border: "1px solid #e0eaff" }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-extrabold text-gray-900">Recent Activity</h2>
                <Link to="/matches" className="text-xs font-bold flex items-center gap-1 hover:underline" style={{ color: "#1d4ed8" }}>
                  View All <FiArrowRight style={{ width: 12, height: 12 }} />
                </Link>
              </div>
              <div className="space-y-2.5">
                {recentActivity.map((a, i) => {
                  const { icon: Icon, bg } = activityMeta[a.type];
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-blue-50/50" style={{ background: "#f8faff" }}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm" style={{ background: bg }}>
                        <Icon style={{ width: 15, height: 15, color: "white" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 text-xs leading-tight truncate">{a.title}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{a.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Upcoming Trips */}
            <div className="lg:col-span-1 bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 16px rgba(29,78,216,0.08)", border: "1px solid #e0eaff" }}>
              <h2 className="text-base font-extrabold text-gray-900 mb-4">Upcoming Trips</h2>
              <div className="space-y-3">
                <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #bfdbfe" }}>
                  <div className="relative" style={{ height: "150px" }}>
                    <img src={POP_3} alt="Paris" className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(29,78,216,0.75),transparent)" }} />
                    <p className="absolute bottom-2 left-3 text-white font-extrabold text-sm drop-shadow">Paris Adventure</p>
                    <span className="absolute top-2 right-2 text-white font-bold px-2 py-0.5 rounded-full" style={{ background: "linear-gradient(135deg,#16a34a,#22c55e)", fontSize: "10px" }}>
                      Confirmed
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                      <FiCalendar style={{ width: 12, height: 12 }} /> June 15–22, 2026
                    </p>
                    <Link to="/my-trips" className="text-xs font-bold flex items-center gap-1" style={{ color: "#1d4ed8" }}>
                      View Details <FiArrowRight style={{ width: 11, height: 11 }} />
                    </Link>
                  </div>
                </div>
                <Link
                  to="/my-trips"
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl font-bold text-sm transition-all hover:shadow-md"
                  style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)", border: "2px dashed #93c5fd", color: "#1d4ed8" }}>
                  <FiPlus style={{ width: 14, height: 14 }} /> Plan New Trip
                </Link>
              </div>
            </div>
          </div>

          {/* ── Discover CTA ── */}
          <div className="relative rounded-3xl overflow-hidden mt-8 text-center" style={{ minHeight: "150px" }}>
            {/* ↓ Replace src with your own asset */}
            <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1400&q=80" alt="Explore — replace with your asset" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(29,78,216,0.88),rgba(14,165,233,0.75) 50%,rgba(249,115,22,0.60))" }} />
            <div className="relative z-10 py-10 px-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2 drop-shadow">Discover Your Next Destination</h2>
              <p className="text-white/80 mb-6 font-medium">Get personalized recommendations based on your travel style</p>
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-8 py-3 font-extrabold text-sm rounded-xl hover:scale-105 transition-all shadow-lg"
                style={{ background: "white", color: "#1d4ed8" }}>
                <FiCompass style={{ width: 16, height: 16 }} />
                Explore Map
                <FiArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
