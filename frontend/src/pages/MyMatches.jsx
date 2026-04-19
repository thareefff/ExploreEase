import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiMessageCircle, FiUser, FiMapPin, FiHeart, FiX } from "react-icons/fi";
import Layout from "../components/Layout";

const MyMatches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const navigate = useNavigate();

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/match/my-matches", {
        headers: {
          user: JSON.stringify(user),
        },
      });
      setMatches(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching matches:", error);
      setLoading(false);
    }
  };

  const handleUnmatch = async (matchUserId) => {
    if (!window.confirm("Are you sure you want to unmatch this user?")) return;

    try {
      await axios.post(
        "http://localhost:8000/api/match/unmatch",
        { matchUserId },
        {
          headers: {
            user: JSON.stringify(user),
          },
        },
      );
      setMatches(matches.filter((m) => m._id !== matchUserId));
    } catch (error) {
      console.error("Error unmatching:", error);
    }
  };

  const handleMessage = (matchUser) => {
    navigate(`/direct-messages/${matchUser._id}`, { state: { matchUser } });
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-full bg-neutral-50 min-h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600 mb-4"></div>
            <p className="text-xl text-neutral-700 font-semibold">Loading your matches...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="relative min-h-screen py-12 bg-slate-900 overflow-hidden">
        {/* 2. The Background Image */}
        <div
          className="absolute inset-0 z-0 opacity-70 pointer-events-none"
          style={{
            backgroundImage: `url('https://media.istockphoto.com/id/2207733755/photo/global-nuclear-battlefield-concept-map-with-glowing-ballistic-missile-trails-and-digital.jpg?s=612x612&w=0&k=20&c=mwF2WYPzhTc9M8kJK8R_Mmue_Jr_eCrspj3L62OD9P4=')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 text-white">My Travel Matches</h1>
            <p className="text-neutral-300 text-lg">Connect with your matched travel companions</p>
          </div>

          {matches.length === 0 ? (
            <div className="max-w-md mx-auto">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-soft p-12 text-center border border-neutral-100">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FiHeart className="w-12 h-12 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-3">No Matches Yet</h2>
                <p className="text-neutral-600 mb-8">Start swiping to find your perfect travel companions!</p>
                <button onClick={() => navigate("/swipe-match")} className="btn-primary">
                  Start Swiping
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {matches.map((match) => (
                <div key={match._id} className="card-premium group relative overflow-hidden bg-white/95 backdrop-blur-sm">
                  <div className="relative h-64 overflow-hidden rounded-t-2xl">
                    <img
                      src={match.profile?.profilePicture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80"}
                      alt={match.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <button
                      onClick={() => handleUnmatch(match._id)}
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 group/btn"
                      title="Unmatch">
                      <FiX className="w-5 h-5 text-neutral-700 group-hover/btn:text-white" />
                    </button>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{match.name}</h3>
                      {match.profile?.age && <p className="text-white/90 text-sm">{match.profile.age} years old</p>}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    {match.profile?.location && (
                      <div className="flex items-center text-neutral-600">
                        <FiMapPin className="w-4 h-4 mr-2 text-primary-600" />
                        <span className="text-sm">{match.profile.location}</span>
                      </div>
                    )}

                    {match.profile?.bio && <p className="text-neutral-700 text-sm line-clamp-2">{match.profile.bio}</p>}

                    {match.profile?.travelStyle && (
                      <div className="inline-block bg-gradient-to-r from-secondary-100 to-primary-100 text-secondary-800 px-3 py-1 rounded-lg text-xs font-medium">{match.profile.travelStyle}</div>
                    )}

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => navigate(`/user-profile/${match._id}`)}
                        className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold py-3 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2">
                        <FiUser className="w-4 h-4" />
                        <span>View Profile</span>
                      </button>
                      <button
                        onClick={() => handleMessage(match)}
                        className="flex-1 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-medium hover:shadow-large">
                        <FiMessageCircle className="w-4 h-4" />
                        <span>Message</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MyMatches;
