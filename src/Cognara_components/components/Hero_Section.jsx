// import AnimatedRobot from './AnimatedRobot';
// import '../Styles/HeroAnimations.css';
// import './AnimatedRobot.css';

export function Section_One() {
  return (
    <section className="relative z-0 w-full min-h-screen overflow-hidden flex items-center justify-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80" 
          alt="Modern workspace background" 
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/75"></div>
        {/* Additional subtle pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/30"></div>
      </div>

      {/* Main container - grid layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left side - Text Content */}
          <div className="text-center lg:text-left">
            <h1 
              className="font-bold leading-tight mb-6 text-[#0A2647]"
              style={{ 
                fontSize: 'clamp(32px, 6vw, 64px)',
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: '-0.02em',
                lineHeight: '1.2'
              }}
            >
              Empowering Workplace Knowledge with Next Gen Training
            </h1>
            <p 
              className="mt-6 sm:mt-8 text-[#5A6C7D] leading-relaxed"
              style={{ 
                fontSize: 'clamp(16px, 2.5vw, 20px)',
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: '1.7',
                fontWeight: '400'
              }}
            >
              
                Cognara Training helps businesses and professionals grow through practical legal knowledge, immersive workplace learning, and inclusive initiatives. We combine expertise with technology to create training that is accessible, engaging, and effective.
            </p>
            <div className="mt-10 sm:mt-12">
              <button 
                className="bg-[#3793BE] text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-[#2d7aa0] hover:scale-105 transition-all duration-300"
                style={{ 
                  fontSize: 'clamp(16px, 2vw, 18px)',
                  fontFamily: "'DM Sans', sans-serif"
                }}
              >
                Discover Our Solutions
              </button>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" 
                alt="Professional training session" 
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Overlay gradient for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/20 to-transparent"></div>
              
              {/* Floating accent element */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg">
                <p className="text-[#3793BE] font-bold text-2xl sm:text-3xl">AI-Powered</p>
                <p className="text-[#5A6C7D] text-sm">Training Solutions</p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#3793BE] opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#0A2647] opacity-10 rounded-full blur-2xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
