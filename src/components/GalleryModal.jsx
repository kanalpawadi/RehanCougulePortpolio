import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin, Sparkles } from 'lucide-react';

export default function GalleryModal({ activeImage, images, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!activeImage) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-5xl w-full bg-slate-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-800 z-10 flex flex-col max-h-[95vh]"
        >
          {/* Top Bar with Close button */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-full bg-slate-950/80 text-white hover:bg-slate-800 transition-colors border border-white/20 cursor-pointer shadow-lg"
              aria-label="Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={onPrev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-slate-950/75 hover:bg-slate-800 text-white border border-white/20 transition-all hover:scale-110 cursor-pointer shadow-lg"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={onNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-slate-950/75 hover:bg-slate-800 text-white border border-white/20 transition-all hover:scale-110 cursor-pointer shadow-lg"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Responsive High-res Image Display */}
          <div className="relative h-[280px] xs:h-[350px] sm:h-[480px] md:h-[580px] w-full bg-black flex items-center justify-center overflow-hidden">
            <img
              src={activeImage.url}
              alt={activeImage.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* Bottom Information Bar */}
          <div className="p-4 sm:p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 overflow-y-auto">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {activeImage.category}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-pink-400" />
                  {activeImage.location}
                </span>
              </div>
              <h3 className="font-heading font-black text-base sm:text-lg md:text-xl text-white">
                {activeImage.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-0.5 max-w-2xl line-clamp-2 sm:line-clamp-none">
                {activeImage.caption}
              </p>
            </div>

            <div className="hidden md:block text-xs text-slate-400 font-mono flex-shrink-0">
              Left / Right arrows to navigate
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
