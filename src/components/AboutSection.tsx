import React, { useState } from 'react';
import { Copy, Check, Terminal, Sparkles, User, Mail, Calendar, Compass, Activity } from 'lucide-react';
import { PERSONAL_INFO, CORE_STRENGTHS } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';

interface AboutSectionProps {
  currentTheme: ThemeAccentKey;
  onShowToast: (msg: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  currentTheme,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);
  const activeTheme = THEME_ACCENTS[currentTheme];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    onShowToast(`Copied ${PERSONAL_INFO.email} to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="who-am-i" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>01 — WHO AM I</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            the basics,
            <br />
            <span className="text-yellow-400">no fluff.</span>
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Key Stats Card */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-sm space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-zinc-800 text-zinc-300">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-mono text-sm font-bold text-white">daksh_specs.json</h3>
                  <p className="font-mono text-[10px] text-zinc-500">Core Identity</p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 font-mono text-[11px]">
                ONLINE
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              {/* Name */}
              <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                <span className="text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  NAME
                </span>
                <span className="text-zinc-100 font-semibold">{PERSONAL_INFO.name}</span>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3 gap-2">
                <span className="text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  EMAIL
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors text-right truncate group"
                  title="Click to copy email"
                >
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 flex-shrink-0" />
                  )}
                </button>
              </div>

              {/* Date of Birth */}
              <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                <span className="text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  BORN
                </span>
                <span className="text-amber-300 font-semibold">{PERSONAL_INFO.born}</span>
              </div>

              {/* Focus */}
              <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                <span className="text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  FOCUS
                </span>
                <span className="text-zinc-200">{PERSONAL_INFO.focus}</span>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                <span className="text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  STATUS
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{PERSONAL_INFO.status}</span>
                </span>
              </div>

              {/* Quick Info */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-zinc-600">// QUICK_INFO</span>
                <span className="text-zinc-400 uppercase tracking-wider">{PERSONAL_INFO.quickInfo}</span>
              </div>
            </div>

            {/* Bio summary note */}
            <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/60 font-mono text-[11px] text-zinc-400 leading-relaxed">
              {PERSONAL_INFO.bio}
            </div>
          </div>

          {/* Right Column: Core Strengths (.txt terminal card) */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-sm space-y-4 shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400 font-semibold">// core_strengths.txt</span>
              </div>
              <span className="text-zinc-500">4 items loaded</span>
            </div>

            {/* List of items */}
            <div className="space-y-3 pt-1">
              {CORE_STRENGTHS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all text-xs group"
                >
                  <div className="font-semibold text-zinc-100 flex items-center gap-2 mb-1 group-hover:text-white">
                    <span className="text-base leading-none">{item.icon}</span>
                    <span className="font-bold">{item.title}:</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed pl-6 group-hover:text-zinc-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>// continuous feedback loops</span>
              <span className="text-zinc-400">Rapid Adaptation Protocol</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
