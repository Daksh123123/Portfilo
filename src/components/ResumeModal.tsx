import React, { useState } from 'react';
import { X, Printer, Copy, Check, FileText, Download, Sparkles, Mail } from 'lucide-react';
import { PERSONAL_INFO, CORE_STRENGTHS, PROJECTS, ROBOTICS_PROJECTS, TECH_CATEGORIES } from '../data/dakshData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const markdownResume = `# DAKSH MATHUR
Builder, AI Systems & Full-Stack Developer
Email: ${PERSONAL_INFO.email}
Born: ${PERSONAL_INFO.born}
Focus: ${PERSONAL_INFO.focus}
Status: ${PERSONAL_INFO.status}

## SUMMARY
${PERSONAL_INFO.bio}

## CORE STRENGTHS
- AI Workflows: Building multi-agent automation and integrating LLM APIs into web apps.
- Full Stack Engineering: Responsive frontends, APIs, and micro-frontend architectures.
- Embedded & Hardware: Microcontrollers, ESP32 IoT integrations, and real-time sensors.
- Fast Adaptation: Continuous learning, rapid prototyping, and solving complex problems.

## TECHNICAL TOOLKIT
- Frontend: React, Next.js, Tailwind CSS, TypeScript, Vite, Vercel
- Systems: Python, Linux, VS Code, GitHub, Replit
- AI & LLMs: Claude AI, Google AI Studio, HuggingFace, Custom GPTs, Prompt Engineering
- Hardware: ESP32, Arduino C++, WebSockets, Robotic Servos

## PRODUCTION PROJECTS (11)
${PROJECTS.map((p) => `- ${p.title} (${p.category.toUpperCase()}): ${p.description} [${p.techStack.join(', ')}]`).join('\n')}

## HARDWARE & ROBOTICS
- 4DOF Robotic Arm Control: Controlled via WebSockets from a custom React dashboard to ESP32 servo drivers.
- Smart IoT Telemetry Hub: Real-time environmental sensor data aggregation pushing metrics via MQTT.
`;

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdownResume);
    setCopied(true);
    onShowToast('Copied Resume as Markdown to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden">
        {/* Header Action Bar */}
        <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white">
              DAKSH_MATHUR_RESUME.pdf (preview)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMarkdown}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy MD'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto font-mono text-xs text-zinc-300 print:text-black print:bg-white">
          {/* Header */}
          <div className="border-b border-zinc-800 pb-5 space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <div className="text-cyan-400 font-bold text-sm">{PERSONAL_INFO.role}</div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-zinc-400 pt-1 text-[11px]">
              <span>Email: {PERSONAL_INFO.email}</span>
              <span>Born: {PERSONAL_INFO.born}</span>
              <span>Status: {PERSONAL_INFO.status}</span>
            </div>
          </div>

          {/* Profile Overview */}
          <div className="space-y-2">
            <h2 className="text-amber-400 font-bold tracking-wider uppercase text-[11px]">
              // SUMMARY
            </h2>
            <p className="text-zinc-300 leading-relaxed">{PERSONAL_INFO.bio}</p>
          </div>

          {/* Core Strengths */}
          <div className="space-y-2">
            <h2 className="text-amber-400 font-bold tracking-wider uppercase text-[11px]">
              // CORE STRENGTHS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CORE_STRENGTHS.map((s, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/80">
                  <div className="font-bold text-white">
                    {s.icon} {s.title}
                  </div>
                  <div className="text-zinc-400 text-[10px]">{s.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Toolkit */}
          <div className="space-y-2">
            <h2 className="text-amber-400 font-bold tracking-wider uppercase text-[11px]">
              // TECHNICAL STACK
            </h2>
            <div className="space-y-1.5">
              {TECH_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="flex flex-wrap gap-1">
                  <span className="font-bold text-zinc-200">{cat.title}:</span>
                  <span className="text-zinc-400">{cat.badges.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div className="space-y-2">
            <h2 className="text-amber-400 font-bold tracking-wider uppercase text-[11px]">
              // PRODUCTION BUILDS (11 PROJECTS)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PROJECTS.map((p, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/80">
                  <div className="font-bold text-white flex items-center justify-between">
                    <span>
                      {p.number}. {p.title}
                    </span>
                    <span className="text-[10px] text-zinc-500 uppercase">{p.category}</span>
                  </div>
                  <div className="text-zinc-400 text-[10px] line-clamp-2 mt-0.5">
                    {p.description}
                  </div>
                  <div className="text-[9px] text-cyan-400 mt-1">{p.techStack.join(' • ')}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hardware & Robotics */}
          <div className="space-y-2">
            <h2 className="text-amber-400 font-bold tracking-wider uppercase text-[11px]">
              // EMBEDDED & ROBOTICS
            </h2>
            <div className="space-y-2">
              {ROBOTICS_PROJECTS.map((r, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/80">
                  <div className="font-bold text-rose-400">{r.title}</div>
                  <div className="text-zinc-400 text-[10px] mt-0.5">{r.description}</div>
                  <div className="text-[9px] text-zinc-500 mt-1">{r.tags.join(' | ')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span>Daksh Mathur • Verified Builder Profile</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-bold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
