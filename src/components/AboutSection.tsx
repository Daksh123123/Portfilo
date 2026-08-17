import React, { useState } from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { PERSONAL_INFO, TERMINAL_COMMANDS } from '../data/portfolioData';
import { Code2, Gamepad2, Cpu, Terminal as TerminalIcon, Sparkles, Check, Send, User } from 'lucide-react';

interface AboutSectionProps {
  accent: AccentColor;
  onCopyEmail: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ accent, onCopyEmail }) => {
  const currentAccent = ACCENT_CONFIGS[accent];

  // Interactive Terminal State
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<
    { command: string; output: string | string[] }[]
  >([
    {
      command: 'welcome',
      output: [
        'Daksh Mathur Interactive Terminal v1.0.0',
        'Type "help" to list available commands or click the shortcut chips below.',
      ],
    },
  ]);

  const handleRunCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    }

    const found = TERMINAL_COMMANDS.find((c) => c.command.toLowerCase() === trimmed);
    const output = found
      ? found.output
      : `Command not found: "${trimmed}". Type "help" for a list of commands.`;

    setTerminalLogs((prev) => [...prev, { command: trimmed, output }]);
    setTerminalInput('');
  };

  const focusIconsMap: Record<string, React.ReactNode> = {
    Code2: <Code2 className={`w-5 h-5 ${currentAccent.text}`} />,
    Gamepad2: <Gamepad2 className={`w-5 h-5 ${currentAccent.text}`} />,
    Cpu: <Cpu className={`w-5 h-5 ${currentAccent.text}`} />,
  };

  return (
    <section id="about" className="py-20 bg-zinc-950 border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
            <User className={`w-3.5 h-3.5 ${currentAccent.text}`} />
            <span>01 // ABOUT DAKSH MATHUR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Driven by Technical Curiosity & High-FPS Engineering
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base">
            Exploring the fusion of full-stack web software, real-time graphics rendering, and developer tooling.
          </p>
        </div>

        {/* Top Grid: Bio Story + Core Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Biography Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className={`w-5 h-5 ${currentAccent.text}`} />
                Background & Engineering Philosophy
              </h3>
              <div className="text-zinc-300 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line font-normal">
                {PERSONAL_INFO.aboutStory}
              </div>

              {/* Quick Stat Highlights */}
              <div className="pt-4 border-t border-zinc-800 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono">
                <div>
                  <div className="text-xs text-zinc-500 uppercase">Primary Stack</div>
                  <div className="text-sm font-semibold text-zinc-200">React & TypeScript</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 uppercase">Backend API</div>
                  <div className="text-sm font-semibold text-zinc-200">Node.js & Express</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 uppercase">Special Interest</div>
                  <div className="text-sm font-semibold text-zinc-200">WebGL & Canvas Game Dev</div>
                </div>
              </div>
            </div>

            {/* Core Focus Area Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PERSONAL_INFO.focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-all space-y-2 group"
                >
                  <div className="p-2 w-fit rounded-lg bg-zinc-800 border border-zinc-700">
                    {focusIconsMap[area.icon] || <Code2 className="w-5 h-5" />}
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-zinc-100">
                    {area.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Terminal / CLI Widget Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden ${currentAccent.glow}`}>
              {/* Terminal Title Bar */}
              <div className="bg-zinc-900 px-4 py-3 flex items-center justify-between border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <TerminalIcon className={`w-4 h-4 ${currentAccent.text}`} />
                  <span className="text-xs font-mono font-bold text-zinc-300">
                    daksh-cli ~ terminal
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-zinc-500">interactive</span>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              {/* Terminal Logs View */}
              <div className="p-4 h-72 overflow-y-auto font-mono text-xs text-zinc-300 space-y-3 bg-zinc-950/90 scrollbar-thin scrollbar-thumb-zinc-800">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="space-y-1">
                    {log.command !== 'welcome' && (
                      <div className="flex items-center gap-2 text-zinc-400">
                        <span className={currentAccent.text}>guest@daksh-mathur:~$</span>
                        <span className="text-white font-semibold">{log.command}</span>
                      </div>
                    )}
                    {Array.isArray(log.output) ? (
                      log.output.map((line, lIdx) => (
                        <div key={lIdx} className="text-zinc-300 pl-2 border-l border-zinc-800/80">
                          {line}
                        </div>
                      ))
                    ) : (
                      <div className="text-zinc-300 pl-2 border-l border-zinc-800/80">
                        {log.output}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Command Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRunCommand(terminalInput);
                }}
                className="p-3 bg-zinc-900 border-t border-zinc-800 flex items-center gap-2"
              >
                <span className={`text-xs font-mono ${currentAccent.text}`}>$</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="Type command ('help', 'skills', 'about')..."
                  className="w-full bg-transparent text-xs font-mono text-white focus:outline-none placeholder-zinc-500"
                />
                <button
                  type="submit"
                  className={`p-1.5 rounded-lg text-zinc-950 font-bold text-xs ${currentAccent.bg} hover:brightness-110`}
                  title="Run Command"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Command Shortcuts Bar */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                Click shortcut commands:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['help', 'about', 'skills', 'projects', 'contact', 'sudo hire', 'clear'].map(
                  (cmd) => (
                    <button
                      key={cmd}
                      onClick={() => handleRunCommand(cmd)}
                      className="px-2.5 py-1 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 transition-colors"
                    >
                      {cmd}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
