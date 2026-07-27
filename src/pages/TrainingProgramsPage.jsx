import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Brain, Zap, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import Header from '../Cognara_components/components/Header';
import Footer from '../Cognara_components/components/Footer';
import trainingContractLaw from '../assets/training_contract_law.png';

const TrainingProgramsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setIsVisible(true), 100);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const programs = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Contract Law Essentials (2 days course)",
      subtitle: "Confidence in everyday agreements",
      description: "Master the fundamentals of contract law with practical insights designed for non-lawyers. Learn to navigate contracts, understand key clauses, and disputes protect your organization's interests with confidence.",
      features: [
        "Understanding contract formation and terms",
        "Identifying risk areas in contracts",
        "Practical negotiation strategies",
        "Strategies when pursuing contract terms",
        "Breach of contract and remedies"
      ],
      color: "from-[#3793BE] to-[#2d7aa0]",
      image: trainingContractLaw
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Industrial Relations Law for HR (2 Day Course)",
      subtitle: "Navigating workplace regulations",
      description: "Equip your HR team with essential knowledge of industrial relations law. Stay compliant, manage workplace disputes effectively, and create a fair and productive work environment.",
      features: [
        "Employment law fundamentals",
        "Managing workplace disputes",
        "Understanding awards and agreements",
        "Compliance and best practices"
      ],
      color: "from-[#5BA8D0] to-[#3793BE]",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI for HR  (1 Day Course)",
      subtitle: "Empowering HR professionals with AI skills",
      description: "Transform your HR operations with artificial intelligence. Learn to leverage AI tools for recruitment, employee engagement, performance management, and day to day workplace operations.",
      features: [
        "Automating HR processes",
        "Ethical AI implementation in HR",
        "Getting more done in less time"
      ],
      color: "from-[#6BBDE0] to-[#3793BE]",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI Literacy",
      subtitle: "Empowering business with everyday knowledge",
      description: "Build foundational AI knowledge across your entire organization. Enable every team member to understand, use, and benefit from AI technologies in their daily work.",
      features: [
        "Understanding AI basics and applications",
        "Practical AI tools for productivity",
        "AI safety and ethical considerations",
        "Future-proofing your workforce"
      ],
      color: "from-[#7DCEF0] to-[#5BA8D0]",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80"
    }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: 'linear-gradient(135deg, #0A2647 0%, #1a3a5f 50%, #0A2647 100%)' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3793BE] border-opacity-75 mx-auto mb-4"></div>
          <p className="text-white font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0E1A2A] via-[#1a3a5f] to-[#0E1A2A] pt-32 pb-20">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#3793BE]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3793BE]/10 rounded-full blur-3xl"></div>
        </div>

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center">
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em' }}>
              Building Smarter Workplaces<br />
              Through <span className="text-[#3793BE]">Training & Technology</span>
            </h1>

            {/* Intro */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
              Our core services empower organisations to improve compliance, reduce risk, and enhance workforce skills. From practical legal workshops to cutting-edge immersive training, we help workplaces prepare for today and tomorrow.
            </p>

            {/* CTA Button */}
            <div className="flex justify-center mt-10">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Corporate Training Workshops Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E1A2A] mb-4">
              Corporate Training <span className="text-[#3793BE]">Workshops</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our workshops are designed for non lawyers, working in human resources and management to help make complex legal knowledge easy to understand and practical to apply.
            </p>
          </div>

          {/* Programs Grid */}
          <div className="space-y-16">
            {programs.map((program, index) => (
              <div 
                key={index}
                className={`group relative ${index % 2 === 0 ? '' : 'md:flex-row-reverse'} flex flex-col md:flex-row gap-8 items-center`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl group-hover:shadow-3xl transition-shadow duration-500">
                    <img 
                      src={program.image} 
                      alt={program.title}
                      className="w-full h-[400px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    
                    {/* Floating Icon */}
                    <div className={`absolute top-6 right-6 w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      {program.icon}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2">
                  <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 group-hover:border-[#7DCEF0] group-hover:shadow-xl transition-all duration-500">
                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#0E1A2A] mb-2">
                      {program.title}
                    </h3>
                    <p className={`text-lg font-semibold bg-gradient-to-r ${program.color} bg-clip-text text-transparent mb-4`}>
                      {program.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {program.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-6">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#3793BE] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0E1A2A] via-[#1a3a5f] to-[#0E1A2A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Transform Your <span className="text-[#3793BE]">Workplace?</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
            Join hundreds of organizations that have enhanced their workforce capabilities through our expert training programs.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#3793BE] text-white px-10 py-5 rounded-lg font-bold text-lg shadow-2xl hover:bg-[#2d7aa0] hover:scale-105 transition-all duration-300"
          >
            Schedule a Consultation
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TrainingProgramsPage;
