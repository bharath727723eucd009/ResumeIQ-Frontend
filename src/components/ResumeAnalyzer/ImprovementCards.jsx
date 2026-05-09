import { motion } from 'framer-motion';

const ImprovementCards = ({ suggestions }) => {
  return (
    <motion.div
      className="bg-white rounded-xl border border-slate-200 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Improvement Suggestions</h2>
      
      <div className="space-y-6">
        {suggestions.map((suggestion, idx) => (
          <motion.div
            key={idx}
            className="border border-slate-200 rounded-lg p-5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + idx * 0.1 }}
          >
            <div className="flex items-start gap-2 mb-3">
              <span className="text-red-500 text-sm mt-1">✗</span>
              <p className="text-slate-600 text-sm leading-relaxed flex-1">{suggestion.original}</p>
            </div>
            
            <div className="flex items-start gap-2 pt-3 border-t border-slate-100">
              <span className="text-emerald-500 text-sm mt-1">✓</span>
              <p className="text-slate-900 text-sm leading-relaxed flex-1 font-medium">{suggestion.improved}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ImprovementCards;
