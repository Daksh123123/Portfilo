import React from 'react';
import { Bot, Sparkles, Cpu, Terminal, Layers, ArrowUpRight } from 'lucide-react';
import { AI_TOOLS, AI_PHILOSOPHY } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';

interface AIExplorerSectionProps {
  currentTheme: ThemeAccentKey;
}

export const AIExplorerSection: React.FC<AIExplorerSectionProps> = ({
  currentTheme,
}) => {
  const activeTheme = THEME_ACCENTS[currentTheme];

  return (
    <section id="ai-explorer" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>07 — DEEP IN THE RABBIT HOLE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            ai <span className="text-cyan-400">explorer.</span>
          </h2>
        </div>

        {/* 8 AI Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {AI_TOOLS.map((tool, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all flex flex-col justify-between group shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[10px] text-zinc-500 uppercase">{tool.subtitle}</span>
                  <Bot className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className={`text-lg font-bold ${tool.color || 'text-white'} tracking-tight`}>
                  {tool.name}
                </h3>
              </div>

              <div className="pt-4 mt-2 border-t border-zinc-900/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>{tool.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* AI Philosophy Banner Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-sm space-y-4 shadow-xl">
          <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{AI_PHILOSOPHY.eyebrow}</span>
          </div>
          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-mono">
            {AI_PHILOSOPHY.text}
          </p>
        </div>
      </div>
    </section>
  );
};
