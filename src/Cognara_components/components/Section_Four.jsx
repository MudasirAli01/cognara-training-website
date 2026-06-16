import React, { useState, useEffect, useRef } from "react";
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Search, Target, Rocket, BarChart } from "lucide-react";

// Card (JSX version)
function Card({ className, children }) {
  return (
    <div className={` bg-card bg-transparent text-card-foreground  ${className}`}>{children}</div>
  );
}


export function Section_Four() {
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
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

  // Carousel dummy data (AI related)
  const carouselSlides = [
    {
      title: "AI-Powered Lead Generation",
      desc: "Automate your lead qualification and boost conversions with intelligent agents.",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    },
    {
      title: "24/7 AI Customer Support",
      desc: "Resolve customer queries instantly and improve satisfaction with AI chatbots.",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    },
    {
      title: "Smart Appointment Scheduling",
      desc: "Let AI handle your bookings, reminders, and follow-ups for seamless operations.",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    },
    {
      title: "Automated Onboarding",
      desc: "Guide new users with AI-driven onboarding flows and contextual help.",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    },
    {
      title: "Proactive Shipment Tracking",
      desc: "Keep customers informed with real-time AI-powered delivery updates.",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    },
  ];
  const steps = [
    {
      title: "Understand your business",
      desc: "We analyze your business processes and identify automation opportunities",
      icon: <Search className="w-7 h-7" style={{ color: '#FFFFFF' }} />,
      color: "#36608F",
    },
    {
      title: "Identify which pillar needs automation",
      desc: "Determine which pillar requires automation and promises the greatest ROI",
      icon: <Target className="w-7 h-7" style={{ color: '#FFFFFF' }} />,
      color: "#36608F",
    },
    {
      title: "Deploy the right AI agent(s)",
      desc: "Development and deployment of tailored AI solutions for your specific needs",
      icon: <Rocket className="w-7 h-7" style={{ color: '#FFFFFF' }} />,
      color: "#36608F",
    },
    {
      title: "Continuous optimization & support",
      desc: "Ongoing monitoring, adjustments, and support for maximum efficiency",
      icon: <BarChart className="w-7 h-7" style={{ color: '#FFFFFF' }} />,
      color: "#36608F",
    },
  ];

  const cases = [
    {
      tag: "Enterprise AI",
      tagColor: "bg-blue-600",
      title: "Auctoritas",
      desc: "An AI-powered knowledge layer that unifies enterprise agreements, policies, SOPs, and training content into a single conversational platform for instant support.",
      quote: "Turn workplace knowledge into instant, on-demand support",
      img: "/auctoritas_card.png",
      features: [
        "🔍 Multi-source Search",
        "💬 Conversational Q&A",
        "📄 Document Parsing"
      ]
    },
    {
      tag: "Migration & Licensing",
      tagColor: "bg-green-500",
      title: "Tradie Migration",
      desc: "A specialized platform simplifying complex migration, skills assessment, OTSR processes, and licensing pathways for skilled overseas tradespeople.",
      quote: "Turn your trade skills into Australian Residency",
      img: "/tradie_migration_card.png",
      features: [
        "📝 Document Checklist",
        "🎓 Skills Assessment",
        "🗺️ Pathway Mapping"
      ]
    },
    {
      tag: "Assistive Tech",
      tagColor: "bg-[#3793BE]",
      title: "Rehear",
      desc: "An AI-powered assistive tool designed for students with Auditory Processing Disorder (APD) to capture, decode, and replay spoken directions to reduce processing overload.",
      quote: "Turn spoken classroom instructions into clear, reviewable guidance",
      img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80",
      features: [
        "🎙️ Audio Capture",
        "⚡ Instant Decoding",
        "🔄 Loop & Replay"
      ]
    },
  ];

  return (
  <section ref={sectionRef} className="relative bg-[#0E1A2A] py-6 sm:py-10 md:py-16 px-2 sm:px-4 md:px-8 lg:px-20 overflow-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
    {/* Glowing blue circles background */}
    <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20 blur-2xl z-0" style={{ backgroundColor: '#36608F' }}></div>
    <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full opacity-25 blur-xl z-0" style={{ backgroundColor: '#3793BE' }}></div>
    <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full opacity-15 blur-2xl z-0" style={{ backgroundColor: '#36608F' }}></div>
    <div className="absolute top-1/3 right-1/4 w-20 h-20 rounded-full opacity-20 blur-xl z-0" style={{ backgroundColor: '#3793BE' }}></div>
    <div className="absolute bottom-1/4 left-1/3 w-12 h-12 rounded-full opacity-25 blur-lg z-0" style={{ backgroundColor: '#36608F' }}></div>
      {/* Removed accent shapes for pure black background */}

      {/* Real Case Studies */}
      <div className={`text-center mb-6 sm:mb-8 md:mb-12 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="font-semibold text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>Real Case Studies</h2>
        <p className="text-[#E4E7EF] mt-1 sm:mt-2 text-small" style={{ fontFamily: "'DM Sans', sans-serif" }}>Proven Results Across Industries</p>
      </div>

  <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {cases.map((item, index) => (
          <div
            key={index}
            className="card-hover-case bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-200 hover:border-[#7DCEF0] transition-all duration-300 relative flex flex-col group hover:shadow-2xl"
          >
            {item.comingSoon ? (
              <div className="relative overflow-hidden bg-black h-24 sm:h-32 md:h-48 flex items-center justify-center">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">Coming Soon</h3>
              </div>
            ) : (
              <div className="relative overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-24 sm:h-32 md:h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/80 to-transparent"></div>
              </div>
            )}
            
            <div
              className="p-4 sm:p-5 md:p-6 cursor-pointer flex-1 flex flex-col relative bg-white"
              onClick={() => { setSelectedIndex(index); setModalOpen(true); }}
            >
              <span
                className="text-white text-xs sm:text-sm px-3 py-1.5 rounded-lg font-semibold mb-3 inline-block w-fit bg-[#3793BE]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {item.tag}
              </span>
              
              <h3 className="font-bold mb-2 text-[#0A2647]" style={{ fontSize: 'clamp(18px, 3vw, 24px)', fontFamily: "'DM Sans', sans-serif", lineHeight: '1.3' }}>
                {item.title}
              </h3>
              
              <p className="text-[#3793BE] font-semibold text-sm mb-3 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                "{item.quote}"
              </p>
              
              <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {item.desc}
              </p>
              
              <div className="mt-4 flex items-center gap-2 text-[#3793BE] font-medium text-sm group-hover:gap-3 transition-all duration-300">
                <span>Learn more</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#3793BE] to-[#36608F] group-hover:w-full transition-all duration-500"></div>
          </div>
        ))}
      </div>
      
      <style>{`
        .card-hover-case {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .card-hover-case:hover {
          transform: translateY(-8px);
        }
      `}</style>

      {/* Separator */}
      <div className="w-full flex justify-center my-10">
        <div className="h-1 w-2/3 rounded-full opacity-60" style={{ background: 'linear-gradient(to right, #3793BE, #36608F, #3793BE)' }}></div>
      </div>

      {/* Modal Carousel */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm transition-all duration-300 px-2 sm:px-4">
          <div className="bg-[#000000] rounded-2xl shadow-2xl p-2 sm:p-6 max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl w-full relative animate-fadeInUp border-2 border-[#1a1a1a] hover:border-cyan-500 transition-all duration-300" style={{ fontFamily: "'DM Sans', sans-serif", boxShadow: '0 0 40px rgba(6, 182, 212, 0.3), 0 0 80px rgba(6, 182, 212, 0.2)' }}>
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 text-xl sm:text-2xl font-bold focus:outline-none z-10 transition-colors"
              style={{ color: '#36608F' }}
              onMouseEnter={(e) => e.target.style.color = '#3793BE'}
              onMouseLeave={(e) => e.target.style.color = '#36608F'}
              aria-label="Close"
            >
              &times;
            </button>
            <Carousel
              selectedItem={selectedIndex}
              showThumbs={false}
              showStatus={false}
              infiniteLoop
              useKeyboardArrows
              autoPlay
              interval={4000}
              transitionTime={700}
              className="rounded-xl"
              renderArrowPrev={(onClickHandler, hasPrev, label) =>
                hasPrev && (
                  <button type="button" onClick={onClickHandler} title={label} className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 rounded-full p-2 shadow-md transition-colors" style={{ backgroundColor: '#E4E7EF', color: '#36608F' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#FFFFFF'; e.target.style.color = '#3793BE'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = '#E4E7EF'; e.target.style.color = '#36608F'; }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                )
              }
              renderArrowNext={(onClickHandler, hasNext, label) =>
                hasNext && (
                  <button type="button" onClick={onClickHandler} title={label} className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 rounded-full p-2 shadow-md transition-colors" style={{ backgroundColor: '#1a1a1a', color: '#FFFFFF' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#06B6D4'; e.target.style.color = '#000000'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = '#1a1a1a'; e.target.style.color = '#FFFFFF'; }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )
              }
            >
              {carouselSlides.map((slide, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center px-2 py-2 sm:px-8 sm:py-8">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="rounded-xl shadow-lg object-cover h-20 sm:h-32 md:h-48 w-full mb-2 sm:mb-4 transition-all duration-500 border-2 border-[#1a1a1a]"
                  />
                  <h3 className="font-medium mb-1 sm:mb-2 animate-fadeInUp" style={{ fontSize: 'clamp(20px, 3vw, 28px)', color: '#06B6D4', fontFamily: "'DM Sans', sans-serif" }}>{slide.title}</h3>
                  <p className="text-center mb-1 sm:mb-2 animate-fadeInUp delay-100 text-small" style={{ color: '#E4E7EF', fontFamily: "'DM Sans', sans-serif" }}>{slide.desc}</p>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      )}
      {/* Animations (Tailwind custom classes) */}
      <style>{`
        .animate-fadeInUp {
          animation: fadeInUp 0.7s cubic-bezier(.39,.575,.565,1) both;
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s cubic-bezier(.39,.575,.565,1) both;
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>

    </section>
  );
};

