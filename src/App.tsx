import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechExplorationsSection } from './components/TechExplorationsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RoboticsSection } from './components/RoboticsSection';
import { LearningAndMusicSection } from './components/LearningAndMusicSection';
import { AIExplorerSection } from './components/AIExplorerSection';
import { VaultSection } from './components/VaultSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';
import { ThemeAccentKey } from './types';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeAccentKey>('cyan');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleShowToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-cyan-500 selection:text-black antialiased">
      {/* 00 - Navigation Bar with Theme, Music, Resume, and Quick Contact */}
      <Navbar
        currentTheme={currentTheme}
        setCurrentTheme={setCurrentTheme}
        isPlayingMusic={isPlayingMusic}
        setIsPlayingMusic={setIsPlayingMusic}
        onOpenResume={() => setIsResumeOpen(true)}
        onShowToast={handleShowToast}
      />

      {/* Hero Section with Interactive Developer CLI & Specs */}
      <HeroSection
        currentTheme={currentTheme}
        isPlayingMusic={isPlayingMusic}
        setIsPlayingMusic={setIsPlayingMusic}
        onOpenResume={() => setIsResumeOpen(true)}
        onShowToast={handleShowToast}
      />

      {/* 01 - Who Am I: The Basics, No Fluff */}
      <AboutSection
        currentTheme={currentTheme}
        onShowToast={handleShowToast}
      />

      {/* 02 - Tech I've Touched: My Stack & Explorations */}
      <TechExplorationsSection
        currentTheme={currentTheme}
      />

      {/* 03 - Things I've Built: 11 Projects */}
      <ProjectsSection
        currentTheme={currentTheme}
        onShowToast={handleShowToast}
      />

      {/* 04 - Hardware & IoT: ESP32 & Robotics with Live Simulator */}
      <RoboticsSection
        currentTheme={currentTheme}
        onShowToast={handleShowToast}
      />

      {/* 05 & 06 - Always Growing (Currently Learning) & Sound/Focus (Music & Rhythm) */}
      <LearningAndMusicSection
        currentTheme={currentTheme}
        isPlayingMusic={isPlayingMusic}
        setIsPlayingMusic={setIsPlayingMusic}
        onShowToast={handleShowToast}
      />

      {/* 07 - Deep in the Rabbit Hole: AI Explorer */}
      <AIExplorerSection
        currentTheme={currentTheme}
      />

      {/* 08 - A Gift from Daksh: The Vault & Prompt Blueprints */}
      <VaultSection
        currentTheme={currentTheme}
        onShowToast={handleShowToast}
      />

      {/* 09 - Let's Connect: Say Hello */}
      <ContactSection
        currentTheme={currentTheme}
        onShowToast={handleShowToast}
      />

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onShowToast={handleShowToast}
      />

      {/* System Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
