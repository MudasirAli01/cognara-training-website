import React, { useEffect, useState } from 'react';
import { Briefcase, GraduationCap, Building2, Globe, ArrowRight, X, Brain, Cpu, Zap, Sparkles } from 'lucide-react';

export default function Section_Cognara() {
  const [isVisible, setIsVisible] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);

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

    const element = document.getElementById('cognara-highlights');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const highlights = [
    {
      icon: <Briefcase className="w-7 h-7 sm:w-8 sm:h-8" />,
      title: "Corporate Training",
      description: "Practical legal and workplace skills",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8" />,
      title: "Immersive Learning",
      description: "Training with AV, VR, and AI technology",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Building2 className="w-7 h-7 sm:w-8 sm:h-8" />,
      title: "Small Business",
      description: "Affordable branding and growth services",
      gradient: "from-green-500 to-teal-400"
    },
    {
      icon: <Globe className="w-7 h-7 sm:w-8 sm:h-8" />,
      title: "Social Impact",
      description: "Making learning inclusive across borders",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section 
      id="cognara-highlights"
      className="relative bg-[#0E1A2A] py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Highlights Cards Section */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Heading - Now part of cards section */}
          <div className="text-center mb-4 sm:mb-6">
            <h2 
              className="font-semibold mb-2 sm:mb-3"
              style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Key Highlights
              </span>
            </h2>
            <p 
              className="text-[#E4E7EF] max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Discover what makes Cognara Training the leading choice for professional development
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-4 sm:mb-6">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className={`cognara-card group relative bg-[#000000] rounded-2xl p-6 sm:p-8 border-2 transition-all duration-500 ease-in-out overflow-hidden`}
              style={{ 
                borderColor: '#1a1a1a',
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${highlight.gradient} opacity-10`}></div>
              
              {/* Shine effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              
              {/* Icon */}
              <div className={`relative z-10 w-16 h-16 sm:w-18 sm:h-18 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${highlight.gradient} text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                {highlight.icon}
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 
                  className="font-semibold mb-2 text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300"
                  style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  {highlight.title}
                </h3>
                <p 
                  className="text-[#E4E7EF] text-small group-hover:text-[#FFFFFF] transition-colors duration-300"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {highlight.description}
                </p>
              </div>
              
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
            </div>
          ))}
          </div>
        </div>

        {/* Detailed Highlights Section */}
        <div className={`mt-4 sm:mt-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Corporate Training */}
            <div className="group relative bg-[#000000] rounded-2xl p-6 sm:p-8 border-2 border-[#1a1a1a] transition-all duration-500 ease-in-out overflow-hidden hover:border-cyan-500/50">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-blue-500/10"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Corporate Training
                  </h3>
                </div>
                <p className="text-[#E4E7EF] leading-relaxed text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Practical legal and workplace skills. Our comprehensive corporate training programs equip your team with essential legal knowledge and workplace competencies. We deliver hands-on, real-world training that directly applies to your business operations, ensuring your employees are well-prepared to handle legal matters and workplace challenges effectively.
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.3), 0 0 40px rgba(6, 182, 212, 0.2)' }}></div>
            </div>

            {/* Immersive Learning */}
            <div className="group relative bg-[#000000] rounded-2xl p-6 sm:p-8 border-2 border-[#1a1a1a] transition-all duration-500 ease-in-out overflow-hidden hover:border-purple-500/50">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] group-hover:text-purple-300 transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Immersive Learning
                  </h3>
                </div>
                <p className="text-[#E4E7EF] leading-relaxed text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Training with AV, VR, and AI technology. Experience the future of learning with our cutting-edge immersive training solutions. We leverage Audio-Visual (AV), Virtual Reality (VR), and Artificial Intelligence (AI) technologies to create engaging, interactive learning experiences that enhance retention and make training more effective and enjoyable.
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(167, 139, 250, 0.3), 0 0 40px rgba(167, 139, 250, 0.2)' }}></div>
            </div>

            {/* Small Business */}
            <div className="group relative bg-[#000000] rounded-2xl p-6 sm:p-8 border-2 border-[#1a1a1a] transition-all duration-500 ease-in-out overflow-hidden hover:border-green-500/50">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-green-500/10 via-teal-500/10 to-green-500/10"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-400 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] group-hover:text-green-300 transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Small Business
                  </h3>
                </div>
                <p className="text-[#E4E7EF] leading-relaxed text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Affordable branding and growth services. We understand that small businesses need cost-effective solutions without compromising quality. Our affordable branding and growth services are specifically designed to help small businesses establish a strong market presence, build their brand identity, and achieve sustainable growth without breaking the bank.
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(34, 197, 94, 0.3), 0 0 40px rgba(34, 197, 94, 0.2)' }}></div>
            </div>

            {/* Social Impact */}
            <div className="group relative bg-[#000000] rounded-2xl p-6 sm:p-8 border-2 border-[#1a1a1a] transition-all duration-500 ease-in-out overflow-hidden hover:border-orange-500/50">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500/10 via-red-500/10 to-orange-500/10"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] group-hover:text-orange-300 transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Social Impact
                  </h3>
                </div>
                <p className="text-[#E4E7EF] leading-relaxed text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Making learning inclusive across borders. We believe that quality education and training should be accessible to everyone, regardless of geographical location or socioeconomic status. Our social impact initiatives focus on breaking down barriers, creating inclusive learning opportunities, and making professional development accessible to individuals and communities worldwide.
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(249, 115, 22, 0.3), 0 0 40px rgba(249, 115, 22, 0.2)' }}></div>
            </div>
          </div>
        </div>

        {/* Call-to-Action */}
        <div className={`mt-12 sm:mt-16 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 border-2 border-cyan-500/30 max-w-3xl">
            <h3 
              className="font-bold mb-6"
              style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Explore How Cognara Can Transform Your Workplace
              </span>
            </h3>
            
            <button
              onClick={() => setShowAIModal(true)}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="relative z-10">Get Started Today</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .cognara-card {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .cognara-card:hover {
          transform: scale(1.05) translateY(-8px);
          border-color: #06B6D4;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.2);
        }
        
        .cognara-card {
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

      {/* AI Graphics Modal */}
      {showAIModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-all duration-300 px-4 sm:px-6"
          onClick={() => setShowAIModal(false)}
        >
          <div 
            className="relative bg-[#000000] rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border-2 border-cyan-500/50 animate-modalFadeIn"
            onClick={(e) => e.stopPropagation()}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowAIModal(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-400 transition-all duration-300 hover:scale-110"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 md:p-12">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 mb-4 animate-pulse">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <h2 
                  className="font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
                  style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  AI-Powered Training Solutions
                </h2>
                <p className="text-[#E4E7EF] text-lg" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Experience the future of workplace learning
                </p>
              </div>

              {/* AI Graphics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* AI Brain Visualization */}
                <div className="relative bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl p-6 border-2 border-cyan-500/30 overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                        <Brain className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">AI Intelligence</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-cyan-500/20 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-progress" style={{ width: '85%' }}></div>
                      </div>
                      <div className="h-2 bg-cyan-500/20 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-progress" style={{ width: '92%', animationDelay: '0.2s' }}></div>
                      </div>
                      <div className="h-2 bg-cyan-500/20 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-progress" style={{ width: '78%', animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Neural Network */}
                <div className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border-2 border-purple-500/30 overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                        <Cpu className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">Neural Networks</h3>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-purple-400/20 to-pink-500/20 border border-purple-400/30 flex items-center justify-center animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>
                          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-pink-500"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Machine Learning */}
                <div className="relative bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-xl p-6 border-2 border-green-500/30 overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">Machine Learning</h3>
                    </div>
                    <div className="flex items-end gap-2 h-24">
                      {[40, 60, 80, 70, 90, 75, 85].map((height, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-gradient-to-t from-green-400 to-teal-500 rounded-t animate-barRise"
                          style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Sparkles */}
                <div className="relative bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl p-6 border-2 border-orange-500/30 overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">AI Innovation</h3>
                    </div>
                    <div className="relative h-24">
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-orange-400 to-red-500 animate-sparkle"
                          style={{
                            left: `${(i * 8) % 100}%`,
                            top: `${(i * 15) % 80}%`,
                            animationDelay: `${i * 0.2}s`,
                            animationDuration: `${2 + (i % 3)}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  'Intelligent Automation',
                  'Personalized Learning',
                  'Real-time Analytics'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                    <span className="text-cyan-300 font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <button
                  onClick={() => {
                    setShowAIModal(false);
                    const servicesSection = document.getElementById('services');
                    if (servicesSection) {
                      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-modalFadeIn {
          animation: modalFadeIn 0.3s ease-out;
        }
        @keyframes progress {
          from {
            width: 0%;
          }
        }
        .animate-progress {
          animation: progress 2s ease-out forwards;
        }
        @keyframes barRise {
          from {
            height: 0%;
          }
        }
        .animate-barRise {
          animation: barRise 1.5s ease-out forwards;
        }
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

