import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart, Mail, Phone, ExternalLink, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { LinkedinIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0c0e14] relative overflow-hidden py-14 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
          
          {/* Brand & Summary */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-600 p-[2px]">
                <div className="w-full h-full rounded-[10px] bg-slate-900 flex items-center justify-center font-heading font-black text-sm text-transparent bg-clip-text bg-gradient-to-tr from-purple-400 to-pink-400">
                  RC
                </div>
              </div>
              <span className="font-heading font-black text-xl text-slate-900 dark:text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Chief Technology Officer at Apt-Tech Solutions & Enterprise Technical Consultant. Empowering 7,000+ students and architecting cloud microservices.
            </p>
          </div>

          {/* Socials & Actions */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors shadow-sm cursor-pointer"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/50 transition-colors shadow-sm cursor-pointer"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>

            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors shadow-sm cursor-pointer"
              aria-label="WhatsApp"
            >
              <Phone className="w-5 h-5" />
            </a>

            {/* Back to top button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30 hover:shadow-lg transition-all ml-2 cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>

        </div>

        {/* Bottom Copyright & Verification Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Rehan R. Chougale. Crafted with precision and technical passion.</p>
          <p className="flex items-center gap-1.5">
            <span>Official Portfolio</span>
            <span>•</span>
            <span className="text-purple-700 dark:text-purple-400 font-bold">Apt-Tech Solutions & Enterprise Consulting</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
