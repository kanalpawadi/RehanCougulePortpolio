import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Courses from './components/Courses';
import Gallery from './components/Gallery';
import EducationCerts from './components/EducationCerts';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CourseRegisterModal from './components/CourseRegisterModal';
import ScrollProgress from './components/ScrollProgress';
import CursorSpotlight from './components/CursorSpotlight';
import TechMarquee from './components/TechMarquee';
import Roadmap from './components/Roadmap';
import CommandPalette from './components/CommandPalette';
import FloatingDock from './components/FloatingDock';

export default function App() {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const handleOpenRegister = (courseId = null) => {
    setSelectedCourseId(courseId);
    setRegisterModalOpen(true);
  };

  const handleCloseRegister = () => {
    setRegisterModalOpen(false);
    setSelectedCourseId(null);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0c0e14] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-purple-500 selection:text-white overflow-x-hidden">
        
        <ScrollProgress />
        <CursorSpotlight />

        {/* Navigation Bar */}
        <Navbar onOpenRegister={() => handleOpenRegister()} />

        {/* Main Content Sections */}
        <main>
          {/* Hero Section */}
          <Hero onOpenRegister={() => handleOpenRegister()} />

          {/* Scrolling technology strip */}
          <TechMarquee />

          {/* Dual Leadership Experience Section */}
          <Experience />

          {/* Technical Mastery & Skills Matrix */}
          <Skills />

          {/* Featured Enterprise Projects */}
          <Projects />

          {/* Industry Courses & Bootcamps */}
          <Courses onSelectCourse={(courseId) => handleOpenRegister(courseId)} />

          {/* Interactive Learning Roadmap */}
          <Roadmap onSelectCourse={(courseId) => handleOpenRegister(courseId)} />

          {/* Training In Action Gallery */}
          <Gallery />

          {/* Education & Industry Certifications */}
          <EducationCerts />

          {/* Student & Partner Testimonials */}
          <Testimonials />

          {/* Interactive Contact & Booking */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        <FloatingDock />
        <CommandPalette onOpenRegister={() => handleOpenRegister()} />

        {/* Global Course Registration Modal */}
        <CourseRegisterModal
          isOpen={registerModalOpen}
          initialCourseId={selectedCourseId}
          onClose={handleCloseRegister}
        />

      </div>
    </ThemeProvider>
  );
}
