import React from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { X, Download, Printer, Copy, FileText, Check, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';

interface ResumeModalProps {
  accent: AccentColor;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ accent, onClose, onShowToast }) => {
  const currentAccent = ACCENT_CONFIGS[accent];

  const handlePrint = () => {
    window.print();
  };

  const handleCopyResumeText = () => {
    const text = `
DAKSH MATHUR
Full-Stack Software Engineer & Interactive Gaming Tech Developer
Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}

SUMMARY:
${PERSONAL_INFO.shortBio}

KEY SKILLS:
- Languages: TypeScript, JavaScript, C++, Python, HTML5/CSS3, SQL
- Frontend: React 19, Next.js, Tailwind CSS, Motion, WebGL / Canvas 2D Engine
- Backend: Node.js, Express, REST APIs, PostgreSQL, MongoDB, WebSockets
- Tools: Git, Docker, Vite, Linux CLI, Figma, Vercel

EXPERIENCE & PROJECTS:
${EXPERIENCES.map((e) => `- ${e.role} @ ${e.company} (${e.period})\n  ${e.description}`).join('\n\n')}

FEATURED PROJECTS:
${PROJECTS.map((p) => `- ${p.title}: ${p.description}\n  Stack: ${p.techStack.join(', ')}`).join('\n\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    onShowToast('Resume plain text copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md animate-fade-in print:p-0 print:static print:bg-white">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full p-6 sm:p-10 space-y-8 shadow-2xl relative max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800 print:max-h-none print:border-none print:bg-white print:text-black">
        {/* Top Control Bar (Hidden when printing) */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className={`w-5 h-5 ${currentAccent.text}`} />
            <span className="text-sm font-mono font-bold text-white">
              Daksh Mathur — Interactive Resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyResumeText}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors"
              title="Copy Resume Plaintext"
            >
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Copy Text</span>
            </button>
            <button
              onClick={handlePrint}
              className={`p-2 rounded-xl text-xs font-mono font-bold text-zinc-950 flex items-center gap-1.5 transition-all ${currentAccent.bg} hover:brightness-110`}
              title="Print / Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
              title="Close Resume View"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Printable Layout Body */}
        <div className="space-y-8 font-sans print:text-black text-zinc-200">
          {/* Header */}
          <div className="border-b border-zinc-800 print:border-black pb-6 space-y-2">
            <h1 className="text-3xl font-extrabold text-white print:text-black tracking-tight">
              Daksh Mathur
            </h1>
            <p className="text-sm font-mono text-zinc-400 print:text-gray-700">
              Full-Stack Software Engineer & Interactive Tech Developer
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 print:text-gray-800 pt-1">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {PERSONAL_INFO.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5" />
                github.com/dakshmathur
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5" />
                linkedin.com/in/dakshmathur
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase text-zinc-400 print:text-black font-bold tracking-wider border-b border-zinc-800/60 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 print:text-gray-900 leading-relaxed font-normal">
              {PERSONAL_INFO.aboutStory}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase text-zinc-400 print:text-black font-bold tracking-wider border-b border-zinc-800/60 pb-1">
              Core Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-zinc-300 print:text-gray-900">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.category} className="p-2.5 rounded-lg bg-zinc-950 print:bg-gray-100 border border-zinc-800 print:border-gray-300">
                  <span className="font-bold text-white print:text-black block mb-1">{cat.category}:</span>
                  <span className="text-zinc-400 print:text-gray-800 text-[11px]">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase text-zinc-400 print:text-black font-bold tracking-wider border-b border-zinc-800/60 pb-1">
              Experience & Milestones
            </h2>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-white print:text-black">
                    <span>{exp.role} — {exp.company}</span>
                    <span className="text-zinc-400 print:text-gray-700">{exp.period}</span>
                  </div>
                  <p className="text-xs text-zinc-300 print:text-gray-800">{exp.description}</p>
                  <ul className="list-disc list-inside text-[11px] text-zinc-400 print:text-gray-700 space-y-0.5 pl-1">
                    {exp.achievements.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase text-zinc-400 print:text-black font-bold tracking-wider border-b border-zinc-800/60 pb-1">
              Key Projects & Open Source
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-3 rounded-lg bg-zinc-950 print:bg-gray-100 border border-zinc-800 print:border-gray-300 space-y-1">
                  <div className="font-bold text-white print:text-black font-mono">{proj.title}</div>
                  <div className="text-[11px] text-zinc-400 print:text-gray-800">{proj.description}</div>
                  <div className="text-[10px] font-mono text-cyan-400 print:text-blue-800">
                    Stack: {proj.techStack.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
