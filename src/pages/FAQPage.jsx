import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, ArrowLeft } from 'lucide-react';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Who can benefit from Cognara Training?",
      answer: "We support corporations, HR teams, small businesses, apprentices, and community groups seeking modern, accessible training."
    },
    {
      question: "Do I need technical knowledge to use your software?",
      answer: "No — our platforms are designed to be user-friendly and supported with onboarding assistance."
    },
    {
      question: "How do your small business services compare with agencies?",
      answer: "We deliver professional, Australian-made solutions at a fraction of traditional agency prices, with faster turnaround."
    },
    {
      question: "How does the APD Foundation impact communities?",
      answer: "For each Australian license purchased, we provide two funded licenses in Pakistan, multiplying the benefit globally."
    },
    {
      question: "Can Cognara develop custom training for my industry?",
      answer: "Yes — we tailor training to meet industry-specific compliance, safety, and workforce needs."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0E1A2A] via-[#1a2942] to-[#0E1A2A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-16">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#3793BE]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3793BE]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#3793BE] to-[#2d7aa0] rounded-2xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
              <HelpCircle className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Title */}
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6"
            style={{ 
              letterSpacing: '-0.02em',
              lineHeight: '1.2'
            }}
          >
            Frequently Asked <span className="text-[#3793BE]">Questions</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#E4E7EF] max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about our training programs, services, and how we can help transform your workplace learning.
          </p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1a2942] rounded-xl overflow-hidden shadow-lg border border-[#36608F]/30 hover:border-[#3793BE]/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#243552] transition-colors duration-200"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#3793BE]/20 rounded-lg flex items-center justify-center mt-1">
                    <span className="text-[#3793BE] font-bold text-sm">Q{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                </div>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-[#3793BE]" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-[#E4E7EF]" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 animate-fadeIn">
                  <div className="pl-12 pr-4">
                    <div className="bg-[#0E1A2A]/50 rounded-lg p-5 border-l-4 border-[#3793BE]">
                      <p className="text-[#E4E7EF] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-r from-[#3793BE] to-[#2d7aa0] rounded-2xl p-8 sm:p-10 text-center shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Still have questions?
          </h2>
          <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
            Our team is here to help. Get in touch with us and we'll respond as soon as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/"
              className="inline-flex items-center gap-2 bg-white text-[#3793BE] px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-[#E4E7EF] hover:scale-105 transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back Home
            </a>
            <a
              href="/contact"
              className="inline-block bg-white text-[#3793BE] px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-[#E4E7EF] hover:scale-105 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FAQPage;
