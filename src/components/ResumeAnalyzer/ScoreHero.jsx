import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const ScoreHero = ({ score, keywords, structure, experience }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = score;
    const duration = 1500;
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
  }, [score]);

  const getLabel = (score) => {
    if (score >= 85) return { text: 'Excellent Match', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (score >= 70) return { text: 'Good Match', color: 'text-blue-600', bg: 'bg-blue-50' };
    return { text: 'Needs Improvement', color: 'text-amber-600', bg: 'bg-amber-50' };
  };

  const label = getLabel(score);

  return (
    <motion.div
      className="bg-white rounded-xl border border-slate-200 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">ATS Compatibility Score</h2>
        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${label.bg} ${label.color}`}>
          {label.text}
        </span>
      </div>

      <div className="flex items-center gap-8 mb-8">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle cx="48" cy="48" r="40" stroke="#e2e8f0" strokeWidth="6" fill="none" />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke="#3b82f6"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDasharray: '0 251' }}
              animate={{ strokeDasharray: `${(count / 100) * 251} 251` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-slate-900">{count}%</span>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-3 gap-4">
          <StatItem label="Keywords" value={keywords} />
          <StatItem label="Structure" value={structure} />
          <StatItem label="Experience" value={experience} />
        </div>
      </div>

      <p className="text-slate-600 text-sm leading-relaxed">
        Your resume is well-optimized for ATS systems. Review the suggestions below to further improve your chances.
      </p>
    </motion.div>
  );
};

const StatItem = ({ label, value }) => (
  <div className="text-center">
    <p className="text-2xl font-bold text-slate-900">{value}%</p>
    <p className="text-xs text-slate-500 mt-1">{label}</p>
  </div>
);

export default ScoreHero;
