import React from 'react';
import { Briefcase, GraduationCap, Building2, Globe } from 'lucide-react';

export default function Section_Cognara() {
  const highlights = [
    {
      icon: <Briefcase className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: '#36608F' }} />,
      title: "Corporate Training",
      description: "Practical legal and workplace skills"
    },
    {
      icon: <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: '#36608F' }} />,
      title: "Immersive Learning",
      description: "Training with AV, VR, and AI technology"
    },
    {
      icon: <Building2 className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: '#36608F' }} />,
      title: "Small Business",
      description: "Affordable branding and growth services"
    },
    {
      icon: <Globe className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: '#36608F' }} />,
      title: "Social Impact",
      description: "Making learning inclusive across borders"
    }
  ];

  return (
    <section 
      className="bg-[#0E1A2A] py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 text-[#FFFFFF]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 
            className="font-semibold text-[#FFFFFF]"
            style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Key Highlights
          </h2>
        </div>

        {/* Highlights Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {highlights.map((card, index) => (
            <div
              key={index}
              className="card-hover-icon relative bg-[#132435] p-6 sm:p-8 rounded-2xl border border-[#1E3A52]/40 transition-all duration-500 hover:border-cyan-400/50 group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-[#E4E7EF] text-sm sm:text-base leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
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
}

