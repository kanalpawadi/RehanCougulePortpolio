import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUp, MessageCircle, Command } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Bottom-right floating actions: WhatsApp chat, command palette and back-to-top with a progress ring
export default function FloatingDock() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const dashOffset = useTransform(smooth, (v) => CIRCUMFERENCE * (1 - v));

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openPalette = () => window.dispatchEvent(new CustomEvent('open-command-palette'));

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      <motion.a
        href={personalInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group relative w-12 h-12 rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-600/40 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-30" />
        <MessageCircle className="relative w-6 h-6" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
          Chat with Rehan Sir
        </span>
      </motion.a>

      <AnimatePresence>
        {visible && (
          <motion.div
            key="dock-extra"
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            className="flex flex-col items-end gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={openPalette}
              className="hidden sm:flex w-12 h-12 rounded-full glass-panel text-purple-700 dark:text-purple-300 items-center justify-center shadow-lg cursor-pointer"
              aria-label="Open quick navigation (Ctrl+K)"
              title="Quick navigation (Ctrl+K)"
            >
              <Command className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="relative w-12 h-12 rounded-full glass-panel flex items-center justify-center shadow-lg cursor-pointer"
              aria-label="Back to top"
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r={RADIUS} fill="none" strokeWidth="3" className="stroke-slate-200 dark:stroke-slate-700" />
                <motion.circle
                  cx="24" cy="24" r={RADIUS} fill="none" strokeWidth="3" strokeLinecap="round"
                  stroke="url(#dockGradient)"
                  strokeDasharray={CIRCUMFERENCE}
                  style={{ strokeDashoffset: dashOffset }}
                />
                <defs>
                  <linearGradient id="dockGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <ArrowUp className="relative w-5 h-5 text-slate-800 dark:text-white" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
