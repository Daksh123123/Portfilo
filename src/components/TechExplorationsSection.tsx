import React, { useState } from 'react';
import { Layers, Terminal, Cpu, Bot, CheckCircle2, Sparkles, Filter } from 'lucide-react';
import { TECH_CATEGORIES } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';

interface TechExplorationsSectionProps {
  currentTheme: ThemeAccentKey;
}

export const TechExplorationsSection: React.FC<TechExplorationsSectionProps> = ({
  currentTheme,
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const activeTheme = THEME_ACCENTS[currentTheme];

  const getCategoryIcon = (type: string) => {
    switch (type) {
      case 'frontend':
        return <Layers className="w-4 h-4 text-purple-400" />;
      case 'systems':
        return <Terminal className="w-4 h-4 text-emerald-400" />;
      case 'ai':
        return <Bot className="w-4 h-4 text-cyan-400" />;
      case 'hardware':
        return <Cpu className="w-4 h-4 text-orange-400" />;
      default:
        return <Layers className="w-4 h-4 text-zinc-400" />;
    }
  };

  const filteredCategories =
    activeCategoryFilter === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.iconType === activeCategoryFilter);

  return (
    <section id="tech-stack" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>02 — TECH I'VE TOUCHED</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              my stack &
              <br />
              <span className="text-pink-500">explorations.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                activeCategoryFilter === 'all'
                  ? 'bg-zinc-800 border-zinc-700 text-white font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All (4 Modules)
            </button>
            <button
              onClick={() => setActiveCategoryFilter('frontend')}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                activeCategoryFilter === 'frontend'
                  ? 'bg-purple-950/60 border-purple-500/50 text-purple-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Frontend
            </button>
            <button
              onClick={() => setActiveCategoryFilter('systems')}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                activeCategoryFilter === 'systems'
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Systems
            </button>
            <button
              onClick={() => setActiveCategoryFilter('ai')}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                activeCategoryFilter === 'ai'
                  ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              AI & Models
            </button>
            <button
              onClick={() => setActiveCategoryFilter('hardware')}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                activeCategoryFilter === 'hardware'
                  ? 'bg-orange-950/60 border-orange-500/50 text-orange-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Hardware
            </button>
          </div>
        </div>

        {/* 4 Category Cards Stack */}
        <div className="space-y-6">
          {filteredCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/90 hover:bg-zinc-900/40 transition-all space-y-4 group shadow-lg"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-500 font-semibold tracking-wider">
                  // CATEGORY {cat.categoryNumber}
                </span>
                <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 group-hover:border-zinc-700 transition-colors">
                  {getCategoryIcon(cat.iconType)}
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-zinc-100">
                  {cat.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
                  {cat.description}
                </p>
              </div>

              {/* Badges / Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {cat.badges.map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 shadow-sm transition-all hover:text-white"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
