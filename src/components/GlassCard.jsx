import { motion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

const GlassCard = ({ children, className = '', delay = 0 }) => {
  const { setIsHovering } = useCursor();

  return (
    <motion.div
      className={`glass rounded-2xl p-8 relative overflow-hidden group ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        y: -15,
        transition: { duration: 0.3 }
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-blue-400/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ filter: 'blur(40px)' }}
      />
      
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(30,64,175,0.5), rgba(59,130,246,0.5), rgba(14,165,233,0.5))',
          padding: '2px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;
