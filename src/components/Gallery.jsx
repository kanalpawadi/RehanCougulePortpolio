import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Eye, Sparkles, Building2, Users, Trophy, Award } from 'lucide-react';
import { galleryImages, galleryHighlights } from '../data/galleryData';
import GalleryModal from './GalleryModal';

const categories = ['All', 'Campus Drive', 'Technical Seminar', 'Hands-on Workshop', 'Keynote'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const handleOpenModal = (index) => {
    setActiveImageIndex(index);
  };

  const handleCloseModal = () => {
    setActiveImageIndex(null);
  };

  const handlePrev = () => {
    setActiveImageIndex(prev => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveImageIndex(prev => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-cloud-subtle transition-colors duration-300">
      
      {/* Decorative ambient blurs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-pink-500/10 dark:bg-pink-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-pink-700 dark:text-pink-300 bg-pink-100 dark:bg-pink-950/70 border border-pink-200 dark:border-pink-800/80 mb-3"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Campus & Seminar Archive</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white"
          >
            Training In Action: <span className="text-gradient-purple-pink">Pan-India Impact</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg"
          >
            Witness the real journey of mentoring 7,000+ students across 32+ universities and engineering colleges in full auditoriums and hands-on computer labs.
          </motion.p>
        </div>

        {/* Highlights Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {galleryHighlights.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-2xl p-5 text-center border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="font-heading font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                {stat.count}
              </div>
              <div className="font-heading font-bold text-sm text-slate-900 dark:text-white mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infinite Marquee Strip 1 (Left Scrolling) */}
        <div className="relative w-full overflow-hidden mb-5 py-2">
          <div className="animate-marquee-left flex gap-5">
            {[...galleryImages, ...galleryImages].map((img, i) => (
              <div
                key={`row1-${i}`}
                onClick={() => handleOpenModal(i % galleryImages.length)}
                className="relative flex-shrink-0 w-72 sm:w-80 h-52 rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-600 px-2 py-0.5 rounded shadow">
                    {img.category}
                  </span>
                  <p className="text-xs font-bold text-white mt-1.5 truncate drop-shadow-sm">
                    {img.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Infinite Marquee Strip 2 (Right Scrolling) */}
        <div className="relative w-full overflow-hidden mb-14 py-2">
          <div className="animate-marquee-right flex gap-5">
            {[...galleryImages, ...galleryImages].reverse().map((img, i) => (
              <div
                key={`row2-${i}`}
                onClick={() => handleOpenModal(i % galleryImages.length)}
                className="relative flex-shrink-0 w-72 sm:w-80 h-52 rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-pink-600 px-2 py-0.5 rounded shadow">
                    {img.category}
                  </span>
                  <p className="text-xs font-bold text-white mt-1.5 truncate drop-shadow-sm">
                    {img.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Categories for Grid View */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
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

        {/* Interactive Grid View */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filteredImages.map((img, idx) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => handleOpenModal(idx)}
                className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl border border-slate-200 dark:border-slate-800"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/85 backdrop-blur-md text-purple-300 border border-purple-500/30">
                      {img.category}
                    </span>
                    <span className="p-2 rounded-xl bg-slate-950/70 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-pink-300 mb-1 font-medium">
                      <MapPin className="w-3 h-3" />
                      <span>{img.location}</span>
                    </div>
                    <h4 className="font-heading font-extrabold text-base leading-snug text-white line-clamp-2 drop-shadow-sm">
                      {img.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <GalleryModal
          activeImage={activeImageIndex !== null ? filteredImages[activeImageIndex] : null}
          images={filteredImages}
          onClose={handleCloseModal}
          onPrev={handlePrev}
          onNext={handleNext}
        />

      </div>
    </section>
  );
}
