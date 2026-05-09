import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import ScoreHero from './ScoreHero';
import KeywordList from './KeywordList';
import ImprovementCards from './ImprovementCards';
import HeroCTA from './HeroCTA';

const AnimatedCounter = ({ value, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(value * easeOut));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return <span>{count}</span>;
};

const Results = ({ data }) => {
  const isIntelligentAnalysis = data.hasOwnProperty('overall_score');
  
  if (isIntelligentAnalysis) {
    return (
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-600 rounded-full filter blur-[100px]" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full filter blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto px-6 py-16 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-5xl font-bold mb-3">
                  <span className="gradient-text">Resume Analysis</span>
                </h1>
                <p className="text-lg text-slate-600">AI-powered insights for your career success</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="glass px-4 py-2 rounded-full text-sm font-medium text-slate-700">
                  {data.career_level_estimation}
                </span>
                <span className="glass px-4 py-2 rounded-full text-sm font-medium text-blue-600">
                  {data.market_readiness}
                </span>
              </div>
            </div>

            {/* Overall Score Card */}
            <div className="glass rounded-3xl p-8 neon-glow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <div className="relative">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="56" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                      <motion.circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: '0 352' }}
                        animate={{ strokeDasharray: `${(data.overall_score / 100) * 352} 352` }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-bold gradient-text">
                        <AnimatedCounter value={data.overall_score} />
                      </span>
                      <span className="text-xs text-slate-500">Score</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Overall Performance</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {data.overall_score >= 80 ? 'Excellent' : data.overall_score >= 60 ? 'Good' : data.overall_score >= 40 ? 'Fair' : 'Needs Work'}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">Completeness: {data.completeness_score}%</p>
                  </div>
                </div>
                {data.ai_insights?.quick_verdict && (
                  <div className="max-w-md glass rounded-2xl p-6">
                    <p className="text-slate-700 leading-relaxed">{data.ai_insights.quick_verdict}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-4 gap-6 mb-12"
          >
            {[
              { label: 'Completeness', value: data.completeness_score },
              { label: 'Impact', value: data.impact_score },
              { label: 'Professional', value: data.professional_score },
              { label: 'Action Verbs', value: Math.min(100, data.strong_verbs_used * 10) }
            ].map((metric, idx) => (
              <motion.div
                key={idx}
                className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
              >
                <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">{metric.label}</p>
                <p className="text-3xl font-bold gradient-text mb-3">
                  <AnimatedCounter value={metric.value} />%
                </p>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.value}%` }}
                    transition={{ delay: 0.4 + idx * 0.1, duration: 1 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Main Content */}
          <div className="space-y-8">
            {/* Strengths & Improvements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Strengths</h3>
                <div className="space-y-4">
                  {data.strengths.slice(0, 4).map((strength, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{strength}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Areas to Improve</h3>
                <div className="space-y-4">
                  {data.weaknesses.slice(0, 4).map((weakness, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-slate-600 text-xs font-bold">!</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{weakness}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Priority Actions */}
            {data.ai_insights?.top_actions && data.ai_insights.top_actions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-6">Priority Actions</h3>
                <div className="space-y-4">
                  {data.ai_insights.top_actions.map((action, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-slate-700 leading-relaxed pt-1">{action}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Keywords & Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {(data.ai_insights?.keywords_found || data.ai_insights?.keywords_missing) && (
                <div className="glass rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Keywords</h3>
                  
                  {data.ai_insights.keywords_found && data.ai_insights.keywords_found.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs text-slate-500 uppercase tracking-wide">Found</p>
                        <span className="text-xs glass px-2 py-1 rounded-full font-bold text-blue-600">
                          {data.ai_insights.keywords_found.length}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {data.ai_insights.keywords_found.slice(0, 8).map((keyword, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-200">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {data.ai_insights.keywords_missing && data.ai_insights.keywords_missing.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs text-slate-500 uppercase tracking-wide">Missing</p>
                        <span className="text-xs glass px-2 py-1 rounded-full font-bold text-slate-600">
                          {data.ai_insights.keywords_missing.length}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {data.ai_insights.keywords_missing.slice(0, 8).map((keyword, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium border border-slate-200">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="glass rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-900">Skills</h3>
                  <span className="text-xs glass px-3 py-1 rounded-full font-bold gradient-text">
                    {data.skills_found.length} found
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.skills_found.slice(0, 12).map((skill, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-200">
                      {skill}
                    </span>
                  ))}
                  {data.skills_found.length > 12 && (
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium border border-slate-200">
                      +{data.skills_found.length - 12} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <ScoreHero 
        score={data.ats_score} 
        keywords={data.keywords_score || 92}
        structure={data.structure_score || 88}
        experience={data.experience_match || 94}
      />

      <div className="grid md:grid-cols-2 gap-6">
        {data.keywords && <KeywordList keywords={data.keywords} />}
        {data.suggestions && <ImprovementCards suggestions={data.suggestions} />}
      </div>

      <HeroCTA />
    </div>
  );
};

export default Results;
