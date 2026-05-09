import { motion } from 'framer-motion';

const HeroCTA = () => {
  return (
    <motion.div
      className="bg-blue-600 rounded-xl p-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h3 className="text-2xl font-bold text-white mb-3">
        Ready to Apply?
      </h3>
      <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
        Download your optimized resume and start applying to jobs with confidence.
      </p>
      
      <div className="flex gap-4 justify-center">
        <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Download Resume
        </button>
        <button className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors">
          Share Results
        </button>
      </div>
    </motion.div>
  );
};

export default HeroCTA;
