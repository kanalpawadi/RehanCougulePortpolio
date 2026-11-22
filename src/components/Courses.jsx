import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  Clock, 
  Star, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { coursesData } from '../data/coursesData';

const categories = ['All', 'Java Full Stack', 'Microservices', 'Data Structures', 'Spring Boot', 'React', 'API Testing'];

export default function Courses({ onSelectCourse }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCurriculum, setExpandedCurriculum] = useState(null);

  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {
      const matchCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchSearch = !searchQuery.trim() || 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleCurriculum = (id) => {
    setExpandedCurriculum(prev => (prev === id ? null : id));
  };

  return (
    <section id="courses" className="py-24 relative overflow-hidden bg-cloud-mesh transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/80 mb-3"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Apt-Tech Training Programs</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white"
          >
            Industry Masterclasses & <span className="text-gradient-purple-pink">Placement Bootcamps</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg"
          >
            Curated and taught by Rehan Sir. Battle-tested curricula engineered to take students from basics to landing offers at tier-1 MNCs.
          </motion.p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 shadow-sm transition-all"
            />
          </div>

        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => {
            const isCurriculumOpen = expandedCurriculum === course.id;

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div>
                  {/* Poster Thumbnail */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={course.posterUrl}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />

                    {/* Tag Badge */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-purple-600 text-white shadow-md">
                        {course.tag}
                      </span>
                    </div>

                    {/* Rating & Enrollment */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
                      <div className="flex items-center gap-1 bg-slate-950/75 backdrop-blur-md px-2.5 py-1 rounded-lg">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="font-bold">{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-950/75 backdrop-blur-md px-2.5 py-1 rounded-lg">
                        <Users className="w-3.5 h-3.5 text-purple-300" />
                        <span>{course.enrolledCount} Enrolled</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                      <span className="font-semibold">{course.duration}</span>
                      <span>•</span>
                      <span className="text-purple-700 dark:text-purple-400 font-semibold">{course.level}</span>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                      {course.description}
                    </p>

                    {/* Key features bullets */}
                    <div className="space-y-1.5 mb-5">
                      {course.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Curriculum Toggle Button */}
                    <button
                      onClick={() => toggleCurriculum(course.id)}
                      className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-300 flex items-center gap-1.5 mb-4 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                      <span>{isCurriculumOpen ? "Hide Syllabus Modules" : "Preview Syllabus Modules"}</span>
                      {isCurriculumOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {/* Accordion Curriculum Modules */}
                    <AnimatePresence>
                      {isCurriculumOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-2 mb-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs"
                        >
                          {course.curriculum.map((cModule, mIdx) => (
                            <div key={mIdx} className="border-b last:border-0 border-slate-200 dark:border-slate-700/60 pb-2 last:pb-0">
                              <span className="font-bold text-purple-700 dark:text-purple-400">{cModule.module}: {cModule.title}</span>
                              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{cModule.topics}</p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </div>

                {/* Footer Fee & CTA */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mb-4">
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Program Fee</div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-heading font-black text-xl text-slate-900 dark:text-white">
                          {course.fee}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {course.originalFee}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200/60 dark:border-emerald-800/60">
                          {course.discount}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-200/60 dark:border-purple-800/60">
                      {course.status}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectCourse(course.id)}
                    className="w-full py-3 px-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-pink-500 shadow-md shadow-purple-600/30 hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Register Now</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Custom Corporate & College Training Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 border border-purple-500/40 text-center shadow-xl"
        >
          <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-3">
            Looking for Custom College Bootcamps or Corporate Training?
          </h3>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            Partnered with 32+ higher-education universities and corporate MNCs. Custom syllabi designed for institutional campus drives and corporate engineering upskilling.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-600/30 hover:scale-105 transition-all"
            >
              Request Institutional Proposal
            </a>
            <a
              href="https://wa.me/917588171372?text=Hello%20Rehan%20Sir%2C%20our%20institution%20would%20like%20to%20discuss%20a%20campus%20training%20partnership."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl text-sm font-bold text-white bg-slate-800/90 hover:bg-slate-700/90 border border-slate-600 transition-all"
            >
              Direct WhatsApp Discussion
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
