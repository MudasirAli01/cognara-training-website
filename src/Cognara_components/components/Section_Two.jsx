import React, { useState, useEffect, useRef } from "react";
import { Briefcase, GraduationCap, Building2, Globe, X, CheckCircle, Users, BookOpen, Headphones, Wrench, Brain, Shield } from "lucide-react";
import { useNavigate } from 'react-router-dom';

export function Section_Two () {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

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

  const highlights = [
    {
      title: "Corporate Training",
      description: "Practical legal and workplace skills",
      icon: <Briefcase className="w-8 h-8" style={{ color: '#36608F' }} />,
      link: "/services/training",
      cta: "Learn More"
    },
    {
      title: "Immersive Learning",
      description: "Training with AV, VR, and AI technology",
      icon: <GraduationCap className="w-8 h-8" style={{ color: '#36608F' }} />,
      link: "/services/development",
      cta: "Explore Technology"
    },
    {
      title: "Small Business",
      description: "Affordable branding and growth services",
      icon: <Building2 className="w-8 h-8" style={{ color: '#36608F' }} />,
      link: "/services/consulting",
      cta: "Get Started"
    },
    {
      title: "Social Impact",
      description: "Making learning inclusive across borders",
      icon: <Globe className="w-8 h-8" style={{ color: '#36608F' }} />,
      link: "/about",
      cta: "Our Mission"
    },
  ];

  return (
    <section ref={sectionRef} className="bg-[#0E1A2A] py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 text-[#FFFFFF]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Heading */}
      <div className={`text-center max-w-3xl mx-auto mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="font-semibold text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>
          Key Highlights
        </h2>
        {/* Divider Line */}
        <div className="w-20 h-1 bg-gradient-to-r from-[#36608F] via-[#3793BE] to-[#36608F] mx-auto rounded-full mt-4"></div>
      </div>

      {/* Cards Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {highlights.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(card.link)}
            className="card-hover-icon relative bg-[#132435] p-6 sm:p-8 rounded-2xl border border-[#1E3A52]/40 transition-all duration-500 hover:border-cyan-400/50 group cursor-pointer"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-[#E4E7EF] text-sm sm:text-base leading-relaxed mb-4">
                {card.description}
              </p>
              <button className="mt-4 px-6 py-2 bg-gradient-to-r from-[#36608F] to-[#3793BE] text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300">
                {card.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Call-to-Action Button */}
      <div className="text-center mt-12 sm:mt-16">
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-block px-8 py-4 bg-gradient-to-r from-[#36608F] to-[#3793BE] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
          style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}
        >
          Explore how Cognara can transform your workplace
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-all duration-300 px-4 overflow-y-auto py-8"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="relative bg-[#0E1A2A] rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#36608F] animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="sticky top-4 right-4 float-right z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[#36608F] hover:bg-[#3793BE] text-white transition-all duration-300 hover:scale-110 mr-4"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 md:p-12 clear-both">
              {/* Hero Section */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#36608F] to-[#3793BE] mb-6 animate-pulse">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h2 
                  className="font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
                  style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Transform Your Workplace
                </h2>
                <p className="text-[#E4E7EF] text-lg max-w-3xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Building Smarter Workplaces Through Training & Technology
                </p>
              </div>

              {/* Core Business */}
              <div className="mb-12 p-6 bg-[#132435] rounded-xl border border-[#36608F]/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#36608F] to-[#3793BE] flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Core Business</h3>
                </div>
                <p className="text-[#E4E7EF] leading-relaxed mb-4">
                  Our core services empower organisations to improve compliance, reduce risk, and enhance workforce skills. From practical legal workshops to cutting-edge immersive training, we help workplaces prepare for today and tomorrow.
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                
                {/* Corporate Training Workshops */}
                <div className="bg-gradient-to-br from-[#132435] to-[#0E1A2A] p-6 rounded-xl border border-[#36608F]/30 hover:border-[#3793BE] transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#36608F] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Corporate Training Workshops</h4>
                  </div>
                  <p className="text-[#E4E7EF] text-sm mb-4">
                    Our workshops are designed for non-lawyers, making complex legal knowledge easy to understand and apply.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Contract Law Essentials – Confidence in everyday agreements",
                      "Industrial Relations Law for HR – Navigating workplace regulations",
                      "Family Law in the Workplace – Supporting parents and employees",
                      "Legal Literacy – Empowering staff with everyday knowledge"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[#E4E7EF] text-sm">
                        <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* IR Software Solutions */}
                <div className="bg-gradient-to-br from-[#132435] to-[#0E1A2A] p-6 rounded-xl border border-[#36608F]/30 hover:border-[#3793BE] transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#36608F] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white">IR Software Solutions</h4>
                  </div>
                  <p className="text-[#E4E7EF] text-sm mb-4">
                    We make compliance smarter with our licensable software:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Automatically interprets workplace agreements",
                      "Simplifies compliance reporting",
                      "Subscription model with scalable access"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[#E4E7EF] text-sm">
                        <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Immersive Workplace Learning */}
                <div className="bg-gradient-to-br from-[#132435] to-[#0E1A2A] p-6 rounded-xl border border-[#36608F]/30 hover:border-[#3793BE] transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#36608F] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Headphones className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Immersive Workplace Learning</h4>
                  </div>
                  <p className="text-[#E4E7EF] text-sm mb-4">
                    We bring training into the workflow:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "AV Integration & 360° Tours – Safer inductions and real-time learning",
                      "AI Agents – Instant HR and compliance guidance",
                      "VR/AR Training – Safe, simulated environments for job training"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[#E4E7EF] text-sm">
                        <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Apprentice Project - AppM8 */}
                <div className="bg-gradient-to-br from-[#132435] to-[#0E1A2A] p-6 rounded-xl border border-[#36608F]/30 hover:border-[#3793BE] transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#36608F] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Wrench className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Apprentice Project – AppM8</h4>
                  </div>
                  <p className="text-[#E4E7EF] text-sm mb-4">
                    A hands-free, voice-enabled assistant for apprentices in the trades:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Real-time problem solving on site",
                      "Trade-specific guidance (carpentry, electrical, plumbing)",
                      "Australian standards compliance"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[#E4E7EF] text-sm">
                        <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Footer */}
              <div className="text-center pt-8 border-t border-[#36608F]/30">
                <p className="text-[#E4E7EF] mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Ready to transform your workplace?
                </p>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    navigate('/contact');
                  }}
                  className="px-8 py-3 bg-gradient-to-r from-[#36608F] to-[#3793BE] text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
                  style={{ fontSize: 'clamp(14px, 2vw, 16px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }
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