import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Claude Light Theme" : "Switch to Executive Dark Theme"}
      className={`relative p-2.5 rounded-xl transition-all duration-300 border cursor-pointer ${
        isDark
          ? 'bg-slate-800/90 border-slate-700/80 text-amber-400 hover:bg-slate-700 shadow-md shadow-purple-900/20'
          : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 shadow-sm'
      } ${className}`}
      title={isDark ? "Switch to Claude Warm Light Theme" : "Switch to Executive Dark Theme"}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Sun className="w-5 h-5 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
        ) : (
          <Moon className="w-5 h-5 text-purple-700" />
        )}
      </motion.div>
    </motion.button>
  );
}
