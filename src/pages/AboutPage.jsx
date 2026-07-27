import React, { useEffect, useState, useRef } from 'react';
import Navbar from '../Cognara_components/components/Header';
import Footer from '../Cognara_components/components/Footer';
import { Lightbulb, Users, Globe, Target, Heart } from 'lucide-react';
import teamImage from '../assets/about_hero_team.png';
import missionImage from '../assets/about_mission.png';
import innovationImage from '../assets/about_innovation.png';
import accessibilityImage from '../assets/about_accessibility.png';
import socialImpactImage from '../assets/about_social_impact.png';
export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [missionVisible, setMissionVisible] = useState(false);
  const [valuesVisible, setValuesVisible] = useState(false);
  
  const missionRef = useRef(null);
  const valuesRef = useRef(null);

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

    const element = document.getElementById("about-section");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    const observerMission = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMissionVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (missionRef.current) {
      observerMission.observe(missionRef.current);
    }

    return () => {
      if (missionRef.current) {
        observerMission.unobserve(missionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const observerValues = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setValuesVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (valuesRef.current) {
      observerValues.observe(valuesRef.current);
    }

    return () => {
      if (valuesRef.current) {
        observerValues.unobserve(valuesRef.current);
      }
    };
  }, []);

  return (
    <>
      <Navbar />
      
      {/* Hero Section with Background Image */}
      <section 
        id="about-section"
        className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden" 
        style={{ 
          fontFamily: "'DM Sans', sans-serif",
          background: 'linear-gradient(135deg, #FAF8F3 0%, #F5F3EE 50%, #FAF8F3 100%)'
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3793BE] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0A2647] opacity-5 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Main Heading */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 
              className="font-bold text-[#0A2647] mb-6"
              style={{ fontSize: 'clamp(40px, 6vw, 56px)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Innovation, Accessibility, Impact
            </h2>
            <p 
              className="text-[#5A6C7D] leading-relaxed max-w-4xl mx-auto"
              style={{ fontSize: 'clamp(17px, 2.2vw, 20px)', fontFamily: "'DM Sans', sans-serif", lineHeight: '1.8' }}
            >
              Cognara Training was founded on a simple belief: that legal and professional knowledge should be accessible to everyone. By blending expert insights with emerging technologies, we create training solutions that are practical, engaging, and socially responsible.
            </p>
          </div>

          {/* Hero Image with Overlay Icons */}
          <div className={`relative mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={teamImage}
                alt="Professional team collaboration" 
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/80 via-[#0A2647]/40 to-transparent"></div>
              
              {/* Floating Value Icons */}
              <div className="absolute inset-0 flex items-center justify-center gap-12 sm:gap-20">
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 mx-auto shadow-xl">
                    <Lightbulb className="w-8 h-8 sm:w-10 sm:h-10 text-[#3793BE]" />
                  </div>
                  <p className="text-white font-semibold text-sm sm:text-base">Innovation</p>
                </div>
                
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 mx-auto shadow-xl">
                    <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-[#3793BE]" />
                  </div>
                  <p className="text-white font-semibold text-sm sm:text-base">Accessibility</p>
                </div>
                
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 mx-auto shadow-xl">
                    <Globe className="w-8 h-8 sm:w-10 sm:h-10 text-[#3793BE]" />
                  </div>
                  <p className="text-white font-semibold text-sm sm:text-base">Impact</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Section */}
          <div 
            ref={missionRef}
            className={`mb-20 transition-all duration-1000 ${missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Mission Image */}
              <div className="order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img 
                    src={missionImage} 
                    alt="Team mission" 
                    className="w-full h-[350px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3793BE]/20 to-[#0A2647]/20"></div>
                </div>
              </div>

              {/* Mission Content */}
              <div className="order-1 lg:order-2">
                <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-100">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-[#3793BE] bg-opacity-10 rounded-xl flex items-center justify-center mr-4">
                      <Target className="w-8 h-8 text-[#3793BE]" />
                    </div>
                    <h3 
                      className="font-bold text-[#0A2647]"
                      style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Our Mission
                    </h3>
                  </div>
                  <p 
                    className="text-[#5A6C7D] leading-relaxed"
                    style={{ fontSize: 'clamp(16px, 2vw, 19px)', fontFamily: "'DM Sans', sans-serif", lineHeight: '1.8' }}
                  >
                    To make legal and professional development accessible across industries through innovative technology and expert knowledge.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Our Values Section */}
          <div 
            ref={valuesRef}
            className={`transition-all duration-1000 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <h3 
              className="font-bold text-[#0A2647] text-center mb-12"
              style={{ fontSize: 'clamp(32px, 5vw, 44px)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Values
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Innovation Value */}
              <div className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-[#3793BE] hover:shadow-2xl transition-all duration-500 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} delay-200`}>
                <div className="relative mb-6">
                  <img 
                    src={innovationImage} 
                    alt="Innovation in technology" 
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-14 h-14 bg-[#3793BE] rounded-xl flex items-center justify-center shadow-lg">
                      <Lightbulb className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <h4 
                  className="font-bold text-[#0A2647] mb-3 mt-8 text-center"
                  style={{ fontSize: 'clamp(22px, 3vw, 26px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Innovation
                </h4>
                <p 
                  className="text-[#5A6C7D] text-center leading-relaxed"
                  style={{ fontSize: 'clamp(15px, 1.8vw, 17px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Using AI, VR, and immersive tools to change how training is delivered
                </p>
              </div>

              {/* Accessibility Value */}
              <div className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-[#3793BE] hover:shadow-2xl transition-all duration-500 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} delay-400`}>
                <div className="relative mb-6">
                  <img 
                    src={accessibilityImage} 
                    alt="Accessibility and inclusion" 
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-14 h-14 bg-[#3793BE] rounded-xl flex items-center justify-center shadow-lg">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <h4 
                  className="font-bold text-[#0A2647] mb-3 mt-8 text-center"
                  style={{ fontSize: 'clamp(22px, 3vw, 26px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Accessibility
                </h4>
                <p 
                  className="text-[#5A6C7D] text-center leading-relaxed"
                  style={{ fontSize: 'clamp(15px, 1.8vw, 17px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Ensuring knowledge is available to all professionals, regardless of background
                </p>
              </div>

              {/* Social Impact Value */}
              <div className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-[#3793BE] hover:shadow-2xl transition-all duration-500 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} delay-600`}>
                <div className="relative mb-6">
                  <img 
                    src={socialImpactImage} 
                    alt="Global social impact" 
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-14 h-14 bg-[#3793BE] rounded-xl flex items-center justify-center shadow-lg">
                      <Globe className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <h4 
                  className="font-bold text-[#0A2647] mb-3 mt-8 text-center"
                  style={{ fontSize: 'clamp(22px, 3vw, 26px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Social Impact
                </h4>
                <p 
                  className="text-[#5A6C7D] text-center leading-relaxed"
                  style={{ fontSize: 'clamp(15px, 1.8vw, 17px)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Creating programs that give back, both in Australia and abroad
                </p>
              </div>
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
