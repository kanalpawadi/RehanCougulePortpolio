import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Thin gradient bar pinned to the top of the viewport showing page read progress
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400 shadow-[0_0_12px_rgba(168,85,247,0.6)]"
    />
  );
}
