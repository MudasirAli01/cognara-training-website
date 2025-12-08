import React, { useEffect, useState } from 'react';
import Navbar from '../Sloara/components/Header';
import Footer from '../Sloara/components/Footer';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const values = [
    {
      title: "Innovation",
      description: "Using AI, VR, and immersive tools to change how training is delivered"
    },
    {
      title: "Accessibility",
      description: "Ensuring knowledge is available to all professionals, regardless of background"
    },
    {
      title: "Social Impact",
      description: "Creating programs that give back, both in Australia and abroad"
    }
  ];

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-12" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="max-w-7xl mx-auto">
          {/* Main Heading */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 
              className="font-extrabold mb-4 text-[#0E1A2A]"
              style={{ 
                fontSize: 'clamp(48px, 8vw, 72px)', 
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: '-0.02em',
                lineHeight: '1.1'
              }}
            >
              About Cognara Training
            </h1>
            
            <p 
              className="text-[#36608F] font-semibold mb-8"
              style={{ fontSize: 'clamp(20px, 2.5vw, 24px)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Training's complicated. We're not.
            </p>
          </div>

          {/* About Section with Image */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-20 items-center transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Image Side */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: '4/5', minHeight: '500px' }}>
                {/* Placeholder Image with Brand Colors */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#36608F] via-[#3793BE] to-[#0E1A2A] flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Abstract professional training illustration */}
                    <circle cx="200" cy="150" r="80" fill="#3793BE" opacity="0.3"/>
                    <rect x="120" y="250" width="160" height="120" rx="10" fill="#36608F" opacity="0.4"/>
                    <path d="M150 300 L200 270 L250 300 L200 330 Z" fill="#E4E7EF" opacity="0.8"/>
                    <circle cx="150" cy="350" r="20" fill="#3793BE"/>
                    <circle cx="250" cy="350" r="20" fill="#3793BE"/>
                  </svg>
                </div>
                
                {/* Decorative Shape Overlay (Brand Blue) */}
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#36608F] to-[#3793BE] rounded-t-full opacity-80" style={{ transform: 'translate(-20%, 20%) scale(1.5)' }}></div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <h2 
                className="font-extrabold mb-6 text-[#0E1A2A]"
                style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.01em' }}
              >
                Our Story
              </h2>
              <p 
                className="text-[#0E1A2A] leading-relaxed mb-6"
                style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', fontFamily: "'DM Sans', sans-serif" }}
              >
                Cognara Training is both a <span className="font-bold text-[#36608F]">professional training platform</span> and a <span className="font-bold text-[#36608F]">learning consultancy</span>, built to simplify workplace education and support businesses doing real work.
              </p>
              
              <p 
                className="text-[#0E1A2A] leading-relaxed mb-6"
                style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', fontFamily: "'DM Sans', sans-serif" }}
              >
                We combine expert consultants with easy-to-use technology, giving teams the confidence to manage training and development without the overwhelm.
              </p>
              
              <p 
                className="text-[#0E1A2A] leading-relaxed"
                style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', fontFamily: "'DM Sans', sans-serif" }}
              >
                Whether you're in the office or working remotely, we help make learning part of how you work, not a barrier to getting work done.
              </p>
            </div>
          </div>

          {/* Mission & Vision Split Section */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Mission - Dark Background */}
            <div className="bg-[#0E1A2A] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
              {/* Background Image Placeholder */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#36608F]/20 to-[#3793BE]/20">
                  <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="200" cy="200" r="150" stroke="#3793BE" strokeWidth="2" opacity="0.3"/>
                    <circle cx="200" cy="200" r="100" stroke="#36608F" strokeWidth="2" opacity="0.3"/>
                    <circle cx="200" cy="200" r="50" fill="#3793BE" opacity="0.2"/>
                  </svg>
                </div>
              </div>
              
              <div className="relative z-10">
                <h2 
                  className="font-extrabold mb-4 text-white"
                  style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.01em' }}
                >
                  Our Mission
                </h2>
                <p 
                  className="text-[#3793BE] font-semibold mb-6"
                  style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Training simplified for every business.
                </p>
                <p 
                  className="text-white leading-relaxed"
                  style={{ fontSize: 'clamp(16px, 2vw, 20px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  To make legal and professional development accessible across industries through innovative technology and expert knowledge.
                </p>
              </div>
            </div>

            {/* Vision - Light Background */}
            <div className="bg-white p-8 sm:p-12 lg:p-16 border-l-0 lg:border-l-2 border-[#E4E7EF] relative overflow-hidden">
              {/* Background Image Placeholder */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-[#36608F]/10 to-[#3793BE]/10">
                  <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="100" y="100" width="200" height="200" rx="20" stroke="#36608F" strokeWidth="2" opacity="0.3"/>
                    <path d="M150 200 L200 150 L250 200 L200 250 Z" fill="#3793BE" opacity="0.2"/>
                  </svg>
                </div>
              </div>
              
              <div className="relative z-10">
                <h2 
                  className="font-extrabold mb-4 text-[#0E1A2A]"
                  style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.01em' }}
                >
                  Our Vision
                </h2>
                <p 
                  className="text-[#36608F] font-semibold mb-6"
                  style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Smarter workplaces. Stronger teams. Zero barriers.
                </p>
                <p 
                  className="text-[#0E1A2A] leading-relaxed"
                  style={{ fontSize: 'clamp(16px, 2vw, 20px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  We envision a world where professional development is accessible, engaging, and effective for everyone, regardless of their background or location.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section with Images */}
          <div className={`mb-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 
              className="font-extrabold mb-12 text-[#0E1A2A] text-center"
              style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.01em' }}
            >
              Our Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="relative group"
                >
                  {/* Image Container */}
                  <div className="relative mb-6 overflow-hidden rounded-xl" style={{ aspectRatio: '16/10', minHeight: '200px' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#36608F] via-[#3793BE] to-[#0E1A2A] flex items-center justify-center">
                      <svg className="w-full h-full" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="200" cy="125" r="60" fill="#3793BE" opacity="0.4"/>
                        <rect x="150" y="100" width="100" height="50" rx="5" fill="#36608F" opacity="0.3"/>
                        <path d="M170 125 L200 105 L230 125 L200 145 Z" fill="#E4E7EF" opacity="0.6"/>
                      </svg>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2A]/60 to-transparent"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="border-l-4 border-[#36608F] pl-4">
                    <h3 
                      className="font-bold mb-2 text-[#0E1A2A]"
                      style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {value.title}
                    </h3>
                    <p 
                      className="text-[#36608F] leading-relaxed"
                      style={{ fontSize: 'clamp(16px, 2vw, 20px)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <footer>
        <Footer />
      </footer>
    </>
  );
}
