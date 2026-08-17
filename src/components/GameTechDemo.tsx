import React, { useState, useEffect, useRef } from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { Gamepad2, Volume2, VolumeX, RotateCcw, Play, Pause, Sparkles, Terminal, Trophy, Cpu, Layers, Activity } from 'lucide-react';

interface GameTechDemoProps {
  accent: AccentColor;
}

interface ProcessItem {
  id: string;
  name: string;
  burstTime: number;
  remainingTime: number;
  priority: number;
  color: string;
  status: 'ready' | 'running' | 'completed';
}

export const GameTechDemo: React.FC<GameTechDemoProps> = ({ accent }) => {
  const currentAccent = ACCENT_CONFIGS[accent];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [mode, setMode] = useState<'runner' | 'opsos' | 'sandbox'>('runner');
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(1280);
  const [fps, setFps] = useState(60);
  const [particleCount, setParticleCount] = useState(80);

  // OpsOs Interactive Simulator State
  const [schedulingAlgo, setSchedulingAlgo] = useState<'RR' | 'FCFS' | 'Priority' | 'SJF'>('RR');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [osStep, setOsStep] = useState(0);
  const [osProcesses, setOsProcesses] = useState<ProcessItem[]>([
    { id: 'p1', name: 'Process P1 (RenderEngine)', burstTime: 6, remainingTime: 6, priority: 2, color: '#38bdf8', status: 'ready' },
    { id: 'p2', name: 'Process P2 (WebAudioNode)', burstTime: 4, remainingTime: 4, priority: 1, color: '#4ade80', status: 'ready' },
    { id: 'p3', name: 'Process P3 (PrismaQuery)', burstTime: 8, remainingTime: 8, priority: 3, color: '#a855f7', status: 'ready' },
    { id: 'p4', name: 'Process P4 (ASTParser)', burstTime: 3, remainingTime: 3, priority: 2, color: '#f59e0b', status: 'ready' },
  ]);
  const [ganttLog, setGanttLog] = useState<{ process: string; time: number; color: string }[]>([]);

  // Audio Synth Ref using WebAudio API
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playTone = (freq: number, type: OscillatorType = 'sine', duration = 0.1) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio context fallbacks
    }
  };

  // Reset OpsOs simulator
  const handleResetOpsOs = () => {
    setOsProcesses([
      { id: 'p1', name: 'Process P1 (RenderEngine)', burstTime: 6, remainingTime: 6, priority: 2, color: '#38bdf8', status: 'ready' },
      { id: 'p2', name: 'Process P2 (WebAudioNode)', burstTime: 4, remainingTime: 4, priority: 1, color: '#4ade80', status: 'ready' },
      { id: 'p3', name: 'Process P3 (PrismaQuery)', burstTime: 8, remainingTime: 8, priority: 3, color: '#a855f7', status: 'ready' },
      { id: 'p4', name: 'Process P4 (ASTParser)', burstTime: 3, remainingTime: 3, priority: 2, color: '#f59e0b', status: 'ready' },
    ]);
    setGanttLog([]);
    setOsStep(0);
    playTone(520, 'sine', 0.1);
  };

  // Step OpsOs simulation forward
  const handleStepOpsOs = () => {
    const active = osProcesses.filter((p) => p.remainingTime > 0);
    if (active.length === 0) return;

    let targetProcess: ProcessItem | null = null;

    if (schedulingAlgo === 'FCFS') {
      targetProcess = active[0];
    } else if (schedulingAlgo === 'SJF') {
      targetProcess = [...active].sort((a, b) => a.remainingTime - b.remainingTime)[0];
    } else if (schedulingAlgo === 'Priority') {
      targetProcess = [...active].sort((a, b) => a.priority - b.priority)[0];
    } else {
      // Round Robin
      const currIdx = osStep % active.length;
      targetProcess = active[currIdx];
    }

    if (!targetProcess) return;

    const slice = schedulingAlgo === 'RR' ? Math.min(timeQuantum, targetProcess.remainingTime) : 1;
    const newRemaining = targetProcess.remainingTime - slice;

    setOsProcesses((prev) =>
      prev.map((p) => {
        if (p.id === targetProcess!.id) {
          return {
            ...p,
            remainingTime: Math.max(0, newRemaining),
            status: newRemaining <= 0 ? 'completed' : 'running',
          };
        }
        return {
          ...p,
          status: p.remainingTime <= 0 ? 'completed' : 'ready',
        };
      })
    );

    setGanttLog((prev) => [
      ...prev,
      { process: targetProcess!.name.split(' ')[1] || targetProcess!.id, time: osStep + 1, color: targetProcess!.color },
    ]);
    setOsStep((s) => s + 1);
    playTone(400 + osStep * 25, 'triangle', 0.08);
  };

  // Canvas Engine Logic for Runner and Sandbox
  useEffect(() => {
    if (mode === 'opsos') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 360);

    let lastTime = performance.now();
    let frameCounter = 0;
    let fpsTimer = performance.now();

    // Runner game state
    let player = {
      x: width / 2 - 15,
      y: height - 50,
      w: 30,
      h: 30,
      vx: 0,
      speed: 6,
    };

    let obstacles: { x: number; y: number; w: number; h: number; speed: number }[] = [];
    let gems: { x: number; y: number; radius: number; collected: boolean }[] = [];
    let currentScore = 0;
    let spawnTimer = 0;

    // Sandbox state
    let sandParticles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      life: number;
      maxLife: number;
    }[] = [];

    // Keys
    const keys: Record<string, boolean> = {};
    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.code] = true;
      if (['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Mouse position for sandbox
    let mouseX = width / 2;
    let mouseY = height / 2;
    let mousePressed = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      if (mode === 'sandbox' && mousePressed) {
        emitParticles(mouseX, mouseY, 4);
      }
    };

    const handleMouseDown = () => {
      mousePressed = true;
      if (mode === 'sandbox') {
        emitParticles(mouseX, mouseY, 15);
        playTone(440, 'triangle', 0.15);
      }
    };

    const handleMouseUp = () => {
      mousePressed = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    function emitParticles(x: number, y: number, count: number) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        sandParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 3 + 1.5,
          life: 0,
          maxLife: Math.random() * 60 + 30,
        });
      }
    }

    const loop = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      // FPS Counter
      frameCounter++;
      if (time - fpsTimer >= 500) {
        setFps(Math.round((frameCounter * 1000) / (time - fpsTimer)));
        frameCounter = 0;
        fpsTimer = time;
      }

      ctx.clearRect(0, 0, width, height);

      // Dark Canvas Grid
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (isPlaying) {
        if (mode === 'runner') {
          // Player movement
          if (keys['ArrowLeft'] || keys['KeyA']) player.vx = -player.speed;
          else if (keys['ArrowRight'] || keys['KeyD']) player.vx = player.speed;
          else player.vx *= 0.8;

          player.x += player.vx;
          if (player.x < 0) player.x = 0;
          if (player.x + player.w > width) player.x = width - player.w;

          // Draw Player
          ctx.fillStyle = currentAccent.hex;
          ctx.shadowColor = currentAccent.hex;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.roundRect(player.x, player.y, player.w, player.h, 6);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Spawn obstacles
          spawnTimer++;
          if (spawnTimer % 40 === 0) {
            obstacles.push({
              x: Math.random() * (width - 40),
              y: -30,
              w: Math.random() * 40 + 20,
              h: 15,
              speed: Math.random() * 2 + 2.5 + currentScore * 0.05,
            });
          }

          // Spawn gems
          if (spawnTimer % 65 === 0) {
            gems.push({
              x: Math.random() * (width - 30) + 15,
              y: -20,
              radius: 8,
              collected: false,
            });
          }

          // Update & Draw Obstacles
          for (let i = obstacles.length - 1; i >= 0; i--) {
            const obs = obstacles[i];
            obs.y += obs.speed;

            ctx.fillStyle = '#ef4444';
            ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

            // Collision check
            if (
              player.x < obs.x + obs.w &&
              player.x + player.w > obs.x &&
              player.y < obs.y + obs.h &&
              player.y + player.h > obs.y
            ) {
              // Hit obstacle!
              playTone(150, 'sawtooth', 0.2);
              currentScore = 0;
              setScore(0);
              obstacles = [];
              gems = [];
              break;
            }

            if (obs.y > height) {
              obstacles.splice(i, 1);
            }
          }

          // Update & Draw Gems
          for (let i = gems.length - 1; i >= 0; i--) {
            const gem = gems[i];
            gem.y += 2.5;

            ctx.fillStyle = '#f59e0b';
            ctx.shadowColor = '#f59e0b';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(gem.x, gem.y, gem.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Collection check
            const dx = player.x + player.w / 2 - gem.x;
            const dy = player.y + player.h / 2 - gem.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < player.w / 2 + gem.radius) {
              playTone(600, 'sine', 0.1);
              currentScore += 10;
              setScore(currentScore);
              if (currentScore > highScore) setHighScore(currentScore);
              gems.splice(i, 1);
            } else if (gem.y > height) {
              gems.splice(i, 1);
            }
          }

          setParticleCount(obstacles.length + gems.length + 1);
        } else if (mode === 'sandbox') {
          // SANDBOX MODE
          if (Math.random() < 0.4) {
            emitParticles(mouseX, mouseY, 1);
          }

          for (let i = sandParticles.length - 1; i >= 0; i--) {
            const p = sandParticles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.08; // Gravity
            p.life++;

            const alpha = 1 - p.life / p.maxLife;
            ctx.fillStyle = currentAccent.hex;
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            if (p.life >= p.maxLife || p.y > height) {
              sandParticles.splice(i, 1);
            }
          }
          ctx.globalAlpha = 1;
          setParticleCount(sandParticles.length);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animId);
    };
  }, [mode, isPlaying, accent, soundEnabled, highScore]);

  return (
    <section id="demo-game" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
              <Gamepad2 className={`w-3.5 h-3.5 ${currentAccent.text}`} />
              <span>03 // INTERACTIVE CANVAS & SYSTEMS TECH DEMO</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Aether 2D & OpsOs Systems Simulator
            </h2>
            <p className="text-zinc-400 max-w-2xl text-base">
              Interactive demonstrations of Daksh Mathur's engineering projects — from 60 FPS HTML5 Canvas game physics to the OpsOs Operating System scheduler & Gantt visualizer.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2 bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800">
            <button
              onClick={() => setMode('runner')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                mode === 'runner'
                  ? `bg-zinc-800 text-white ${currentAccent.text} border border-zinc-700`
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              🎮 Cyber Runner Game
            </button>
            <button
              onClick={() => setMode('opsos')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                mode === 'opsos'
                  ? `bg-zinc-800 text-white ${currentAccent.text} border border-zinc-700`
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              ⚡ OpsOs Scheduler Simulator
            </button>
            <button
              onClick={() => setMode('sandbox')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                mode === 'sandbox'
                  ? `bg-zinc-800 text-white ${currentAccent.text} border border-zinc-700`
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              ✨ Particle Physics
            </button>
          </div>
        </div>

        {/* Interactive Container */}
        <div className={`rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-2xl overflow-hidden ${currentAccent.glow}`}>
          {/* Top Canvas Bar */}
          <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-zinc-300 font-bold">
                <Sparkles className={`w-4 h-4 ${currentAccent.text}`} />
                <span>
                  {mode === 'runner' && 'Cyber Runner Engine (60 FPS)'}
                  {mode === 'opsos' && 'OpsOs Process Scheduler Visualizer'}
                  {mode === 'sandbox' && 'Kinetic Particle Physics Sandbox'}
                </span>
              </div>
              {mode !== 'opsos' && (
                <div className="hidden sm:flex items-center gap-3 text-zinc-400 text-[11px]">
                  <span>FPS: <strong className="text-emerald-400">{fps}</strong></span>
                  <span>Entities: <strong className="text-cyan-300">{particleCount}</strong></span>
                </div>
              )}
            </div>

            {mode === 'runner' && (
              <div className="flex items-center gap-4">
                <div className="text-zinc-300">
                  Score: <strong className={currentAccent.text}>{score}</strong>
                </div>
                <div className="text-zinc-400 flex items-center gap-1 text-[11px]">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>High: {highScore}</span>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white transition-colors ${
                  soundEnabled ? currentAccent.text : ''
                }`}
                title="Toggle WebAudio Synth Sound"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              {mode !== 'opsos' && (
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white transition-colors"
                  title={isPlaying ? 'Pause Loop' : 'Play Loop'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              )}
            </div>
          </div>

          {/* Main View Area */}
          {mode === 'opsos' ? (
            /* OpsOs Interactive OS Simulator Mode */
            <div className="p-6 bg-zinc-950 space-y-6">
              {/* Algorithm Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-zinc-400">Scheduling Algorithm:</span>
                  <div className="flex items-center gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800 text-xs font-mono">
                    {(['RR', 'FCFS', 'Priority', 'SJF'] as const).map((algo) => (
                      <button
                        key={algo}
                        onClick={() => {
                          setSchedulingAlgo(algo);
                          handleResetOpsOs();
                        }}
                        className={`px-3 py-1 rounded-lg transition-all ${
                          schedulingAlgo === algo
                            ? `bg-zinc-800 text-white font-bold ${currentAccent.text} border border-zinc-700`
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {algo}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {schedulingAlgo === 'RR' && (
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <span>Quantum (Q):</span>
                      <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-white font-bold">
                        {timeQuantum}
                      </span>
                    </div>
                  )}
                  <button
                    onClick={handleStepOpsOs}
                    className={`px-4 py-1.5 rounded-xl font-mono text-xs font-bold text-zinc-950 flex items-center gap-1.5 transition-all ${currentAccent.bg} hover:brightness-110`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Step CPU Cycle
                  </button>
                  <button
                    onClick={handleResetOpsOs}
                    className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                    title="Reset OS Queue"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Process Queue Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {osProcesses.map((p) => (
                  <div
                    key={p.id}
                    className={`p-4 rounded-xl border transition-all ${
                      p.status === 'running'
                        ? 'bg-zinc-900 border-cyan-500 shadow-md ring-1 ring-cyan-500/50'
                        : p.status === 'completed'
                        ? 'bg-zinc-950/60 border-zinc-800/60 opacity-60'
                        : 'bg-zinc-900/60 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold text-white" style={{ color: p.color }}>
                        {p.name}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase ${
                          p.status === 'running'
                            ? 'bg-cyan-950 text-cyan-400 border border-cyan-800 animate-pulse'
                            : p.status === 'completed'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs font-mono">
                      <div className="flex justify-between text-zinc-400 text-[11px]">
                        <span>Burst: {p.burstTime}s</span>
                        <span>Remaining: {p.remainingTime}s</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${((p.burstTime - p.remainingTime) / p.burstTime) * 100}%`,
                            backgroundColor: p.color,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gantt Chart Timeline */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Activity className={`w-3.5 h-3.5 ${currentAccent.text}`} />
                    Live Gantt Execution Timeline (Cycles: {osStep})
                  </span>
                  <span className="text-[11px] text-zinc-500">OpsOs Real-Time Scheduler</span>
                </div>

                <div className="h-12 w-full bg-zinc-900 rounded-xl border border-zinc-800 p-1 flex items-center gap-1 overflow-x-auto">
                  {ganttLog.length === 0 ? (
                    <div className="w-full text-center text-xs font-mono text-zinc-600">
                      Click "Step CPU Cycle" to initiate scheduling dispatch...
                    </div>
                  ) : (
                    ganttLog.map((g, idx) => (
                      <div
                        key={idx}
                        className="h-full min-w-[36px] px-2 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold text-zinc-950 animate-fade-in shrink-0"
                        style={{ backgroundColor: g.color }}
                      >
                        {g.process}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Canvas for Runner and Sandbox */
            <div className="relative w-full h-[360px] bg-zinc-950 flex items-center justify-center">
              <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />

              {/* Controls Overlay Guide */}
              <div className="absolute bottom-3 left-3 bg-zinc-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center gap-2">
                {mode === 'runner' ? (
                  <>
                    <span className="text-white">Controls:</span>
                    <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-200">
                      ← / A
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-200">
                      → / D
                    </span>
                    <span>Move Player & Collect Orbs!</span>
                  </>
                ) : (
                  <>
                    <span className="text-white">Controls:</span>
                    <span>Click / Move Mouse to emit kinetic particle streams!</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
