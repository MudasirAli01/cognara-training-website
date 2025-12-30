import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navbarRef = useRef(null);

  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setIsServicesOpen(false);
  }, [location]);

  // Handle scroll effect and click outside
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsServicesOpen(false);
        // Don't close mobile menu on outside click to prevent UX issues
      }
    };

    const handleResize = () => {
      // Close mobile menu when resizing to desktop
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    // Add event listeners
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);

    // Initial check for mobile
    handleResize();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleServices = (e) => {
    e.preventDefault();
    setIsServicesOpen(!isServicesOpen);
  };

  return (
    <nav 
      ref={navbarRef}
      className="fixed w-full z-50 bg-[#0A2647] shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div>
              <div className="text-white font-bold text-sm sm:text-base">cognara</div>
              <div className="text-white font-bold text-sm sm:text-base tracking-wider">TRAINING</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link to="/" className="text-white font-medium hover:text-cyan-300 transition-colors text-sm">
              Home
            </Link>
            
            <Link to="/about" className="text-white font-medium hover:text-cyan-300 transition-colors text-sm">
              About
            </Link>
            
            <Link to="/contact" className="text-white font-medium hover:text-cyan-300 transition-colors text-sm">
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button - Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none z-50"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white my-1 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`fixed top-0 right-0 h-full w-3/4 max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 pt-16 px-6 overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col space-y-4 py-6">
            <Link 
              to="/" 
              className={`text-lg font-medium py-3 px-4 rounded-md transition-colors ${location.pathname === '/' ? 'bg-[#0A2647] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            
            <Link 
              to="/about" 
              className={`text-lg font-medium py-3 px-4 rounded-md transition-colors ${location.pathname === '/about' ? 'bg-[#0A2647] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            
            <Link 
              to="/contact" 
              className={`text-lg font-medium py-3 px-4 rounded-md transition-colors ${location.pathname === '/contact' ? 'bg-[#0A2647] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </div>
          
          {/* Close button for mobile */}
          <button 
            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 focus:outline-none"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile menu overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-70 z-40 md:hidden transition-opacity duration-300"
          onClick={() => {
            setIsOpen(false);
            setIsServicesOpen(false);
          }}
          style={{
            backdropFilter: 'blur(2px)',
            WebkitBackdropFilter: 'blur(2px)'
          }}
        />
      )}
    </nav>
  );
};

export default Navbar;
