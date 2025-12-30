import React, { useEffect, useState, useRef } from "react";
import { Sparkles, TrendingUp, Zap, Target, Rocket, BarChart3 } from 'lucide-react';

export function Section_Five() {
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

  return (
    <section 
      ref={sectionRef} 
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden" 
      style={{ 
        fontFamily: "'DM Sans', sans-serif",
        background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f8fafc 100%)'
      }}
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#3793BE] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#36608F] opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <h2 className="font-bold text-[#0A2647]" style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontFamily: "'DM Sans', sans-serif" }}>
              Experience the Future
            </h2>
          </div>
          
          <p className="text-[#3793BE] text-xl sm:text-2xl font-semibold mb-4">
            Transform Your Business with Next-Gen Solutions
          </p>
          
          <p className="text-[#5A6C7D] max-w-3xl mx-auto leading-relaxed" style={{ fontSize: 'clamp(16px, 2vw, 18px)' }}>
            Imagine having autonomous workflows that power every part of your business. Our innovative digital solutions deliver measurable results.
          </p>
        </div>

        {/* Solutions Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Marketing Solutions */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3793BE]/10 to-[#36608F]/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col border border-gray-100">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#3793BE] to-[#36608F] rounded-xl mb-6 mx-auto group-hover:scale-105 transition-transform duration-300">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-center flex-grow">
                <div className="text-4xl font-bold text-[#3793BE] mb-3 group-hover:scale-105 transition-transform duration-300">
                  8+
                </div>
                <h3 className="text-xl font-bold text-[#0A2647] mb-3">
                  Marketing Solutions
                </h3>
                <p className="text-[#5A6C7D] text-sm leading-relaxed mb-4">
                  Automated campaigns, content creation, and customer engagement tools powered by AI
                </p>
                <div className="flex items-center justify-center gap-2 text-[#3793BE] font-semibold text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>Boost ROI by 300%</span>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-center gap-2 text-xs text-[#5A6C7D]">
                  <Target className="w-4 h-4" />
                  <span>AI-Powered Automation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sales Solutions */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3793BE]/10 to-[#36608F]/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col border border-gray-100">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#3793BE] to-[#36608F] rounded-xl mb-6 mx-auto group-hover:scale-105 transition-transform duration-300">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-center flex-grow">
                <div className="text-4xl font-bold text-[#3793BE] mb-3 group-hover:scale-105 transition-transform duration-300">
                  65+
                </div>
                <h3 className="text-xl font-bold text-[#0A2647] mb-3">
                  Sales Solutions
                </h3>
                <p className="text-[#5A6C7D] text-sm leading-relaxed mb-4">
                  Smart lead generation, pipeline management, and conversion optimization systems
                </p>
                <div className="flex items-center justify-center gap-2 text-[#3793BE] font-semibold text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>Increase Sales by 250%</span>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-center gap-2 text-xs text-[#5A6C7D]">
                  <Zap className="w-4 h-4" />
                  <span>Real-Time Analytics</span>
                </div>
              </div>
            </div>
          </div>

          {/* Support Solutions */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3793BE]/10 to-[#36608F]/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col border border-gray-100">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#3793BE] to-[#36608F] rounded-xl mb-6 mx-auto group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-center flex-grow">
                <div className="text-4xl font-bold text-[#3793BE] mb-3 group-hover:scale-105 transition-transform duration-300">
                  9+
                </div>
                <h3 className="text-xl font-bold text-[#0A2647] mb-3">
                  Support Solutions
                </h3>
                <p className="text-[#5A6C7D] text-sm leading-relaxed mb-4">
                  24/7 automated customer support, chatbots, and intelligent ticketing systems
                </p>
                <div className="flex items-center justify-center gap-2 text-[#3793BE] font-semibold text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>Reduce Response Time 80%</span>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-center gap-2 text-xs text-[#5A6C7D]">
                  <Target className="w-4 h-4" />
                  <span>24/7 Availability</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}
