import React, { useState } from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { SKILL_CATEGORIES, EXPERIENCES } from '../data/portfolioData';
import {
  Code,
  Layout,
  Server,
  Gamepad2,
  Wrench,
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
} from 'lucide-react';

interface SkillsExperienceProps {
  accent: AccentColor;
}

export const SkillsExperience: React.FC<SkillsExperienceProps> = ({ accent }) => {
  const currentAccent = ACCENT_CONFIGS[accent];
  const [expFilter, setExpFilter] = useState<string>('All');

  const categoryIconsMap: Record<string, React.ReactNode> = {
    Code: <Code className={`w-5 h-5 ${currentAccent.text}`} />,
    Layout: <Layout className={`w-5 h-5 ${currentAccent.text}`} />,
    Server: <Server className={`w-5 h-5 ${currentAccent.text}`} />,
    Gamepad2: <Gamepad2 className={`w-5 h-5 ${currentAccent.text}`} />,
    Wrench: <Wrench className={`w-5 h-5 ${currentAccent.text}`} />,
  };

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (expFilter === 'All') return true;
    return exp.type === expFilter;
  });

  return (
    <section id="skills" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
            <Wrench className={`w-3.5 h-3.5 ${currentAccent.text}`} />
            <span>04 // SKILLS & EXPERIENCE TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Proficiency & Career Roadmap
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base">
            Comprehensive breakdown of Daksh Mathur's engineering skill stack, languages, tools, and milestone experience.
          </p>
        </div>

        {/* Skills Categorized Grid */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Categorized Skill Matrix</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.category}
                className={`p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700/80 transition-all space-y-5 shadow-xl ${currentAccent.glow}`}
              >
                <div className="flex items-center gap-3 border-b border-zinc-800/80 pb-3">
                  <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700">
                    {categoryIconsMap[cat.icon] || <Code className="w-5 h-5" />}
                  </div>
                  <h4 className="text-base font-bold text-white">{cat.category}</h4>
                </div>

                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span
                          className={`font-semibold flex items-center gap-1.5 ${
                            skill.highlight ? 'text-white' : 'text-zinc-300'
                          }`}
                        >
                          {skill.name}
                          {skill.highlight && (
                            <span className={`w-1.5 h-1.5 rounded-full ${currentAccent.bg}`} />
                          )}
                        </span>
                        <span className="text-zinc-500">{skill.level}%</span>
                      </div>

                      {/* Skill Bar */}
                      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            skill.highlight ? currentAccent.bg : 'bg-zinc-600'
                          }`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline & Milestone Experience Section */}
        <div className="space-y-8 pt-8 border-t border-zinc-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Briefcase className={`w-5 h-5 ${currentAccent.text}`} />
              Experience & Education Milestone Roadmap
            </h3>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800 text-xs font-mono">
              {['All', 'Work', 'Education', 'Project'].map((type) => (
                <button
                  key={type}
                  onClick={() => setExpFilter(type)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    expFilter === type
                      ? `bg-zinc-800 text-white font-semibold ${currentAccent.text} border border-zinc-700`
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline List */}
          <div className="relative border-l-2 border-zinc-800 ml-4 sm:ml-6 space-y-10 pl-6 sm:pl-8">
            {filteredExperiences.map((exp) => (
              <div key={exp.id} className="relative group">
                {/* Timeline Node Dot */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-zinc-700 group-hover:border-zinc-400 transition-colors ${
                    exp.type === 'Work' ? currentAccent.text : ''
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full m-0.5 ${currentAccent.bg}`} />
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                    <div>
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        {exp.role}
                      </h4>
                      <div className="text-xs font-mono text-zinc-400 mt-0.5 flex items-center gap-2">
                        <span className="text-white font-semibold">{exp.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-zinc-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-300 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-zinc-500" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    {exp.description}
                  </p>

                  {/* Bullet Achievements */}
                  <div className="space-y-2">
                    {exp.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start gap-2 text-xs text-zinc-400 leading-normal"
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${currentAccent.text}`} />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Skills Used Badges */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {exp.skillsUsed.map((sk) => (
                      <span
                        key={sk}
                        className="px-2.5 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
