import { motion } from 'framer-motion';

const KeywordList = ({ keywords }) => {
  const getStatus = (score) => {
    if (score >= 80) return { icon: '✓', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (score >= 60) return { icon: '!', color: 'text-amber-600', bg: 'bg-amber-50' };
    return { icon: '✗', color: 'text-red-600', bg: 'bg-red-50' };
  };

  return (
    <motion.div
      className="bg-white rounded-xl border border-slate-200 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Keyword Analysis</h2>
      
      <div className="space-y-3">
        {keywords.map((kw, idx) => {
          const status = getStatus(kw.score);
          return (
            <motion.div
              key={idx}
              className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full ${status.bg} ${status.color} flex items-center justify-center text-sm font-bold`}>
                  {status.icon}
                </span>
                <span className="text-slate-700 font-medium">{kw.keyword}</span>
              </div>
              <span className="text-slate-900 font-semibold">{kw.score}%</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default KeywordList;
