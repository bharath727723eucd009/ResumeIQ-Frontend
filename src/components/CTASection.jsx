import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 10000;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <section ref={ref} className="relative py-16 sm:py-24 px-4 sm:px-6">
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
            <motion.div
              className="text-4xl sm:text-6xl md:text-8xl font-bold gradient-text mb-4"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              {count.toLocaleString()}+
            </motion.div>
            <p className="text-lg sm:text-2xl text-slate-600 mb-8">Tech professionals hired</p>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 text-slate-900">
              Ready to <span className="gradient-text">Transform</span> Your Career?
            </h2>
            <p className="text-base sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Join thousands of successful candidates who used our AI platform to land their dream jobs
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
  );
};

export default CTASection;
