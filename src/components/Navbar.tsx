import React, { useState } from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { Menu, X, FileText, Sparkles, Terminal, Code2, User, Send, Gamepad2 } from 'lucide-react';

interface NavbarProps {
  accent: AccentColor;
  setAccent: (accent: AccentColor) => void;
  onOpenResume: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  accent,
  setAccent,
  onOpenResume,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAccentPicker, setShowAccentPicker] = useState(false);

  const currentAccentConfig = ACCENT_CONFIGS[accent];

  const navLinks = [
    { name: 'About', href: '#about', icon: User },
    { name: 'Projects', href: '#projects', icon: Code2 },
    { name: 'Interactive Demo', href: '#demo-game', icon: Gamepad2 },
    { name: 'Skills & Bio', href: '#skills', icon: Terminal },
    { name: 'Contact', href: '#contact', icon: Send },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-zinc-950/85 border-b border-zinc-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo / Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-lg bg-zinc-900 border border-zinc-700/80 text-zinc-100 group-hover:border-zinc-500 transition-all duration-300 ${currentAccentConfig.glow}`}>
            DM
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors flex items-center gap-2">
              Daksh Mathur
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Available for opportunities" />
            </span>
            <span className="text-[11px] font-mono text-zinc-400">
              Full-Stack & Gaming Tech
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-900/60 p-1 rounded-full border border-zinc-800/80">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.name.toLowerCase().replace(/\s+/g, '');
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? `bg-zinc-800 text-white shadow-sm border border-zinc-700 ${currentAccentConfig.text}`
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Accent Selector & Resume Button */}
        <div className="flex items-center gap-2.5">
          {/* Accent Color Indicator & Selector */}
          <div className="relative">
            <button
              onClick={() => setShowAccentPicker(!showAccentPicker)}
              title="Change Accent Theme Color"
              className="px-2.5 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-mono flex items-center gap-2 transition-all"
            >
              <div
                className="w-3 h-3 rounded-full shadow-sm"
                style={{ backgroundColor: currentAccentConfig.hex }}
              />
              <span className="hidden sm:inline font-medium text-[11px]">
                {currentAccentConfig.name}
              </span>
              <Sparkles className={`w-3 h-3 ${currentAccentConfig.text}`} />
            </button>

            {/* Accent Picker Dropdown */}
            {showAccentPicker && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-zinc-900 border border-zinc-800 shadow-2xl p-2 z-50 space-y-1">
                <div className="text-[10px] uppercase tracking-wider font-mono text-zinc-500 px-2 py-1">
                  Select Theme Accent
                </div>
                {(Object.keys(ACCENT_CONFIGS) as AccentColor[]).map((key) => {
                  const cfg = ACCENT_CONFIGS[key];
                  const isSelected = accent === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setAccent(key);
                        setShowAccentPicker(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isSelected
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: cfg.hex }}
                        />
                        <span>{cfg.name}</span>
                      </div>
                      {isSelected && <span className="text-[10px] text-zinc-400">Active</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Resume Modal Trigger */}
          <button
            onClick={onOpenResume}
            className={`hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-zinc-950 transition-all shadow-md hover:brightness-110 ${currentAccentConfig.bg}`}
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950/95 border-b border-zinc-800 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-all"
              >
                <Icon className={`w-4 h-4 ${currentAccentConfig.text}`} />
                {link.name}
              </a>
            );
          })}
          <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
            <button
              onClick={() => {
                onOpenResume();
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-950 ${currentAccentConfig.bg}`}
            >
              <FileText className="w-4 h-4" />
              View & Download Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
