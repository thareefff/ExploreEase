import React from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">
              ExploreEase
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Your trusted companion for discovering amazing travel experiences and connecting with like-minded explorers worldwide.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-primary-600 transition-all duration-300 hover:scale-110">
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-primary-600 transition-all duration-300 hover:scale-110">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-primary-600 transition-all duration-300 hover:scale-110">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-primary-600 transition-all duration-300 hover:scale-110">
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Contact
                </a>
              </li>
              <li>
                <a href="/careers" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Careers
                </a>
              </li>
              <li>
                <a href="/blog" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="/privacy" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/cookies" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="/disclaimer" className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center group">
                  <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-neutral-300">
                <FiMapPin className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <span className="text-sm">123 Travel Street, Adventure City, AC 12345</span>
              </li>
              <li className="flex items-start space-x-3 text-neutral-300">
                <FiPhone className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3 text-neutral-300">
                <FiMail className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <span className="text-sm">support@exploreease.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-700 mt-8 pt-6 text-center">
          <p className="text-neutral-400 text-sm">
            &copy; {new Date().getFullYear()} ExploreEase. All rights reserved. Made with passion for travelers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
