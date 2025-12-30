// import AnimatedRobot from './AnimatedRobot';
// import '../Styles/HeroAnimations.css';
// import './AnimatedRobot.css';

export  function Section_One() {
  return (
    <section className="relative z-0 w-full min-h-screen bg-gradient-to-br from-[#0A2647] via-[#0E1A2A] to-[#144272] text-center text-white pt-8 md:pt-12 overflow-hidden flex items-center justify-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Animated gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#3793BE]/10 via-transparent to-[#36608F]/10 animate-gradient-shift"></div>
      
      {/* Glowing orbs for depth */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#3793BE]/20 rounded-full blur-3xl animate-float-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#36608F]/15 rounded-full blur-3xl animate-float-slower"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3793BE]/10 rounded-full blur-3xl"></div>
      
      {/* Floating geometric elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="border border-[#3793BE]/40 rounded-lg absolute top-20 left-[10%] w-20 h-20 rotate-12 animate-float-1"></div>
        <div className="border border-[#36608F]/30 rounded-full absolute top-40 right-[15%] w-16 h-16 animate-float-2"></div>
        <div className="border border-[#3793BE]/50 rounded-lg absolute bottom-32 left-[20%] w-24 h-24 rotate-45 animate-float-3"></div>
        <div className="border-2 border-[#3793BE]/60 rounded-full absolute top-1/3 right-[25%] w-12 h-12 animate-pulse-slow"></div>
        <div className="border border-[#36608F]/40 rounded-lg absolute bottom-20 right-[10%] w-20 h-20 -rotate-12 animate-float-4"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl sm:max-w-3xl md:max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in-down">
          <span className="w-2 h-2 bg-[#3793BE] rounded-full animate-pulse"></span>
          <span className="text-sm text-white/90">Empowering Workplace Knowledge</span>
        </div>
        
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-4 animate-fade-in-up" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Empowering Workplace
          <br />
          Knowledge with{' '}
          <span className="bg-gradient-to-r from-[#3793BE] via-[#36608F] to-[#3793BE] bg-clip-text text-transparent animate-gradient-text">
            NextGen Training
          </span>
        </h1>
        
        <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
          Cognara Training helps businesses and professionals grow through practical legal knowledge, immersive workplace learning, and inclusive initiatives.
        </p>
        
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
          <button className="group relative bg-gradient-to-r from-[#3793BE] to-[#36608F] text-white px-8 py-4 rounded-xl text-base sm:text-lg font-semibold shadow-lg shadow-[#3793BE]/50 hover:shadow-[#3793BE]/80 hover:scale-105 transition-all duration-300 overflow-hidden">
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#36608F] to-[#3793BE] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          <button className="group relative bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl text-base sm:text-lg font-semibold border border-white/20 hover:bg-white/20 hover:border-[#3793BE]/50 transition-all duration-300">
            Learn More
            <svg className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
        
        {/* Stats or features */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#3793BE] mb-2">500+</div>
            <div className="text-sm text-gray-400">Professionals Trained</div>
          </div>
          <div className="text-center border-x border-white/10">
            <div className="text-3xl sm:text-4xl font-bold text-[#3793BE] mb-2">50+</div>
            <div className="text-sm text-gray-400">Corporate Training</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#3793BE] mb-2">98%</div>
            <div className="text-sm text-gray-400">Satisfaction Rate</div>
          </div>
        </div>
      </div>
      
      {/* Custom animations */}
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(20px); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(20px) translateX(-20px); }
        }
        
        @keyframes float-1 {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-30px) rotate(22deg); }
        }
        
        @keyframes float-2 {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-25px) scale(1.1); }
        }
        
        @keyframes float-3 {
          0%, 100% { transform: translateY(0) rotate(45deg); }
          50% { transform: translateY(-35px) rotate(55deg); }
        }
        
        @keyframes float-4 {
          0%, 100% { transform: translateY(0) rotate(-12deg); }
          50% { transform: translateY(30px) rotate(-22deg); }
        }
        
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        
        .animate-gradient-shift { animation: gradient-shift 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slower { animation: float-slower 10s ease-in-out infinite; }
        .animate-float-1 { animation: float-1 6s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 7s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 8s ease-in-out infinite; }
        .animate-float-4 { animation: float-4 7s ease-in-out infinite; }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
        .animate-gradient-text { 
          background-size: 200% auto;
          animation: gradient-text 3s ease-in-out infinite;
        }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
      `}</style>
    </section>
  );
}
