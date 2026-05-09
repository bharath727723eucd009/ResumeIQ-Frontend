import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

const CursorTrail = () => {
  const { cursorPos, isHovering } = useCursor();

  // Dot: instant (no spring)
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Ring: fast spring, slightly behind
  const ringX = useSpring(dotX, { damping: 28, stiffness: 500, mass: 0.3 });
  const ringY = useSpring(dotY, { damping: 28, stiffness: 500, mass: 0.3 });

  useEffect(() => {
    dotX.set(cursorPos.x);
    dotY.set(cursorPos.y);
  }, [cursorPos, dotX, dotY]);

  return (
    <>
      {/* Sharp dot — instant follow */}
      <motion.div
        className="fixed pointer-events-none z-[9999] hidden md:block rounded-full"
        style={{
          width: 6,
          height: 6,
          left: dotX,
          top: dotY,
          x: '-50%',
          y: '-50%',
          backgroundColor: '#2563EB',
        }}
        animate={{ scale: isHovering ? 1.8 : 1 }}
        transition={{ duration: 0.12 }}
      />

      {/* Ring — fast spring */}
      <motion.div
        className="fixed pointer-events-none z-[9998] hidden md:block rounded-full"
        style={{
          width: 28,
          height: 28,
          left: ringX,
          top: ringY,
          x: '-50%',
          y: '-50%',
          border: '1.5px solid rgba(37,99,235,0.5)',
          backgroundColor: 'transparent',
        }}
        animate={{ scale: isHovering ? 1.6 : 1, opacity: isHovering ? 0.7 : 0.5 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};

export default CursorTrail;
