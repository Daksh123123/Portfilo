import React, { useState } from 'react';
import {
  Menu,
  X,
  Volume2,
  VolumeX,
  FileText,
  Mail,
  Palette,
  Terminal,
  ChevronDown,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';
import { lofiPlayer } from '../utils/audioSynth';

interface NavbarProps {
  currentTheme: ThemeAccentKey;
  setCurrentTheme: (theme: ThemeAccentKey) => void;
  isPlayingMusic: boolean;
  setIsPlayingMusic: (val: boolean) => void;
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTheme,
  setCurrentTheme,
  isPlayingMusic,
  setIsPlayingMusic,
  onOpenResume,
  onShowToast,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const activeTheme = THEME_ACCENTS[currentTheme];

  const handleToggleMusic = () => {
    const isNowPlaying = lofiPlayer.toggle();
    setIsPlayingMusic(isNowPlaying);
    onShowToast(isNowPlaying ? '🎵 Playing ambient lofi synthesis' : '🔇 Audio paused');
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand Identity & Menu */}
        <div className="flex items-center gap-4">
          <button
            id="navbar-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono font-black text-sm text-zinc-100 group-hover:border-zinc-700 transition-all shadow-inner">
              <span className={activeTheme.text}>D</span>
              <span>M</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm text-white tracking-tight">
                  daksh.
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <span className="text-[10px] font-mono text-zinc-500 hidden sm:block">
                BUILDER & DEV
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-mono text-zinc-400 ml-4">
            <button
              onClick={() => scrollTo('who-am-i')}
              className="hover:text-zinc-200 transition-colors"
            >
              // 01 about
            </button>
            <button
              onClick={() => scrollTo('tech-stack')}
              className="hover:text-zinc-200 transition-colors"
            >
              // 02 stack
            </button>
            <button
              onClick={() => scrollTo('projects')}
              className="hover:text-zinc-200 transition-colors"
            >
              // 03 projects
            </button>
            <button
              onClick={() => scrollTo('robotics')}
              className="hover:text-zinc-200 transition-colors"
            >
              // 04 robotics
            </button>
            <button
              onClick={() => scrollTo('vault')}
              className="hover:text-zinc-200 transition-colors"
            >
              // 08 vault
            </button>
          </nav>
        </div>

        {/* Right Action Bar: Theme Switcher + Music + Resume + Say Hello */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Palette Switcher */}
          <div className="relative">
            <button
              id="theme-switcher-btn"
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 transition-colors"
              title="Change Accent Theme"
            >
              <Palette className={`w-3.5 h-3.5 ${activeTheme.text}`} />
              <span className="hidden sm:inline text-[11px] capitalize">{activeTheme.name.split(' ')[0]}</span>
              <ChevronDown className="w-3 h-3 text-zinc-500" />
            </button>

            {themeDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl bg-zinc-900 border border-zinc-800 p-2 shadow-2xl z-50 space-y-1 font-mono text-xs">
                <div className="text-[10px] text-zinc-500 uppercase px-2 py-1 tracking-wider">
                  Select Theme Accent
                </div>
                {(Object.keys(THEME_ACCENTS) as ThemeAccentKey[]).map((themeKey) => {
                  const item = THEME_ACCENTS[themeKey];
                  const isSelected = currentTheme === themeKey;
                  return (
                    <button
                      key={themeKey}
                      onClick={() => {
                        setCurrentTheme(themeKey);
                        setThemeDropdownOpen(false);
                        onShowToast(`Switched theme to ${item.name}`);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors text-left ${
                        isSelected
                          ? 'bg-zinc-800 text-white font-bold'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: item.accentHex }}
                        />
                        <span>{item.name}</span>
                      </div>
                      {isSelected && <span className="text-[10px] text-zinc-400">✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Music Lofi Toggle */}
          <button
            id="navbar-music-toggle"
            onClick={handleToggleMusic}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
              isPlayingMusic
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : 'bg-zinc-900/90 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
            title="Toggle Ambient Lofi Music"
          >
            {isPlayingMusic ? (
              <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
            )}
            <span className="hidden sm:inline">MUSIC</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isPlayingMusic ? 'bg-emerald-400 animate-ping' : 'bg-zinc-600'
              }`}
            />
          </button>

          {/* Resume Modal Trigger */}
          <button
            id="navbar-resume-btn"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-zinc-400" />
            <span>RESUME</span>
          </button>

          {/* SAY HELLO Contact Button */}
          <button
            id="navbar-say-hello-btn"
            onClick={() => scrollTo('contact')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r ${activeTheme.primary} text-zinc-950 font-mono text-xs font-bold tracking-wider shadow-lg shadow-black/40 hover:opacity-95 transition-all active:scale-95 uppercase`}
          >
            <span>SAY HELLO</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950/95 border-b border-zinc-800 px-4 py-4 space-y-2 font-mono text-xs text-zinc-300">
          <button
            onClick={() => scrollTo('who-am-i')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            01 // WHO AM I
          </button>
          <button
            onClick={() => scrollTo('tech-stack')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            02 // TECH I'VE TOUCHED
          </button>
          <button
            onClick={() => scrollTo('projects')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            03 // PROJECTS
          </button>
          <button
            onClick={() => scrollTo('robotics')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            04 // HARDWARE & ROBOTICS
          </button>
          <button
            onClick={() => scrollTo('learning')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            05 // CURRENTLY LEARNING
          </button>
          <button
            onClick={() => scrollTo('music')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            06 // MUSIC & RHYTHM
          </button>
          <button
            onClick={() => scrollTo('ai-explorer')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            07 // AI EXPLORER
          </button>
          <button
            onClick={() => scrollTo('vault')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800"
          >
            08 // THE VAULT
          </button>
          <button
            onClick={() => {
              onOpenResume();
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-cyan-400"
          >
            📄 VIEW RESUME MODAL
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="block w-full text-left px-3 py-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-yellow-400"
          >
            09 // SAY HELLO
          </button>
        </div>
      )}
    </header>
  );
};
