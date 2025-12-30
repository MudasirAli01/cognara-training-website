import React from "react";
import { Mail, Phone, Building2, Users, Globe, Briefcase } from 'lucide-react';

export function Section_Six() {
  return (
    // <section className="relative bg-[#181818] py-10 sm:py-16 px-4 sm:px-6 font-ubuntu">
    //   <div className="max-w-3xl sm:max-w-6xl mx-auto">
    //     {/* Heading */}
    //     <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-cyan-400 mb-8 sm:mb-12">
    //       Contact us
    //     </h2>

    //     {/* Grid */}
    //     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
    //       {/* Left Form */}
    // <form className="sm:col-span-2 bg-[#222] rounded-xl shadow-md p-4 sm:p-6 border border-cyan-400">
    //   {/* Name */}
    //   <div className="mb-3 sm:mb-4">
    //     <label className="block text-cyan-400 mb-1 sm:mb-2 text-sm sm:text-base">Name</label>
    //     <input
    //       type="text"
    //       placeholder="Your Name"
    //       className="w-full px-2 sm:px-4 py-2 sm:py-3 border border-cyan-400 bg-[#181818] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
    //     />
    //   </div>

    //   {/* Email */}
    //   <div className="mb-3 sm:mb-4">
    //     <label className="block text-cyan-400 mb-1 sm:mb-2 text-sm sm:text-base">Email</label>
    //     <input
    //       type="email"
    //       placeholder="Your Email"
    //       className="w-full px-2 sm:px-4 py-2 sm:py-3 border border-cyan-400 bg-[#181818] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
    //     />
    //   </div>

    //   {/* Company */}
    //   <div className="mb-3 sm:mb-4">
    //     <label className="block text-cyan-400 mb-1 sm:mb-2 text-sm sm:text-base">Company</label>
    //     <input
    //       type="text"
    //       placeholder="Company Name"
    //       className="w-full px-2 sm:px-4 py-2 sm:py-3 border border-cyan-400 bg-[#181818] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
    //     />
    //   </div>

    //   {/* Message */}
    //   <div className="mb-4 sm:mb-6">
    //     <label className="block text-cyan-400 mb-1 sm:mb-2 text-sm sm:text-base">Message</label>
    //     <textarea
    //       rows="3"
    //       placeholder="Write your message..."
    //       className="w-full px-2 sm:px-4 py-2 sm:py-3 border border-cyan-400 bg-[#181818] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
    //     ></textarea>
    //   </div>

    //   {/* Submit Button */}
    //   <button
    //     type="submit"
    //     className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 sm:py-3 rounded-lg transition text-sm sm:text-base"
    //   >
    //     <svg
    //       className="w-4 h-4 sm:w-5 sm:h-5"
    //       fill="none"
    //       stroke="currentColor"
    //       strokeWidth="2"
    //       viewBox="0 0 24 24"
    //     >
    //       <path
    //         strokeLinecap="round"
    //         strokeLinejoin="round"
    //         d="M3 10l9-6 9 6-9 6-9-6z"
    //       />
    //       <path
    //         strokeLinecap="round"
    //         strokeLinejoin="round"
    //         d="M3 10v11h18V10M12 22V12"
    //       />
    //     </svg>
    //     Send Message
    //   </button>
    // </form>

    //       {/* Right Card */}
    //       <div className="bg-[#222] rounded-xl shadow-md p-4 sm:p-6 flex flex-col justify-center border border-cyan-400">
    // <h3 className="text-base sm:text-xl font-bold text-cyan-400 mb-2 sm:mb-3">
    //   Direct Contact
    // </h3>
    // <p className="text-xs sm:text-gray-300 mb-4 sm:mb-6">
    //   Book an appointment for a personal consultation and discover how
    //   AI can transform your business.
    // </p>
    // <a
    //   href="#"
    //   className="inline-block bg-cyan-400 hover:bg-cyan-500 text-black font-medium text-center py-2 sm:py-3 rounded-lg transition text-xs sm:text-base"
    // >
    //   Schedule Appointment
    // </a>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <>
      <section className="px-4 sm:px-6 lg:px-12 py-16 bg-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {/* Header Section */}
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="font-bold text-[#0A2647] mb-6" style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontFamily: "'DM Sans', sans-serif" }}>
            We'd Love to Hear From You
          </h2>
          <p className="text-lg text-[#5A6C7D] max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Whether you're a corporate client, a small business owner, or someone interested in our social initiatives, Cognara is here to help. Reach out today and let's start the conversation.
          </p>
        </div>

        {/* Ways to Contact Us - 4 Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* General Enquiries */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center transition-all duration-300 hover:border-[#3793BE] hover:shadow-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3793BE] bg-opacity-10 rounded-full mb-4">
              <Mail className="w-8 h-8 text-[#3793BE]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A2647] mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              General Enquiries Form
            </h3>
            <p className="text-[#5A6C7D] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              For all questions and feedback
            </p>
          </div>

          {/* Corporate Training */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center transition-all duration-300 hover:border-[#3793BE] hover:shadow-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3793BE] bg-opacity-10 rounded-full mb-4">
              <Briefcase className="w-8 h-8 text-[#3793BE]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A2647] mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Corporate Training
            </h3>
            <p className="text-[#5A6C7D] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Tailored workshops and compliance solutions
            </p>
          </div>

          {/* Small Business Services */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center transition-all duration-300 hover:border-[#3793BE] hover:shadow-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3793BE] bg-opacity-10 rounded-full mb-4">
              <Building2 className="w-8 h-8 text-[#3793BE]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A2647] mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Small Business Services
            </h3>
            <p className="text-[#5A6C7D] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Affordable branding and marketing support
            </p>
          </div>

          {/* Social Programs */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center transition-all duration-300 hover:border-[#3793BE] hover:shadow-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3793BE] bg-opacity-10 rounded-full mb-4">
              <Globe className="w-8 h-8 text-[#3793BE]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A2647] mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Social Programs
            </h3>
            <p className="text-[#5A6C7D] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Partner with us to expand our outreach
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          {/* Form - Centered */}
          <div className="w-full max-w-2xl">
            <form className="space-y-6 p-6 sm:p-8 rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', fontFamily: "'DM Sans', sans-serif" }}>
              {/* Name */}
              <div className="mb-3 sm:mb-4">
                <label className="block mb-1 sm:mb-2 text-sm font-semibold" style={{ color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}>Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3793BE] text-sm transition-all"
                  style={{ borderColor: '#d1d5db', backgroundColor: '#FFFFFF', color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}
                />
              </div>

              {/* Email */}
              <div className="mb-3 sm:mb-4">
                <label className="block mb-1 sm:mb-2 text-sm font-semibold" style={{ color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}>Email</label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3793BE] text-sm transition-all"
                  style={{ borderColor: '#d1d5db', backgroundColor: '#FFFFFF', color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}
                />
              </div>

              {/* Company */}
              <div className="mb-3 sm:mb-4">
                <label className="block mb-1 sm:mb-2 text-sm font-semibold" style={{ color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}>Company</label>
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3793BE] text-sm transition-all"
                  style={{ borderColor: '#d1d5db', backgroundColor: '#FFFFFF', color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}
                />
              </div>

              {/* Message */}
              <div className="mb-4 sm:mb-6">
                <label className="block mb-1 sm:mb-2 text-sm font-semibold" style={{ color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}>Message</label>
                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3793BE] text-sm transition-all resize-none"
                  style={{ borderColor: '#d1d5db', backgroundColor: '#FFFFFF', color: '#0A2647', fontFamily: "'DM Sans', sans-serif" }}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full text-white font-bold py-3 sm:py-4 rounded-lg transition-all text-base hover:bg-[#2a7ba0]"
                style={{ backgroundColor: '#3793BE', fontFamily: "'DM Sans', sans-serif" }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l9-6 9 6-9 6-9-6z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11h18V10M12 22V12" />
                </svg>
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Icons Section */}
        <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-[#3793BE] bg-opacity-10 rounded-full mb-3">
              <Mail className="w-7 h-7 text-[#3793BE]" />
            </div>
            <h4 className="text-lg font-bold text-[#0A2647] mb-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>Email Us</h4>
            <p className="text-[#5A6C7D]" style={{ fontFamily: "'DM Sans', sans-serif" }}>Helper@cognaratraining.com</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-[#3793BE] bg-opacity-10 rounded-full mb-3">
              <Globe className="w-7 h-7 text-[#3793BE]" />
            </div>
            <h4 className="text-lg font-bold text-[#0A2647] mb-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>Global Reach</h4>
            <p className="text-[#5A6C7D]" style={{ fontFamily: "'DM Sans', sans-serif" }}>Serving clients worldwide</p>
          </div>
        </div>
      </section>

    </>
  );
};
