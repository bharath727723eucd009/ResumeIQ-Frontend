import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Loader, Copy, Download, CheckCheck, FileText,
  Building2, Briefcase, AlignLeft, User, RefreshCw, Edit3, Check, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import Header from '../components/Header';
import UploadZone from '../components/ResumeAnalyzer/UploadZone';
import { generateCoverLetter } from '../api/analysis';

const TONES = ['Professional', 'Enthusiastic', 'Confident', 'Creative'];
const LENGTHS = ['Short', 'Medium', 'Long'];
const LENGTH_LABELS = { Short: '~150 words', Medium: '~250 words', Long: '~350 words' };

const MatchBadge = ({ score }) => {
  const { color, label } = score >= 75
    ? { color: 'text-green-700 bg-green-50 border-green-200', label: 'Strong Match' }
    : score >= 50
    ? { color: 'text-yellow-700 bg-yellow-50 border-yellow-200', label: 'Good Match' }
    : { color: 'text-red-700 bg-red-50 border-red-200', label: 'Weak Match' };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${color}`}>
      <span className="w-2 h-2 rounded-full bg-current" />
      {score}% {label}
    </span>
  );
};

const CoverLetter = () => {
  const [file, setFile] = useState(null);
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [hiringManager, setHiringManager] = useState('');
  const [tone, setTone] = useState('Professional');
  const [length, setLength] = useState('Medium');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editedText, setEditedText] = useState('');
  const navigate = useNavigate();

  const [regenerating, setRegenerating] = useState(false);

  const displayText = editing ? editedText : (result?.cover_letter || '');
  const wordCount = displayText.trim().split(/\s+/).filter(Boolean).length;
  const fileNameBase = `Cover_Letter_${companyName || 'Company'}_${jobTitle || 'Role'}`.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_-]/g, '');

  const doGenerate = async (isRegen = false) => {
    if (!localStorage.getItem('token')) { navigate('/login'); return; }
    if (isRegen) setRegenerating(true);
    else setLoading(true);
    try {
      const data = await generateCoverLetter(file, jobTitle, companyName, jobDescription, tone, length, hiringManager);
      setResult(data);
      setEditedText(data.cover_letter);
      setEditing(false);
      setCandidateName(data.candidate_name || '');
      setCandidateEmail(data.candidate_email || '');
      setCandidatePhone(data.candidate_phone || '');
      // Clear name if it looks like a skill phrase rather than a person's name
      const nm = (data.candidate_name || '').trim();
      const badW = new Set(['control','version','solving','development','engineering',
        'management','design','stack','framework','database','network','security',
        'cloud','web','mobile','data','software','science','git','agile','scrum']);
      const nameOk = nm && /^[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}$/.test(nm)
        && !nm.split(' ').some(w => badW.has(w.toLowerCase()));
      setCandidateName(nameOk ? nm : '');
      setCandidateEmail(data.candidate_email || '');
      setCandidatePhone(data.candidate_phone || '');
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to generate cover letter');
    } finally {
      setLoading(false);
      setRegenerating(false);
    }
  };

  const handleGenerate = () => {
    if (!file || !jobTitle || !companyName || !jobDescription) {
      alert('Please fill in all fields and upload your resume.');
      return;
    }
    doGenerate();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(displayText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    if (!displayText.trim()) return;
    const textContent = `${jobTitle} - ${companyName}\nTone: ${result?.tone || tone}\nWord Count: ${wordCount}\n\n${displayText}`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileNameBase}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = () => {
    if (!displayText.trim()) return;

    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const mL = 72, mR = 72, mB = 64;
    const contentW = pageW - mL - mR;
    const ink    = [25, 25, 25];
    const subtle = [100, 100, 100];
    const lineH  = 17;
    let y = 72;

    const name  = candidateName.trim();
    const email = candidateEmail.trim();
    const phone = candidatePhone.trim();
    const contactParts = [phone, email].filter(Boolean);

    // ── DATE ────────────────────────────────────────────────
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...ink);
    doc.text(today, mL, y);
    y += 30;

    // ── RECIPIENT ───────────────────────────────────────────
    doc.setFontSize(10);
    doc.setTextColor(...ink);
    if (hiringManager.trim()) {
      doc.setFont('helvetica', 'bold');
      doc.text(hiringManager.trim(), mL, y); y += lineH;
    }
    doc.setFont('helvetica', 'normal');
    doc.text('Hiring Manager', mL, y); y += lineH;
    doc.text(companyName, mL, y);      y += lineH * 2;

    // ── BODY ────────────────────────────────────────────────
    const footerZone = mB + 20;
    const addPage = () => { doc.addPage(); y = 72; };

    // Strip everything from "Sincerely" onward — AI always appends it, we render our own
    const cleaned = displayText.replace(/\n*\s*Sincerely[,.]?[\s\S]*$/i, '').trim();
    const paragraphs = cleaned.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

    paragraphs.forEach((para, idx) => {
      const isSalutation = idx === 0 && /^dear/i.test(para) && para.length < 100;
      if (isSalutation) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(...ink);
        const lines = doc.splitTextToSize(para, contentW);
        if (y + lines.length * lineH > pageH - footerZone) addPage();
        doc.text(lines, mL, y);
        y += lines.length * lineH + 12;
        return;
      }
      doc.setFont('times', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(...ink);
      const lines = doc.splitTextToSize(para, contentW);
      const blockH = lines.length * lineH;
      if (y + blockH > pageH - footerZone) addPage();
      doc.text(lines, mL, y, { lineHeightFactor: 1.5 });
      y += blockH + 11;
    });

    // ── SIGNATURE ───────────────────────────────────────────
    y += 14;
    if (y + 50 > pageH - footerZone) addPage();
    doc.setFont('times', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(...ink);
    doc.text('Sincerely,', mL, y);
    y += lineH * 2.2;

    // Validate name — reject skill phrases like "Version Control"
    const _badWords = new Set(['control','version','solving','development',
      'engineering','management','design','stack','framework','database',
      'network','security','cloud','web','mobile','data','software','science']);
    const _validName = name
      && /^[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}$/.test(name)
      && !name.split(' ').some(w => _badWords.has(w.toLowerCase()));

    if (_validName) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...ink);
      doc.text(name, mL, y);
      if (contactParts.length) {
        y += lineH;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...subtle);
        doc.text(contactParts.join('   |   '), mL, y);
      }
    } else if (contactParts.length) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...subtle);
      doc.text(contactParts.join('   |   '), mL, y);
    }

    doc.save(`${fileNameBase}.pdf`);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">

          {/* Page Header — matches ResumeAnalyzer exactly */}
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
              <span className="text-sm text-slate-700">AI-Powered Cover Letter</span>
            </motion.div>
            <motion.h1
              className="text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="gradient-text">Cover Letter Generator</span>
            </motion.h1>
            <motion.p
              className="text-xl text-slate-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Upload your resume + paste the job description → get a tailored cover letter in seconds
            </motion.p>
          </motion.div>

          {/* Full-page loading screen — first generation */}
          <AnimatePresence>
            {loading && (
              <motion.div
                className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="glass rounded-3xl p-10 flex flex-col items-center gap-6 shadow-2xl max-w-sm w-full mx-4"
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 20 }}
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg">
                      <FileText className="w-10 h-10 text-white" />
                    </div>
                    <motion.div
                      className="absolute -inset-2 rounded-2xl border-2 border-blue-400 opacity-60"
                      animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-slate-900 mb-1">Crafting Your Letter</p>
                    <p className="text-sm text-slate-500">AI is writing a tailored cover letter for <span className="font-semibold text-blue-600">{companyName}</span>...</p>
                  </div>
                  <div className="w-full space-y-2">
                    {['Analyzing your resume...', 'Matching job requirements...', 'Writing cover letter...'].map((step, i) => (
                      <motion.div
                        key={step}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.6 }}
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"
                          animate={{ scale: [1, 1.4, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                        />
                        <span className="text-xs text-slate-600">{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {!result ? (
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {/* Upload */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Your Resume (PDF)</label>
                <UploadZone onFileSelect={setFile} selectedFile={file} />
              </motion.div>

              {/* Job Details */}
              <motion.div
                className="glass rounded-2xl p-6 space-y-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <h3 className="text-lg font-bold text-slate-800 mb-2">Job Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-blue-500" /> Job Title
                    </label>
                    <input
                      type="text"
                      value={jobTitle}
                      onChange={e => setJobTitle(e.target.value)}
                      placeholder="e.g. Software Engineer"
                      className="w-full h-11 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-800 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-500" /> Company Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={e => setCompanyName(e.target.value)}
                      placeholder="e.g. Google"
                      className="w-full h-11 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-800 text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-500" /> Hiring Manager
                      <span className="text-slate-400 font-normal text-xs">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={hiringManager}
                      onChange={e => setHiringManager(e.target.value)}
                      placeholder="e.g. Sarah Johnson — personalizes the salutation"
                      className="w-full h-11 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-800 text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                      <AlignLeft className="w-4 h-4 text-blue-500" /> Job Description
                    </label>
                    <textarea
                      value={jobDescription}
                      onChange={e => setJobDescription(e.target.value)}
                      placeholder="Paste the full job description here..."
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-800 text-sm resize-none"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Tone & Length */}
              <motion.div
                className="glass rounded-2xl p-6 space-y-5"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.5 }}
              >
                <h3 className="text-lg font-bold text-slate-800">Customize Your Letter</h3>
                <div>
                  <p className="text-sm font-medium text-slate-700 mb-3">Tone</p>
                  <div className="flex flex-wrap gap-2">
                    {TONES.map(t => (
                      <motion.button
                        key={t}
                        onClick={() => setTone(t)}
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all outline-none border-2 ${
                          tone === t
                            ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                            : 'border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50'
                        }`}
                      >
                        {t}
                      </motion.button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700 mb-3">Letter Length</p>
                  <div className="flex flex-wrap gap-2">
                    {LENGTHS.map(l => (
                      <motion.button
                        key={l}
                        onClick={() => setLength(l)}
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all outline-none border-2 ${
                          length === l
                            ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                            : 'border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50'
                        }`}
                      >
                        {l} <span className="text-xs opacity-70">({LENGTH_LABELS[l]})</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Generate Button — matches ResumeAnalyzer's Analyze button */}
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <motion.button
                  className="flex-1 h-14 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 font-semibold text-lg text-white outline-none border-none ring-0 shadow-lg hover:shadow-xl disabled:opacity-50"
                  onClick={handleGenerate}
                  disabled={loading || !file || !jobTitle || !companyName || !jobDescription}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader className="w-5 h-5 animate-spin" /> Generating Cover Letter...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5" /> Generate Cover Letter
                    </span>
                  )}
                </motion.button>
              </motion.div>
            </motion.div>

          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Action Bar — matches ResumeAnalyzer's result action bar */}
              <motion.div
                className="glass rounded-2xl p-4 mb-6 flex flex-wrap gap-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.button
                  className="px-5 py-2.5 rounded-xl bg-white border border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-all outline-none ring-0 text-slate-700"
                  onClick={() => setResult(null)}
                  whileHover={{ scale: 1.05, x: -5 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  ← Generate Another
                </motion.button>
                <motion.button
                  className="px-5 py-2.5 rounded-xl bg-white border border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-all outline-none ring-0 flex items-center gap-2 text-slate-700 disabled:opacity-40"
                  onClick={handleCopy}
                  whileHover={{ scale: 1.05, y: -2 }}
                  disabled={regenerating}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  {copied ? <CheckCheck className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Text'}
                </motion.button>
                <motion.button
                  className="px-5 py-2.5 rounded-xl bg-white border border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-all outline-none ring-0 flex items-center gap-2 text-slate-700 disabled:opacity-40"
                  onClick={handleDownloadTxt}
                  whileHover={{ scale: 1.05, y: -2 }}
                  disabled={!displayText.trim() || regenerating}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Download className="w-4 h-4" /> Download .txt
                </motion.button>
                <motion.button
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-medium transition-all outline-none border-none ring-0 flex items-center gap-2 shadow-md hover:shadow-lg disabled:opacity-40"
                  onClick={handleDownloadPdf}
                  whileHover={{ scale: 1.05, y: -2 }}
                  disabled={!displayText.trim() || regenerating}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  <Download className="w-4 h-4" /> Download PDF
                </motion.button>
              </motion.div>

              {/* Stats + Regenerate row */}
              <motion.div
                className="glass rounded-2xl p-5 mb-6 flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {result.match_score != null && <MatchBadge score={result.match_score} />}
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">{result.tone}</span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">{wordCount} words</span>
                {result.subject_line && (
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200 truncate max-w-xs">
                    ✉ {result.subject_line}
                  </span>
                )}

                {/* Tone & Length quick-change */}
                <div className="ml-auto flex flex-wrap gap-2 items-center">
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="h-9 px-3 rounded-lg border border-blue-200 bg-white text-xs text-slate-700 outline-none focus:border-blue-500"
                  >
                    {TONES.map((t) => (
                      <option key={t} value={t}>{t} Tone</option>
                    ))}
                  </select>
                  <select
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="h-9 px-3 rounded-lg border border-blue-200 bg-white text-xs text-slate-700 outline-none focus:border-blue-500"
                  >
                    {LENGTHS.map((l) => (
                      <option key={l} value={l}>{l} Length</option>
                    ))}
                  </select>
                  <motion.button
                    className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs font-semibold flex items-center gap-1.5 outline-none border-none ring-0 shadow disabled:opacity-50"
                    onClick={() => doGenerate(true)}
                    disabled={regenerating}
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {regenerating ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                    {regenerating ? 'Regenerating...' : 'Regenerate'}
                  </motion.button>
                </div>
              </motion.div>

              {/* Key Points */}
              {result.key_points?.length > 0 && (
                <motion.div
                  className="glass rounded-2xl p-5 mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">Key Selling Points Used</p>
                  <div className="flex flex-wrap gap-2">
                    {result.key_points.map((point, i) => (
                      <span key={i} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-200">
                        {point}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Cover Letter Body */}
              <motion.div
                className="glass rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Cover Letter</h3>
                      <p className="text-xs text-slate-500">{jobTitle} at {companyName}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!editing ? (
                      <motion.button
                        className="px-4 py-2 rounded-xl glass hover:bg-blue-50 transition-all outline-none border-none ring-0 flex items-center gap-2 text-slate-700 text-sm"
                        onClick={() => setEditing(true)}
                        whileHover={{ scale: 1.05, y: -1 }}
                      >
                        <Edit3 className="w-4 h-4" /> Edit
                      </motion.button>
                    ) : (
                      <>
                        <motion.button
                          className="px-4 py-2 rounded-xl border-2 border-green-200 bg-green-50 text-green-700 text-sm flex items-center gap-1.5 outline-none ring-0"
                          onClick={() => setEditing(false)}
                          whileHover={{ scale: 1.05 }}
                        >
                          <Check className="w-4 h-4" /> Save
                        </motion.button>
                        <motion.button
                          className="px-4 py-2 rounded-xl border-2 border-red-200 bg-red-50 text-red-600 text-sm flex items-center gap-1.5 outline-none ring-0"
                          onClick={() => { setEditedText(result.cover_letter); setEditing(false); }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <X className="w-4 h-4" /> Cancel
                        </motion.button>
                      </>
                    )}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {regenerating ? (
                    <motion.div
                      key="skeleton"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm space-y-3"
                    >
                      {[100, 90, 95, 70, 85, 60, 90, 75].map((w, i) => (
                        <motion.div
                          key={i}
                          className="h-3 rounded-full bg-slate-200"
                          style={{ width: `${w}%` }}
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.1 }}
                        />
                      ))}
                      <div className="pt-2" />
                      {[100, 88, 92, 65].map((w, i) => (
                        <motion.div
                          key={`b${i}`}
                          className="h-3 rounded-full bg-slate-200"
                          style={{ width: `${w}%` }}
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.4, repeat: Infinity, delay: 0.8 + i * 0.1 }}
                        />
                      ))}
                      <p className="text-center text-xs text-slate-400 pt-2 flex items-center justify-center gap-2">
                        <Loader className="w-3.5 h-3.5 animate-spin" /> Regenerating with {tone} tone...
                      </p>
                    </motion.div>
                  ) : editing ? (
                    <motion.textarea
                      key="editor"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      value={editedText}
                      onChange={e => setEditedText(e.target.value)}
                      rows={18}
                      className="w-full px-5 py-4 rounded-xl border-2 border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none text-slate-700 text-sm leading-relaxed resize-none bg-white"
                    />
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm"
                    >
                      {displayText.split('\n\n').map((para, i) => (
                        <p key={i} className="text-slate-700 leading-relaxed mb-4 last:mb-0 text-sm">{para}</p>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}

        </div>
      </div>
    </>
  );
};

export default CoverLetter;
