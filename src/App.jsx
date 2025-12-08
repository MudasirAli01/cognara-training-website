import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FixedRowAnimation from './Components/Landing_Page';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactUsPage from './pages/ContactUsPage';

function App() {
  return (
    <Router>
      <FixedRowAnimation>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/contact' element={<ContactUsPage />} />
        </Routes>
      </FixedRowAnimation>
    </Router>
  );
}

export default App;
