import { motion } from 'framer-motion';
import { TrendingUp, ExternalLink, BookOpen } from 'lucide-react';

const SkillGaps = ({ skillGaps }) => {
  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-6 h-6 text-blue-600" />
        <h3 className="text-2xl font-bold text-slate-900">Skill Gaps to Fill</h3>
      </div>

      {skillGaps.length > 0 ? (
        <div className="space-y-4">
          {skillGaps.map((gap, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ scale: 1.02, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{gap.skill}</h4>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    gap.importance === 'High' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {gap.importance} Priority
                  </span>
                </div>
                <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
              </div>

              <div className="flex gap-3">
                <motion.a
                  href={gap.learn_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <BookOpen className="w-4 h-4" />
                  Learn {gap.skill}
                </motion.a>
                <motion.a
                  href={`https://www.udemy.com/courses/search/?q=${gap.skill}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl glass text-slate-700 text-sm font-medium flex items-center gap-2 hover:bg-blue-50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Courses
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🎯</span>
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-2">Perfect Match!</h4>
          <p className="text-slate-600">Your skills align well with the job requirements.</p>
        </motion.div>
      )}

      <motion.div
        className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-sm text-slate-700">
          <strong className="text-purple-700">Career Tip:</strong> Adding these skills can increase your salary potential by $15K-$25K annually.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default SkillGaps;
