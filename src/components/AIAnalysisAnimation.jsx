export default function AIAnalysisAnimation({ className = '' }) {
  return (
    <div className={`w-full ${className}`}>
      <div className="w-full rounded-3xl overflow-hidden shadow-xl bg-slate-900/10">
        <iframe
          title="ResumeIQ Hero Animation"
          src="/resumeiq-hero-animation.html"
          className="w-full border-0 block"
          style={{ aspectRatio: '620 / 380' }}
          loading="eager"
        />
      </div>
    </div>
  );
}
