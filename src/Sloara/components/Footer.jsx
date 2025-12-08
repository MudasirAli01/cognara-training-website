import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0E1A2A] py-4 sm:py-6 border-t-2" style={{ borderColor: '#36608F', fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-xs sm:max-w-6xl mx-auto flex flex-col items-center text-small space-y-2 sm:space-y-3">
        {/* Links */}
        <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-6">
          <a
            href="#"
            className="transition text-[#E4E7EF] hover:text-[#3793BE]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Datenschutz
          </a>
          <a
            href="#"
            className="transition text-[#E4E7EF] hover:text-[#3793BE]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Impressum
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-[#3793BE]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          © 2025 Cognara Training. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
