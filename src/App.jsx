import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Gallery from './components/Gallery';
import EducationCerts from './components/EducationCerts';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CursorSpotlight from './components/CursorSpotlight';
import TechMarquee from './components/TechMarquee';
import Roadmap from './components/Roadmap';
import CommandPalette from './components/CommandPalette';
import FloatingDock from './components/FloatingDock';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0c0e14] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-purple-500 selection:text-white overflow-x-hidden">
        
        <ScrollProgress />
        <CursorSpotlight />

        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          {/* Hero Section */}
          <Hero />

          {/* Scrolling technology strip */}
          <TechMarquee />

          {/* Dual Leadership Experience Section */}
          <Experience />

          {/* Technical Mastery & Skills Matrix */}
          <Skills />

          {/* Interactive Learning Roadmap */}
          <Roadmap />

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
        <CommandPalette />


      </div>
    </ThemeProvider>
  );
}
