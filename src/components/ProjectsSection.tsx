import React, { useState } from 'react';
import { ExternalLink, Sparkles, X, Search, Filter, Code, Eye } from 'lucide-react';
import { PROJECTS } from '../data/dakshData';
import { ProjectItem, ThemeAccentKey } from '../types';
import { THEME_ACCENTS } from '../utils/themeUtils';

interface ProjectsSectionProps {
  currentTheme: ThemeAccentKey;
  onShowToast: (msg: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  currentTheme,
  onShowToast,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeTheme = THEME_ACCENTS[currentTheme];

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenProject = (project: ProjectItem) => {
    setSelectedProject(project);
    onShowToast(`Inspecting project: ${project.title}`);
  };

  return (
    <section id="projects" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-10">
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>03 — THINGS I'VE BUILT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            my <span className="text-amber-500">projects.</span>
          </h2>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg border transition-all ${
                activeCategory === 'all'
                  ? 'bg-zinc-800 border-zinc-700 text-white font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All ({PROJECTS.length})
            </button>
            <button
              onClick={() => setActiveCategory('web')}
              className={`px-3.5 py-1.5 rounded-lg border transition-all ${
                activeCategory === 'web'
                  ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Web & Portals
            </button>
            <button
              onClick={() => setActiveCategory('brand')}
              className={`px-3.5 py-1.5 rounded-lg border transition-all ${
                activeCategory === 'brand'
                  ? 'bg-amber-950/60 border-amber-500/50 text-amber-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Brands & Creative
            </button>
            <button
              onClick={() => setActiveCategory('utility')}
              className={`px-3.5 py-1.5 rounded-lg border transition-all ${
                activeCategory === 'utility'
                  ? 'bg-purple-950/60 border-purple-500/50 text-purple-300 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Utilities & AI
            </button>
          </div>

          {/* Search Box */}
          <div className="relative max-w-xs w-full">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-12 text-zinc-500 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 11 projects or stack..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 focus:border-zinc-700 text-xs font-mono text-zinc-200 placeholder-zinc-500 outline-none"
            />
          </div>
        </div>

        {/* 11 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.number}
              className={`p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:bg-zinc-900/50 transition-all flex flex-col justify-between group cursor-pointer shadow-lg ${
                project.colorBorder || 'hover:border-zinc-700'
              }`}
              onClick={() => handleOpenProject(project)}
            >
              <div className="space-y-4">
                {/* Number & Category */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-500 font-bold tracking-wider">
                    {project.number}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-zinc-950/80 border border-zinc-800/80 text-[10px] font-mono text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Project Action */}
              <div className="pt-5 border-t border-zinc-900/80 mt-4 flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                <span className="tracking-wider uppercase font-semibold text-[11px]">
                  VIEW PROJECT SPECS
                </span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-7 space-y-6 shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-3">
              <div className="text-xs font-mono text-amber-400 font-bold flex items-center gap-2">
                <span>PROJECT // {selectedProject.number}</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400 uppercase">{selectedProject.category}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="space-y-2">
              <div className="text-xs font-mono text-zinc-500 uppercase">// Technology Architecture</div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-2 font-mono text-xs text-zinc-400">
              <div className="text-zinc-500">// Specifications & Scope</div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Responsive, clean visual identity, high performance</span>
              </div>
              <div className="text-zinc-500 pt-1">// Built by Daksh Mathur (Builder & Developer)</div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onShowToast(`${selectedProject.title} preview session ready`);
                  setSelectedProject(null);
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono text-xs font-bold transition-all inline-flex items-center gap-1.5"
              >
                <span>Launch Workspace</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
