import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  Building, 
  CheckCircle2, 
  ShieldCheck, 
  Cloud, 
  Code, 
  Terminal, 
  Layers, 
  Cpu 
} from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';

export default function EducationCerts() {
  const getCertIcon = (iconName) => {
    switch (iconName) {
      case 'Cloud': return <Cloud className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Code': return <Code className="w-5 h-5" />;
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      default: return <Award className="w-5 h-5" />;
    }
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-cloud-mesh transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/80 mb-3"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic & Industry Credentials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white"
          >
            Education & Professional <span className="text-gradient-purple-pink">Certifications</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg"
          >
            A strong Computer Science foundation with consistent First Class with Distinction, backed by industry cloud and software credentials.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Left Column: Education Timeline */}
          <div className="lg:col-span-6">
            <h3 className="font-heading font-black text-2xl text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span>Formal Education</span>
            </h3>

            <div className="space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-purple-200 dark:before:bg-purple-900/60 pl-2">
              {educationData.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-8 group"
                >
                  {/* Timeline bullet dot */}
                  <div className="absolute left-1.5 top-2 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-4 border-purple-600 dark:border-purple-400 group-hover:scale-125 transition-transform shadow-md" />

                  <div className="glass-card rounded-2xl p-6 border border-slate-200 dark:border-slate-800 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60">
                        {edu.grade}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        {edu.duration}
                      </span>
                    </div>

                    <h4 className="font-heading font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white mb-1">
                      {edu.degree}
                    </h4>

                    <div className="text-xs sm:text-sm font-semibold text-purple-700 dark:text-purple-400 mb-2 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5" />
                      <span>{edu.institution}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Industry Certifications */}
          <div className="lg:col-span-6">
            <h3 className="font-heading font-black text-2xl text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-pink-100 dark:bg-pink-500/15 text-pink-700 dark:text-pink-400">
                <Award className="w-6 h-6" />
              </div>
              <span>Verified Certifications</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 relative overflow-hidden group hover:-translate-y-1 transition-all shadow-sm hover:shadow-md"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cert.color} text-white flex items-center justify-center mb-3 shadow-md`}>
                    {getCertIcon(cert.icon)}
                  </div>

                  <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    {cert.code}
                  </span>

                  <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {cert.title}
                  </h4>

                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{cert.issuer}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Placement Track Record Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-indigo-500/10 border border-purple-200 dark:border-purple-800/60 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-600 text-white mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                    Validated Enterprise Standards
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                    All coursework, curriculum architectures, and enterprise code patterns align with tier-1 MNC hiring rubrics and AWS/Azure cloud standards.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
