import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <>
  <nav className="sticky top-0 bg-[#36608F] backdrop-blur-md flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 rounded-none shadow-md z-50 border border-[#36608F]/30 w-full" style={{ fontFamily: "'DM Sans', sans-serif" }}>

    <Link to="/" className="text-[#FFFFFF] text-base font-bold pl-2 hover:opacity-80 transition-opacity">cognara TRAINING</Link>

    <div className="flex items-center gap-4 sm:gap-6 pr-2">
      <Link 
        to="/" 
        className="text-[#FFFFFF] text-sm sm:text-base font-medium hover:opacity-80 transition-opacity"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Home
      </Link>
      <Link 
        to="/about" 
        className="text-[#FFFFFF] text-sm sm:text-base font-medium hover:opacity-80 transition-opacity"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        About
      </Link>
      <Link 
        to="/contact" 
        className="text-[#FFFFFF] text-sm sm:text-base font-medium hover:opacity-80 transition-opacity"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Contact Us
      </Link>
    </div>

  </nav>
    </>

  );
}
