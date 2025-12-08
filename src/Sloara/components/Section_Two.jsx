import React from "react";

export function Section_Two () {
  const cards = [
    {
      title: "marketing",
      description:
        "4Ps & Growth focus with campaign optimization. Intelligent automation for lead generation and brand building.",
      icon: "📈",
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Sales Operations",
      description:
        "Digital sales assistants that never sleep. Automated customer acquisition and sales processes.",
      icon: "👥",
      color: "from-pink-500 to-purple-500",
    },
    {
      title: "Client Relations",
      description:
        "24/7 automated customer happiness. Intelligent support and proactive customer care.",
      icon: "💚",
      color: "from-green-500 to-teal-400",
    },
  ];

  return (
    <section id="services" className="bg-[#0E1A2A] py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <h2 className="font-semibold text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>
          The Core Drivers of Business Growth
        </h2>
        <p className="text-[#E4E7EF] mt-2 sm:mt-4" style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}>
          Turning Your Business Engines — Marketing, Sales, and Client Relations — 
          into Self-Running Systems.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="card-hover relative rounded-2xl px-6 sm:px-8 md:px-10 py-6 sm:py-8 flex flex-col items-start min-w-[220px] sm:min-w-[320px] max-w-[400px] mx-auto bg-[#000000] text-[#FFFFFF] border-2 transition-all duration-500 ease-in-out overflow-hidden group"
            style={{ 
              minHeight: '200px', 
              fontFamily: "'DM Sans', sans-serif",
              borderColor: '#1a1a1a'
            }}
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            {/* Content */}
            <div className="relative z-10 w-full">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 bg-gradient-to-br from-cyan-400 to-blue-500 text-[#000000] shadow-lg shadow-cyan-500/50 group-hover:shadow-cyan-400/80 group-hover:scale-110 transition-all duration-300">{card.icon}</div>
              <h3 className="font-medium mb-1 sm:mb-2 text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>{card.title}</h3>
              <p className="text-[#E4E7EF] text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>{card.description}</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>
        ))}
      </div>
      
      <style>{`
        .card-hover:hover {
          transform: scale(1.05) translateY(-8px);
          border-color: #06B6D4;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.2);
        }
        .card-hover {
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
}

