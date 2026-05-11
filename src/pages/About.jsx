import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Zap, Users, Github, Linkedin, Mail, Instagram } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import MagneticButton from '../components/MagneticButton';

const About = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
        <motion.div
          className="absolute inset-0 opacity-20"
        >
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-600 rounded-full filter blur-[100px] animate-glow-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full filter blur-[120px] animate-glow-pulse" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-400 rounded-full filter blur-[100px] animate-glow-pulse" />
        </motion.div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Empowering Job</span>
              <br />
              <span className="gradient-text">Seekers with AI</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              We're building intelligent tools that transform how professionals prepare for interviews and land their dream jobs. Every feature is crafted with passion and precision.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/resume-analyzer">
                <MagneticButton variant="primary">
                  Explore
                </MagneticButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Core Values Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6">
        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Why We Built This</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto">
              Job seekers deserve tools that are fair, transparent, and effective. We combine AI intelligence with human insight to empower careers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: 'Precision-Focused',
                description: 'Our AI detects what recruiters are looking for and helps you align your resume perfectly.',
                color: 'from-blue-600 to-blue-400',
              },
              {
                icon: Zap,
                title: 'Instant Feedback',
                description: 'Real-time insights empower immediate improvement. No waiting for expert reviews.',
                color: 'from-cyan-600 to-cyan-400',
              },
              {
                icon: Users,
                title: 'Accessible',
                description: 'Professional-grade analysis made accessible to everyone, regardless of budget.',
                color: 'from-blue-500 to-cyan-400',
              },
            ].map((value, index) => (
              <GlassCard key={index} delay={index * 0.1}>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>


      {/* Developer Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Meet The Creator</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto">
              The visionary behind ResumeIQ
            </p>
          </motion.div>

          <GlassCard>
            <div className="grid md:grid-cols-5 gap-8">
              {/* Image Section */}
              <motion.div
                className="md:col-span-2 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <img
                  src="/team/bharath-kumar-p.jpg"
                  alt="Bharath Kumar P"
                  className="w-full aspect-square max-w-sm rounded-2xl object-cover border-2 border-blue-300/40 shadow-lg"
                />
              </motion.div>

              {/* Profile Content */}
              <motion.div
                className="md:col-span-3 flex flex-col justify-center"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 leading-tight">
                  Bharath Kumar P
                </h3>

                <p className="text-base sm:text-lg text-slate-600 mb-6 leading-relaxed">
                  Full-stack developer with a passion for creating intelligent solutions. Expert in frontend design, backend architecture, and AI integration. Built ResumeIQ to help talented professionals showcase their true potential.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: 'Languages', value: 'Python, JavaScript, React' },
                    { label: 'Expertise', value: 'Full-Stack & AI/ML' },
                  ].map((skill, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="rounded-xl glass p-4 border border-blue-200/30"
                    >
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">{skill.label}</p>
                      <p className="text-sm font-medium text-slate-900">{skill.value}</p>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                >
                  <motion.a
                    href="https://github.com/bharath727723eucd009"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </motion.a>
                  <motion.a
                    href="https://www.instagram.com/__._.bharath._._/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass border-2 border-blue-200 text-slate-700 font-semibold hover:bg-blue-50 transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                    Instagram
                  </motion.a>
                  <motion.a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass border-2 border-blue-200 text-slate-700 font-semibold hover:bg-blue-50 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                    LinkedIn
                  </motion.a>
                  <motion.a
                    href="mailto:bharathkumarpudumai@gmail.com"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass border-2 border-cyan-200 text-slate-700 font-semibold hover:bg-blue-50 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    Contact
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6">
        <div className="container mx-auto relative z-10">
          <motion.div
            className="glass rounded-3xl p-6 sm:p-12 md:p-16 text-center relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-blue-400/20 to-cyan-400/20"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 text-slate-900">
                Ready to <span className="gradient-text">Transform</span> Your Career?
              </h2>
              <p className="text-base sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                Join thousands of professionals using ResumeIQ to land their dream jobs
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/resume-analyzer">
                  <MagneticButton variant="primary">
                    Start Free Analysis
                  </MagneticButton>
                </Link>
                <MagneticButton variant="secondary">
                  View Pricing
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
