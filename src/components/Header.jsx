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

  const navButtonBase = 'relative overflow-hidden rounded-full border border-blue-100/80 bg-white/85 px-4 h-10 text-sm font-medium text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] backdrop-blur-md transition-all duration-300 outline-none ring-0 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:text-slate-900 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]';
  const navButtonActive = 'bg-blue-50 text-blue-700 border-blue-200 shadow-[0_10px_28px_rgba(59,130,246,0.14)]';
  const primaryButtonBase = 'relative overflow-hidden rounded-full px-5 h-10 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 outline-none ring-0 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-300';
  const secondaryButtonBase = 'relative overflow-hidden rounded-full border border-blue-100/80 bg-white/90 px-5 h-10 text-sm font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] backdrop-blur-md transition-all duration-300 outline-none ring-0 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]';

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

  const closeMobileMenu = () => setMobileMenuOpen(false);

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
        style={{ opacity: headerOpacity }}
      >
        <div className="container mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-3">
            <Link to="/">
              <motion.div
                className="cursor-pointer flex items-center gap-2"
                whileHover={{ scale: 1.03 }}
                animate={{ scale: scrolled ? 0.95 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <img src="/logo.png" alt="ResumeIQ" className="w-14 h-10 object-contain" />
                <div className="flex flex-col leading-none gap-0.5">
                  <span className="text-[17px] font-black tracking-tight text-slate-900">Resume<span className="text-blue-600">IQ</span></span>
                  <span className="text-[9px] font-semibold text-slate-400 tracking-[0.18em] uppercase">AI Powered</span>
                </div>
              </motion.div>
            </Link>

            <nav className="hidden lg:flex items-center gap-2">
              {!isInnerPage ? (
                <>
                  {navLinks.map((link) => (
                    <motion.button
                      key={link.id}
                      className={`${navButtonBase} ${activeLink === link.id ? navButtonActive : ''}`}
                      onClick={() => scrollToSection(link.id)}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      <span className="relative z-10">{link.name}</span>
                      {activeLink === link.id && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-400"
                          layoutId="underline"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.button>
                  ))}
                  <Link to="/cover-letter">
                    <motion.button className={`${navButtonBase} ${isCoverLetter ? navButtonActive : ''}`} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Cover Letter
                    </motion.button>
                  </Link>
                  <Link to="/score-tracker">
                    <motion.button className={`${navButtonBase} ${isScoreTracker ? navButtonActive : ''}`} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Score Tracker
                    </motion.button>
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/resume-analyzer">
                    <motion.button className={`${navButtonBase} ${isResumeAnalyzer ? navButtonActive : ''}`} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Resume Analyzer
                    </motion.button>
                  </Link>
                  <Link to="/cover-letter">
                    <motion.button className={`${navButtonBase} ${isCoverLetter ? navButtonActive : ''}`} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Cover Letter
                    </motion.button>
                  </Link>
                  <Link to="/score-tracker">
                    <motion.button className={`${navButtonBase} ${isScoreTracker ? navButtonActive : ''}`} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Score Tracker
                    </motion.button>
                  </Link>
                  <Link to="/virtual-assessment">
                    <motion.button className={`${navButtonBase} ${isVirtualAssessment ? navButtonActive : ''}`} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Virtual Test
                    </motion.button>
                  </Link>
                </div>
              )}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              {user ? (
                <>
                  <span className="text-sm text-slate-600 px-3">Hi, {user.name}</span>
                  <motion.button
                    onClick={handleLogout}
                    className={`${secondaryButtonBase} flex items-center gap-2 px-5`}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </motion.button>
                  <Link to={isInnerPage ? '/' : '/resume-analyzer'}>
                    <motion.button
                      className={`${primaryButtonBase} bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600`}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {isInnerPage ? 'Back to Home' : 'Analyze Resume'}
                    </motion.button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <motion.button className={secondaryButtonBase} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                      Login
                    </motion.button>
                  </Link>
                  <Link to="/login">
                    <motion.button
                      className={`${primaryButtonBase} bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600`}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Analyze Resume
                    </motion.button>
                  </Link>
                </>
              )}
            </div>

            <motion.button
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-blue-100/80 bg-white/90 p-3 text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] backdrop-blur-md transition-all duration-300 outline-none ring-0 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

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
          className="relative h-full flex flex-col items-center justify-center gap-6 p-6 sm:p-8"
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
              className="rounded-full border border-blue-100/80 bg-white/90 px-6 py-3 text-xl sm:text-2xl font-bold gradient-text shadow-[0_10px_30px_rgba(59,130,246,0.10)] transition-all duration-300 outline-none ring-0 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(59,130,246,0.14)]"
              onClick={() => scrollToSection(link.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: mobileMenuOpen ? 1 : 0,
                y: mobileMenuOpen ? 0 : 20,
              }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {link.name}
            </motion.button>
          ))}

          <motion.div
            className="flex flex-col gap-3 mt-6 w-full max-w-xs"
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
                <Link to="/cover-letter" onClick={closeMobileMenu}>
                  <button className="w-full rounded-full border border-blue-100/80 bg-white/90 px-6 py-4 text-base font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]">
                    Cover Letter
                  </button>
                </Link>
                <Link to="/virtual-assessment" onClick={closeMobileMenu}>
                  <button className="w-full rounded-full border border-blue-100/80 bg-white/90 px-6 py-4 text-base font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]">
                    Virtual Test
                  </button>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full rounded-full border border-blue-100/80 bg-white/90 px-6 py-4 text-base font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50 hover:text-red-600 hover:shadow-[0_14px_30px_rgba(239,68,68,0.14)]"
                >
                  Logout
                </button>
                <Link to={isInnerPage ? '/' : '/resume-analyzer'}>
                  <button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600 hover:shadow-xl hover:shadow-blue-300">
                    {isInnerPage ? 'Back to Home' : 'Analyze Resume'}
                  </button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button className="w-full rounded-full border border-blue-100/80 bg-white/90 px-6 py-4 text-base font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]">
                    Login
                  </button>
                </Link>
                <Link to="/cover-letter" onClick={closeMobileMenu}>
                  <button className="w-full rounded-full border border-blue-100/80 bg-white/90 px-6 py-4 text-base font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]">
                    Cover Letter
                  </button>
                </Link>
                <Link to="/virtual-assessment" onClick={closeMobileMenu}>
                  <button className="w-full rounded-full border border-blue-100/80 bg-white/90 px-6 py-4 text-base font-semibold text-slate-700 shadow-[0_8px_24px_rgba(59,130,246,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_14px_30px_rgba(59,130,246,0.14)]">
                    Virtual Test
                  </button>
                </Link>
                <Link to="/login">
                  <button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600 hover:shadow-xl hover:shadow-blue-300">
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
