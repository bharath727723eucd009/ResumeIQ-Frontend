import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Target } from 'lucide-react';
import MagneticButton from './MagneticButton';
import AIAnalysisAnimation from './AIAnalysisAnimation';

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const rotate = useTransform(scrollY, [0, 500], [0, 10]);

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-24">
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ y: y1 }}
      >
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-600 rounded-full filter blur-[100px] animate-glow-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full filter blur-[120px] animate-glow-pulse" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-400 rounded-full filter blur-[100px] animate-glow-pulse" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-slate-700">AI-Powered Career Platform</span>
            </motion.div>

            <h1 className="text-6xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Land Your</span>
              <br />
              <span className="gradient-text">Dream Job</span>
              <br />
              <span className="text-slate-900">with AI</span>
            </h1>

            <p className="text-xl text-slate-600 mb-8 max-w-xl">
              Get instant resume analysis, AI-powered interview coaching, and personalized skill gap insights to ace your next tech interview.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/resume-analyzer">
                <MagneticButton variant="primary">
                  Free Analysis
                </MagneticButton>
              </Link>
              <MagneticButton variant="secondary">
                Watch Demo
              </MagneticButton>
            </div>

            <div className="flex gap-8 mt-12">
              <div>
                <div className="text-3xl font-bold gradient-text">10K+</div>
                <div className="text-sm text-slate-500">Users Hired</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">95%</div>
                <div className="text-sm text-slate-500">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">24/7</div>
                <div className="text-sm text-slate-500">AI Support</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            style={{ y: y2, rotateY: rotate }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="relative animate-float">
              <div className="glass rounded-3xl px-2 py-2.5 md:px-2.5 md:py-3 neon-glow shadow-xl flex items-center justify-center">
                <AIAnalysisAnimation />
              </div>
              
              <motion.div
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Target className="w-8 h-8 text-blue-600" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
