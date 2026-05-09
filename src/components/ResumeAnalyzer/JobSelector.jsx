import { motion } from 'framer-motion';

const JobSelector = ({ jobTitle, setJobTitle, jobDescription, setJobDescription }) => {
  const popularJobs = [
    'Software Engineer',
    'Data Scientist',
    'Product Manager',
    'DevOps Engineer',
    'Full Stack Developer'
  ];

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2 text-slate-700">Job Title</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {popularJobs.map((job) => (
            <motion.button
              key={job}
              className={`px-4 py-2 rounded-full text-sm transition-all outline-none border-none ring-0 ${
                jobTitle === job
                  ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white'
                  : 'glass hover:bg-blue-50 text-slate-700'
              }`}
              onClick={() => setJobTitle(job)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {job}
            </motion.button>
          ))}
        </div>
        <input
          type="text"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="Or enter custom job title"
          className="w-full px-4 py-3 rounded-xl glass outline-none border-none ring-0 focus:bg-blue-50 transition-all text-slate-900"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2 text-slate-700">Job Description (Optional)</label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description for job-specific analysis (optional - leave empty for general resume analysis)..."
          rows={6}
          className="w-full px-4 py-3 rounded-xl glass outline-none border-none ring-0 focus:bg-blue-50 transition-all resize-none text-slate-900"
        />
        <p className="text-xs text-slate-500 mt-2">Leave empty to analyze resume without job matching</p>
      </div>
    </div>
  );
};

export default JobSelector;
