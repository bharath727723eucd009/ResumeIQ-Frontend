import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader, Download, History, Share2, X, Clock, TrendingUp, TrendingDown, ChevronRight, LogIn, FileText, ArrowUp, ArrowDown, Minus, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import UploadZone from '../components/ResumeAnalyzer/UploadZone';
import JobSelector from '../components/ResumeAnalyzer/JobSelector';
import Results from '../components/ResumeAnalyzer/Results';
import { analyzeResume, analyzeResumeIntelligent, downloadResumeReport, getHistory, getScoreTracker } from '../api/analysis';

const HistoryPanel = ({ onClose }) => {
  const [history, setHistory] = useState([]);
  const [tracker, setTracker] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getHistory(), getScoreTracker()])
      .then(([h, t]) => { setHistory(h); setTracker(t); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const scoreColor = (score) => {
    if (!score) return 'text-slate-400';
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-500';
  };

  const DeltaBadge = ({ delta }) => {
    if (delta === null || delta === undefined) return null;
    if (delta > 0) return (
      <span className="flex items-center gap-0.5 text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
        <ArrowUp className="w-3 h-3" />+{delta}
      </span>
    );
    if (delta < 0) return (
      <span className="flex items-center gap-0.5 text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
        <ArrowDown className="w-3 h-3" />{delta}
      </span>
    );
    return (
      <span className="flex items-center gap-0.5 text-xs font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
        <Minus className="w-3 h-3" />0
      </span>
    );
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
              <History className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Analysis History</h2>
              <p className="text-xs text-slate-500">Your past resume analyses</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3">
              <Loader className="w-8 h-8 text-blue-500 animate-spin" />
              <p className="text-sm text-slate-500">Loading history...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3 text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
                <Clock className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium">No analyses yet</p>
              <p className="text-sm text-slate-400">Your resume analyses will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Score Tracker Summary */}
              {tracker && tracker.total_analyses > 0 && (
                <div className="glass rounded-2xl p-4 mb-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">Score Tracker</p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center">
                      <p className="text-2xl font-bold gradient-text">{tracker.latest_score ?? '—'}</p>
                      <p className="text-xs text-slate-400">Latest</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{tracker.best_score ?? '—'}</p>
                      <p className="text-xs text-slate-400">Best</p>
                    </div>
                    <div className="text-center">
                      <p className={`text-2xl font-bold ${
                        tracker.weekly_change > 0 ? 'text-green-600' :
                        tracker.weekly_change < 0 ? 'text-red-500' : 'text-slate-400'
                      }`}>
                        {tracker.weekly_change !== null
                          ? `${tracker.weekly_change > 0 ? '+' : ''}${tracker.weekly_change}`
                          : '—'}
                      </p>
                      <p className="text-xs text-slate-400">This Week</p>
                    </div>
                  </div>
                  {tracker.weekly_change !== null && (
                    <p className={`text-xs text-center mt-3 font-medium ${
                      tracker.weekly_change > 0 ? 'text-green-600' : tracker.weekly_change < 0 ? 'text-red-500' : 'text-slate-400'
                    }`}>
                      {tracker.weekly_change > 0
                        ? `🎉 Your score improved by ${tracker.weekly_change} points this week!`
                        : tracker.weekly_change < 0
                        ? `Keep improving — score dropped by ${Math.abs(tracker.weekly_change)} points`
                        : 'Score unchanged this week'}
                    </p>
                  )}
                </div>
              )}

              {history.map((item, idx) => (
                <motion.div
                  key={item.id}
                  className="glass rounded-2xl p-4 hover:shadow-md transition-all cursor-pointer group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.role_analyzed || 'General Analysis'}
                        </p>
                        <p className="text-xs text-slate-400">
                          {item.created_at ? new Date(item.created_at).toLocaleDateString('en-US', {
                            month: 'short', day: 'numeric', year: 'numeric'
                          }) : '—'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <DeltaBadge delta={item.score_delta} />
                      <span className={`text-2xl font-bold ${scoreColor(item.overall_score)}`}>
                        {item.overall_score ?? '—'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {[
                      { label: 'Complete', value: item.completeness_score },
                      { label: 'Impact', value: item.impact_score },
                      { label: 'Level', value: item.career_level },
                    ].map((m, i) => (
                      <div key={i} className="bg-slate-50 rounded-lg p-2 text-center">
                        <p className="text-xs text-slate-400 mb-0.5">{m.label}</p>
                        <p className="text-xs font-semibold text-slate-700">
                          {typeof m.value === 'number' ? `${m.value}%` : (m.value || '—')}
                        </p>
                      </div>
                    ))}
                  </div>

                  {item.market_readiness && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">
                        {item.market_readiness}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ResumeAnalyzer = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [jobTitle, setJobTitle] = useState('Software Engineer');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState(false);
  const [results, setResults] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [scoreBanner, setScoreBanner] = useState(null);

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    if (!selectedFile.name.toLowerCase().endsWith('.pdf')) {
      alert('Only PDF files are supported. Please upload a PDF resume.');
      return;
    }
    setLoading(true);
    try {
      let data;
      if (!jobDescription || jobDescription.trim().length < 10) {
        data = await analyzeResumeIntelligent(selectedFile);
      } else {
        data = await analyzeResume(selectedFile, jobTitle, jobDescription);
      }
      setResults(data);
      // fetch score tracker to show improvement banner (only if logged in)
      const token = localStorage.getItem('token');
      if (token) {
        getScoreTracker().then(t => {
          if (t.total_analyses >= 2 && t.weekly_change !== null) {
            setScoreBanner(t.weekly_change);
            setTimeout(() => setScoreBanner(null), 6000);
          }
        }).catch(() => {});
      }
    } catch (error) {
      alert(error.response?.data?.detail || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = async () => {
    if (!results) return;
    setDownloadingReport(true);
    try {
      await downloadResumeReport(results);
    } catch (error) {
      alert('Failed to download report: ' + error.message);
    } finally {
      setDownloadingReport(false);
    }
  };

  const handleShare = () => {
    const score = results?.overall_score || results?.ats_score;
    if (navigator.share) {
      navigator.share({ title: 'My Resume Analysis', text: `I got ${score}% score!`, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
                    {/* Consistent loading overlay during analysis */}
                    <AnimatePresence>
                      {loading && (
                        <motion.div
                          className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <div className="bg-white rounded-2xl px-8 py-6 shadow-2xl flex items-center gap-3 text-slate-800">
                            <Loader className="w-5 h-5 animate-spin text-blue-600" />
                            Analyzing your resume...
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-slate-700">AI-Powered Analysis</span>
            </motion.div>
            <motion.h1
              className="text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="gradient-text">Resume Analyzer</span>
            </motion.h1>
            <motion.p
              className="text-xl text-slate-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Get instant ATS score + AI improvement suggestions
            </motion.p>
          </motion.div>

          {!results ? (
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}>
                <UploadZone onFileSelect={setSelectedFile} selectedFile={selectedFile} />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }}>
                <JobSelector
                  jobTitle={jobTitle}
                  setJobTitle={setJobTitle}
                  jobDescription={jobDescription}
                  setJobDescription={setJobDescription}
                />
              </motion.div>

              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <motion.button
                  className="flex-1 h-14 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 font-semibold text-lg text-white outline-none border-none ring-0 shadow-lg hover:shadow-xl disabled:opacity-50"
                  onClick={handleAnalyze}
                  disabled={loading || !selectedFile}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </span>
                  ) : (
                    'Analyze Resume'
                  )}
                </motion.button>

                <motion.button
                  className="h-14 px-5 rounded-xl glass hover:bg-blue-50 transition-all outline-none border-none ring-0 flex items-center gap-2 text-slate-700"
                  onClick={() => {
                    if (!localStorage.getItem('token')) { setShowLoginPrompt(true); return; }
                    setShowHistory(true);
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title="View History"
                >
                  <History className="w-5 h-5" />
                  <span className="text-sm font-medium">History</span>
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <motion.div
                className="flex flex-wrap gap-3 mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.button
                  className="px-6 py-3 rounded-xl glass hover:bg-blue-50 transition-all outline-none border-none ring-0 text-slate-700"
                  onClick={() => setResults(null)}
                  whileHover={{ scale: 1.05, x: -5 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  ← Analyze Another
                </motion.button>
                <motion.button
                  className="px-6 py-3 rounded-xl glass hover:bg-blue-50 transition-all outline-none border-none ring-0 flex items-center gap-2 text-slate-700 disabled:opacity-50"
                  onClick={handleDownloadReport}
                  disabled={downloadingReport}
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Download className="w-4 h-4" />
                  {downloadingReport ? 'Generating...' : 'Download Report'}
                </motion.button>
                <motion.button
                  className="px-6 py-3 rounded-xl glass hover:bg-blue-50 transition-all outline-none border-none ring-0 flex items-center gap-2 text-slate-700"
                  onClick={handleShare}
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </motion.button>
                <motion.button
                  className="px-6 py-3 rounded-xl glass hover:bg-blue-50 transition-all outline-none border-none ring-0 flex items-center gap-2 text-slate-700"
                  onClick={() => {
                    if (!localStorage.getItem('token')) { setShowLoginPrompt(true); return; }
                    setShowHistory(true);
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <History className="w-4 h-4" />
                  History
                </motion.button>
                {localStorage.getItem('token') ? (
                  <Link to="/cover-letter">
                    <motion.button
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-medium transition-all outline-none border-none ring-0 flex items-center gap-2 shadow-md hover:shadow-lg"
                      whileHover={{ scale: 1.05, y: -2 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.55 }}
                    >
                      <FileText className="w-4 h-4" />
                      Cover Letter
                    </motion.button>
                  </Link>
                ) : (
                  <motion.button
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-medium transition-all outline-none border-none ring-0 flex items-center gap-2 shadow-md hover:shadow-lg"
                    onClick={() => setShowLoginPrompt(true)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                  >
                    <FileText className="w-4 h-4" />
                    Cover Letter
                  </motion.button>
                )}
                <Link to="/virtual-assessment">
                  <motion.button
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 text-white font-medium transition-all outline-none border-none ring-0 flex items-center gap-2 shadow-md hover:shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Virtual Test
                  </motion.button>
                </Link>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}>
                {/* Guest nudge — save results */}
                {!localStorage.getItem('token') && (
                  <motion.div
                    className="flex items-center justify-between gap-4 glass rounded-2xl px-6 py-4 mb-6 border border-blue-200"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center gap-3">
                      <LogIn className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <p className="text-sm text-slate-700">
                        <span className="font-semibold text-blue-600">Login to save your results</span>, track score improvements over time, and generate a cover letter.
                      </p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Link to="/login">
                        <button className="h-9 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs font-semibold shadow hover:shadow-md transition-all">
                          Log In
                        </button>
                      </Link>
                      <Link to="/signup">
                        <button className="h-9 px-4 rounded-lg glass hover:bg-blue-50 text-slate-700 text-xs font-semibold transition-all">
                          Sign Up
                        </button>
                      </Link>
                    </div>
                  </motion.div>
                )}
                {/* Score Improvement Banner */}
                <AnimatePresence>
                  {scoreBanner !== null && (
                    <motion.div
                      className={`flex items-center gap-3 rounded-2xl px-6 py-4 mb-6 ${
                        scoreBanner > 0 ? 'bg-green-50 border border-green-200' :
                        scoreBanner < 0 ? 'bg-red-50 border border-red-200' :
                        'bg-slate-50 border border-slate-200'
                      }`}
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {scoreBanner > 0
                        ? <TrendingUp className="w-5 h-5 text-green-600 flex-shrink-0" />
                        : <TrendingDown className="w-5 h-5 text-red-500 flex-shrink-0" />}
                      <p className={`text-sm font-semibold ${
                        scoreBanner > 0 ? 'text-green-700' : scoreBanner < 0 ? 'text-red-600' : 'text-slate-600'
                      }`}>
                        {scoreBanner > 0
                          ? `🎉 Your score improved by ${scoreBanner} points this week! Keep it up!`
                          : scoreBanner < 0
                          ? `Your score dropped by ${Math.abs(scoreBanner)} points — check the suggestions below.`
                          : 'Your score is unchanged this week.'}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <Results data={results} />
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showHistory && <HistoryPanel onClose={() => setShowHistory(false)} />}
      </AnimatePresence>

      {/* Login Prompt Modal */}
      <AnimatePresence>
        {showLoginPrompt && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowLoginPrompt(false)} />
            <motion.div
              className="relative bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center mx-auto mb-4">
                <LogIn className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">Login Required</h3>
              <p className="text-slate-500 mb-6">Login to save your analysis history, track score improvements, and generate cover letters.</p>

              <div className="flex flex-col gap-3">
                <Link to="/login">
                  <button className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                    Log In
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="w-full h-12 rounded-xl glass hover:bg-blue-50 text-slate-700 font-semibold transition-all">
                    Create Account
                  </button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ResumeAnalyzer;
