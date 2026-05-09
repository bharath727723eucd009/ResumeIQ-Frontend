import { motion } from 'framer-motion';
import { Copy, Check, Sparkles } from 'lucide-react';
import { useState } from 'react';

const RewriteSuggestions = ({ suggestions }) => {
  const [copied, setCopied] = useState(null);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-6 h-6 text-blue-600" />
        <h3 className="text-2xl font-bold text-slate-900">AI Rewrite Suggestions</h3>
      </div>

      <div className="space-y-6">
        {suggestions.slice(0, 3).map((sug, i) => (
          <motion.div
            key={i}
            className="border border-slate-200 rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
          >
            {/* Section Header */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-3 border-b border-slate-200">
              <span className="text-sm font-semibold text-blue-700">{sug.section}</span>
            </div>

            {/* Before */}
            <div className="p-6 bg-red-50/50">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-xs font-semibold text-red-600 mb-2">BEFORE</div>
                  <p className="text-slate-700 leading-relaxed">{sug.original}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-red-600 font-bold">✗</span>
                </div>
              </div>
            </div>

            {/* After */}
            <div className="p-6 bg-emerald-50/50">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-xs font-semibold text-emerald-600 mb-2">AFTER</div>
                  <p className="text-slate-900 leading-relaxed font-medium">{sug.improved}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-emerald-600 font-bold">✓</span>
                </div>
              </div>
            </div>

            {/* Reason & Actions */}
            <div className="px-6 py-4 bg-slate-50 flex items-center justify-between">
              <p className="text-sm text-slate-600 italic flex-1">{sug.reason}</p>
              <motion.button
                className="ml-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium flex items-center gap-2 hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCopy(sug.improved, i)}
              >
                {copied === i ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-sm text-slate-700">
          <strong className="text-blue-700">Impact:</strong> Implementing these changes can increase your ATS score by 12-18% and improve recruiter engagement by 3x.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default RewriteSuggestions;
