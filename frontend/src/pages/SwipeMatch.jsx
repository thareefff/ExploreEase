import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { FiMapPin, FiHeart, FiX, FiUsers, FiArrowLeft } from "react-icons/fi";

/* ── Background placeholder — swap with your own asset ── */
const BG = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85";

const interestIcon = (name) => {
  const n = name?.toLowerCase() || "";
  if (n.includes("hik") || n.includes("trek")) return "🥾";
  if (n.includes("food") || n.includes("eat")) return "🍜";
  if (n.includes("cultur") || n.includes("art")) return "🏛️";
  if (n.includes("photo")) return "📷";
  if (n.includes("camp")) return "⛺";
  if (n.includes("road") || n.includes("drive")) return "🚗";
  if (n.includes("natur")) return "🌿";
  if (n.includes("walk")) return "🚶";
  return "✦";
};

const TRIP_PHOTOS = [
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200&q=70",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&q=70",
  "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=200&q=70",
  "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=200&q=70",
  "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=200&q=70",
];

const SwipeMatch = () => {
  const [potentialMatches, setPotentialMatches] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [matched, setMatched] = useState(false);

  const [animateLeft, setAnimateLeft] = useState(false);
  const [animateRight, setAnimateRight] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    fetchPotentialMatches();
  }, []);

  const fetchPotentialMatches = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/match/potential", {
        headers: {
          user: JSON.stringify(user),
        },
      });
      setPotentialMatches(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching matches:", error);
      setLoading(false);
    }
  };

  const handleSwipeRight = async () => {
    if (currentIndex >= potentialMatches.length) return;

    const targetUser = potentialMatches[currentIndex];

    setAnimateRight(true);

    try {
      const response = await axios.post("http://localhost:8000/api/match/swipe-right", { targetUserId: targetUser._id }, { headers: { user: JSON.stringify(user) } });

      setTimeout(() => {
        if (response.data.matched) {
          setMatched(true);
          setTimeout(() => setMatched(false), 3000);
        }

        setCurrentIndex(currentIndex + 1);
        setAnimateRight(false);
      }, 300);
    } catch (error) {
      console.error("Error swiping right:", error);
      setAnimateRight(false);
    }
  };

  const handleSwipeLeft = async () => {
    if (currentIndex >= potentialMatches.length) return;

    const targetUser = potentialMatches[currentIndex];

    setAnimateLeft(true);

    try {
      await axios.post("http://localhost:8000/api/match/swipe-left", { targetUserId: targetUser._id }, { headers: { user: JSON.stringify(user) } });

      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setAnimateLeft(false);
      }, 300);
    } catch (error) {
      console.error("Error swiping left:", error);
      setAnimateLeft(false);
    }
  };

  /* ── Loading ── */
  if (loading)
    return (
      <Layout>
        <div className="relative flex justify-center items-center min-h-screen overflow-hidden">
          <img src={BG} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(240,247,255,0.82)" }} />
          <div className="relative z-10 text-center">
            <div className="w-14 h-14 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin mx-auto mb-5" />
            <p className="text-gray-700 font-bold text-lg">Finding your perfect travel buddy…</p>
            <p className="text-gray-400 text-sm mt-1">Matching based on your travel style</p>
          </div>
        </div>
      </Layout>
    );

  const currentMatch = potentialMatches[currentIndex];

  const compatScore = currentIndex < potentialMatches.length ? Math.floor(78 + (currentIndex % 3) * 8) : 0;
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (compatScore / 100) * circ;

  let animationClasses = "transition-all duration-300 transform";
  if (animateLeft) animationClasses += " -translate-x-full opacity-0";
  else if (animateRight) animationClasses += " translate-x-full opacity-0";
  else animationClasses += " translate-x-0 opacity-100";

  return (
    <Layout>
      <div className="relative min-h-screen overflow-hidden">
        <img src={BG} alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(230,242,255,0.45)" }} />

        {/* ── Match toast ── */}
        {matched && (
          <div
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-8 py-4 rounded-2xl font-extrabold text-white text-lg shadow-2xl animate-bounce"
            style={{ background: "linear-gradient(135deg,#f97316,#fbbf24)", boxShadow: "0 8px 32px rgba(249,115,22,0.40)" }}>
            <FiHeart className="w-6 h-6 fill-current" /> It's a Match! 🎉
          </div>
        )}

        <div className="relative z-10 py-10 px-4 md:px-10 overflow-x-hidden">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-2" style={{ color: "#1a2744" }}>
              Find Your Travel Buddy
            </h1>
            <p className="text-gray-600 font-medium text-base">Swipe to connect with fellow travelers</p>
          </div>

          {/* ══════════════════════════════════════
              BUDDY PROFILE CARD
          ══════════════════════════════════════ */}
          {currentIndex < potentialMatches.length ? (
            <div className="max-w-4xl mx-auto">
              <button onClick={() => (window.location.href = "/matches")} className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-700 mb-5 transition-colors">
                <FiArrowLeft className="w-4 h-4" /> Back to All Matches
              </button>

              {/* Main card */}
              <div
                className={`rounded-3xl overflow-hidden ${animationClasses}`}
                style={{
                  background: "rgba(255,255,255,0.62)",
                  backdropFilter: "blur(28px)",
                  WebkitBackdropFilter: "blur(28px)",
                  boxShadow: "0 20px 60px rgba(29,78,216,0.13), 0 4px 16px rgba(0,0,0,0.07)",
                  border: "1px solid rgba(255,255,255,0.55)",
                }}>
                <div className="flex flex-col md:flex-row">
                  {/* ── LEFT: photo + stats ── */}
                  <div className="md:w-64 flex-shrink-0 p-7 flex flex-col gap-5" style={{ borderRight: "1px solid rgba(224,234,255,0.60)" }}>
                    {/* Photo */}
                    <img
                      src={currentMatch?.profile?.profilePicture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400"}
                      alt={currentMatch?.name}
                      className="w-full rounded-2xl object-cover"
                      style={{ height: "220px", boxShadow: "0 8px 24px rgba(29,78,216,0.14)" }}
                    />

                    {/* Name + location */}
                    <div>
                      <h2 className="text-2xl font-extrabold text-gray-900 leading-tight">
                        {currentMatch?.name}
                        {currentMatch?.profile?.age ? `, ${currentMatch.profile.age}` : ""}
                      </h2>
                      {currentMatch?.profile?.location && (
                        <p className="flex items-center gap-1.5 text-gray-500 text-sm font-medium mt-1">
                          <FiMapPin className="w-3.5 h-3.5 text-orange-400" />
                          {currentMatch.profile.location}
                        </p>
                      )}
                    </div>

                    {/* Compatibility ring + stats */}
                    <div className="flex items-center gap-5 mb-auto">
                      <div className="flex flex-col items-center">
                        <p className="text-xs font-bold text-gray-500 mb-2">Compatibility</p>
                        <div className="relative w-16 h-16">
                          <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: "rotate(-90deg)" }}>
                            <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(219,234,254,0.7)" strokeWidth="6" />
                            <circle cx="32" cy="32" r={r} fill="none" stroke="url(#grad)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${dash} ${circ}`} />
                            <defs>
                              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#1d4ed8" />
                                <stop offset="100%" stopColor="#0ea5e9" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-blue-700">{compatScore}%</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-bold text-gray-400">Joined</p>
                          <p className="text-sm font-extrabold text-gray-800">2023</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-400">Trips</p>
                          <p className="text-sm font-extrabold text-gray-800">{Math.floor(5 + currentIndex * 7) + currentIndex}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ── RIGHT: bio / interests / photos / travel style / ACTIONS ── */}
                  <div className="flex-1 p-7 flex flex-col gap-6">
                    {/* Bio */}
                    <div>
                      <h3 className="text-lg font-extrabold text-gray-900 mb-2">Bio</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{currentMatch?.profile?.bio || "No bio available."}</p>
                    </div>

                    {/* Interests */}
                    {currentMatch?.profile?.interests?.length > 0 && (
                      <div>
                        <h3 className="text-base font-extrabold text-gray-900 mb-3">Interests</h3>
                        <div className="flex flex-wrap gap-2">
                          {currentMatch.profile.interests.map((item, i) => (
                            <span
                              key={i}
                              className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full"
                              style={{
                                background: "rgba(255,255,255,0.70)",
                                border: "1.5px solid rgba(219,234,254,0.80)",
                                color: "#374151",
                                boxShadow: "0 1px 4px rgba(29,78,216,0.07)",
                              }}>
                              <span>{interestIcon(item)}</span> {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Travel photo strip */}
                    <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                      {TRIP_PHOTOS.map((src, i) => (
                        <img key={i} src={src} alt="" className="flex-shrink-0 rounded-xl object-cover" style={{ width: "90px", height: "72px", boxShadow: "0 2px 8px rgba(0,0,0,0.10)" }} />
                      ))}
                    </div>

                    {/* Travel style */}
                    {currentMatch?.profile?.travelStyle && (
                      <div
                        className="rounded-2xl p-4"
                        style={{
                          background: "rgba(248,250,255,0.65)",
                          border: "1px solid rgba(219,234,254,0.70)",
                        }}>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Travel Style</p>
                        <p className="text-sm font-semibold text-gray-700">{currentMatch.profile.travelStyle}</p>
                      </div>
                    )}

                    {/* ── Pass / Like buttons MOVED HERE ── */}
                    <div className="flex justify-center gap-4 mt-auto pt-4">
                      <button
                        onClick={handleSwipeLeft}
                        disabled={animateLeft || animateRight}
                        className="group bg-white border-2 border-red-300 hover:bg-red-500 text-red-500 hover:text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:transform-none">
                        <span className="flex items-center space-x-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          <span>Pass</span>
                        </span>
                      </button>
                      <button
                        onClick={handleSwipeRight}
                        disabled={animateLeft || animateRight}
                        className="group text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
                        style={{ background: "linear-gradient(135deg,#f97316,#fb923c)" }}>
                        <span className="flex items-center space-x-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                          </svg>
                          <span>Like</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ══════════════════════════════════════
                NO MORE MATCHES
            ══════════════════════════════════════ */
            <div className="flex justify-center">
              <div
                className="rounded-3xl p-12 max-w-md w-full text-center"
                style={{
                  background: "rgba(255,255,255,0.62)",
                  backdropFilter: "blur(28px)",
                  WebkitBackdropFilter: "blur(28px)",
                  boxShadow: "0 20px 60px rgba(29,78,216,0.12)",
                  border: "1px solid rgba(255,255,255,0.55)",
                }}>
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(241,245,249,0.80)" }}>
                  <FiUsers className="w-10 h-10 text-gray-400" />
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-3">No More Matches</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">You've seen all potential travel buddies for now. Check back later for more!</p>
                <button
                  onClick={() => (window.location.href = "/matches")}
                  className="w-full py-4 rounded-2xl font-extrabold text-white text-sm transition-all hover:scale-[1.02]"
                  style={{
                    background: "linear-gradient(135deg,#1d4ed8,#7c3aed)",
                    boxShadow: "0 6px 20px rgba(29,78,216,0.30)",
                  }}>
                  View My Matches
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default SwipeMatch;
