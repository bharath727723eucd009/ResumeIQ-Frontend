import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Loader2, Upload, ClipboardCheck } from 'lucide-react';
import Header from '../components/Header';
import { generateAssessment, reportAssessmentViolation, submitAssessment } from '../api/analysis';

const formatTime = (seconds) => {
  const safe = Math.max(0, seconds);
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
};

const MAX_VIOLATIONS = 3;
const AUTO_SUBMIT_DELAY_MS = 4000;
const MCQ_COUNT = 25;
const HR_COUNT = 5;
const DEFAULT_HR_TIME_SEC = 120;

const buildHrFallback = (role) => [
  { id: 1, question: `Describe a challenging deadline you handled in ${role || 'your role'}.`, time_limit_sec: DEFAULT_HR_TIME_SEC, max_marks: 5 },
  { id: 2, question: 'Explain how you resolved conflict in a team while keeping delivery quality high.', time_limit_sec: DEFAULT_HR_TIME_SEC, max_marks: 5 },
  { id: 3, question: 'Tell us about a mistake you made and how you improved your approach afterward.', time_limit_sec: DEFAULT_HR_TIME_SEC, max_marks: 5 },
  { id: 4, question: 'How do you communicate technical blockers to non-technical stakeholders?', time_limit_sec: DEFAULT_HR_TIME_SEC, max_marks: 5 },
  { id: 5, question: 'Why are you a strong fit for this role, and what impact can you create?', time_limit_sec: DEFAULT_HR_TIME_SEC, max_marks: 5 },
];

