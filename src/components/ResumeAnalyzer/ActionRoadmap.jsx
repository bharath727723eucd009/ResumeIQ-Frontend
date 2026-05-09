import { motion } from 'framer-motion';
import { Calendar, Target, Briefcase, CheckCircle } from 'lucide-react';

const ActionRoadmap = ({ atsScore }) => {
  const roadmap = [
    {
      week: 'Week 1',
      title: 'Optimize Keywords',
      impact: '+8% ATS Score',
      tasks: ['Add missing keywords', 'Update job titles', 'Quantify achievements'],
      icon: Target,
      color: 'blue'
    },
    {
      week: 'Week 2',
      title: 'Practice Interviews',
      impact: '+12% Confidence',
      tasks: ['Mock interviews', 'STAR method prep', 'Company research'],
      icon: Briefcase,
      color: 'cyan'
    },
    {
      week: 'Week 3',
      title: 'Apply Strategically',
      impact: '50+ Applications',
      tasks: ['Target companies', 'Customize resumes', 'Follow up'],
      icon: CheckCircle,
      color: 'emerald'
    }
  ];

  const colorMap = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300', icon: 'text-blue-600' },
    cyan: { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-300', icon: 'text-cyan-600' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300', icon: 'text-emerald-600' }
  };

  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-6 h-6 text-blue-600" />
        <h3 className="text-2xl font-bold text-slate-900">Your Action Roadmap</h3>
      </div>

      <div className="space-y-6">
        {roadmap.map((step, i) => {
          const colors = colorMap[step.color];
          const Icon = step.icon;
          
          return (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.15 }}
            >
              {/* Timeline Line */}
              {i < roadmap.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-blue-200 to-transparent" />
              )}

              <div className={`relative p-6 rounded-2xl border-2 ${colors.border} ${colors.bg} hover:shadow-lg transition-all`}>
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center flex-shrink-0 ${colors.icon}`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-bold ${colors.text} uppercase tracking-wide`}>
                        {step.week}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
                        {step.impact}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h4>
                    
                    <ul className="space-y-2">
                      {step.tasks.map((task, j) => (
                        <motion.li
                          key={j}
                          className="flex items-center gap-2 text-sm text-slate-700"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + i * 0.15 + j * 0.05 }}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${colors.icon.replace('text-', 'bg-')}`} />
                          {task}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="mt-6 p-6 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-bold mb-1">Estimated Timeline</h4>
            <p className="text-blue-100 text-sm">Follow this plan to land interviews within 3 weeks</p>
          </div>
          <div className="text-4xl">🚀</div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ActionRoadmap;
