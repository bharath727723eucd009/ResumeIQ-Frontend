import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, LogOut } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const { setIsHovering } = useCursor();
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollY } = useScroll();
  
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1]);
  const headerShadow = useTransform(scrollY, [0, 100], [0, 0.1]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const isResumeAnalyzer = location.pathname === '/resume-analyzer';
  const isCoverLetter = location.pathname === '/cover-letter';
  const isScoreTracker = location.pathname === '/score-tracker';
  const isVirtualAssessment = location.pathname === '/virtual-assessment';
  const isInnerPage = isResumeAnalyzer || isCoverLetter || isScoreTracker || isVirtualAssessment || location.pathname === '/about';

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Features', id: 'features' },
    { name: 'Pricing', id: 'pricing' },
  ];

  const scrollToSection = (id) => {
    setActiveLink(id);
    setMobileMenuOpen(false);
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white shadow-lg border-b border-blue-100' 
            : 'bg-white/95 backdrop-blur-xl border-b border-blue-100/50'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ 
          opacity: headerOpacity,
          boxShadow: scrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
        }}
      >
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/">
              <motion.div
                className="cursor-pointer flex items-center gap-2"
                whileHover={{ scale: 1.03 }}
                animate={{ scale: scrolled ? 0.95 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/logo.png"
                  alt="ResumeIQ"
                  className="w-14 h-10 object-contain"
                />
                <div className="flex flex-col leading-none gap-0.5">
                  <span className="text-[17px] font-black tracking-tight text-slate-900">Resume<span className="text-blue-600">IQ</span></span>
                  <span className="text-[9px] font-semibold text-slate-400 tracking-[0.18em] uppercase">AI Powered</span>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-2">
              {!isInnerPage ? (
                <>
                  {navLinks.map((link) => (
                    <motion.button
                      key={link.id}
                      className={`px-4 h-10 rounded-full glass relative overflow-hidden outline-none border-none ring-0 text-base text-slate-700 transition-all ${
                        activeLink === link.id ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      onClick={() => scrollToSection(link.id)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      <span className="relative z-10">{link.name}</span>
                      {activeLink === link.id && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400"
                          layoutId="underline"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.button>
                  ))}
                  <Link to="/cover-letter">
                    <motion.button
                      className={`px-4 h-10 rounded-full glass outline-none border-none ring-0 text-sm text-slate-700 transition-all ${
                        isCoverLetter ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      Cover Letter
                    </motion.button>
                  </Link>
                  <Link to="/score-tracker">
                    <motion.button
                      className={`px-4 h-10 rounded-full glass outline-none border-none ring-0 text-sm text-slate-700 transition-all ${
                        isScoreTracker ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      Score Tracker
                    </motion.button>
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/resume-analyzer">
                    <motion.button
                      className={`px-4 h-10 rounded-full glass outline-none border-none ring-0 text-sm text-slate-700 transition-all ${
                        isResumeAnalyzer ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      Resume Analyzer
                    </motion.button>
                  </Link>
                  <Link to="/cover-letter">
                    <motion.button
                      className={`px-4 h-10 rounded-full glass outline-none border-none ring-0 text-sm text-slate-700 transition-all ${
                        isCoverLetter ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      Cover Letter
                    </motion.button>
                  </Link>
                  <Link to="/score-tracker">
                    <motion.button
                      className={`px-4 h-10 rounded-full glass outline-none border-none ring-0 text-sm text-slate-700 transition-all ${
                        isScoreTracker ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      Score Tracker
                    </motion.button>
                  </Link>
                  <Link to="/virtual-assessment">
                    <motion.button
                      className={`px-4 h-10 rounded-full glass outline-none border-none ring-0 text-sm text-slate-700 transition-all ${
                        isVirtualAssessment ? 'bg-blue-50 shadow-sm' : ''
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      Virtual Test
                    </motion.button>
                  </Link>
                </div>
              )}
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {user ? (
                <>
                  <span className="text-sm text-slate-600 px-3">Hi, {user.name}</span>
                  <motion.button
                    onClick={handleLogout}
                    className="h-10 px-6 text-sm rounded-full glass hover:bg-red-50 transition-all outline-none border-none ring-0 text-slate-700 flex items-center gap-2"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </motion.button>
                  <Link to={isInnerPage ? '/' : '/resume-analyzer'}>
                    <motion.button
                      className="h-10 px-5 text-sm font-medium rounded-full bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white transition-all outline-none border-none ring-0 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isInnerPage ? 'Back to Home' : 'Analyze Resume'}
                    </motion.button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <motion.button
                      className="h-10 px-6 text-sm rounded-full glass hover:bg-blue-50 transition-all outline-none border-none ring-0 text-slate-700"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Login
                    </motion.button>
                  </Link>
                  <Link to="/login">
                    <motion.button
                      className="h-10 px-5 text-sm font-medium rounded-full bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white transition-all outline-none border-none ring-0 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Analyze Resume
                    </motion.button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden glass p-3 rounded-full outline-none border-none ring-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        className="fixed inset-0 z-40 lg:hidden"
        initial={{ opacity: 0, pointerEvents: 'none' }}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? 'auto' : 'none',
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="absolute inset-0 bg-white/95 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
        />
        
        <motion.div
          className="relative h-full flex flex-col items-center justify-center gap-8 p-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{
            y: mobileMenuOpen ? 0 : 50,
            opacity: mobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {navLinks.map((link, index) => (
            <motion.button
              key={link.id}
              className="text-4xl font-bold gradient-text outline-none border-none ring-0"
              onClick={() => scrollToSection(link.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: mobileMenuOpen ? 1 : 0,
                y: mobileMenuOpen ? 0 : 20,
              }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              {link.name}
            </motion.button>
          ))}
          
          <motion.div
            className="flex flex-col gap-4 mt-8 w-full max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: mobileMenuOpen ? 1 : 0,
              y: mobileMenuOpen ? 0 : 20,
            }}
            transition={{ delay: 0.4 }}
          >
            {user ? (
              <>
                <div className="text-center text-slate-600 mb-2">Hi, {user.name}</div>
                <Link to="/cover-letter" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-8 py-4 rounded-full glass text-lg font-semibold outline-none border-none ring-0 text-slate-700">
                    Cover Letter
                  </button>
                </Link>
                <Link to="/virtual-assessment" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-8 py-4 rounded-full glass text-lg font-semibold outline-none border-none ring-0 text-slate-700">
                    Virtual Test
                  </button>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-8 py-4 rounded-full glass text-lg font-semibold outline-none border-none ring-0 text-slate-700"
                >
                  Logout
                </button>
                <Link to={isInnerPage ? '/' : '/resume-analyzer'}>
                  <button className="w-full px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-400 text-white text-lg font-semibold outline-none border-none ring-0">
                    {isInnerPage ? 'Back to Home' : 'Analyze Resume'}
                  </button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button className="w-full px-8 py-4 rounded-full glass text-lg font-semibold outline-none border-none ring-0 text-slate-700">
                    Login
                  </button>
                </Link>
                <Link to="/cover-letter" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-8 py-4 rounded-full glass text-lg font-semibold outline-none border-none ring-0 text-slate-700">
                    Cover Letter
                  </button>
                </Link>
                <Link to="/virtual-assessment" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-8 py-4 rounded-full glass text-lg font-semibold outline-none border-none ring-0 text-slate-700">
                    Virtual Test
                  </button>
                </Link>
                <Link to="/login">
                  <button className="w-full px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-400 text-white text-lg font-semibold outline-none border-none ring-0">
                    Analyze Resume
                  </button>
                </Link>
              </>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Header;
