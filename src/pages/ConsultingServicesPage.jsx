import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Palette, Video, Package, Globe, Lightbulb, CheckCircle, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import Header from '../Cognara_components/components/Header';
import Footer from '../Cognara_components/components/Footer';

const ConsultingServicesPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setIsVisible(true), 100);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Logo Design",
      price: "$200",
      description: "Professional branding crafted specifically for Australian businesses. Stand out with a memorable logo that represents your unique identity and values.",
      features: [
        "Custom logo concepts",
        "Multiple revisions included",
        "High-resolution files",
        "Brand guidelines documentation"
      ],
      color: "from-[#3793BE] to-[#2d7aa0]",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80"
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Animations & Video Ads",
      price: "From $300",
      description: "Engaging, shareable content designed for social media and websites. Capture attention and drive engagement with professional animated content.",
      features: [
        "Social media optimized",
        "Platform-specific formats",
        "Professional voiceover options",
        "Unlimited viewing rights"
      ],
      color: "from-[#5BA8D0] to-[#3793BE]",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80"
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Complete Animation Bundle",
      price: "$650",
      description: "Logo, animation, and video ad in one comprehensive package. Everything you need to establish a strong digital presence at exceptional value.",
      features: [
        "Professional logo design",
        "Branded animation sequence",
        "Custom video advertisement",
        "Complete brand package"
      ],
      color: "from-[#7DCEF0] to-[#5BA8D0]",
      image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&q=80"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Website Design",
      price: "$999",
      description: "Basic website design or Shopify website development tailored to your business needs. Professional online presence that converts visitors into customers.",
      features: [
        "Responsive mobile design",
        "SEO-friendly structure",
        "E-commerce integration available",
        "Content management training"
      ],
      color: "from-[#36608F] to-[#3793BE]",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Free AI Basics Webinar",
      price: "Free",
      description: "Helping small businesses harness digital tools and AI technology. Learn practical strategies to leverage AI for business growth and efficiency.",
      features: [
        "Live interactive sessions",
        "Practical AI applications",
        "Q&A with experts",
        "Downloadable resources"
      ],
      color: "from-[#3793BE] to-[#36608F]",
      image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800&q=80"
    }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: 'linear-gradient(135deg, #0E1A2A 0%, #1a3a5f 50%, #0E1A2A 100%)' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3793BE] border-opacity-75 mx-auto mb-4"></div>
          <p className="text-white font-semibold text-lg" style={{ fontFamily: "'DM Sans', sans-serif" }}>Loading Business Support Services...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Header />
      
      {/* Hero Section */}
      <section 
        className={`relative pt-32 pb-20 px-4 md:px-8 lg:px-20 overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ 
          background: 'linear-gradient(135deg, #0E1A2A 0%, #1a3a5f 50%, #0E1A2A 100%)'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-20 blur-3xl animate-pulse" style={{ backgroundColor: '#3793BE' }}></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full opacity-15 blur-3xl animate-pulse delay-700" style={{ backgroundColor: '#7DCEF0' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full opacity-10 blur-2xl animate-pulse delay-1000" style={{ backgroundColor: '#36608F' }}></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fadeInUp"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Business Support
          </h1>
          
          <p 
            className="text-lg md:text-xl text-[#E4E7EF] max-w-4xl mx-auto leading-relaxed mb-8 animate-fadeInUp delay-200"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Cognara Training understands the challenges faced by business owners. We offer fast, affordable, and professional digital services designed to help you stand out, attract customers, and grow sustainably.
          </p>

          <div className="flex justify-center mt-10 animate-fadeInUp delay-300">
            <a
              href="#services"
              className="px-10 py-4 rounded-full font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center gap-3 group"
              style={{ 
                backgroundColor: '#3793BE',
                color: '#FFFFFF'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#7DCEF0';
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#3793BE';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
              }}
            >
              View Our Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 md:px-8 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: '#0E1A2A', fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Partner Services
            </h2>
            <p 
              className="text-lg md:text-xl max-w-3xl mx-auto"
              style={{ color: '#36608F', fontFamily: "'DM Sans', sans-serif" }}
            >
              Comprehensive digital solutions to elevate your business presence
            </p>
          </div>

          {/* Services Grid with Alternating Layout */}
          <div className="space-y-12 md:space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-center group`}
              >
                {/* Image Section */}
                <div className="w-full md:w-1/2 relative overflow-hidden rounded-2xl shadow-2xl">
                  <div className="relative h-64 md:h-96 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div 
                      className="absolute inset-0 opacity-40"
                      style={{ background: `linear-gradient(135deg, ${service.color.split(' ')[0].replace('from-', '')}, ${service.color.split(' ')[1].replace('to-', '')})` }}
                    ></div>
                  </div>
                  
                  {/* Floating Icon */}
                  <div 
                    className="absolute top-6 right-6 p-4 rounded-full shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500"
                    style={{ 
                      background: `linear-gradient(135deg, ${service.color.split(' ')[0].replace('from-', '')}, ${service.color.split(' ')[1].replace('to-', '')})`,
                      color: '#FFFFFF'
                    }}
                  >
                    {service.icon}
                  </div>
                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/2 space-y-6">
                  <div className="flex items-center gap-3">
                    <h3 
                      className="text-2xl md:text-3xl lg:text-4xl font-bold"
                      style={{ color: '#0E1A2A', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {service.title}
                    </h3>
                    <span 
                      className="px-4 py-2 rounded-full font-bold text-lg"
                      style={{ 
                        background: `linear-gradient(135deg, ${service.color.split(' ')[0].replace('from-', '')}, ${service.color.split(' ')[1].replace('to-', '')})`,
                        color: '#FFFFFF'
                      }}
                    >
                      {service.price}
                    </span>
                  </div>

                  <p 
                    className="text-base md:text-lg leading-relaxed"
                    style={{ color: '#36608F', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 group/item">
                        <CheckCircle 
                          className="w-5 h-5 mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform" 
                          style={{ color: '#3793BE' }}
                        />
                        <span 
                          className="text-base"
                          style={{ color: '#0E1A2A', fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section 
        className="py-20 px-4 md:px-8 lg:px-20 relative overflow-hidden"
        style={{ backgroundColor: '#0E1A2A' }}
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full blur-3xl" style={{ backgroundColor: '#3793BE' }}></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full blur-3xl" style={{ backgroundColor: '#7DCEF0' }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Sparkles className="w-12 h-12 mx-auto mb-6" style={{ color: '#7DCEF0' }} />
          
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Ready to Transform Your Business?
          </h2>
          
          <p 
            className="text-lg md:text-xl text-[#E4E7EF] mb-8 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Let's discuss how our business support services can help you achieve your goals. Get in touch today for a free consultation.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 group"
              style={{ 
                backgroundColor: '#3793BE',
                color: '#FFFFFF'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#7DCEF0';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#3793BE';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Schedule a Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/"
              className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 border-2 hover:bg-white/10"
              style={{ 
                borderColor: '#3793BE',
                color: '#FFFFFF'
              }}
            >
              Go Back Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .delay-200 {
          animation-delay: 0.2s;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
        }
        
        .delay-700 {
          animation-delay: 0.7s;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default ConsultingServicesPage;
