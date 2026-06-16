import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactUsPage from './pages/ContactUsPage';
import ServicesPage from './pages/ServicesPage';
import FAQPage from './pages/FAQPage';
import TrainingProgramsPage from './pages/TrainingProgramsPage';
import SoftwareDevelopmentPage from './pages/SoftwareDevelopmentPage';
import ConsultingServicesPage from './pages/ConsultingServicesPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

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
    <Router>
      <div className="min-h-screen bg-white">
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/services/training" element={<TrainingProgramsPage />} />
            <Route path="/services/consulting" element={<ConsultingServicesPage />} />
            <Route path="/services/development" element={<SoftwareDevelopmentPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;
