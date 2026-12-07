import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, User, Briefcase, Cpu, FolderGit2, BookOpen, Map, Images, GraduationCap,
  MessageSquareQuote, Mail, Sun, Moon, MessageCircle, Copy, Check, CornerDownLeft, Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import { LinkedinIcon } from './Icons';

const SECTIONS = [
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Map },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'education', label: 'Education & Certifications', icon: GraduationCap },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'contact', label: 'Contact', icon: Mail },
];

// Ctrl/Cmd+K quick navigation and actions. Opens from the keyboard or an 'open-command-palette' window event.
export default function CommandPalette({ onOpenRegister }) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const reset = () => {
      setQuery('');
      setActive(0);
      setCopied(false);
    };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        reset();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      reset();
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = 'hidden';
      return () => {
        clearTimeout(t);
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  const items = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    const all = [
      ...SECTIONS.map((s) => ({ group: 'Jump to', label: s.label, icon: s.icon, run: go(s.id) })),
      { group: 'Actions', label: 'Enroll in a bootcamp', icon: Sparkles, run: () => onOpenRegister() },
      {
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: toggleTheme,
      },
      { group: 'Actions', label: 'Chat on WhatsApp', icon: MessageCircle, run: () => window.open(personalInfo.whatsappUrl, '_blank', 'noopener') },
      { group: 'Actions', label: 'Open LinkedIn profile', icon: LinkedinIcon, run: () => window.open(personalInfo.linkedin, '_blank', 'noopener') },
      {
        group: 'Actions',
        label: 'Copy email address',
        icon: copied ? Check : Copy,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopied(true);
          } catch {
            window.location.href = `mailto:${personalInfo.email}`;
          }
        },
      },
    ];
    const q = query.trim().toLowerCase();
    return q ? all.filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)) : all;
  }, [query, theme, toggleTheme, onOpenRegister, copied]);

  const current = Math.min(active, Math.max(0, items.length - 1));

  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${current}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  const runItem = (item) => {
    if (!item) return;
    if (!item.keepOpen) setOpen(false);
    // Let the modal close and unlock scrolling before navigating
    setTimeout(item.run, item.keepOpen ? 0 : 60);
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((current + 1) % Math.max(items.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((current - 1 + items.length) % Math.max(items.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runItem(items[current]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative w-full max-w-lg rounded-2xl overflow-hidden bg-white dark:bg-[#161922] border border-slate-200 dark:border-slate-700/70 shadow-2xl shadow-purple-900/20"
          >
            <div className="flex items-center gap-3 px-4 border-b border-slate-200 dark:border-slate-700/70">
              <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                onKeyDown={onInputKey}
                placeholder="Search sections or actions…"
                className="flex-1 py-4 bg-transparent outline-none text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400"
              />
              <kbd className="hidden sm:inline text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400">ESC</kbd>
            </div>

            <ul ref={listRef} className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {items.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">No results for "{query}"</li>
              )}
              {items.map((item, idx) => {
                const Icon = item.icon;
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                const isActive = idx === current;
                return (
                  <React.Fragment key={item.label}>
                    {header && (
                      <li className="px-3 pt-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500" role="presentation">
                        {header}
                      </li>
                    )}
                    <li
                      data-idx={idx}
                      role="option"
                      aria-selected={isActive}
                      onMouseMove={() => setActive(idx)}
                      onClick={() => runItem(item)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-purple-50 dark:bg-purple-500/15 text-purple-800 dark:text-purple-200'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className={`p-1.5 rounded-lg ${isActive ? 'bg-purple-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="flex-1 font-medium">
                        {item.label === 'Copy email address' && copied ? 'Email copied!' : item.label}
                      </span>
                      {isActive && <CornerDownLeft className="w-4 h-4 opacity-60" />}
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>

            <div className="hidden sm:flex items-center justify-between px-4 py-2.5 border-t border-slate-200 dark:border-slate-700/70 text-[11px] text-slate-500 dark:text-slate-400">
              <span><kbd className="font-mono">↑</kbd> <kbd className="font-mono">↓</kbd> to move · <kbd className="font-mono">Enter</kbd> to select</span>
              <span><kbd className="font-mono">Ctrl</kbd> + <kbd className="font-mono">K</kbd> to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
