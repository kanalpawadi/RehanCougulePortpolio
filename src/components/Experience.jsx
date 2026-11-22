import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building, GraduationCap, Award, ChevronRight, CheckCircle2, Star, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const [activeTab, setActiveTab] = useState(experiences[0].id);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-cloud-subtle transition-colors duration-300">
      {/* Decorative background blurs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/10 dark:bg-pink-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/80 mb-3"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Dual Impact Track Record</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white"
          >
            Enterprise Consulting & <span className="text-gradient-purple-pink">Technical Leadership</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg"
          >
            A unique dual career synthesizing real-world MNC enterprise architecture with transformative EdTech leadership and student empowerment.
          </motion.p>
        </div>

        {/* Tab Selectors for Dual Roles */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {experiences.map((exp) => {
            const isActive = activeTab === exp.id;
            return (
              <button
                key={exp.id}
                onClick={() => setActiveTab(exp.id)}
                className={`relative px-5 py-3 rounded-2xl text-sm sm:text-base font-bold transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-xl shadow-purple-600/25 scale-[1.02]'
                    : 'text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm'
                }`}
              >
                {exp.logo ? (
                  <img src={exp.logo} alt={exp.company} className="w-6 h-6 object-contain rounded bg-white p-0.5" />
                ) : (
                  <Building className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                )}
                <span>{exp.company}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  {exp.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Role Detailed Card */}
        {experiences.map((exp) => {
          if (exp.id !== activeTab) return null;

          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 relative overflow-hidden"
            >
              {/* Subtle accent highlight */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-purple-500/10 to-pink-500/10 rounded-bl-full pointer-events-none" />

              <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
                {/* Role & Company Header */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4 mb-4">
                    {exp.logo ? (
                      <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-md border border-slate-200 flex items-center justify-center">
                        <img src={exp.logo} alt={exp.company} className="max-h-full max-w-full object-contain" />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-3 shadow-md flex items-center justify-center text-white">
                        <Building className="w-8 h-8" />
                      </div>
                    )}

                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                        {exp.type}
                      </span>
                      <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                    </div>
                  </div>

                  <h4 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-200 mb-3">
                    {exp.role}
                  </h4>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-6 font-medium">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-purple-500" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <MapPin className="w-3.5 h-3.5 text-pink-500" />
                      India (Pan-India Scope)
                    </span>
                  </div>

                  <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Skills tags */}
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                      Core Technologies & Focus Areas
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-xl text-xs font-semibold bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key Accomplishments & Metrics */}
                <div className="lg:col-span-7 bg-slate-50/90 dark:bg-slate-800/50 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm">
                  <h4 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    Key Milestones & Architectural Impact
                  </h4>

                  <ul className="space-y-4">
                    {exp.highlights.map((highlight, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                        className="flex items-start gap-3.5"
                      >
                        <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                          {highlight}
                        </p>
                      </motion.li>
                    ))}
                  </ul>

                  {exp.id === 'cto-apt-tech' && (
                    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-700 dark:text-purple-300">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Placement Benchmark</div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white">85% Placement Success in Top MNCs</div>
                        </div>
                      </div>

                      <a
                        href="#gallery"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
                      >
                        <span>View Training Sessions In Action</span>
                        <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}
