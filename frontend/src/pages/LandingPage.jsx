import React from "react";
import { Link } from "react-router-dom";
import bgVideo from "../assets/bgVideo.mp4";
import { FiHeart, FiMapPin, FiUsers, FiShield, FiGlobe, FiMessageCircle, FiArrowRight, FiCheck, FiStar } from "react-icons/fi";
import Footer from "../components/Footer";

const LandingPage = () => {
  const features = [
    {
      icon: FiHeart,
      title: "Find Travel Buddies",
      description: "Swipe and match with like-minded travelers who share your interests and travel style.",
      gradient: "from-red-500 to-pink-600",
    },
    {
      icon: FiUsers,
      title: "Collaborative Planning",
      description: "Plan trips together with friends, vote on activities, and manage budgets collaboratively.",
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      icon: FiMapPin,
      title: "Smart Recommendations",
      description: "AI-powered suggestions for destinations, hotels, and restaurants based on your preferences.",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      icon: FiShield,
      title: "Travel Safely",
      description: "Emergency alerts, safety notifications, and 24/7 support to keep you safe while traveling.",
      gradient: "from-purple-500 to-indigo-600",
    },
    {
      icon: FiGlobe,
      title: "Real-Time Translation",
      description: "Break language barriers with instant translation tools wherever you go.",
      gradient: "from-orange-500 to-red-600",
    },
    {
      icon: FiMessageCircle,
      title: "Stay Connected",
      description: "Chat with your travel group, share updates, and coordinate plans in real-time.",
      gradient: "from-teal-500 to-cyan-600",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Solo Traveler",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
      text: "ExploreEase helped me find amazing travel companions in Tokyo. Best decision ever!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Adventure Seeker",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      text: "The collaborative planning feature made organizing our Europe trip so much easier.",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Digital Nomad",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
      text: "Love the safety features! Traveling alone feels much safer with ExploreEase.",
      rating: 5,
    },
  ];

  const trendingDestinations = [
    { name: "Bali, Indonesia", tag: "Beach", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80" },
    { name: "Kyoto, Japan", tag: "Culture", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80" },
    { name: "Santorini, Greece", tag: "Romance", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80" },
    { name: "Marrakech, Morocco", tag: "Adventure", img: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=400&q=80" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(135deg, #f97316, #fbbf24)" }}>
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <span className="text-2xl font-extrabold text-white drop-shadow-md tracking-tight">ExploreEase</span>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              <Link to="/login" className="px-5 py-2 text-white/90 font-semibold text-sm hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 backdrop-blur-sm">
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 font-bold text-sm rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{ background: "linear-gradient(135deg, #f97316, #fb923c)", color: "white" }}>
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" src={bgVideo} autoPlay loop muted />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-primary-900/60"></div>

        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <div className="max-w-4xl animate-fade-in">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Your Next Adventure
              <br />
              <span style={{ WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text", backgroundImage: "linear-gradient(90deg, #fb923c, #fde68a, #fb923c)", backgroundClip: "text" }}>
                Starts Here
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
              Connect with travel companions, plan collaborative trips, and explore the world safely with ExploreEase.
            </p>
            <div className="flex flex-col mb-8 sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="group px-10 py-4 text-white font-bold text-lg rounded-xl shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
                style={{ background: "linear-gradient(135deg, #f97316, #fb923c)" }}>
                <span>Start Your Journey</span>
                <FiArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/login" className="px-10 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold text-lg rounded-xl hover:bg-white/20 transition-all duration-300">
                Sign In
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {["🏖️ Beaches", "🏔️ Mountains", "🏛️ Culture", "🌆 Cities", "🌿 Nature"].map((tag) => (
              <button key={tag} className="px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 text-xs font-semibold hover:bg-white/20 transition-all">
                {tag}
              </button>
            ))}
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: "linear-gradient(90deg, #fb923c, #fde68a, #fb923c)" }} className="py-14">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-orange-950">
            {[
              { num: "10,000+", label: "Active Travelers" },
              { num: "50,000+", label: "Trips Planned" },
              { num: "95%", label: "Satisfaction Rate" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="text-5xl font-extrabold mb-2 tracking-tight">{num}</div>
                <p className="text-orange-900 text-base font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section id="destinations" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-orange-500 font-bold text-sm uppercase tracking-widest mb-2">🔥 Trending Now</p>
              <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Popular Destinations</h2>
            </div>
            <Link to="/register" className="text-blue-600 font-semibold text-sm hover:underline flex items-center space-x-1">
              <span>Explore all</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingDestinations.map((dest, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer aspect-[3/4]">
                <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold mb-2 text-white" style={{ background: "linear-gradient(135deg, #f97316, #fbbf24)" }}>
                    {dest.tag}
                  </span>
                  <p className="text-white font-bold text-lg leading-tight">{dest.name}</p>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-neutral-900">Everything You Need to Travel Better</h2>
            <p className="text-neutral-600 text-xl max-w-3xl mx-auto">From finding the perfect travel buddy to staying safe abroad, we've got you covered.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 transform hover:-translate-y-2 group">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 group-hover:scale-110 transition-transform shadow-medium`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-neutral-900">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-neutral-900">How It Works</h2>
            <p className="text-neutral-600 text-xl">Get started in three simple steps</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative grid md:grid-cols-3 gap-12">
              <div className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] z-0 h-0.5 bg-gradient-to-r from-blue-300 via-orange-300 to-emerald-300" />

              {/* Step 1 */}
              <div className="text-center relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">1</div>
                <h3 className="text-2xl font-bold mb-3">Create Your Profile</h3>
                <p className="text-neutral-600">Sign up and tell us about your travel preferences and interests.</p>
              </div>

              {/* Step 2 */}
              <div className="text-center relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">2</div>
                <h3 className="text-2xl font-bold mb-3">Find Your Match</h3>
                <p className="text-neutral-600">Swipe through potential travel buddies and connect with compatible travelers.</p>
              </div>

              {/* Step 3 */}
              <div className="text-center relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-400 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">3</div>
                <h3 className="text-2xl font-bold mb-3">Plan & Explore</h3>
                <p className="text-neutral-600">Plan trips together, share experiences, and create unforgettable memories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-bold text-sm uppercase tracking-widest mb-3">Traveler Stories</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">What Our Travelers Say</h2>
            <p className="text-gray-500 text-lg">Join thousands of happy travelers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-7 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <FiStar key={j} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm italic">"{t.text}"</p>
                <div className="flex items-center">
                  <img src={t.image} alt={t.name} className="w-11 h-11 rounded-full object-cover mr-3 ring-2 ring-orange-100" />
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(90deg, #fb923c, #fde68a, #fb923c)" }}>
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #ea580c, transparent)" }} />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #ea580c, transparent)" }} />

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/40 backdrop-blur-md border border-orange-900/20 rounded-full px-5 py-2 mb-8">
            <FiUsers className="text-orange-950 w-4 h-4" />
            <span className="text-orange-950 text-sm font-semibold">Join 10,000+ travelers worldwide</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-orange-950 mb-6 tracking-tight leading-tight">
            Ready to Start
            <br />
            Your Adventure?
          </h2>
          <p className="text-orange-900 text-xl mb-10 max-w-xl mx-auto font-medium">Discover your perfect travel companions and explore the world together.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center space-x-2 px-10 py-4 bg-white font-extrabold text-lg rounded-xl shadow-2xl hover:scale-105 transition-all duration-300 group"
              style={{ color: "#fb923c" }}>
              <span>Get Started Free</span>
              <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
