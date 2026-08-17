import React, { useState, useEffect } from 'react';
import { AccentColor } from './types';
import { PERSONAL_INFO } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GameTechDemo } from './components/GameTechDemo';
import { SkillsExperience } from './components/SkillsExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';

export default function App() {
  const [accent, setAccent] = useState<AccentColor>('cyan');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('about');

  // Copy email utility
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setToastMessage(`Copied ${PERSONAL_INFO.email} to clipboard!`);
  };

  // Section observer for active scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'projects', 'demo-game', 'skills', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.replace('-', ''));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-cyan-500 selection:text-zinc-950 antialiased">
      {/* Navbar */}
      <Navbar
        accent={accent}
        setAccent={setAccent}
        onOpenResume={() => setResumeOpen(true)}
        activeSection={activeSection}
      />

      {/* Hero Section */}
      <HeroSection
        accent={accent}
        onOpenResume={() => setResumeOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      {/* About Section */}
      <AboutSection accent={accent} onCopyEmail={handleCopyEmail} />

      {/* Featured Projects Section */}
      <ProjectsSection accent={accent} />

      {/* Interactive Gaming Tech Demo */}
      <GameTechDemo accent={accent} />

      {/* Skills & Experience Timeline */}
      <SkillsExperience accent={accent} />

      {/* Contact Section */}
      <ContactSection
        accent={accent}
        onCopyEmail={handleCopyEmail}
        onShowToast={(msg) => setToastMessage(msg)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Footer */}
      <Footer accent={accent} onCopyEmail={handleCopyEmail} />

      {/* Resume Modal */}
      {resumeOpen && (
        <ResumeModal
          accent={accent}
          onClose={() => setResumeOpen(false)}
          onShowToast={(msg) => setToastMessage(msg)}
        />
      )}

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        accent={accent}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
