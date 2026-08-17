import React, { useEffect, useRef } from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowDown,
  Sparkles,
  Gamepad2,
  Code2,
  Terminal,
  FileText,
  ChevronRight,
} from 'lucide-react';

interface HeroSectionProps {
  accent: AccentColor;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  accent,
  onOpenResume,
  onCopyEmail,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentAccent = ACCENT_CONFIGS[accent];

  // Interactive Particle Constellation Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = Math.min(Math.floor(width / 22), 65);
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.3,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = currentAccent.hex;
        ctx.globalAlpha = p1.alpha * 0.8;
        ctx.fill();

        // Connect particles near each other
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = currentAccent.hex;
            ctx.globalAlpha = (1 - dist / 110) * 0.25;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to cursor
        const mdx = p1.x - mouseX;
        const mdy = p1.y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 150) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = currentAccent.hex;
          ctx.globalAlpha = (1 - mdist / 150) * 0.4;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [accent]);

  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center justify-center pt-10 pb-16 bg-zinc-950">
      {/* Background Interactive Particle Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-tr from-cyan-900/20 via-violet-900/20 to-emerald-900/20 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Full-Stack & Gaming Tech Engineering</span>
              <Sparkles className={`w-3.5 h-3.5 ${currentAccent.text}`} />
            </div>

            {/* Bold Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className={currentAccent.text}>Daksh Mathur</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-zinc-300 tracking-tight">
                Full-Stack Software Engineer & Interactive Gaming Tech Developer
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl font-normal">
              {PERSONAL_INFO.shortBio}
            </p>

            {/* Focus Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                <Code2 className={`w-3.5 h-3.5 ${currentAccent.text}`} /> Web Engineering
              </span>
              <span className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                <Gamepad2 className={`w-3.5 h-3.5 ${currentAccent.text}`} /> Interactive Gaming
              </span>
              <span className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                <Terminal className={`w-3.5 h-3.5 ${currentAccent.text}`} /> High-Perf Systems
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className={`px-6 py-3 rounded-xl font-semibold text-sm text-zinc-950 flex items-center gap-2 shadow-lg hover:brightness-110 transition-all ${currentAccent.bg}`}
              >
                <span>View Projects</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-xl font-semibold text-sm text-zinc-200 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:text-white transition-all flex items-center gap-2"
              >
                <span>Get in Touch</span>
                <Mail className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="px-5 py-3 rounded-xl font-mono text-xs font-medium text-zinc-300 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 hover:text-white transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Resume
              </button>
            </div>

            {/* Social Links Row */}
            <div className="pt-6 border-t border-zinc-900 flex items-center gap-3">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider mr-2">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile"
                className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                title="Twitter/X Profile"
                className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <button
                onClick={onCopyEmail}
                title="Copy Email Address"
                className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2 text-xs font-mono"
              >
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">{PERSONAL_INFO.email}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Interactive Tech Card / Preview Matrix */}
          <div className="lg:col-span-5 relative">
            <div className={`p-1 rounded-2xl bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 border border-zinc-800 shadow-2xl ${currentAccent.glow}`}>
              <div className="bg-zinc-950 rounded-xl p-6 space-y-6">
                {/* Code Terminal Header */}
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs font-mono text-zinc-400 ml-2">
                      daksh_mathur.ts
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    v2.5.0
                  </span>
                </div>

                {/* Simulated TS Code Block */}
                <div className="font-mono text-xs space-y-2 text-zinc-300 leading-relaxed overflow-x-auto">
                  <div className="text-zinc-500">// Personal Specs & Stack</div>
                  <div>
                    <span className="text-purple-400">const</span> engineer = {'{'}
                  </div>
                  <div className="pl-4">
                    name: <span className="text-emerald-300">'Daksh Mathur'</span>,
                  </div>
                  <div className="pl-4">
                    email: <span className="text-cyan-300">'{PERSONAL_INFO.email}'</span>,
                  </div>
                  <div className="pl-4">
                    architecture: [<span className="text-amber-300">'Full-Stack'</span>, <span className="text-amber-300">'WebGL'</span>],
                  </div>
                  <div className="pl-4">
                    primaryStack: [<span className="text-cyan-300">'React'</span>, <span className="text-cyan-300">'TypeScript'</span>, <span className="text-cyan-300">'Node.js'</span>, <span className="text-cyan-300">'Canvas'</span>],
                  </div>
                  <div className="pl-4">
                    openToRoles: <span className="text-emerald-400">true</span>,
                  </div>
                  <div>{'};'}</div>
                  <div className="pt-2 text-zinc-500">// Ready to build scalable digital products</div>
                  <div className="flex items-center gap-1.5 text-zinc-100">
                    <span className={currentAccent.text}>$</span> daksh.compileAndLaunch()
                    <span className="w-2 h-4 bg-zinc-200 animate-pulse inline-block" />
                  </div>
                </div>

                {/* Quick Interactive Performance Stats */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-900">
                  <div className="p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-center">
                    <div className="text-lg font-bold text-white font-mono">100%</div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Type Safety</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-center">
                    <div className={`text-lg font-bold font-mono ${currentAccent.text}`}>60 FPS</div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Canvas Engine</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-center">
                    <div className="text-lg font-bold text-white font-mono">10+</div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Top Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 text-center flex flex-col items-center justify-center gap-2 text-zinc-500">
          <a
            href="#about"
            className="flex flex-col items-center gap-1 text-xs font-mono hover:text-zinc-300 transition-colors group"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-4 h-4 animate-bounce group-hover:text-white" />
          </a>
        </div>
      </div>
    </section>
  );
};
