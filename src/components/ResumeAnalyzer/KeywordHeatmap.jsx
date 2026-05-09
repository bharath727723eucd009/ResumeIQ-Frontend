import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const KeywordHeatmap = ({ keywords }) => {
  const [copied, setCopied] = useState(null);

  const handleCopy = (keyword) => {
    navigator.clipboard.writeText(keyword);
    setCopied(keyword);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-slate-900">Keyword Analysis</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-slate-600">Found</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-slate-600">Missing</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {keywords.slice(0, 12).map((kw, i) => (
          <motion.div
            key={i}
            className={`flex items-center justify-between p-4 rounded-xl transition-all cursor-pointer ${
              kw.found 
                ? 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-200' 
                : 'bg-red-50 hover:bg-red-100 border border-red-200'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            whileHover={{ scale: 1.02, x: 5 }}
            onClick={() => !kw.found && handleCopy(kw.keyword)}
          >
            <div className="flex items-center gap-3 flex-1">
              {kw.found ? (
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <span className="font-semibold text-slate-900 capitalize">{kw.keyword}</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${kw.found ? 'bg-emerald-500' : 'bg-red-500'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${kw.importance * 100}%` }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
                  />
                </div>
                <span className="text-sm font-medium text-slate-600 w-12">
                  {Math.round(kw.importance * 100)}%
                </span>
              </div>
              
              {!kw.found && (
                <motion.button
                  className="p-2 rounded-lg bg-white hover:bg-slate-100 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {copied === kw.keyword ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-600" />
                  )}
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-sm text-slate-700">
          <strong className="text-blue-700">Pro Tip:</strong> Click missing keywords to copy them. 
          Add these to your resume to improve your ATS score by up to 15%!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default KeywordHeatmap;
