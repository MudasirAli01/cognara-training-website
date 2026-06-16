import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Linkedin } from "lucide-react";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#0E1A2A] py-8 sm:py-12 border-t-2" style={{ borderColor: '#36608F', fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[#FFFFFF] text-xl font-bold mb-4 flex items-center gap-0">
              <img src={logo} alt="Cognara Logo" className="h-12 sm:h-14 w-auto object-contain -mr-1 sm:-mr-1.5" style={{ clipPath: 'inset(0 15% 0 15%)' }} />
              <span>Cognara <span className="text-[#3793BE]">Training</span></span>
            </h3>
            <p className="text-[#E4E7EF] text-sm leading-relaxed mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Empowering businesses and professionals through practical legal knowledge, 
              immersive workplace learning, and inclusive initiatives.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.facebook.com/cognaratraining"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#36608F] flex items-center justify-center text-white hover:bg-[#3793BE] transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/cognara-training/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#36608F] flex items-center justify-center text-white hover:bg-[#3793BE] transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h4 className="text-[#FFFFFF] text-base font-semibold mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              FAQ
            </h4>
            <Link
              to="/faq"
              className="inline-block bg-[#3793BE] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#2d7aa0] hover:scale-105 transition-all duration-300 shadow-lg text-sm"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              View All FAQs
            </Link>
            <p className="text-[#E4E7EF] text-xs mt-3 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Find answers to common questions about our services and training programs.
            </p>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[#FFFFFF] text-base font-semibold mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#E4E7EF] text-sm hover:text-[#3793BE] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#E4E7EF] text-sm hover:text-[#3793BE] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#36608F]/30 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#3793BE] text-sm text-center md:text-left" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              © 2025 Cognara Training. All rights reserved.
            </p>
            <p className="text-[#E4E7EF] text-sm text-center md:text-right" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Made with <span className="text-[#3793BE]">❤</span> for better workplace learning
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