export default function VirtualAssessment() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [assessment, setAssessment] = useState(null);
  const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [phase, setPhase] = useState('mcq');
  const [activeSection, setActiveSection] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [hrIndex, setHrIndex] = useState(0);
  const [hrAnswers, setHrAnswers] = useState(Array(HR_COUNT).fill(''));
  const [hrTimeLeft, setHrTimeLeft] = useState(DEFAULT_HR_TIME_SEC);
  const [hrTimeSpent, setHrTimeSpent] = useState(Array(HR_COUNT).fill(0));
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preparingHR, setPreparingHR] = useState(false);
  const [showReenterFullscreenPrompt, setShowReenterFullscreenPrompt] = useState(false);
  const [finalEvaluation, setFinalEvaluation] = useState(null);
  const [violationCount, setViolationCount] = useState(0);
  const [violationMessage, setViolationMessage] = useState('');
  const autoSubmitTimerRef = useRef(null);
  const submissionLockRef = useRef(false);

  const questions = (assessment?.questions || []).slice(0, MCQ_COUNT);
  const hrQuestions = useMemo(() => {
    if (!assessment) return [];
    const fromApi = Array.isArray(assessment.hr_questions) ? assessment.hr_questions.slice(0, HR_COUNT) : [];
    return fromApi.length === HR_COUNT ? fromApi : buildHrFallback(assessment.role);
  }, [assessment]);

  const totalQuestions = questions.length;

  const currentQuestion = questions[currentIndex] || null;
  const currentHrQuestion = hrQuestions[hrIndex] || null;

  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => Number.isInteger(v)).length,
    [answers]
  );

  const hrAnsweredCount = useMemo(
    () => hrAnswers.filter((a) => (a || '').trim().length > 0).length,
    [hrAnswers]
  );

  const completionPct = Math.round(((answeredCount + hrAnsweredCount) / (MCQ_COUNT + HR_COUNT)) * 100);

  const sectionMap = useMemo(() => {
    const map = {};
    (assessment?.sections || []).forEach((s) => {
      map[s.id] = {
        ...s,
        indices: questions
          .map((q, i) => ({ q, i }))
          .filter((x) => x.q.section === s.id)
          .map((x) => x.i),
      };
    });
    return map;
  }, [assessment, questions]);

  const visibleQuestionIndices = useMemo(() => {
    if (activeSection === 'all') return questions.map((_, idx) => idx);
    return sectionMap[activeSection]?.indices || [];
  }, [activeSection, questions, sectionMap]);

  const sectionProgress = useMemo(() => {
    const progress = {};
    Object.values(sectionMap).forEach((section) => {
      const answered = section.indices.filter((idx) => Number.isInteger(answers[idx])).length;
      progress[section.id] = {
        answered,
        total: section.indices.length,
        pct: section.indices.length ? Math.round((answered / section.indices.length) * 100) : 0,
      };
    });
    return progress;
  }, [sectionMap, answers]);

  const clearAutoSubmitTimer = useCallback(() => {
    if (autoSubmitTimerRef.current) {
      clearTimeout(autoSubmitTimerRef.current);
      autoSubmitTimerRef.current = null;
    }
  }, []);

  const finalizeSubmission = useCallback(async () => {
    if (!assessment || submissionLockRef.current) return;
    submissionLockRef.current = true;
    setSubmitting(true);
    setSubmitted(true);
    clearAutoSubmitTimer();

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    const payload = {
      candidate_name: assessment?.candidate_name || 'Candidate',
      candidate_email: assessment?.candidate_email || null,
      role: assessment?.role || 'General',
      mcq_questions: questions,
      mcq_answers: Object.fromEntries(Object.entries(answers).map(([k, v]) => [String(k), v])),
      hr_answers: hrQuestions.map((q, idx) => ({
        question: q.question,
        answer: hrAnswers[idx] || '',
        time_spent_sec: hrTimeSpent[idx] || 0,
      })),
      violation_count: violationCount,
    };

    try {
      const response = await submitAssessment(payload);
      setFinalEvaluation(response?.evaluation || null);
    } catch (error) {
      const mcqScore = questions.reduce((sum, q, idx) => sum + (answers[idx] === q.correct ? 1 : 0), 0);
      const fallbackHr = hrAnswers.reduce((sum, ans) => sum + ((ans || '').trim().length > 30 ? 3 : (ans || '').trim().length > 0 ? 1 : 0), 0);
      setFinalEvaluation({
        candidate_name: assessment?.candidate_name || 'Candidate',
        role: assessment?.role || 'General',
        mcq_score: mcqScore,
        hr_score: Math.min(25, fallbackHr),
        total_score: mcqScore + Math.min(25, fallbackHr),
        max_score: 50,
        violation_count: violationCount,
        top_improvements: [
          'Use STAR format for HR answers.',
          'Add quantified impact in your examples.',
          'Keep responses concise and role-oriented.',
        ],
      });
      alert(error.response?.data?.detail || 'Assessment submitted, but final processing is delayed.');
    } finally {
      setSubmitting(false);
    }
  }, [assessment, answers, clearAutoSubmitTimer, hrAnswers, hrQuestions, hrTimeSpent, questions, violationCount]);

  useEffect(() => {
    if (!assessment || submitted || !testStarted) return;
    if (timeLeft <= 0) {
      void finalizeSubmission();
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [assessment, finalizeSubmission, submitted, testStarted, timeLeft]);

  useEffect(() => {
    if (!assessment || !testStarted || submitted || phase !== 'hr') return;
    if (hrTimeLeft <= 0) {
      if (hrIndex >= HR_COUNT - 1) {
        void finalizeSubmission();
      } else {
        setHrIndex((i) => i + 1);
      }
      return;
    }

    const t = setInterval(() => {
      setHrTimeLeft((s) => s - 1);
      setHrTimeSpent((prev) => {
        const next = [...prev];
        next[hrIndex] = (next[hrIndex] || 0) + 1;
        return next;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [assessment, finalizeSubmission, hrIndex, hrTimeLeft, phase, submitted, testStarted]);

  useEffect(() => {
    if (phase === 'hr' && currentHrQuestion) {
      setHrTimeLeft(Number(currentHrQuestion.time_limit_sec || DEFAULT_HR_TIME_SEC));
    }
  }, [phase, hrIndex, currentHrQuestion]);

  const requestTestFullscreen = useCallback(async () => {
    if (document.fullscreenElement) return true;
    try {
      await document.documentElement.requestFullscreen();
      return true;
    } catch {
      return false;
    }
  }, []);

  const handleViolation = useCallback((reason) => {
    if (!assessment || submitted || !testStarted) return;

    setViolationCount((prev) => {
      if (prev >= MAX_VIOLATIONS) return prev;

      const next = prev + 1;
      const remaining = MAX_VIOLATIONS - next;

      if (remaining > 0) {
        setViolationMessage(`Violation ${next}/${MAX_VIOLATIONS}: ${reason}. Your test will be submitted if you proceed like this.`);
        if (reason.toLowerCase().includes('fullscreen')) {
          setShowReenterFullscreenPrompt(true);
          setTestStarted(false);
        }
      } else {
        setViolationMessage('Final warning: 3 violations reached. Your test is being auto-submitted now.');
        setShowReenterFullscreenPrompt(false);
        clearAutoSubmitTimer();
        autoSubmitTimerRef.current = setTimeout(() => {
          void finalizeSubmission();
        }, AUTO_SUBMIT_DELAY_MS);
      }

      return next;
    });

    void reportAssessmentViolation({
      reason,
      violation_count: Math.min(violationCount + 1, MAX_VIOLATIONS),
      timestamp: new Date().toISOString(),
      assessment_role: assessment?.role || null,
    }).catch(() => {});
  }, [assessment, clearAutoSubmitTimer, finalizeSubmission, submitted, testStarted, violationCount]);

  useEffect(() => {
    if (!assessment || submitted || !testStarted) return;

    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        handleViolation('You exited fullscreen mode');
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        handleViolation('You switched tabs or minimized the window');
      }
    };

    const onWindowBlur = () => {
      handleViolation('Window focus was lost during test');
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);

    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [assessment, handleViolation, submitted, testStarted]);

  useEffect(() => {
    if (submitted) {
      clearAutoSubmitTimer();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }, [clearAutoSubmitTimer, submitted]);

  useEffect(() => () => clearAutoSubmitTimer(), [clearAutoSubmitTimer]);

  const onPickFile = (file) => {
    if (!file) return;
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.docx')) {
      alert('Only PDF or DOCX files are supported.');
      return;
    }

    const blockedNamePatterns = [
      'aadhaar', 'aadhar', 'pan', 'passport', 'voter', 'id card',
      'driving', 'license', 'licence', 'ration', 'government id'
    ];
    if (blockedNamePatterns.some((pattern) => lower.includes(pattern))) {
      alert('Please upload a resume file only. Identity documents are not allowed for assessment.');
      return;
    }

    setSelectedFile(file);
  };

  const handleStart = async () => {
    if (!selectedFile) return;
    setLoading(true);
    try {
      const data = await generateAssessment(selectedFile);
      const estimated = Number(data.estimated_duration_min || 20);
      setAssessment(data);
      setActiveSection('all');
      setCurrentIndex(0);
      setAnswers({});
      setHrAnswers(Array(HR_COUNT).fill(''));
      setHrTimeSpent(Array(HR_COUNT).fill(0));
      setHrIndex(0);
      setPhase('mcq');
      setTestStarted(false);
      setSubmitted(false);
      setSubmitting(false);
      setFinalEvaluation(null);
      setViolationCount(0);
      setViolationMessage('');
      setTimeLeft(Math.max(10, estimated) * 60);
      setShowFullscreenPrompt(true);
    } catch (error) {
      alert(error.response?.data?.detail || error.message || 'Failed to generate assessment');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmStart = async () => {
    const enteredFullscreen = await requestTestFullscreen();
    if (!enteredFullscreen) {
      alert('This assessment can be taken only in full screen mode. Please allow fullscreen and click OK again.');
      return;
    }
    setShowFullscreenPrompt(false);
    setTestStarted(true);
  };

  const handleReEnterFullscreen = async () => {
    const enteredFullscreen = await requestTestFullscreen();
    if (!enteredFullscreen) {
      alert('Please allow fullscreen to continue the test.');
      return;
    }
    setShowReenterFullscreenPrompt(false);
    setViolationMessage('');
    setTestStarted(true);
  };

  const handleSelectOption = (questionIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const goToIndex = (idx) => {
    if (idx < 0 || idx >= totalQuestions) return;
    setCurrentIndex(idx);
  };

  const handleSectionSelect = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'all') return;
    const first = sectionMap[sectionId]?.indices?.[0];
    if (Number.isInteger(first)) setCurrentIndex(first);
  };

  const handleSubmit = () => {
    if (!assessment) return;
    void finalizeSubmission();
  };

  const handleStartHrRound = () => {
    setPreparingHR(true);
    setTimeout(() => {
      setPreparingHR(false);
      setPhase('hr');
    }, 1600);
  };

  const nextHr = () => {
    if (hrIndex >= HR_COUNT - 1) {
      void finalizeSubmission();
      return;
    }
    setHrIndex((idx) => idx + 1);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen pt-24 pb-8 px-4 md:px-6 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-72 bg-blue-100/55 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-cyan-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1440px] mx-auto relative z-10">
          {!assessment ? (
            <div className="max-w-4xl mx-auto">
              <motion.div
                className="glass rounded-3xl p-8 md:p-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 text-white flex items-center justify-center shadow-md">
                    <ClipboardCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl font-black text-slate-900">Virtual <span className="gradient-text">Resume Assessment</span></h1>
                    <p className="text-slate-500 text-sm md:text-base">25 MCQs (1 mark each) + 5 timed HR written questions (5 marks each).</p>
                  </div>
                </div>

                <div
                  className={`mt-8 rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
                    dragActive ? 'border-blue-500 bg-blue-50/80' : 'border-blue-200 bg-white/70'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    const file = e.dataTransfer.files?.[0];
                    onPickFile(file);
                  }}
                >
                  <Upload className="w-12 h-12 mx-auto text-blue-600 mb-4" />
                  <p className="text-lg font-semibold text-slate-900">Upload Resume (PDF or DOCX)</p>
                  <p className="text-slate-500 text-sm mt-1">Questions are personalized to your skills, projects, and role profile.</p>
                  <div className="mt-6">
                    <label className="inline-flex items-center px-5 h-11 rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 text-white text-sm font-semibold cursor-pointer hover:from-slate-800 hover:to-slate-700 transition-colors">
                      Choose File
                      <input
                        type="file"
                        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        className="hidden"
                        onChange={(e) => onPickFile(e.target.files?.[0])}
                      />
                    </label>
                  </div>
                  {selectedFile && (
                    <p className="mt-4 text-sm text-slate-700 font-medium">Selected: {selectedFile.name}</p>
                  )}
                </div>

                <button
                  onClick={handleStart}
                  disabled={!selectedFile || loading}
                  className="mt-8 w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {loading ? 'Building Questions...' : 'Start Virtual Assessment'}
                </button>
              </motion.div>
            </div>
          ) : (
            <>
              <div className="glass rounded-2xl p-4 md:p-5 mb-4">
                {!!violationMessage && !submitted && (
                  <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 font-medium">
                    {violationMessage}
                  </div>
                )}
                <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_1fr_auto] gap-4 items-center">
                  <div className="min-w-0">
                    <h2 className="text-lg md:text-2xl xl:text-3xl font-black text-slate-900 leading-tight">
                      {assessment.role || 'Role Assessment'}
                      <span className="font-semibold text-slate-600 text-base md:text-lg ml-2">({assessment.candidate_name || 'Candidate'})</span>
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      {phase === 'mcq'
                        ? `Round 1 • MCQ • Question ${currentIndex + 1}/${MCQ_COUNT}`
                        : `Round 2 • HR Written • Question ${hrIndex + 1}/${HR_COUNT}`}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center justify-between text-sm text-slate-600 mb-1.5">
                      <span className="font-medium">Overall Progress</span>
                      <span className="font-bold text-slate-800">{answeredCount + hrAnsweredCount}/{MCQ_COUNT + HR_COUNT}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-2.5 bg-blue-600 rounded-full" style={{ width: `${completionPct}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 justify-start xl:justify-end flex-wrap">
                    <div className="h-10 px-4 rounded-xl border border-red-200 bg-red-50 text-red-700 font-bold flex items-center gap-2">
                      Violations: {violationCount}/{MAX_VIOLATIONS}
                    </div>
                    <div className="h-10 px-4 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 font-bold flex items-center gap-2">
                      <Clock3 className="w-4 h-4" />
                      {formatTime(timeLeft)}
                    </div>
                    <button
                      onClick={handleSubmit}
                      className="h-10 px-4 rounded-xl bg-gradient-to-r from-red-500 to-red-400 hover:from-red-600 hover:to-red-500 text-white text-sm font-semibold shadow-md"
                    >
                      Submit Test
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 items-start">
                <aside className="glass rounded-2xl p-4 h-fit sticky top-24">
                  <p className="text-xs font-bold text-slate-500 mb-3 tracking-wide">SECTIONS</p>

                  <div className="space-y-2 mb-4">
                    <button
                      onClick={() => handleSectionSelect('all')}
                      className={`w-full h-10 rounded-xl text-sm px-3 flex items-center justify-between transition-all ${activeSection === 'all' ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-sm' : 'bg-white/80 text-slate-700 border border-slate-200 hover:border-blue-200'}`}
                    >
                      <span className="font-semibold">All Questions</span>
                      <span className={`text-xs font-bold ${activeSection === 'all' ? 'text-blue-50' : 'text-slate-500'}`}>{answeredCount}/{totalQuestions}</span>
                    </button>
                    {(assessment.sections || []).map((sec) => (
                      <button
                        key={sec.id}
                        onClick={() => handleSectionSelect(sec.id)}
                        className={`w-full h-10 rounded-xl text-sm px-3 flex items-center justify-between transition-all ${activeSection === sec.id ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-sm' : 'bg-white/80 text-slate-700 border border-slate-200 hover:border-blue-200'}`}
                      >
                        <span className="truncate font-semibold pr-3">{sec.name}</span>
                        <span className={`text-xs font-bold whitespace-nowrap ${activeSection === sec.id ? 'text-blue-50' : 'text-slate-500'}`}>
                          {sectionProgress[sec.id]?.answered || 0}/{sectionProgress[sec.id]?.total || 0}
                        </span>
                      </button>
                    ))}
                  </div>

                  {activeSection !== 'all' && sectionMap[activeSection] && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm text-slate-600 mb-1">
                        <span>{sectionMap[activeSection].name}</span>
                        <span className="font-semibold">
                          {sectionProgress[activeSection]?.answered || 0}/{sectionProgress[activeSection]?.total || 0}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-2 bg-blue-600"
                          style={{ width: `${sectionProgress[activeSection]?.pct || 0}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <p className="text-xs font-bold text-slate-500 mb-2 tracking-wide">QUESTION NAVIGATION</p>
                  <div className="grid grid-cols-5 gap-2 max-h-[280px] overflow-y-auto pr-1">
                    {phase === 'mcq' && visibleQuestionIndices.map((idx) => {
                      const isCurrent = idx === currentIndex;
                      const isAnswered = Number.isInteger(answers[idx]);
                      return (
                        <button
                          key={idx}
                          onClick={() => goToIndex(idx)}
                          className={`h-10 rounded-lg text-sm font-semibold border relative transition-all ${
                            isCurrent
                              ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white border-blue-500 shadow-sm'
                              : isAnswered
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-400'
                              : 'bg-white/90 text-slate-700 border-slate-200 hover:border-blue-200'
                          }`}
                        >
                          {idx + 1}
                          {isAnswered && !isCurrent ? <CheckCircle2 className="w-3.5 h-3.5 absolute right-1 top-1 text-emerald-500" /> : null}
                        </button>
                      );
                    })}
                    {phase === 'hr' && hrQuestions.map((_, idx) => {
                      const isCurrent = idx === hrIndex;
                      const isAnswered = (hrAnswers[idx] || '').trim().length > 0;
                      return (
                        <button
                          key={`hr-${idx}`}
                          onClick={() => setHrIndex(idx)}
                          className={`h-10 rounded-lg text-sm font-semibold border relative transition-all ${
                            isCurrent
                              ? 'bg-gradient-to-r from-indigo-600 to-indigo-400 text-white border-indigo-500 shadow-sm'
                              : isAnswered
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-400'
                              : 'bg-white/90 text-slate-700 border-slate-200 hover:border-indigo-200'
                          }`}
                        >
                          H{idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-emerald-700"><span className="w-3 h-3 rounded border border-emerald-500 bg-emerald-50" />Answered</div>
                    <div className="flex items-center gap-2 text-slate-500"><span className="w-3 h-3 rounded border border-slate-300 bg-white" />Not Answered</div>
                    <div className="flex items-center gap-2 text-blue-700"><span className="w-3 h-3 rounded bg-blue-600" />Current</div>
                  </div>
                </aside>

                <section className="glass rounded-2xl overflow-hidden min-h-[560px]">
                  {phase === 'mcq' && currentQuestion && !submitted ? (
                    <>
                      <div className="px-6 py-4 border-b border-blue-100 flex flex-wrap items-center gap-3 text-sm bg-white/60">
                        <span className="px-3 py-1 rounded-full bg-slate-100 font-semibold text-slate-700">MCQ</span>
                        <span className={`px-3 py-1 rounded-full font-semibold ${
                          currentQuestion.difficulty === 'Hard'
                            ? 'bg-red-50 text-red-600'
                            : currentQuestion.difficulty === 'Easy'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}>
                          {currentQuestion.difficulty}
                        </span>
                        <span className="font-semibold text-slate-700">1 Mark</span>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug mb-6">{currentQuestion.question}</h3>

                        <div className="space-y-4">
                          {currentQuestion.options.map((option, optionIdx) => {
                            const checked = answers[currentIndex] === optionIdx;
                            return (
                              <button
                                key={optionIdx}
                                onClick={() => handleSelectOption(currentIndex, optionIdx)}
                                className={`w-full text-left border rounded-xl px-4 py-4 transition-all ${
                                  checked
                                    ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-300 shadow-sm'
                                    : 'border-slate-200 bg-white/90 hover:border-blue-300 hover:bg-white'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span className={`mt-0.5 w-6 h-6 rounded-full border text-xs font-bold flex items-center justify-center ${checked ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 text-slate-500 bg-white'}`}>
                                    {String.fromCharCode(65 + optionIdx)}
                                  </span>
                                  <span className="text-slate-800 text-base md:text-lg">{option}</span>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {!Number.isInteger(answers[currentIndex]) && (
                          <p className="mt-4 text-sm text-orange-600 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" />
                            No response selected
                          </p>
                        )}

                        <div className="mt-8 pt-5 border-t border-blue-100 flex items-center justify-between">
                          <button
                            onClick={() => goToIndex(currentIndex - 1)}
                            disabled={currentIndex === 0}
                            className="h-11 px-5 rounded-xl border border-slate-300 text-slate-700 disabled:opacity-40 flex items-center gap-2 bg-white/80 hover:bg-white"
                          >
                            <ChevronLeft className="w-4 h-4" /> Previous
                          </button>
                          {currentIndex === totalQuestions - 1 ? (
                            <button
                              onClick={handleStartHrRound}
                              className="h-11 px-5 rounded-xl bg-gradient-to-r from-red-500 to-red-400 hover:from-red-600 hover:to-red-500 text-white font-semibold shadow-md"
                            >
                              Proceed to HR Round
                            </button>
                          ) : (
                            <button
                              onClick={() => goToIndex(currentIndex + 1)}
                              className="h-11 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white font-semibold flex items-center gap-2 shadow-md"
                            >
                              Next <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </>
                  ) : phase === 'hr' && !submitted ? (
                    <>
                      <div className="px-6 py-4 border-b border-indigo-100 flex flex-wrap items-center gap-3 text-sm bg-white/60">
                        <span className="px-3 py-1 rounded-full bg-indigo-50 font-semibold text-indigo-700">HR Written Round</span>
                        <span className="font-semibold text-slate-700">5 Marks</span>
                        <span className="font-semibold text-indigo-700 flex items-center gap-2"><Clock3 className="w-4 h-4" />{formatTime(hrTimeLeft)}</span>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug mb-4">{currentHrQuestion?.question}</h3>
                        <p className="text-sm text-slate-500 mb-4">Type your answer professionally. Keep it concise, specific, and impact-oriented.</p>

                        <textarea
                          value={hrAnswers[hrIndex] || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setHrAnswers((prev) => {
                              const next = [...prev];
                              next[hrIndex] = val;
                              return next;
                            });
                          }}
                          placeholder="Write your answer here..."
                          className="w-full min-h-[200px] rounded-xl border border-slate-300 bg-white p-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                        />

                        <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
                          <span>{(hrAnswers[hrIndex] || '').trim().split(/\s+/).filter(Boolean).length} words</span>
                          <span>Question {hrIndex + 1}/{HR_COUNT}</span>
                        </div>

                        <div className="mt-8 pt-5 border-t border-indigo-100 flex items-center justify-between">
                          <button
                            onClick={() => setHrIndex((idx) => Math.max(0, idx - 1))}
                            disabled={hrIndex === 0}
                            className="h-11 px-5 rounded-xl border border-slate-300 text-slate-700 disabled:opacity-40 flex items-center gap-2 bg-white/80 hover:bg-white"
                          >
                            <ChevronLeft className="w-4 h-4" /> Previous
                          </button>
                          <button
                            onClick={nextHr}
                            className="h-11 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-400 hover:from-indigo-700 hover:to-indigo-500 text-white font-semibold flex items-center gap-2 shadow-md"
                          >
                            {hrIndex === HR_COUNT - 1 ? 'Submit Final Test' : 'Next HR Question'}
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="p-8 md:p-10">
                      <AnimatePresence>
                        {submitted && submitting && (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="flex items-center gap-3 mb-6">
                              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                                <Loader2 className="w-6 h-6 animate-spin" />
                              </div>
                              <div>
                                <h3 className="text-2xl font-black text-slate-900">Your Test Is Submitting</h3>
                                <p className="text-slate-500">Please wait while we submit your test and trigger result processing.</p>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {submitted && !submitting && (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="flex items-center gap-3 mb-6">
                              <div>
                                <h3 className="text-2xl font-black text-slate-900">Thank You For Attending The Test</h3>
                                <p className="text-slate-500">Your assessment has been submitted successfully. Results will be shared via email.</p>
                              </div>
                            </div>

                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 mb-6">
                              <p className="font-semibold text-emerald-900">Submission Completed</p>
                              <p className="text-sm text-emerald-800 mt-1">Thank you for attending. The final result and detailed feedback will be shared via email.</p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                              <button
                                onClick={() => {
                                  clearAutoSubmitTimer();
                                  setAssessment(null);
                                  setSelectedFile(null);
                                  setAnswers({});
                                  setHrAnswers(Array(HR_COUNT).fill(''));
                                  setHrIndex(0);
                                  setHrTimeSpent(Array(HR_COUNT).fill(0));
                                  setPhase('mcq');
                                  setTestStarted(false);
                                  setSubmitted(false);
                                  setSubmitting(false);
                                  setPreparingHR(false);
                                  setFinalEvaluation(null);
                                  setShowFullscreenPrompt(false);
                                  setShowReenterFullscreenPrompt(false);
                                  submissionLockRef.current = false;
                                  setViolationCount(0);
                                  setViolationMessage('');
                                }}
                                className="h-11 px-5 rounded-xl bg-slate-900 text-white font-semibold"
                              >
                                Start New Assessment
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </section>
              </div>
            </>
          )}
        </div>

        <AnimatePresence>
          {showFullscreenPrompt && assessment && !testStarted && (
            <motion.div className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm flex items-center justify-center px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl p-6" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Fullscreen Mode Required</h3>
                    <p className="text-sm text-slate-600 mt-2">Your questions are ready. This test can be taken only in fullscreen mode. Click <b>OK, Start Test</b> to continue.</p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  If you press <b>Esc</b>, switch tabs, or lose focus, it counts as a violation. After 3 violations, your test will be automatically submitted.
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    onClick={() => {
                      setShowFullscreenPrompt(false);
                      setAssessment(null);
                    }}
                    className="h-10 px-4 rounded-xl border border-slate-300 text-slate-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmStart}
                    className="h-10 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold"
                  >
                    OK, Start Test
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showReenterFullscreenPrompt && !submitted && (
            <motion.div className="fixed inset-0 z-[62] bg-black/45 backdrop-blur-sm flex items-center justify-center px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl p-6" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Fullscreen Exited</h3>
                    <p className="text-sm text-slate-600 mt-2">A violation has been recorded. Click <b>Enter Fullscreen</b> to continue your test.</p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  Violations: {violationCount}/{MAX_VIOLATIONS}. After 3 violations, your test is auto-submitted.
                </div>
                <div className="mt-6 flex items-center justify-end">
                  <button
                    onClick={handleReEnterFullscreen}
                    className="h-10 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold"
                  >
                    Enter Fullscreen
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {loading && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-white rounded-2xl px-8 py-6 shadow-2xl flex items-center gap-3 text-slate-800">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                Building your HR interview from resume...
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {preparingHR && !submitted && (
            <motion.div
              className="fixed inset-0 z-[61] bg-black/25 backdrop-blur-sm flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-white rounded-2xl px-8 py-6 shadow-2xl flex items-center gap-3 text-slate-800">
                <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                Preparing HR questions...
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
