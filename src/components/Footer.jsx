import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Handle navigation with scroll to top
  const handleNavClick = () => {
    scrollToTop();
  };

  const links = [
    { 
      name: 'Product', 
      items: [
        { label: 'Features', href: '/#features' },
        { label: 'Pricing', href: '/#pricing' },
        { label: 'Resume Analyzer', href: '/resume-analyzer' },
        { label: 'Score Tracker', href: '/score-tracker' },
      ] 
    },
    { 
      name: 'Company', 
      items: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Careers', href: '#' },
      ] 
    },
    { 
      name: 'Resources', 
      items: [
        { label: 'Documentation', href: '#' },
        { label: 'Guides', href: '#' },
        { label: 'API Docs', href: '#' },
        { label: 'Support', href: '#' },
      ] 
    },
  ];

  const socials = [
    { icon: Github, href: 'https://github.com/bharath727723eucd009', label: 'GitHub' },
    { icon: Instagram, href: 'https://www.instagram.com/__._.bharath._._/?hl=en', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:bharathkumarpudumai@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="relative border-t border-blue-200/40 bg-gradient-to-b from-slate-50/50 to-slate-50">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-3">ResumeIQ</h3>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              AI-powered tools to help professionals land their dream jobs. Get instant resume analysis and interview coaching.
            </p>
            <div className="flex gap-3">
              {socials.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors text-slate-700 border border-blue-200/30"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {links.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4 className="font-semibold mb-4 text-slate-900 text-sm uppercase tracking-wide">{section.name}</h4>
              <ul className="space-y-2.5">
                {section.items.map((item, i) => (
                  <li key={i}>
                    {item.href.startsWith('/') ? (
                      <Link
                        to={item.href}
                        onClick={handleNavClick}
                        className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                      >
                        <motion.div whileHover={{ x: 5 }}>
                          {item.label}
                        </motion.div>
                      </Link>
                    ) : (
                      <motion.a
                        href={item.href}
                        className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                        whileHover={{ x: 5 }}
                      >
                        {item.label}
                      </motion.a>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-200/40 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-500 text-sm"
            >
              © 2026 ResumeIQ. All rights reserved. Built by Bharath Kumar P
            </motion.p>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-wrap items-center justify-center gap-2 text-sm"
            >
              <Link
                to="/privacy-policy"
                onClick={handleNavClick}
                className="glass rounded-full px-4 py-2 text-slate-600 hover:text-blue-700 border border-blue-100/80 transition-colors"
              >
                <motion.div whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  Privacy Policy
                </motion.div>
              </Link>
              <span className="text-slate-300">•</span>
              <Link
                to="/terms-of-service"
                onClick={handleNavClick}
                className="glass rounded-full px-4 py-2 text-slate-600 hover:text-blue-700 border border-blue-100/80 transition-colors"
              >
                <motion.div whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  Terms of Service
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow z-50"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </footer>
  );
};

export default Footer;
