import React, { useState } from 'react';
import { Project, AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { PROJECTS } from '../data/portfolioData';
import {
  Code2,
  ExternalLink,
  Github,
  Star,
  Gamepad2,
  Terminal,
  Activity,
  Sparkles,
  Music,
  Palette,
  X,
  Layers,
  CheckCircle2,
  Filter,
} from 'lucide-react';

interface ProjectsSectionProps {
  accent: AccentColor;
  onSelectProjectForDemo?: (projectId: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  accent,
  onSelectProjectForDemo,
}) => {
  const currentAccent = ACCENT_CONFIGS[accent];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [likedProjects, setLikedProjects] = useState<Record<string, number>>({});

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Engineering' },
    { id: 'gaming', label: 'Gaming & Interactive' },
    { id: 'tools', label: 'Developer Tools' },
    { id: 'ai', label: 'AI & Systems' },
  ];

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const getProjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Gamepad2':
        return <Gamepad2 className={`w-5 h-5 ${currentAccent.text}`} />;
      case 'Activity':
        return <Activity className={`w-5 h-5 ${currentAccent.text}`} />;
      case 'Terminal':
        return <Terminal className={`w-5 h-5 ${currentAccent.text}`} />;
      case 'Music':
        return <Music className={`w-5 h-5 ${currentAccent.text}`} />;
      case 'Sparkles':
        return <Sparkles className={`w-5 h-5 ${currentAccent.text}`} />;
      case 'Palette':
        return <Palette className={`w-5 h-5 ${currentAccent.text}`} />;
      default:
        return <Code2 className={`w-5 h-5 ${currentAccent.text}`} />;
    }
  };

  const handleStarClick = (e: React.MouseEvent, pId: string) => {
    e.stopPropagation();
    setLikedProjects((prev) => ({
      ...prev,
      [pId]: (prev[pId] || 0) + 1,
    }));
  };

  return (
    <section id="projects" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
              <Code2 className={`w-3.5 h-3.5 ${currentAccent.text}`} />
              <span>02 // FEATURED PROJECTS & PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Software Solutions & Interactive Tech
            </h2>
            <p className="text-zinc-400 max-w-2xl text-base">
              A curated selection of web engineering products, interactive game engines, and developer utilities built by Daksh Mathur.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                  activeCategory === cat.id
                    ? `bg-zinc-800 text-white font-semibold border border-zinc-700 ${currentAccent.text}`
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const stars = project.starsCount + (likedProjects[project.id] || 0);
            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`group relative rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden cursor-pointer shadow-xl ${currentAccent.glow}`}
              >
                {/* Visual Header / Banner Art */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.imageBgGradient} p-5 flex flex-col justify-between relative overflow-hidden`}>
                  {/* Subtle Grid Overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-md bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[10px] font-mono text-zinc-300 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <button
                      onClick={(e) => handleStarClick(e, project.id)}
                      className="px-2 py-1 rounded-md bg-zinc-950/80 hover:bg-zinc-900 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-amber-300 flex items-center gap-1 transition-colors"
                      title="Star project"
                    >
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{stars}</span>
                    </button>
                  </div>

                  {/* Project Title & Icon Preview */}
                  <div className="z-10 space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-zinc-950/90 border border-zinc-800">
                        {getProjectIcon(project.iconName)}
                      </div>
                      <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-xs font-mono text-zinc-300 line-clamp-1">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3 font-normal">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links Row */}
                  <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                    <span className={`flex items-center gap-1 font-semibold ${currentAccent.text}`}>
                      View Details & Architecture →
                    </span>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.demoUrl}
                        onClick={() => {
                          if (project.demoUrl.startsWith('#') && onSelectProjectForDemo) {
                            onSelectProjectForDemo(project.id);
                          }
                        }}
                        className={`p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white transition-colors ${currentAccent.text}`}
                        title="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800 text-xs font-mono text-zinc-300">
                  {selectedProject.category.toUpperCase()} PROJECT
                </div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  {getProjectIcon(selectedProject.iconName)}
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-mono text-zinc-400">
                  {selectedProject.tagline}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-mono uppercase text-zinc-500 tracking-wider">
                  Overview & Problem Solved
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Architecture Highlights */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-zinc-500 tracking-wider flex items-center gap-1.5">
                  <Layers className={`w-4 h-4 ${currentAccent.text}`} />
                  Architecture Highlights
                </h4>
                <div className="space-y-2">
                  {selectedProject.architectureHighlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-start gap-3 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${currentAccent.text}`} />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-zinc-500 tracking-wider">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white flex items-center gap-2 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Source Code
                </a>

                <a
                  href={selectedProject.demoUrl}
                  onClick={() => {
                    setSelectedProject(null);
                    if (selectedProject.demoUrl.startsWith('#') && onSelectProjectForDemo) {
                      onSelectProjectForDemo(selectedProject.id);
                    }
                  }}
                  className={`px-5 py-2 rounded-xl text-xs font-bold text-zinc-950 flex items-center gap-2 transition-all ${currentAccent.bg} hover:brightness-110`}
                >
                  <ExternalLink className="w-4 h-4" />
                  Launch Interactive Demo
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
