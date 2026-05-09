import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const links = [
    { name: 'Product', items: ['Features', 'Pricing', 'Demo', 'FAQ'] },
    { name: 'Company', items: ['About', 'Blog', 'Careers', 'Contact'] },
    { name: 'Resources', items: ['Docs', 'Guides', 'API', 'Support'] },
  ];

  const socials = [
    { icon: Github, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Mail, href: '#' },
  ];

  return (
    <footer className="relative py-16 px-6 border-t border-blue-200">
      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">AI Interview</h3>
            <p className="text-slate-600 mb-6">
              Land your dream job with AI-powered career tools
            </p>
            <div className="flex gap-4">
              {socials.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors text-slate-700"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {links.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4 text-slate-900">{section.name}</h4>
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li key={i}>
                    {item === 'About' ? (
                      <motion.div whileHover={{ x: 5 }}>
                        <Link
                          to="/about"
                          className="text-slate-600 hover:text-blue-600 transition-colors"
                        >
                          {item}
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.a
                        href="#"
                        className="text-slate-600 hover:text-blue-600 transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        {item}
                      </motion.a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-blue-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 AI Interview Platform. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <motion.a
              href="#"
              className="glass rounded-full px-4 py-2 text-slate-600 hover:text-blue-700 border border-blue-100/80"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Privacy Policy
            </motion.a>
            <motion.a
              href="#"
              className="glass rounded-full px-4 py-2 text-slate-600 hover:text-blue-700 border border-blue-100/80"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Terms of Service
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
