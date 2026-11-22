import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, GraduationCap, ArrowRight, Phone, Mail, Building, User, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { coursesData } from '../data/coursesData';
import { personalInfo } from '../data/portfolioData';

export default function CourseRegisterModal({ isOpen, initialCourseId, onClose }) {
  const [formData, setFormData] = useState({
    courseId: initialCourseId || coursesData[0].id,
    fullName: '',
    email: '',
    phone: '',
    college: '',
    graduationYear: '2025',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [regId, setRegId] = useState('');

  useEffect(() => {
    if (initialCourseId) {
      setFormData(prev => ({ ...prev, courseId: initialCourseId }));
    }
  }, [initialCourseId]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRegId = `APT-${Math.floor(100000 + Math.random() * 900000)}`;
    setRegId(newRegId);
    setIsSubmitted(true);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti effect trigger:', err);
    }
  };

  const selectedCourse = coursesData.find(c => c.id === formData.courseId) || coursesData[0];

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleReset}
          className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 max-h-[92vh] flex flex-col text-slate-900 dark:text-slate-100"
        >
          {/* Header */}
          <div className="p-6 sm:p-7 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white relative">
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Apt-Tech Solutions Masterclasses</span>
            </div>

            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white">
              Enroll in Flagship Bootcamp
            </h3>
            <p className="text-purple-100 text-xs sm:text-sm mt-1">
              Direct mentorship by Rehan Sir with enterprise code reviews and placement assistance.
            </p>
          </div>

          {/* Form / Success Screen */}
          <div className="p-6 sm:p-8 overflow-y-auto">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center mb-5 ring-8 ring-emerald-500/10">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 mb-2">
                  Registration Successful
                </span>

                <h4 className="font-heading font-black text-2xl text-slate-900 dark:text-white mb-2">
                  Welcome Aboard, {formData.fullName}!
                </h4>

                <p className="text-slate-700 dark:text-slate-300 text-sm max-w-md mx-auto mb-6">
                  Your seat reservation request for <strong className="text-slate-900 dark:text-white">{selectedCourse.title}</strong> has been registered.
                </p>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 max-w-sm mx-auto mb-6">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Application Reference ID</div>
                  <div className="font-mono font-bold text-xl text-purple-700 dark:text-purple-400 mt-1">
                    {regId}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`https://wa.me/917588171372?text=Hi%20Rehan%20Sir%2C%20I%20have%20registered%20for%20${encodeURIComponent(selectedCourse.title)}%20(Ref%3A%20${regId}).%20My%20name%20is%20${encodeURIComponent(formData.fullName)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/30 transition-all"
                  >
                    <span>Instant WhatsApp Confirmation</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 rounded-2xl text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Course Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Select Preferred Course / Bootcamp
                  </label>
                  <select
                    value={formData.courseId}
                    onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                  >
                    {coursesData.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title} ({course.duration}) - {course.fee}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white dark:focus:bg-slate-800 shadow-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white dark:focus:bg-slate-800 shadow-sm transition-all"
                    />
                  </div>
                </div>

                {/* Phone & College */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      <span>WhatsApp Number *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white dark:focus:bg-slate-800 shadow-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                      <Building className="w-3.5 h-3.5" />
                      <span>College / Company *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shivaji University / Tech Mahindra"
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white dark:focus:bg-slate-800 shadow-sm transition-all"
                    />
                  </div>
                </div>

                {/* Graduation Year & Status */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Graduation Year / Profile</span>
                  </label>
                  <select
                    value={formData.graduationYear}
                    onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                  >
                    <option value="2027">2027 (Undergrad 2nd Year)</option>
                    <option value="2026">2026 (Undergrad 3rd Year)</option>
                    <option value="2025">2025 (Final Year / Recent Graduate)</option>
                    <option value="2024">2024 (Graduate seeking placement upgrade)</option>
                    <option value="Working Professional">Working Professional (Upskilling / Career Switch)</option>
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Goal / Specific Queries (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Want to crack Capgemini / TCS Digital, or learn Microservices architecture..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white dark:focus:bg-slate-800 shadow-sm transition-all"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-pink-500 shadow-xl shadow-purple-600/30 hover:shadow-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <GraduationCap className="w-5 h-5" />
                    <span>Confirm Seat Reservation</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                  <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 mt-2">
                    Zero spam. Our admissions coordinator will reach out directly on WhatsApp within 12 hours.
                  </p>
                </div>

              </form>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
