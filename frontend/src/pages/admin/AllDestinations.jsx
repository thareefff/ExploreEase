import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaTrashAlt, FaMapMarkerAlt, FaRegCalendarAlt } from "react-icons/fa";

/* ── Placeholder Background Image ── */
const BG_IMAGE = "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&q=80";

const glassCardStyle = {
  background: "rgba(255, 255, 255, 0.75)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255, 255, 255, 0.5)",
  boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)",
};

const AllDestinations = () => {
  const [trips, setTrips] = useState([]);

  // Fetch all trips from the server
  const getAllTrips = async () => {
    try {
      const { data } = await axios.get("http://localhost:8000/trip/getAllTrips");
      setTrips(data?.allTrips || []);
    } catch (error) {
      console.log("Error fetching trips:", error);
    }
  };

  // Delete a trip by its ID
  const deleteTrip = async (tripId, userId) => {
    try {
      await axios.post(`http://localhost:8000/trips/removeTrip`, {
        id: tripId,
        userId,
      });
      setTrips((prevTrips) => prevTrips.filter((trip) => trip._id !== tripId));
      alert("Trip deleted successfully!");
    } catch (error) {
      console.log("Error deleting trip:", error);
      alert("Failed to delete trip. Please try again.");
    }
  };

  useEffect(() => {
    getAllTrips();
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col font-sans overflow-x-hidden">
      <img src={BG_IMAGE} alt="Admin background" className="absolute inset-0 w-full h-full object-cover fixed" />
      <div className="absolute inset-0 bg-black/40 fixed pointer-events-none" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="bg-white/10 backdrop-blur-md border-b border-white/20 text-white shadow-lg sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center p-5 px-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <FaMapMarkerAlt className="text-white w-5 h-5" />
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight drop-shadow-md">Admin Dashboard</h1>
            </div>
            <nav>
              <ul className="flex space-x-8 font-semibold text-sm tracking-wide">
                <Link to="/allTrips" className="text-blue-300 hover:text-blue-200 transition-colors drop-shadow-sm">
                  ALL TRIPS
                </Link>
                <Link to="/allUsers" className="hover:text-blue-300 transition-colors drop-shadow-sm">
                  ALL USERS
                </Link>
                <Link to="/" className="hover:text-red-400 transition-colors drop-shadow-sm">
                  LOGOUT
                </Link>
              </ul>
            </nav>
          </div>
        </header>

        {/* Trips Section */}
        <div className="flex-1 p-8 md:p-12 max-w-[1600px] mx-auto w-full">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-white drop-shadow-lg mb-2">Manage Trips</h2>
            <p className="text-white/80 font-medium">View and manage all destinations created on the platform.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
            {trips?.map((trip) => (
              <div key={trip._id} className="p-6 rounded-3xl flex flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group" style={glassCardStyle}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mb-4 shadow-inner border-2 border-white">
                  <FaMapMarkerAlt className="text-blue-500 text-3xl" />
                </div>

                {/* Trip Details */}
                <h3 className="text-xl font-extrabold text-gray-900 mb-1 text-center w-full truncate">{trip.name}</h3>
                <div className="w-full space-y-2 mt-3">
                  <p className="text-sm font-medium text-gray-600 bg-white/50 p-2 rounded-lg border border-white/40 text-center truncate">
                    <span className="font-bold text-gray-800 block text-[10px] uppercase tracking-wider mb-0.5">Location</span>
                    {trip.location || "N/A"}
                  </p>
                  <p className="text-sm font-medium text-gray-600 bg-white/50 p-2 rounded-lg border border-white/40 flex flex-col items-center justify-center">
                    <span className="font-bold text-gray-800 block text-[10px] uppercase tracking-wider mb-0.5">Date</span>
                    <span className="flex items-center gap-1.5">
                      <FaRegCalendarAlt className="text-blue-500" />
                      {trip.date ? new Date(trip.date).toLocaleDateString() : "N/A"}
                    </span>
                  </p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTrip(trip._id, trip?.user)}
                  className="mt-6 w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-3 px-4 rounded-xl hover:from-red-600 hover:to-red-700 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 transform active:scale-95">
                  <FaTrashAlt />
                  <span>Delete Trip</span>
                </button>
              </div>
            ))}

            {/* Empty State Fallback */}
            {trips?.length === 0 && (
              <div className="col-span-full py-12 text-center">
                <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white font-medium">Loading trips or no trips found...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllDestinations;
