import { motion } from 'framer-motion';

const ProResults = ({ data }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-emerald-50';
    if (score >= 60) return 'bg-blue-50';
    if (score >= 40) return 'bg-amber-50';
    return 'bg-red-50';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      {/* Overall Score Hero */}
      <motion.div
        className="bg-white rounded-xl border border-slate-200 p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Overall Score</h2>
            <p className="text-slate-600 mt-1">{data.career_level_estimation} • {data.market_readiness}</p>
          </div>
          <div className={`text-6xl font-bold ${getScoreColor(data.overall_score)}`}>
            {data.overall_score}%
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ScoreCard label="ATS Score" value={data.ats_score} />
          <ScoreCard label="Impact" value={data.impact_score} />
          <ScoreCard label="Professional" value={data.professional_score} />
          <ScoreCard label="Role Match" value={data.role_match_score} />
        </div>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Strengths & Weaknesses */}
        <motion.div
          className="bg-white rounded-xl border border-slate-200 p-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl font-bold text-slate-900 mb-4">Strengths</h3>
          <ul className="space-y-2">
            {data.strengths.map((strength, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <span className="text-emerald-500 mt-1">✓</span>
                <span className="text-sm">{strength}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-4">Areas to Improve</h3>
          <ul className="space-y-2">
            {data.weaknesses.map((weakness, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <span className="text-amber-500 mt-1">!</span>
                <span className="text-sm">{weakness}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Skills & Role Match */}
        <motion.div
          className="bg-white rounded-xl border border-slate-200 p-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xl font-bold text-slate-900 mb-4">
            Skills Found ({data.skills_found.length})
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {data.skills_found.slice(0, 12).map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          </div>

          {data.role_analyzed && (
            <>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Missing for {data.role_analyzed}
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.missing_role_skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Priority Actions */}
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-8 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-2xl font-bold mb-4">Top Priority Actions</h3>
        <div className="space-y-3">
          {data.improvement_priority.map((priority, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="bg-white text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                {idx + 1}
              </span>
              <p className="text-blue-50">{priority}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const ScoreCard = ({ label, value }) => {
  const getColor = (score) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="text-center p-4 bg-slate-50 rounded-lg">
      <p className={`text-2xl font-bold ${getColor(value)}`}>{value}%</p>
      <p className="text-xs text-slate-600 mt-1">{label}</p>
    </div>
  );
};

export default ProResults;
