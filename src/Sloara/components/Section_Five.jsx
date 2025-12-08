import React from "react";

  export  function Section_Five () {
    return (
      <section className="relative bg-[#0E1A2A] py-10 sm:py-16 px-4 sm:px-6 text-center text-[#FFFFFF]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {/* Heading */}
        <h2 className="font-bold mb-6 sm:mb-10 text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>Experience the Future</h2>

        {/* Tagline */}
        <p className="italic mt-4 sm:mt-6 text-[#3793BE]" style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}>
          <span role="img" aria-label="lightning">1</span>
          Imagine having autonomous workflows that power every part of your business
        </p>

        {/* Solutions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mt-6 sm:mt-10">
          {/* Marketing */}
          <div className="card-hover-solution bg-[#000000] rounded-xl p-4 sm:p-6 flex flex-col items-center border-2 transition-all duration-500 ease-in-out relative overflow-hidden group" style={{ borderColor: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}>
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            <div className="relative z-10 w-full flex flex-col items-center">
              <div className="text-2xl sm:text-4xl bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>8</div>
              <h3 className="mt-2 sm:mt-4 font-medium text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>Marketing Solutions</h3>
              <p className="text-small text-[#E4E7EF] group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>Digital Employee</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>

          {/* Sales */}
          <div className="card-hover-solution bg-[#000000] rounded-xl p-4 sm:p-6 flex flex-col items-center border-2 transition-all duration-500 ease-in-out relative overflow-hidden group" style={{ borderColor: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}>
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            <div className="relative z-10 w-full flex flex-col items-center">
              <div className="text-2xl sm:text-4xl bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>65</div>
              <h3 className="mt-2 sm:mt-4 font-medium text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>Sales Solutions</h3>
              <p className="text-small text-[#E4E7EF] group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>Digital Employee</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>

          {/* Support */}
          <div className="card-hover-solution bg-[#000000] rounded-xl p-4 sm:p-6 flex flex-col items-center border-2 transition-all duration-500 ease-in-out relative overflow-hidden group" style={{ borderColor: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}>
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            <div className="relative z-10 w-full flex flex-col items-center">
              <div className="text-2xl sm:text-4xl bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>9a</div>
              <h3 className="mt-2 sm:mt-4 font-medium text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>Support Solutions</h3>
              <p className="text-small text-[#E4E7EF] group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>Digital Employee</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>
        </div>
        
        <style>{`
          .card-hover-solution:hover {
            transform: scale(1.05) translateY(-8px);
            border-color: #06B6D4;
            box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.2);
          }
          .card-hover-solution {
            animation: pulseGlow 3s ease-in-out infinite;
          }
        `}</style>

        {/* Button */}
        <div className="mt-6 sm:mt-10">
          <a
            href="#"
            className="inline-block text-[#FFFFFF] px-4 sm:px-8 py-2 sm:py-3 rounded-lg shadow-lg hover:opacity-90 transition-all font-semibold"
            style={{ backgroundColor: '#36608F', fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Book a Demo
          </a>
        </div>
      </section>
    );
  };
