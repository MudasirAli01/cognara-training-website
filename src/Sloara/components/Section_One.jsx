import React, { useEffect, useState } from 'react';

export default function Section_One() {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "Empowering Workplace Knowledge with Next-Gen Training";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    let currentIndex = 0;
    let pauseCount = 0;
    
    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        // Typing forward
        setDisplayedText(fullText.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        // Wait a moment at the end, then restart
        pauseCount++;
        if (pauseCount >= 15) {
          // Reset and start typing again
          currentIndex = 0;
          pauseCount = 0;
          setDisplayedText('');
        }
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [fullText]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="relative z-0 w-full top-0 min-h-screen bg-[#0E1A2A] text-center text-[#FFFFFF] pt-8 md:pt-12 overflow-hidden flex items-center justify-center -mt-14" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* Content - responsive padding and font sizes */}
      <div className="relative z-10 w-full max-w-2xl sm:max-w-3xl md:max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 flex flex-col items-center justify-center">
        {/* Typewriter Text */}
        <h1 
          className="font-extrabold mb-8 sm:mb-10 text-center"
          style={{ 
            fontSize: 'clamp(40px, 7vw, 72px)', 
            fontFamily: "'DM Sans', sans-serif",
            minHeight: '100px',
            lineHeight: '1.2'
          }}
        >
          <span 
            className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400"
            style={{
              textShadow: '0 0 20px rgba(34, 211, 238, 0.5), 0 0 40px rgba(99, 102, 241, 0.3), 0 0 60px rgba(167, 139, 250, 0.2)',
              animation: 'glow 2s ease-in-out infinite alternate'
            }}
          >
            {displayedText}
          </span>
          <span 
            className={`inline-block w-1 h-12 sm:h-16 ml-2 align-middle ${showCursor ? 'opacity-100' : 'opacity-0'}`}
            style={{
              background: 'linear-gradient(to bottom, #06B6D4, #8B5CF6)',
              animation: 'blink 1s infinite, glow 2s ease-in-out infinite alternate',
              verticalAlign: 'middle',
              boxShadow: '0 0 10px rgba(6, 182, 212, 0.8), 0 0 20px rgba(139, 92, 246, 0.6)'
            }}
          >
            |
          </span>
        </h1>

        {/* Intro Text */}
        <div className={`mt-6 sm:mt-8 mb-8 sm:mb-10 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <p 
            className="text-[#E4E7EF] leading-relaxed"
            style={{ fontSize: 'clamp(16px, 2.2vw, 20px)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Cognara Training helps businesses and professionals grow through practical legal knowledge, 
            immersive workplace learning, and inclusive initiatives. We combine expertise with technology 
            to create training that is <span className="text-cyan-400 font-semibold">accessible</span>, 
            <span className="text-blue-400 font-semibold"> engaging</span>, and 
            <span className="text-purple-400 font-semibold"> effective</span>.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <button 
            onClick={() => {
              const servicesSection = document.getElementById('services');
              if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="bg-[#36608F] text-[#FFFFFF] px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold shadow-lg hover:bg-[#3793BE] transition-all" 
            style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Our Services
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideInFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-100px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInFromRight {
          0% {
            opacity: 0;
            transform: translateX(100px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInFromBottom {
          0% {
            opacity: 0;
            transform: translateY(50px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes blink {
          0%, 50% {
            opacity: 1;
          }
          51%, 100% {
            opacity: 0;
          }
        }
        @keyframes glow {
          0% {
            text-shadow: 0 0 20px rgba(34, 211, 238, 0.5), 0 0 40px rgba(99, 102, 241, 0.3), 0 0 60px rgba(167, 139, 250, 0.2);
          }
          100% {
            text-shadow: 0 0 30px rgba(34, 211, 238, 0.8), 0 0 60px rgba(99, 102, 241, 0.5), 0 0 90px rgba(167, 139, 250, 0.4);
          }
        }
      `}</style>
    </section>
  );
}