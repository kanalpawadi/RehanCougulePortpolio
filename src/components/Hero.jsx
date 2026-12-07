import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Briefcase, 
  Users, 
  Building2, 
  Trophy, 
  CheckCircle2, 
  PhoneCall, 
  Cpu, 
  Flame,
  GraduationCap
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Animated Counter component
function Counter({ value, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) return;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quartic
      const current = Math.round(end * (1 - Math.pow(1 - progress, 4)));
      setCount(current);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

const ROLES = [
  'Java Full Stack Trainer',
  'Spring Boot Microservices Architect',
  'Placement & Career Mentor',
  'Cloud & System Design Consultant',
];

// Typewriter that types and deletes each role in turn
function RotatingRole() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[roleIdx];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % ROLES.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  return (
    <span className="font-mono font-semibold text-purple-700 dark:text-purple-300" aria-live="polite">
      {text}
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}

export default function Hero({ onOpenRegister }) {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-cloud-mesh transition-colors duration-300">
      {/* Background ambient atmospheric cloud blurs with floating micro-motion */}
      <motion.div 
        animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] h-[350px] sm:h-[650px] bg-purple-500/15 dark:bg-purple-600/20 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10" 
      />
      <motion.div 
        animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-4 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-pink-500/15 dark:bg-pink-600/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none -z-10" 
      />
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-10 left-4 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] bg-cyan-500/15 dark:bg-cyan-600/15 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none -z-10" 
      />

      {/* Dot grid texture */}
      <div className="absolute inset-0 bg-dot-grid pointer-events-none -z-10" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Live Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs md:text-sm font-semibold glass-panel text-slate-800 dark:text-slate-200 mb-5 sm:mb-6 shadow-sm"
            >
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-500"></span>
              </span>
              <span className="truncate">Available for Corporate Consulting & Campus Bootcamps</span>
              <span className="hidden xs:inline-block px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 text-[10px] sm:text-[11px] font-bold">
                2025-26
              </span>
            </motion.div>

            {/* Dual Role Badges with subtle bounce */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5"
            >
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-500/20 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 text-xs sm:text-sm font-bold shadow-sm"
              >
                <img
                  src={personalInfo.aptTechLogo}
                  alt="Apt-Tech"
                  className="w-4 h-4 object-contain rounded bg-white p-0.5"
                />
                <span>Chief Technology Officer @ Apt-Tech Solutions</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 text-xs sm:text-sm font-bold shadow-sm"
              >
                <Briefcase className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Enterprise Technical Consultant (Leading MNC)</span>
              </motion.div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.12] mb-5 sm:mb-6 text-slate-900 dark:text-white"
            >
              Architecting <span className="text-gradient-purple-pink text-shimmer">Scalable Microservices</span> & Mentoring{' '}
              <span className="text-gradient-cyan-blue text-shimmer">7,000+ Engineers</span>
            </motion.h1>

            {/* Rotating role line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mb-4 sm:mb-5 min-h-[1.75rem] inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/70 text-xs sm:text-sm shadow-sm"
            >
              <span className="text-slate-500 dark:text-slate-400 font-mono">&gt;</span>
              <RotatingRole />
            </motion.div>

            {/* Bio Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm sm:text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed mb-6 sm:mb-8 font-normal"
            >
              Bridging the gap between tier-1 MNC enterprise consulting and high-impact technical education. Transforming aspiring computer engineers into placement-ready developers through deep mastery of <strong className="font-semibold text-slate-900 dark:text-white">Java, Spring Boot, Microservices, and System Design</strong>.
            </motion.p>

            {/* Action Buttons - Fully clickable with micro-interaction feedback */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto [&_span]:whitespace-nowrap"
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenRegister()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-pink-500 shadow-xl shadow-purple-600/30 hover:shadow-2xl hover:shadow-purple-600/40 transition-all duration-200 cursor-pointer"
              >
                <GraduationCap className="w-5 h-5 flex-shrink-0" />
                <span>Enroll in Flagship Bootcamp</span>
                <ArrowRight className="w-4 h-4 ml-1 flex-shrink-0" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleScrollTo('courses')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 shadow-sm transition-all duration-200 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Explore All Courses</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleScrollTo('experience')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-indigo-500" />
                <span>Career Journey</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800/80 transition-all shadow-sm"
                title="Direct WhatsApp Chat"
              >
                <PhoneCall className="w-4 h-4 flex-shrink-0" />
                <span>Quick WhatsApp</span>
              </motion.a>
            </motion.div>

            {/* Fast Highlights Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-4 sm:gap-x-5 text-xs text-slate-600 dark:text-slate-400 font-medium"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>85% Placement Success</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-500 flex-shrink-0" />
                <span>32+ University Partnerships</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-pink-500 flex-shrink-0" />
                <span>MNC Enterprise Consultant</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Visual Centerpiece & Photo with Responsive Tech Badges */}
          <div className="lg:col-span-5 flex justify-center relative w-full px-2 sm:px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[270px] xs:max-w-[300px] sm:max-w-[340px] md:max-w-[380px]"
            >
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 -m-2 sm:-m-3 rounded-[34px] sm:rounded-[38px] bg-gradient-to-tr from-purple-600 via-pink-500 to-indigo-600 opacity-50 blur-xl animate-pulse pointer-events-none" />

              {/* Main Photo Card */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden p-1.5 bg-gradient-to-tr from-purple-500 via-pink-500 to-indigo-500 shadow-2xl"
              >
                <div className="relative w-full h-[340px] xs:h-[380px] sm:h-[440px] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-slate-900">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[1.02]"
                    loading="eager"
                  />
                  {/* Subtle bottom gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Photo bottom badge info */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-3.5 rounded-2xl glass-panel border border-white/20 dark:border-slate-700/60 shadow-lg">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-heading font-extrabold text-slate-900 dark:text-white text-sm sm:text-base truncate">
                          {personalInfo.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-purple-600 dark:text-purple-300 font-semibold truncate">
                          Known as "Rehan Sir" by 7,000+ Students
                        </p>
                      </div>
                      <span className="p-1.5 sm:p-2 rounded-xl bg-purple-600 text-white shadow-md flex-shrink-0">
                        <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 1: Microservices Architecture (Top Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 left-1 sm:-top-6 sm:-left-6 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl glass-panel shadow-xl flex items-center gap-2 z-20 border border-slate-200/80 dark:border-slate-700/80"
              >
                <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400">
                  <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium">Enterprise Tech</div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white">Spring Boot 3 & Cloud</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: 7000+ Students (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-3 right-1 sm:-bottom-6 sm:-right-6 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl glass-panel shadow-xl flex items-center gap-2.5 z-20 border border-slate-200/80 dark:border-slate-700/80"
              >
                <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-400">
                  <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium">Impact Record</div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white">7,000+ Trained</div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>

        {/* Stats Section with Responsive Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6"
        >
          {personalInfo.stats.map((stat, idx) => (
            <motion.div
              key={stat.title}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-3.5 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl glass-card relative overflow-hidden group transition-all shadow-sm hover:shadow-md cursor-default"
            >
              <div className={`absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 bg-gradient-to-bl ${stat.color} opacity-10 rounded-bl-full group-hover:scale-125 transition-transform duration-300`} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                  {idx === 0 && <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />}
                  {idx === 1 && <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" />}
                  {idx === 2 && <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />}
                  {idx === 3 && <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />}
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                    {stat.title}
                  </span>
                </div>

                <div className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white">
                  <Counter value={stat.numericValue} suffix={stat.suffix} />
                </div>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                  {idx === 0 && "Across India bootcamps"}
                  {idx === 1 && "Enterprise & Tech Training"}
                  {idx === 2 && "Academic MOU Partners"}
                  {idx === 3 && "Tier-1 Software MNC offers"}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
