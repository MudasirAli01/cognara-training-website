import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className="sticky top-0 bg-[#0E1A2A] backdrop-blur-md flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 rounded-none shadow-md z-50 w-full" style={{ fontFamily: "'DM Sans', sans-serif" }}>

        <Link to="/" className="pl-2 hover:opacity-80 transition-opacity flex items-center gap-0">
          <img src={logo} alt="Cognara Logo" className="h-12 sm:h-14 w-auto object-contain transition-transform hover:scale-105 -mr-1 sm:-mr-1.5" style={{ clipPath: 'inset(0 15% 0 15%)' }} />
          <span className="text-[#FFFFFF] text-lg sm:text-xl font-bold">Cognara <span className="text-[#3793BE]">Training</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 pr-2">
          <Link 
            to="/" 
            className="text-[#FFFFFF] text-sm font-medium hover:text-[#3793BE] transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Home
          </Link>
          
          <Link 
            to="/about" 
            className="text-[#FFFFFF] text-sm font-medium hover:text-[#3793BE] transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            About Us
          </Link>
          
          {/* Services Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="text-[#FFFFFF] text-sm font-medium hover:text-[#3793BE] transition-colors flex items-center gap-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Services
              <svg className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {isServicesOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-2 z-50 animate-fadeIn">
                <Link 
                  to="/services/training" 
                  className="block px-4 py-2 text-gray-700 hover:text-[#3793BE] transition-all duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  onClick={() => setIsServicesOpen(false)}
                >
                  Corporate Training
                </Link>
                <Link 
                  to="/services/development" 
                  className="block px-4 py-2 text-gray-700 hover:text-[#3793BE] transition-all duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  onClick={() => setIsServicesOpen(false)}
                >
                  Software Development
                </Link>
                <Link 
                  to="/services/consulting" 
                  className="block px-4 py-2 text-gray-700 hover:text-[#3793BE] transition-all duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  onClick={() => setIsServicesOpen(false)}
                >
                  Consulting Services
                </Link>
              </div>
            )}
          </div>
          
          <Link 
            to="/contact" 
            className="text-[#FFFFFF] text-sm font-medium hover:text-[#3793BE] transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Contact Us
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none z-50"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white my-1 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>

      </nav>

      {/* Scroll Progress Bar */}
      <div className="sticky top-[60px] sm:top-[64px] w-full h-1 bg-gray-200/20 z-40">
        <div 
          className="h-full bg-gradient-to-r from-[#3793BE] via-[#36608F] to-[#3793BE] transition-all duration-200 ease-out shadow-lg"
          style={{ 
            width: `${scrollProgress}%`,
            boxShadow: '0 0 10px rgba(55, 147, 190, 0.6), 0 0 20px rgba(55, 147, 190, 0.4)'
          }}
        ></div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 h-full w-3/4 max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 pt-16 px-6 overflow-y-auto ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col space-y-4 py-6">
          <Link 
            to="/" 
            className="text-lg font-medium py-3 px-4 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(false)}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Home
          </Link>
          
          {/* Mobile Services Dropdown */}
          <div>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="w-full text-left text-lg font-medium py-3 px-4 rounded-md text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-between"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Services
              <svg className={`w-5 h-5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div className={`overflow-hidden transition-all duration-300 ${isServicesOpen ? 'max-h-48' : 'max-h-0'}`}>
              <div className="ml-6 mt-2 space-y-2">
                <Link 
                  to="/services/training" 
                  className="block py-2 px-4 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsServicesOpen(false);
                  }}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Corporate Training
                </Link>
                <Link 
                  to="/services/development" 
                  className="block py-2 px-4 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsServicesOpen(false);
                  }}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Software Development
                </Link>
                <Link 
                  to="/services/consulting" 
                  className="block py-2 px-4 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsServicesOpen(false);
                  }}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Consulting Services
                </Link>
              </div>
            </div>
          </div>
          
          <Link 
            to="/about" 
            className="text-lg font-medium py-3 px-4 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(false)}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className="text-lg font-medium py-3 px-4 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(false)}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Contact Us
          </Link>
        </div>

        {/* Close button */}
        <button 
          className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 focus:outline-none"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
}
