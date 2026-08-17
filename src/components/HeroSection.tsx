import React, { useState } from 'react';
import {
  ArrowDown,
  Terminal as TerminalIcon,
  Play,
  Copy,
  Check,
  Sparkles,
  Cpu,
  Bot,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';
import { lofiPlayer } from '../utils/audioSynth';

interface HeroSectionProps {
  currentTheme: ThemeAccentKey;
  isPlayingMusic: boolean;
  setIsPlayingMusic: (val: boolean) => void;
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentTheme,
  isPlayingMusic,
  setIsPlayingMusic,
  onOpenResume,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'interactive' | 'stats'>('profile');
  const [commandInput, setCommandInput] = useState('');
  const [commandLogs, setCommandLogs] = useState<string[]>([
    '⚡ Initializing Daksh Mathur environment...',
    '✓ Loaded 11 projects & 4 tech modules.',
    '✓ ESP32 WebSocket bridge active.',
    'Type "help" or click presets to run commands.',
  ]);

  const activeTheme = THEME_ACCENTS[currentTheme];

  const handleRunCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLogs = [...commandLogs, `$ daksh.${trimmed || 'run()'}`];

    if (trimmed === 'help') {
      newLogs.push(
        'Available commands:',
        '  - daksh.getStack()      : List active frameworks & tools',
        '  - daksh.getProjects()   : List all 11 built projects',
        '  - daksh.playMusic()     : Toggle ambient lofi audio',
        '  - daksh.contact()       : Copy email address',
        '  - clear                 : Clear terminal output'
      );
    } else if (trimmed === 'getstack()' || trimmed === 'daksh.getstack()') {
      newLogs.push('→ React, Next.js, TypeScript, Tailwind, Python, Claude AI, ESP32 Robotics');
    } else if (trimmed === 'getprojects()' || trimmed === 'daksh.getprojects()') {
      newLogs.push('→ 11 Production Projects: Car Capital, Cafe Uno, KOA Kitchen, CraftX, BuildQuest...');
    } else if (trimmed === 'playmusic()' || trimmed === 'daksh.playmusic()') {
      const playing = lofiPlayer.toggle();
      setIsPlayingMusic(playing);
      newLogs.push(playing ? '→ 🎵 Ambient Lofi synthesizer started.' : '→ 🔇 Audio playback stopped.');
      onShowToast(playing ? '🎵 Playing ambient lofi synthesis' : '🔇 Audio paused');
    } else if (trimmed === 'contact()' || trimmed === 'daksh.contact()') {
      navigator.clipboard.writeText(PERSONAL_INFO.email);
      newLogs.push(`→ Email copied to clipboard: ${PERSONAL_INFO.email}`);
      onShowToast('Copied email to clipboard!');
    } else if (trimmed === 'clear') {
      setCommandLogs(['$ terminal cleared']);
      setCommandInput('');
      return;
    } else {
      newLogs.push(`→ Command not recognized: "${trimmed}". Type "help" for options.`);
    }

    setCommandLogs(newLogs.slice(-8));
    setCommandInput('');
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-zinc-950">
      {/* Background Graphic & Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle Cyber Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />

        {/* Ambient Gradient Orbs matching active theme */}
        <div
          className={`absolute top-20 left-10 w-[30rem] h-[30rem] ${activeTheme.bgGlow} rounded-full blur-3xl transition-colors duration-700 pointer-events-none`}
        />
        <div className="absolute top-1/3 right-10 w-[26rem] h-[26rem] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto pt-6 pb-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Heading, Subtitle & Fast Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono tracking-wider text-zinc-300 uppercase shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                <span>OPEN TO COLLABS</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                <span>🎂 BORN:</span>
                <span className="text-amber-400 font-semibold">{PERSONAL_INFO.born}</span>
              </span>
            </div>

            {/* Top Category Tags */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900/70 border border-zinc-800/80 text-xs font-mono text-zinc-400">
              <span className={activeTheme.text}>• WEB APPS</span>
              <span className="text-zinc-600">•</span>
              <span className="text-emerald-400">AI SYSTEMS</span>
              <span className="text-zinc-600">•</span>
              <span className="text-rose-400">ROBOTICS</span>
            </div>

            {/* Main Typographic Display Name */}
            <div className="space-y-1">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.02]">
                {PERSONAL_INFO.firstName}{' '}
                <span className={`bg-gradient-to-r ${activeTheme.primary} bg-clip-text text-transparent`}>
                  {PERSONAL_INFO.lastName}
                </span>
              </h1>
              <div className="text-sm sm:text-base font-mono text-zinc-400 flex items-center gap-2">
                <span className="text-zinc-600">//</span>
                <span>{PERSONAL_INFO.role}</span>
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-zinc-300 font-normal max-w-xl leading-relaxed">
              {PERSONAL_INFO.subtitle}
            </p>

            {/* Hero Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {PERSONAL_INFO.heroPills.map((pill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300 shadow-sm"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                id="hero-explore-projects-btn"
                onClick={() => scrollTo('projects')}
                className={`px-5 py-2.5 rounded-xl bg-gradient-to-r ${activeTheme.primary} text-zinc-950 font-mono text-xs font-bold shadow-lg shadow-black/40 hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 uppercase`}
              >
                <span>EXPLORE 11 PROJECTS</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                id="hero-open-vault-btn"
                onClick={() => scrollTo('vault')}
                className="px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 text-zinc-200 font-mono text-xs hover:text-white transition-all flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>THE VAULT & PROMPTS</span>
              </button>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-mono text-xs hover:text-white transition-all flex items-center gap-1.5"
              >
                <Code2 className="w-3.5 h-3.5 text-zinc-400" />
                <span>RESUME</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Code Terminal & System Monitor */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-2xl bg-zinc-950/90 border border-zinc-800/90 shadow-2xl overflow-hidden backdrop-blur-md">
              {/* Window Header */}
              <div className="px-4 py-3 bg-zinc-900/90 border-b border-zinc-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-zinc-400">
                    daksh_mathur.ts
                  </span>
                </div>

                {/* Terminal Tabs */}
                <div className="flex items-center gap-1 bg-zinc-950/70 p-1 rounded-lg border border-zinc-800 font-mono text-[11px]">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'profile'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => setActiveTab('interactive')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'interactive'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    CLI
                  </button>
                  <button
                    onClick={() => setActiveTab('stats')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'stats'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Stats
                  </button>
                </div>
              </div>

              {/* Tab 1: TypeScript Profile Code */}
              {activeTab === 'profile' && (
                <div className="p-5 font-mono text-xs text-zinc-300 leading-relaxed overflow-x-auto">
                  <div className="text-zinc-500">// Personal specifications object</div>
                  <div className="text-purple-400">
                    <span className="text-blue-400">export const</span> developer = {'{'}
                  </div>
                  <div className="pl-4 space-y-1">
                    <div>
                      <span className="text-zinc-400">name:</span>{' '}
                      <span className="text-emerald-400">"{PERSONAL_INFO.name}"</span>,
                    </div>
                    <div>
                      <span className="text-zinc-400">born:</span>{' '}
                      <span className="text-amber-400">"{PERSONAL_INFO.born}"</span>,
                    </div>
                    <div>
                      <span className="text-zinc-400">email:</span>{' '}
                      <span className="text-cyan-400">"{PERSONAL_INFO.email}"</span>,
                    </div>
                    <div>
                      <span className="text-zinc-400">focus:</span>{' '}
                      <span className="text-yellow-300">"{PERSONAL_INFO.focus}"</span>,
                    </div>
                    <div>
                      <span className="text-zinc-400">status:</span>{' '}
                      <span className="text-emerald-400">"{PERSONAL_INFO.status}"</span>,
                    </div>
                    <div>
                      <span className="text-zinc-400">coreStrengths:</span> [
                    </div>
                    <div className="pl-4 text-zinc-400">
                      'AI Workflows', 'Full Stack', 'ESP32 Hardware', 'Rapid Learning'
                    </div>
                    <div>],</div>
                    <div>
                      <span className="text-zinc-400">hardware:</span> [
                    </div>
                    <div className="pl-4 text-zinc-400">
                      '4DOF Arm Controller', 'Smart IoT Telemetry Hub'
                    </div>
                    <div>],</div>
                  </div>
                  <div className="text-purple-400">{'}'};</div>

                  <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
                    <span>STATUS: 🟢 COMPILED</span>
                    <span className="text-zinc-400">TS 5.4 • React 18</span>
                  </div>
                </div>
              )}

              {/* Tab 2: Interactive Terminal CLI */}
              {activeTab === 'interactive' && (
                <div className="p-4 font-mono text-xs space-y-3">
                  <div className="h-44 overflow-y-auto space-y-1.5 p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300">
                    {commandLogs.map((log, idx) => (
                      <div key={idx} className={log.startsWith('$') ? 'text-cyan-400 font-bold' : 'text-zinc-400'}>
                        {log}
                      </div>
                    ))}
                  </div>

                  {/* Preset command quick buttons */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      onClick={() => handleRunCommand('getStack()')}
                      className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] text-zinc-300"
                    >
                      getStack()
                    </button>
                    <button
                      onClick={() => handleRunCommand('getProjects()')}
                      className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] text-zinc-300"
                    >
                      getProjects()
                    </button>
                    <button
                      onClick={() => handleRunCommand('playMusic()')}
                      className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] text-zinc-300"
                    >
                      playMusic()
                    </button>
                    <button
                      onClick={() => handleRunCommand('contact()')}
                      className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] text-zinc-300"
                    >
                      contact()
                    </button>
                  </div>

                  {/* Input form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleRunCommand(commandInput);
                    }}
                    className="flex items-center gap-2 pt-1"
                  >
                    <span className="text-emerald-400 font-bold">$</span>
                    <input
                      type="text"
                      value={commandInput}
                      onChange={(e) => setCommandInput(e.target.value)}
                      placeholder="Type a command or help..."
                      className="w-full bg-transparent text-white font-mono text-xs outline-none border-b border-zinc-800 focus:border-cyan-400 py-1"
                    />
                    <button
                      type="submit"
                      className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                    >
                      <Play className="w-3 h-3" />
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 3: Quick Stats */}
              {activeTab === 'stats' && (
                <div className="p-5 font-mono text-xs space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-zinc-500 text-[11px]">PROJECTS BUILT</div>
                      <div className="text-2xl font-bold text-white mt-1">11</div>
                      <div className="text-[10px] text-emerald-400">All Live Ready</div>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-zinc-500 text-[11px]">HARDWARE & IOT</div>
                      <div className="text-2xl font-bold text-cyan-400 mt-1">ESP32</div>
                      <div className="text-[10px] text-zinc-400">4DOF Servo Arm</div>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-zinc-500 text-[11px]">PROMPTS VAULT</div>
                      <div className="text-2xl font-bold text-amber-400 mt-1">7 Stashes</div>
                      <div className="text-[10px] text-zinc-400">Tested & Curated</div>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-zinc-500 text-[11px]">AI SYSTEMS</div>
                      <div className="text-2xl font-bold text-rose-400 mt-1">Multi-Agent</div>
                      <div className="text-[10px] text-zinc-400">LLM Integration</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-900/30 border border-zinc-800/80 text-zinc-400 text-[11px]">
                    💡 Continuous learner combining modern web engineering, AI orchestration, and microcontroller hardware.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="pt-6 border-t border-zinc-900 flex items-center justify-between text-xs font-mono text-zinc-500">
          <button
            onClick={() => scrollTo('who-am-i')}
            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors uppercase tracking-wider"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>SCROLL DOWN // WHO AM I</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-zinc-600">// HOSTED & LIVE</span>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>ONLINE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
