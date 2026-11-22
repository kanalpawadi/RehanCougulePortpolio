import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Building2, CheckCircle2, Trophy, Sparkles } from 'lucide-react';
import { testimonialsData, partnerCompanies } from '../data/testimonialsData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-cloud-subtle transition-colors duration-300">
      
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/80 mb-3"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Success Stories & Endorsements</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white"
          >
            Mentored to Excel: <span className="text-gradient-purple-pink">Student & Partner Voices</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg"
          >
            Hear from placed engineers and college leadership transformed through Rehan Sir's intensive bootcamps and mentorship.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {testimonialsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="glass-card rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:-translate-y-1.5 transition-all shadow-sm hover:shadow-xl group"
            >
              <div>
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-purple-200 dark:text-purple-900/60 group-hover:text-purple-400 transition-colors" />
                </div>

                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/30"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-purple-700 dark:text-purple-400 font-semibold line-clamp-1">
                    {item.role}
                  </p>
                  <span className="inline-block text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.placement}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner Recruiters Marquee */}
        <div className="rounded-3xl p-6 sm:p-8 glass-panel border border-slate-200 dark:border-slate-800 text-center shadow-sm">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-6">
            Where Rehan Sir's Students Get Placed
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {partnerCompanies.map((company) => (
              <span
                key={company}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-purple-500/50 hover:text-purple-700 dark:hover:text-purple-400 transition-all cursor-default"
              >
                {company}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
