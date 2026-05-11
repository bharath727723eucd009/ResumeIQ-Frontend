import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { CursorProvider } from './context/CursorContext';
import CursorTrail from './components/CursorTrail';
import ParticleCanvas from './components/ParticleCanvas';
import Home from './pages/Home';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Signup from './pages/Signup';
import Login from './pages/Login';
import CoverLetter from './pages/CoverLetter';
import ScoreTracker from './pages/ScoreTracker';
import VirtualAssessment from './pages/VirtualAssessment';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <CursorProvider>
        <ParticleCanvas />
        <CursorTrail />
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="/cover-letter" element={<ProtectedRoute><CoverLetter /></ProtectedRoute>} />
            <Route path="/score-tracker" element={<ProtectedRoute><ScoreTracker /></ProtectedRoute>} />
            <Route path="/virtual-assessment" element={<VirtualAssessment />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
          </Routes>
        </div>
      </CursorProvider>
    </BrowserRouter>
  );
}

export default App;
