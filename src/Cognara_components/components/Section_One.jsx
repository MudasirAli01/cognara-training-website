import React, { useEffect, useState } from 'react';

export default function Section_One() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in on mount
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <section className="relative z-0 w-full top-0 min-h-screen overflow-hidden flex items-center justify-center -mt-14" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80" 
          alt="Modern collaborative workspace" 
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/75"></div>
        {/* Additional subtle pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/30"></div>
      </div>

      {/* Main container - grid layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Left side - Text Content */}
          <div className="text-center lg:text-left">
            <h1 
              className="font-extrabold leading-tight mb-6 text-[#0A2647]"
              style={{ 
                fontSize: 'clamp(32px, 6vw, 64px)',
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: '-0.02em',
                lineHeight: '1.2'
              }}
            >
              Empowering Workplace Knowledge with Next Gen Training
            </h1>
            <p 
              className="mt-6 sm:mt-8 text-[#5A6C7D] leading-relaxed"
              style={{ 
                fontSize: 'clamp(16px, 2.5vw, 20px)',
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: '1.7',
                fontWeight: '400'
              }}
            >
               Cognara Training helps businesses and professionals grow through expert legal knowledge, immersive workplace learning, and inclusive services. We combine our expertise in Industrial Relations with emerging technology to create Corporate Training that is accessible, engaging, and effective.
            </p>
            <div className="mt-10 sm:mt-12 flex flex-wrap gap-4 justify-center lg:justify-start items-center">
              <button 
                onClick={() => {
                  const servicesSection = document.getElementById('services');
                  if (servicesSection) {
                    servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="bg-[#3793BE] text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-[#2d7aa0] hover:scale-105 transition-all duration-300"
                style={{ 
                  fontSize: 'clamp(16px, 2vw, 18px)',
                  fontFamily: "'DM Sans', sans-serif"
                }}
              >
                Get Started
              </button>
              
              <button 
                onClick={() => {
                  if (window.Calendly) {
                    window.Calendly.initPopupWidget({ url: 'https://calendly.com/mudasirali-cognaratraining' });
                  } else {
                    alert('Calendly is loading, please try again in a moment.');
                  }
                }}
                className="font-semibold shadow-lg hover:scale-105 transition-all duration-300"
                style={{
                  background: '#4a90d9',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontFamily: "'DM Sans', sans-serif"
                }}
              >
                📅 Book a Session
              </button>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
                  alt="Professional English men and women collaborating" 
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              {/* Overlay gradient for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/20 to-transparent"></div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#3793BE] opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#0A2647] opacity-10 rounded-full blur-2xl"></div>
          </div>

        </div>
      </div>


    </section>
  );
}