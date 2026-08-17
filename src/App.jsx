import React, { useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsToolkit from './components/SkillsToolkit';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-100 font-sans selection:bg-cyber-cyan selection:text-black relative">
      
      {/* Top Reading Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-emerald to-cyber-purple z-[100] origin-left shadow-neon-cyan"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Main Navigation */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Hero Section */}
      <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

      {/* About Me Section */}
      <AboutSection />

      {/* Featured Projects Section */}
      <ProjectsSection />

      {/* Experience & Open Source Timeline Section */}
      <ExperienceTimeline />

      {/* Skills & Toolkit Section */}
      <SkillsToolkit />

      {/* Contact Form Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
