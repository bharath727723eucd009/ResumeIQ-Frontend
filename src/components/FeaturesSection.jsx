import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileSearch, MessageSquare, TrendingUp, Shield, FileText, BarChart2 } from 'lucide-react';
import GlassCard from './GlassCard';

const FeaturesSection = () => {
  const features = [
    {
      icon: FileSearch,
      title: 'ATS Resume Scanner',
      description: 'AI analyzes your resume against job descriptions with 95% accuracy. Get instant feedback on keywords, formatting, and ATS compatibility.',
      color: 'from-blue-600 to-blue-400',
      link: '/resume-analyzer',
    },
    {
      icon: MessageSquare,
      title: 'AI Interview Coach',
      description: 'Practice with our AI interviewer. Get real-time feedback on answers, body language, and communication skills.',
      color: 'from-cyan-600 to-cyan-400',
      link: null,
    },
    {
      icon: TrendingUp,
      title: 'Skill Gap Radar',
      description: 'Identify missing skills for your target role. Get personalized learning paths and resource recommendations.',
      color: 'from-blue-500 to-cyan-400',
      link: '/resume-analyzer',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is encrypted and never shared. Complete control over your information with GDPR compliance.',
      color: 'from-blue-700 to-blue-500',
      link: null,
    },
    {
      icon: FileText,
      title: 'Cover Letter Generator',
      description: 'Generate tailored cover letters from your resume and job description with adjustable tone, length, and instant export options.',
      color: 'from-cyan-600 to-blue-500',
      link: '/cover-letter',
    },
    {
      icon: BarChart2,
      title: 'Score Tracker',
      description: 'Watch your resume score improve over time. Visual score progression chart, weekly change tracking, and full analysis history — all in one dashboard.',
      color: 'from-blue-600 to-cyan-500',
      link: '/score-tracker',
    },
  ];

  return (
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
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Everything you need to land your dream tech job, powered by cutting-edge AI
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <GlassCard key={index} delay={index * 0.1}>
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              
              {feature.link ? (
                <Link to={feature.link}>
                  <motion.div
                    className="mt-6 flex items-center gap-2 text-blue-600 font-semibold cursor-pointer"
                    whileHover={{ x: 5 }}
                  >
                    Try it now
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </Link>
              ) : (
                <motion.div
                  className="mt-6 flex items-center gap-2 text-blue-600 font-semibold cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  Learn More
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
