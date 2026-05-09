import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp, TrendingDown, Minus, Award, Target,
  BarChart2, Loader, Lock, ArrowUp, ArrowDown, Calendar, RefreshCw
} from 'lucide-react';
import Header from '../components/Header';
import { getScoreTracker, getHistory } from '../api/analysis';

// ─── helpers ────────────────────────────────────────────────────────────────

function scoreColor(s) {
  if (s >= 80) return '#0ea5e9';
  if (s >= 60) return '#2563eb';
  if (s >= 40) return '#d97706';
  return '#dc2626';
}

function scoreBg(s) {
  if (s >= 80) return 'bg-cyan-50 text-cyan-700';
  if (s >= 60) return 'bg-blue-50 text-blue-700';
  if (s >= 40) return 'bg-amber-50 text-amber-700';
  return 'bg-red-50 text-red-600';
}

function bezierPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = (pts[i + 1].x - pts[i].x) * 0.42;
    d += ` C ${pts[i].x + dx} ${pts[i].y}, ${pts[i + 1].x - dx} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
  }
  return d;
}

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const fmtFull = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// ─── Chart ──────────────────────────────────────────────────────────────────

function ScoreChart({ scores }) {
  const svgRef = useRef(null);
  const measureRef = useRef(null);
  const [pathLen, setPathLen] = useState(0);
  const [tooltip, setTooltip] = useState(null);
  const [ready, setReady] = useState(false);

  const W = 640, H = 260;
  const PAD = { top: 20, right: 20, bottom: 48, left: 52 };
  const iW = W - PAD.left - PAD.right;
  const iH = H - PAD.top - PAD.bottom;

  const vals = scores.map(s => s.score);
  const minV = Math.max(0, Math.min(...vals) - 10);
  const maxV = Math.min(100, Math.max(...vals) + 10);

  const xS = (i) => PAD.left + (i / (scores.length - 1)) * iW;
  const yS = (v) => PAD.top + iH - ((v - minV) / (maxV - minV)) * iH;

  const pts = scores.map((s, i) => ({ x: xS(i), y: yS(s.score) }));
  const line = bezierPath(pts);
  const area = line + ` L ${pts[pts.length - 1].x} ${PAD.top + iH} L ${pts[0].x} ${PAD.top + iH} Z`;

  const yTicks = Array.from({ length: 5 }, (_, i) => Math.round(minV + (i / 4) * (maxV - minV)));
  const xIdxs = scores.length <= 5
    ? scores.map((_, i) => i)
    : [0, Math.floor((scores.length - 1) / 3), Math.floor(2 * (scores.length - 1) / 3), scores.length - 1];

  useEffect(() => {
    if (measureRef.current) {
      const len = measureRef.current.getTotalLength();
      setPathLen(len);
      setReady(true);
    }
  }, [line]);

  const onMove = useCallback((e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (W / rect.width);
    let near = 0, minD = Infinity;
    pts.forEach((p, i) => { const d = Math.abs(p.x - mx); if (d < minD) { minD = d; near = i; } });
    setTooltip({ ...pts[near], score: scores[near].score, date: scores[near].date, i: near });
  }, [pts, scores]);

  return (
    <div className="relative w-full select-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ overflow: 'visible' }}
        onMouseMove={onMove}
        onMouseLeave={() => setTooltip(null)}
      >
        <defs>
          <linearGradient id="lg-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lg-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
          <clipPath id="cc">
            <rect x={PAD.left} y={PAD.top - 4} width={iW} height={iH + 4} />
          </clipPath>
        </defs>

        {/* Y grid + labels */}
        {yTicks.map((v, i) => (
          <g key={v}>
            <line
              x1={PAD.left} y1={yS(v)} x2={PAD.left + iW} y2={yS(v)}
              stroke={i === 0 ? '#cbd5e1' : '#f1f5f9'}
              strokeWidth={i === 0 ? 1 : 1}
            />
            <text x={PAD.left - 10} y={yS(v) + 4} textAnchor="end"
              fontSize="11" fill="#94a3b8" fontFamily="Inter,sans-serif">{v}</text>
          </g>
        ))}

        {/* Crosshair */}
        {tooltip && (
          <line
            x1={tooltip.x} y1={PAD.top} x2={tooltip.x} y2={PAD.top + iH}
            stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 3" opacity="0.4"
          />
        )}

        {/* Area */}
        <path d={area} fill="url(#lg-area)" clipPath="url(#cc)" />

        {/* Measure path (invisible) */}
        <path ref={measureRef} d={line} fill="none" stroke="transparent" strokeWidth="2" />

        {/* Animated line */}
        {ready && pathLen > 0 && (
          <motion.path
            d={line}
            fill="none"
            stroke="url(#lg-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath="url(#cc)"
            initial={{ strokeDasharray: pathLen, strokeDashoffset: pathLen }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
          />
        )}

        {/* Dots */}
        {pts.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x} cy={p.y} r="4"
            fill="white"
            stroke={scoreColor(scores[i].score)}
            strokeWidth="2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 + i * 0.07, type: 'spring', stiffness: 300 }}
          />
        ))}

        {/* Active dot */}
        {tooltip && (
          <>
            <circle cx={tooltip.x} cy={tooltip.y} r="12" fill="#3b82f6" opacity="0.08" />
            <circle cx={tooltip.x} cy={tooltip.y} r="6" fill="white"
              stroke={scoreColor(tooltip.score)} strokeWidth="2.5" />
          </>
        )}

        {/* X labels */}
        {xIdxs.map(i => (
          <text key={i} x={xS(i)} y={H - 10} textAnchor="middle"
            fontSize="11" fill="#94a3b8" fontFamily="Inter,sans-serif">
            {fmt(scores[i].date)}
          </text>
        ))}

        {/* Hit areas */}
        {pts.map((p, i) => (
          <rect key={i}
            x={i === 0 ? PAD.left : (pts[i - 1].x + p.x) / 2}
            y={PAD.top}
            width={i === 0
              ? (pts[1].x - p.x) / 2
              : i === pts.length - 1
              ? (p.x - pts[i - 1].x) / 2
              : (pts[i + 1].x - pts[i - 1].x) / 2}
            height={iH}
            fill="transparent"
          />
        ))}
      </svg>

      {/* Tooltip */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            key={tooltip.i}
            className="absolute pointer-events-none z-20"
            style={{
              left: `${(tooltip.x / W) * 100}%`,
              top: `${(tooltip.y / H) * 100}%`,
              transform: 'translate(-50%, -120%)',
            }}
            initial={{ opacity: 0, y: 4, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.12 }}
          >
            <div className="bg-slate-900 rounded-xl px-3.5 py-2.5 shadow-2xl min-w-[80px] text-center">
              <div className="text-lg font-black" style={{ color: scoreColor(tooltip.score) }}>
                {tooltip.score}
                <span className="text-slate-500 text-xs font-normal ml-0.5">/100</span>
              </div>
              <div className="text-slate-400 text-[10px] mt-0.5">{fmt(tooltip.date)}</div>
            </div>
            {/* caret */}
            <div className="flex justify-center">
              <div className="w-2.5 h-2.5 bg-slate-900 rotate-45 -mt-1.5" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Stat card ───────────────────────────────────────────────────────────────

function Stat({ label, value, sub, valueClass = 'text-slate-900', icon: Icon, delay = 0 }) {
  return (
    <motion.div
      className="bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col gap-1.5 shadow-sm hover:shadow-md hover:border-slate-200 transition-all"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-1">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">{label}</p>
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center shadow-xs">
            <Icon className="w-3.5 h-3.5 text-blue-500" />
          </div>
        )}
      </div>
      <p className={`text-3xl font-black leading-none ${valueClass}`}>{value ?? '—'}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ScoreTracker() {
  const [tracker, setTracker] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isLoggedIn = !!localStorage.getItem('token');

  const load = useCallback(() => {
    if (!isLoggedIn) { setLoading(false); return; }
    setLoading(true);
    Promise.all([getScoreTracker(), getHistory()])
      .then(([t, h]) => { setTracker(t); setHistory(h); setError(null); })
      .catch(e => setError(e.response?.data?.detail || 'Failed to load data'))
      .finally(() => setLoading(false));
  }, [isLoggedIn]);

  useEffect(() => { load(); }, [load]);

  const wc = tracker?.weekly_change;
  const wcColor = wc == null ? 'text-slate-400' : wc > 0 ? 'text-cyan-600' : wc < 0 ? 'text-red-500' : 'text-slate-400';

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Page title */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-full px-4 py-1.5 mb-5 shadow-sm">
              <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent tracking-widest uppercase">Score Tracker</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3 leading-tight">
              Your <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Progress</span> Dashboard
            </h1>
            <p className="text-slate-500 text-base max-w-md mx-auto">
              Track how your resume score improves with every analysis.
            </p>
          </motion.div>

          {/* ── Not logged in ── */}
          {!isLoggedIn && (
            <motion.div
              className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-2xl p-12 text-center shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mx-auto mb-5 shadow-lg">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Login to Track Your Progress</h2>
              <p className="text-slate-500 text-sm mb-7 max-w-xs mx-auto">
                Save your analyses and watch your resume score improve over time.
              </p>
              <div className="flex gap-3 justify-center">
                <Link to="/login">
                  <button className="h-11 px-7 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all">
                    Log In
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="h-11 px-7 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all">
                    Sign Up Free
                  </button>
                </Link>
              </div>
            </motion.div>
          )}

          {/* ── Loading ── */}
          {isLoggedIn && loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader className="w-9 h-9 text-blue-500 animate-spin" />
              <p className="text-sm text-slate-500">Loading your data…</p>
            </div>
          )}

          {/* ── Error ── */}
          {isLoggedIn && !loading && error && (
            <div className="bg-gradient-to-br from-white to-red-50/30 border border-red-100 rounded-2xl p-8 text-center shadow-sm">
              <p className="text-red-500 text-sm font-medium mb-4">{error}</p>
              <button onClick={load} className="inline-flex items-center gap-2 text-sm text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors">
                <RefreshCw className="w-4 h-4" /> Retry
              </button>
            </div>
          )}

          {/* ── No data ── */}
          {isLoggedIn && !loading && !error && tracker?.total_analyses === 0 && (
            <motion.div
              className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-2xl p-12 text-center shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mx-auto mb-5 shadow-lg">
                <BarChart2 className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">No Analyses Yet</h2>
              <p className="text-slate-500 text-sm mb-7">Analyze your first resume to start tracking your score.</p>
              <Link to="/resume-analyzer">
                <button className="h-11 px-7 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all">
                  Analyze My Resume
                </button>
              </Link>
            </motion.div>
          )}

          {/* ── Dashboard ── */}
          {isLoggedIn && !loading && !error && tracker && tracker.total_analyses > 0 && (
            <>
              {/* Weekly banner */}
              {wc !== null && wc !== undefined && (
                <motion.div
                  className={`flex items-center gap-3 rounded-xl px-5 py-3.5 border text-sm font-medium ${
                    wc > 0 ? 'bg-cyan-50 border-cyan-200 text-cyan-700'
                    : wc < 0 ? 'bg-red-50 border-red-200 text-red-600'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                >
                  {wc > 0 ? <TrendingUp className="w-4 h-4 flex-shrink-0" />
                    : wc < 0 ? <TrendingDown className="w-4 h-4 flex-shrink-0" />
                    : <Minus className="w-4 h-4 flex-shrink-0" />}
                  {wc > 0
                    ? `Your score improved by ${wc} points this week — great work!`
                    : wc < 0
                    ? `Score dropped by ${Math.abs(wc)} points this week. Review the suggestions.`
                    : 'Score unchanged this week.'}
                </motion.div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Stat label="Latest" value={tracker.latest_score} sub="Most recent" valueClass="gradient-text" icon={Target} delay={0.05} />
                <Stat label="Best" value={tracker.best_score} sub="All-time high" valueClass="text-cyan-600" icon={Award} delay={0.1} />
                <Stat
                  label="This Week"
                  value={wc != null ? `${wc > 0 ? '+' : ''}${wc}` : '—'}
                  sub="vs 7 days ago"
                  valueClass={wcColor}
                  icon={wc > 0 ? ArrowUp : wc < 0 ? ArrowDown : Minus}
                  delay={0.15}
                />
                <Stat label="Analyses" value={tracker.total_analyses} sub="Total scans" valueClass="text-blue-600" icon={BarChart2} delay={0.2} />
              </div>

              {/* Chart card */}
              {tracker.scores?.length >= 2 && (
                <motion.div
                  className="bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                >
                  <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-50">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Score Progression</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{tracker.scores.length} data points</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-0.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400" />
                      <span className="text-xs text-slate-400">ATS Score</span>
                    </div>
                  </div>
                  <div className="px-4 py-5">
                    <ScoreChart scores={tracker.scores} />
                  </div>
                </motion.div>
              )}

              {/* History */}
              {history.length > 0 && (
                <motion.div
                  className="bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                >
                  <div className="px-6 py-5 border-b border-slate-50">
                    <h3 className="text-base font-bold text-slate-900">Analysis History</h3>
                  </div>
                  <div className="divide-y divide-slate-50">
                    {history.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        className="flex items-center justify-between px-6 py-4 hover:bg-gradient-to-r hover:from-slate-50 hover:to-cyan-50/30 transition-colors"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 + idx * 0.04 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center flex-shrink-0 shadow-xs">
                            <Calendar className="w-4 h-4 text-blue-500" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {item.role_analyzed || 'General Analysis'}
                            </p>
                            <p className="text-xs text-slate-400">
                              {item.created_at ? fmtFull(item.created_at) : '—'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {item.score_delta != null && (
                            <span className={`inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full ${
                              item.score_delta > 0 ? 'bg-cyan-50 text-cyan-600'
                              : item.score_delta < 0 ? 'bg-red-50 text-red-500'
                              : 'bg-slate-100 text-slate-400'
                            }`}>
                              {item.score_delta > 0 ? <ArrowUp className="w-3 h-3" />
                                : item.score_delta < 0 ? <ArrowDown className="w-3 h-3" />
                                : <Minus className="w-3 h-3" />}
                              {item.score_delta > 0 ? '+' : ''}{item.score_delta}
                            </span>
                          )}
                          <span className={`text-xl font-black ${scoreBg(item.overall_score)} px-2.5 py-0.5 rounded-lg`}>
                            {item.overall_score ?? '—'}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* CTA */}
              <motion.div
                className="flex justify-center pt-2"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              >
                <Link to="/resume-analyzer">
                  <button className="h-11 px-8 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white text-sm font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all">
                    Analyze Another Resume →
                  </button>
                </Link>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
