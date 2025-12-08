import React from "react";
import { Brain, Target, Layers } from "lucide-react"; // lucide-react se icons

export function Section_Three() {

  const cards = [
    {
      title: "Intelligence",
      description:
        "AI agents that understand your business and act accordingly",
      icon: <Brain className="w-8 h-8" style={{ color: '#36608F' }} />,
    },
    {
      title: "Business-Focused",
      description:
        "Solutions tailored to your specific business objectives",
      icon: <Target className="w-8 h-8" style={{ color: '#36608F' }} />,
    },
    {
      title: "Pillar-Focused",
      description:
        "Targeted automation of the three critical business areas",
      icon: <Layers className="w-8 h-8" style={{ color: '#36608F' }} />,
    },
  ];

  return (
    <section className="bg-[#0E1A2A] py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 text-[#FFFFFF]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <h2 className="font-semibold text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>
          Most companies offer tools.{" "}
          <span className="text-[#36608F]">We offer solutions.</span>
        </h2>
        <p className="text-[#E4E7EF] mt-2 sm:mt-4" style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}>
          Our focus is on business understanding, not just technology
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-12 text-center">
        {cards.map((card, index) => (
          <div 
            key={index} 
            className="card-hover-icon relative flex flex-col items-center p-6 sm:p-8 rounded-2xl bg-[#000000] border-2 transition-all duration-500 ease-in-out overflow-hidden group"
            style={{ 
              borderColor: '#1a1a1a',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            {/* Content */}
            <div className="relative z-10 w-full flex flex-col items-center">
              {/* Icon inside circle */}
              <div className="w-12 h-12 sm:w-20 sm:h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 border-2 mb-4 sm:mb-6 group-hover:border-cyan-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300" style={{ borderColor: '#06B6D4' }}>
                <div className="text-white">
                  {card.icon}
                </div>
              </div>
              <h3 className="font-medium mb-1 sm:mb-2 text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>{card.title}</h3>
              <p className="text-[#E4E7EF] text-small max-w-xs group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>{card.description}</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>
        ))}
      </div>
      
      <style>{`
        .card-hover-icon:hover {
          transform: scale(1.05) translateY(-8px);
          border-color: #06B6D4;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.2);
        }
        .card-hover-icon {
          animation: pulseGlow 3s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(6, 182, 212, 0.1);
          }
          50% {
            box-shadow: 0 0 15px rgba(6, 182, 212, 0.2);
          }
        }
      `}</style>
    </section>
  );
};

