import React, { useState } from "react";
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
      tag: "Real Estate",
      tagColor: "bg-blue-600",
      title: "Real Estate Agency",
      desc: "Automated lead qualification system that pre-screens potential buyers and books property viewings automatically.",
      quote: "+40% more booked property viewings with AI email automation",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?_gl=1*1kncmse*_ga*MTA1MzE1NDgxNC4xNzU4OTIwMjg1*_ga_8JE65Q40S6*czE3NTg5MjAyODUkbzEkZzEkdDE3NTg5MjAyOTAkajU1JGwwJGgw",
    },
    {
      tag: "Automotive",
      tagColor: "bg-red-500",
      title: "Automotive Garage",
      desc: "AI-powered service agent handles appointment scheduling, inquiries, and follow-ups 24/7.",
      quote: "Reduced phone calls by 60% while increasing appointment bookings by 35%",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?_gl=1*1kncmse*_ga*MTA1MzE1NDgxNC4xNzU4OTIwMjg1*_ga_8JE65Q40S6*czE3NTg5MjAyODUkbzEkZzEkdDE3NTg5MjAyOTAkajU1JGwwJGgw",
    },
    {
      tag: "E-Commerce",
      tagColor: "bg-green-500",
      title: "E-Commerce Store",
      desc: "Customer support system that handles returns, product questions, and escalations automatically.",
      quote: "90% of customer inquiries resolved automatically, 24/7 support coverage",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?_gl=1*1kncmse*_ga*MTA1MzE1NDgxNC4xNzU4OTIwMjg1*_ga_8JE65Q40S6*czE3NTg5MjAyODUkbzEkZzEkdDE3NTg5MjAyOTAkajU1JGwwJGgw",
    },
    {
      tag: "Consulting",
      tagColor: "bg-purple-400",
      title: "Business Consulting Firm",
      desc: "Automated lead nurturing sequences and onboarding workflows streamline client acquisition.",
      quote: "3x increase in qualified leads and 50% faster client onboarding process",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?_gl=1*1kncmse*_ga*MTA1MzE1NDgxNC4xNzU4OTIwMjg1*_ga_8JE65Q40S6*czE3NTg5MjAyODUkbzEkZzEkdDE3NTg5MjAyOTAkajU1JGwwJGgw",
    },
    {
      tag: "SaaS",
      tagColor: "bg-indigo-500",
      title: "SaaS Platform",
      desc: "Smart onboarding assistant guides new users, provides contextual help, and reduces support issues.",
      quote: "85% reduction in support tickets and 40% improvement in user activation",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?_gl=1*1kncmse*_ga*MTA1MzE1NDgxNC4xNzU4OTIwMjg1*_ga_8JE65Q40S6*czE3NTg5MjAyODUkbzEkZzEkdDE3NTg5MjAyOTAkajU1JGwwJGgw",
    },
    {
      tag: "Logistics",
      tagColor: "bg-orange-500",
      title: "Logistics Company",
      desc: "Proactive shipment tracking updates customers on status and delivery scheduling.",
      quote: "Eliminated 70% of 'Where is my package?' calls and improved customer satisfaction by 45%",
      img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?_gl=1*1kncmse*_ga*MTA1MzE1NDgxNC4xNzU4OTIwMjg1*_ga_8JE65Q40S6*czE3NTg5MjAyODUkbzEkZzEkdDE3NTg5MjAyOTAkajU1JGwwJGgw",
    },
  ];

  return (
  <section className="relative bg-[#0E1A2A] py-6 sm:py-10 md:py-16 px-2 sm:px-4 md:px-8 lg:px-20 overflow-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
    {/* Glowing blue circles background */}
    <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20 blur-2xl z-0" style={{ backgroundColor: '#36608F' }}></div>
    <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full opacity-25 blur-xl z-0" style={{ backgroundColor: '#3793BE' }}></div>
    <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full opacity-15 blur-2xl z-0" style={{ backgroundColor: '#36608F' }}></div>
    <div className="absolute top-1/3 right-1/4 w-20 h-20 rounded-full opacity-20 blur-xl z-0" style={{ backgroundColor: '#3793BE' }}></div>
    <div className="absolute bottom-1/4 left-1/3 w-12 h-12 rounded-full opacity-25 blur-lg z-0" style={{ backgroundColor: '#36608F' }}></div>
  {/* Removed accent shapes for pure black background */}
      {/* 4-Step Method */}
      <div className="text-center mb-6 sm:mb-10 md:mb-16">
        <h2 className="font-semibold text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>Our 4-Step Method</h2>
        <p className="text-[#E4E7EF] mt-1 sm:mt-2 text-small" style={{ fontFamily: "'DM Sans', sans-serif" }}>From understanding to implementation - your path to intelligent automation</p>
      </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-20">
        {steps.map((step, index) => (
          <div 
            key={index} 
            className="card-hover-step text-center p-4 sm:p-6 rounded-2xl bg-[#000000] border-2 transition-all duration-500 ease-in-out relative overflow-hidden group"
            style={{ 
              borderColor: '#1a1a1a',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            <div className="relative z-10">
              <div
                className="w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center rounded-full mx-auto mb-2 sm:mb-4 bg-gradient-to-br from-cyan-400 to-blue-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300"
              >
                {step.icon}
              </div>
              <h3 className="font-medium text-white mb-1 sm:mb-2 group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>
                {step.title}
              </h3>
              <p className="text-[#E4E7EF] text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>{step.desc}</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>
        ))}
      </div>
      
      <style>{`
        .card-hover-step:hover {
          transform: scale(1.05) translateY(-8px);
          border-color: #06B6D4;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.2);
        }
        .card-hover-step {
          animation: pulseGlow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Real Case Studies */}
      <div className="text-center mb-6 sm:mb-8 md:mb-12">
        <h2 className="font-semibold text-[#FFFFFF]" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontFamily: "'DM Sans', sans-serif" }}>Real Case Studies</h2>
        <p className="text-[#E4E7EF] mt-1 sm:mt-2 text-small" style={{ fontFamily: "'DM Sans', sans-serif" }}>Proven Results Across Industries</p>
      </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {cases.map((item, index) => (
          <div
            key={index}
            className="card-hover-case bg-[#000000] rounded-2xl shadow-lg overflow-hidden border-2 transition-all duration-500 relative flex flex-col group"
            style={{ borderColor: '#1a1a1a' }}
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 z-0"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>
            
            <div className="relative group-img overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-24 sm:h-32 md:h-40 object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div
              className="p-2 sm:p-4 md:p-6 cursor-pointer flex-1 flex flex-col justify-center relative z-10"
              onClick={() => { setSelectedIndex(index); setModalOpen(true); }}
            >
              <span
                className="text-[#FFFFFF] text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full font-semibold mb-1 sm:mb-2 inline-block bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:from-cyan-400 group-hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/50"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {item.tag}
              </span>
              <h3 className="font-medium mt-2 sm:mt-4 mb-1 sm:mb-2 text-[#FFFFFF] group-hover:text-cyan-300 transition-colors duration-300" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontFamily: "'DM Sans', sans-serif" }}>{item.title}</h3>
              <p className="text-cyan-400 font-medium text-small mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.quote}</p>
              <p className="text-[#E4E7EF] text-small group-hover:text-[#FFFFFF] transition-colors duration-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.desc}</p>
            </div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)' }}></div>
          </div>
        ))}
      </div>
      
      <style>{`
        .card-hover-case:hover {
          transform: scale(1.05) translateY(-8px);
          border-color: #06B6D4;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.2);
        }
        .card-hover-case {
          animation: pulseGlow 3s ease-in-out infinite;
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

