import React from "react";
import Layout from "../components/Layout";
import bgVideo from "../assets/bgVideo.mp4";
import {
  FiMessageCircle,
  FiMapPin,
  FiDollarSign,
  FiUsers,
  FiCalendar,
  FiTrendingUp,
  FiShield,
  FiGlobe,
  FiArrowRight,
} from "react-icons/fi";

const Home = () => {
  const features = [
    {
      icon: FiMessageCircle,
      title: "Real-Time Chat",
      description: "Stay connected with your travel group, coordinate plans, and share updates instantly.",
      color: "primary",
      gradient: "from-primary-500 to-primary-600",
    },
    {
      icon: FiMapPin,
      title: "Recommended Places",
      description: "Get personalized recommendations for the best attractions and activities based on your preferences.",
      color: "accent",
      gradient: "from-accent-500 to-accent-600",
    },
    {
      icon: FiDollarSign,
      title: "Budget-Friendly Planning",
      description: "Plan trips that suit your budget without compromising on fun or quality experiences.",
      color: "secondary",
      gradient: "from-secondary-500 to-secondary-600",
    },
    {
      icon: FiUsers,
      title: "Group Management",
      description: "Organize and manage your travel group effortlessly with our powerful collaboration tools.",
      color: "primary",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      icon: FiCalendar,
      title: "Custom Itineraries",
      description: "Build detailed itineraries tailored to your group's interests and schedule.",
      color: "accent",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: FiTrendingUp,
      title: "Exclusive Travel Deals",
      description: "Access exclusive discounts and deals to make your trips more affordable.",
      color: "secondary",
      gradient: "from-red-500 to-red-600",
    },
  ];

  return (
    <Layout>
      <div className="overflow-hidden">
        {/* Hero Section */}
        <div className="relative h-screen w-full">
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            src={bgVideo}
            autoPlay
            loop
            muted
          />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/70 via-black/50 to-primary-900/60">
            <div className="flex flex-col justify-center items-center h-full px-4">
              <div className="text-center space-y-6 animate-fade-in">
                <h1 className="text-white text-7xl md:text-8xl font-bold mb-6 drop-shadow-2xl">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-200 to-secondary-300">
                    ExploreEase
                  </span>
                </h1>
                <p className="text-white text-xl md:text-2xl mb-8 max-w-3xl leading-relaxed drop-shadow-lg font-light">
                  Plan your perfect trip with ease. Connect with travel buddies, manage your budget, and create unforgettable experiences together.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a
                    href="/planTrip"
                    className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold text-lg rounded-xl shadow-large hover:shadow-2xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                  >
                    <span>Plan Your Trip</span>
                    <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="/swipe-match"
                    className="px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-semibold text-lg rounded-xl shadow-large hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                  >
                    Find Travel Buddies
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-br from-neutral-50 to-primary-50/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600">
                Powerful Features
              </h2>
              <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                Everything you need to plan the perfect trip and connect with amazing travel companions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group bg-white p-8 rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 transform hover:-translate-y-2 border border-neutral-100 hover:border-primary-200"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-medium`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-neutral-800 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-700 to-secondary-600">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-2">
                <div className="text-5xl font-bold text-white mb-2">10K+</div>
                <p className="text-primary-100 text-lg">Active Travelers</p>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-white mb-2">50K+</div>
                <p className="text-primary-100 text-lg">Trips Planned</p>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-white mb-2">95%</div>
                <p className="text-primary-100 text-lg">Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </section>

        {/* Destinations Showcase */}
        <section className="py-20 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4 text-neutral-900">
                Explore Popular Destinations
              </h2>
              <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                Discover breathtaking locations loved by our community of travelers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', travelers: '2,345' },
                { name: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', travelers: '3,421' },
                { name: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', travelers: '1,987' },
                { name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80', travelers: '1,654' },
                { name: 'New York, USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80', travelers: '4,123' },
                { name: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', travelers: '2,876' },
              ].map((destination, index) => (
                <div key={index} className="group relative rounded-2xl overflow-hidden shadow-medium hover:shadow-large transition-all duration-300 cursor-pointer">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{destination.name}</h3>
                    <div className="flex items-center space-x-2 text-white/90">
                      <FiUsers className="w-4 h-4" />
                      <span className="text-sm">{destination.travelers} travelers</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-primary-700">
                    Popular
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust & Safety Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold text-sm mb-4">
                  Safety First
                </div>
                <h2 className="text-4xl font-bold text-neutral-900 leading-tight">
                  Your Safety is Our Priority
                </h2>
                <p className="text-neutral-600 text-lg leading-relaxed">
                  Travel with confidence using our comprehensive safety features including emergency alerts, real-time location sharing, and 24/7 support.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <FiShield className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-neutral-800">Emergency Alerts</div>
                      <div className="text-neutral-600">Instant notification system for urgent situations</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FiGlobe className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-neutral-800">Real-Time Translation</div>
                      <div className="text-neutral-600">Communicate effortlessly in any language</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FiMapPin className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-neutral-800">Location Services</div>
                      <div className="text-neutral-600">Stay connected with your group at all times</div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-large group">
                  <img
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"
                    alt="Travel Safety"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent"></div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-accent-400 rounded-full blur-3xl opacity-20"></div>
                <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary-400 rounded-full blur-3xl opacity-20"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-24 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-700 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
          <div className="max-w-5xl mx-auto text-center px-6 relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-primary-100 text-xl mb-10 max-w-2xl mx-auto">
              Join thousands of travelers who have discovered their perfect travel companions through ExploreEase
            </p>
            <a
              href="/planTrip"
              className="inline-flex items-center space-x-2 px-10 py-5 bg-white text-primary-700 font-bold text-xl rounded-xl shadow-2xl hover:shadow-large hover:scale-105 transition-all duration-300 group"
            >
              <span>Get Started Today</span>
              <FiArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default Home;
