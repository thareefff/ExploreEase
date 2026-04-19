import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Public Pages (No Sidebar/Layout)
import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Otp from "./pages/otp";

// Authenticated Pages (With Sidebar/Layout)
import Dashboard from "./pages/Dashboard";
import Preference from "./pages/Preference";
import Chat from "./pages/Chat";
import Map from "./pages/Map";
import Translator from "./pages/Translator";

// Admin Pages
import AllDestinations from "./pages/admin/AllDestinations";
import AllUsers from "./pages/admin/AllUsers";

// Module 2 - Swipe Matchmaking & Messaging
import SwipeMatch from "./pages/SwipeMatch";
import MyMatches from "./pages/MyMatches";
import UserProfile from "./pages/UserProfile";
import DirectMessages from "./pages/DirectMessages";

// Module 3 - Emergency, Safety & Collaborative Planning
import Emergency from "./pages/Emergency";
import SafetyAlerts from "./pages/SafetyAlerts";
import MyTrips from "./pages/MyTrips";
import CollaborativeTripPlanner from "./pages/CollaborativeTripPlanner";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ===== PUBLIC ROUTES (No Sidebar) ===== */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otp" element={<Otp />} />

        {/* ===== AUTHENTICATED ROUTES (With Sidebar) ===== */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Dashboard />} /> {/* Redirect old home to dashboard */}
        <Route path="/preference" element={<Preference />} />
        <Route path="/map" element={<Map />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/translator" element={<Translator />} />

        {/* Admin Routes */}
        <Route path="/allTrips" element={<AllDestinations />} />
        <Route path="/allUsers" element={<AllUsers />} />

        {/* Module 2 - Swipe Matchmaking & Messaging */}
        <Route path="/swipe-match" element={<SwipeMatch />} />
        <Route path="/matches" element={<MyMatches />} />
        <Route path="/user-profile/:userId" element={<UserProfile />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/direct-messages/:userId" element={<DirectMessages />} />

        {/* Module 3 - Emergency, Safety & Collaborative Planning */}
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/safety-alerts" element={<SafetyAlerts />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route
          path="/collaborative-trip/:tripId"
          element={<CollaborativeTripPlanner />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
