import React, { useEffect, useState, useRef } from "react";
import { Brain, Target, Layers } from "lucide-react";

export function Section_Three() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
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
    <section ref={sectionRef} className="bg-[#FAF8F3] py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 text-[#2C3E50]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Heading */}
      <div className={`text-center max-w-3xl mx-auto mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="font-semibold text-[#1a2a3a]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>
          Most companies offer tools.{" "}
          <span className="text-[#36608F]">We offer solutions.</span>
        </h2>
        <p className="text-[#4A5568] mt-2 sm:mt-4" style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}>
          Our focus is on business understanding, not just technology
        </p>
      </div>

      {/* Cards Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {cards.map((card, index) => (
          <div
            key={index}
            className="card-hover-icon relative bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] transition-all duration-500 hover:border-[#36608F] group shadow-sm"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-[#1a2a3a] group-hover:text-[#36608F] transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-[#4A5568] text-sm sm:text-base leading-relaxed">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <style>{`
        .card-hover-icon:hover {
          transform: scale(1.05) translateY(-8px);
          border-color: #36608F;
          box-shadow: 0 20px 40px rgba(54, 96, 143, 0.15), 0 0 60px rgba(54, 96, 143, 0.1);
        }
        .card-hover-icon {
          animation: pulseGlow 3s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          }
          50% {
            box-shadow: 0 4px 12px rgba(54, 96, 143, 0.1);
          }
        }
      `}</style>
    </section>
  );
};

