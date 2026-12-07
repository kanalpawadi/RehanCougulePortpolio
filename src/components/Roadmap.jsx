import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Check, ChevronDown, Clock, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { roadmapStages } from '../data/roadmapData';

const STORAGE_KEY = 'rehan_portfolio_roadmap_v1';

function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

// Interactive Java Full Stack learning path. Visitors can tick topics; progress persists in localStorage.
export default function Roadmap({ onSelectCourse }) {
  const [openId, setOpenId] = useState(roadmapStages[0].id);
  const [done, setDone] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // Storage unavailable (private mode); progress just won't persist
    }
  }, [done]);

  const totalTopics = useMemo(() => roadmapStages.reduce((n, s) => n + s.topics.length, 0), []);
  const doneCount = Object.values(done).filter(Boolean).length;
  const percent = Math.round((doneCount / totalTopics) * 100);

  const toggleTopic = (key) => {
    setDone((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      const nextCount = Object.values(next).filter(Boolean).length;
      if (nextCount === totalTopics && !prev[key]) {
        confetti({ particleCount: 140, spread: 80, origin: { y: 0.7 }, colors: ['#a855f7', '#ec4899', '#06b6d4', '#6366f1'] });
      }
      return next;
    });
  };

  const stageProgress = (stage) => {
    const n = stage.topics.filter((t) => done[`${stage.id}:${t}`]).length;
    return { n, complete: n === stage.topics.length };
  };

  return (
    <section id="roadmap" className="py-20 sm:py-24 relative overflow-hidden bg-cloud-subtle transition-colors duration-300">
      <div className="absolute inset-0 bg-dot-grid pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800/80 mb-3"
          >
            <Map className="w-3.5 h-3.5" />
            <span>Interactive Learning Path</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white"
          >
            From Zero to <span className="text-gradient-purple-pink text-shimmer">Placement-Ready</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg"
          >
            The exact Java Full Stack roadmap Rehan Sir uses with his students. Tick off topics as you learn. Your progress is saved in this browser.
          </motion.p>
        </div>

        {/* Overall progress */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 p-4 sm:p-5 rounded-2xl glass-card flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
        >
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className={`p-2 rounded-xl ${percent === 100 ? 'bg-amber-400 text-white' : 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300'}`}>
              <Trophy className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Your progress</div>
              <div className="font-heading font-black text-xl text-slate-900 dark:text-white">
                {doneCount}/{totalTopics} topics · {percent}%
              </div>
            </div>
          </div>
          <div className="flex-1 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400"
              initial={false}
              animate={{ width: `${percent}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
          {doneCount > 0 && (
            <button
              onClick={() => setDone({})}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-purple-700 dark:hover:text-purple-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </motion.div>

        {/* Timeline */}
        <ol className="relative">
          <div className="absolute left-[19px] sm:left-[23px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-orange-400 via-purple-500 to-pink-500 opacity-40" aria-hidden="true" />

          {roadmapStages.map((stage, idx) => {
            const isOpen = openId === stage.id;
            const { n, complete } = stageProgress(stage);
            return (
              <motion.li
                key={stage.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: Math.min(idx * 0.05, 0.25) }}
                className="relative pl-14 sm:pl-16 pb-4 last:pb-0"
              >
                {/* Node */}
                <span
                  className={`absolute left-0 top-3 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-heading font-black text-sm sm:text-base text-white shadow-lg bg-gradient-to-br ${stage.color} ${isOpen ? 'ring-4 ring-purple-500/20' : ''}`}
                >
                  {complete ? <Check className="w-5 h-5" /> : String(idx + 1).padStart(2, '0')}
                </span>

                <div className={`rounded-2xl transition-shadow ${isOpen ? 'animated-border shadow-xl shadow-purple-500/10' : 'glass-card hover:shadow-md'}`}>
                  <button
                    onClick={() => setOpenId(isOpen ? null : stage.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center gap-3 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {stage.level}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Clock className="w-3 h-3" /> {stage.duration}
                        </span>
                        {n > 0 && (
                          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            {n}/{stage.topics.length} done
                          </span>
                        )}
                      </div>
                      <h3 className="font-heading font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">{stage.title}</h3>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-5">
                          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{stage.summary}</p>
                          <div className="grid sm:grid-cols-2 gap-2 mb-4">
                            {stage.topics.map((topic) => {
                              const key = `${stage.id}:${topic}`;
                              const checked = !!done[key];
                              return (
                                <label
                                  key={topic}
                                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-sm cursor-pointer select-none transition-colors ${
                                    checked
                                      ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300'
                                      : 'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 hover:border-purple-300 dark:hover:border-purple-700'
                                  }`}
                                >
                                  <input type="checkbox" className="sr-only peer" checked={checked} onChange={() => toggleTopic(key)} />
                                  <span className={`w-5 h-5 rounded-md flex items-center justify-center border flex-shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-purple-500 ${
                                    checked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600'
                                  }`}>
                                    {checked && <Check className="w-3.5 h-3.5" />}
                                  </span>
                                  <span className={checked ? 'line-through decoration-emerald-500/50' : ''}>{topic}</span>
                                </label>
                              );
                            })}
                          </div>
                          {onSelectCourse && (
                            <button
                              onClick={() => onSelectCourse(stage.courseId)}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 dark:text-purple-300 hover:gap-2.5 transition-all cursor-pointer"
                            >
                              Learn this with Rehan Sir <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
