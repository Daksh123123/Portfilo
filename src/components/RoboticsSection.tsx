import React, { useState, useEffect } from 'react';
import { Cpu, Radio, Sliders, Activity, RefreshCw, Terminal, CheckCircle2 } from 'lucide-react';
import { ROBOTICS_PROJECTS } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';

interface RoboticsSectionProps {
  currentTheme: ThemeAccentKey;
  onShowToast: (msg: string) => void;
}

export const RoboticsSection: React.FC<RoboticsSectionProps> = ({
  currentTheme,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'arm' | 'telemetry'>('arm');

  // Robotic Arm Servos State (4DOF)
  const [baseAngle, setBaseAngle] = useState<number>(90);
  const [shoulderAngle, setShoulderAngle] = useState<number>(65);
  const [elbowAngle, setElbowAngle] = useState<number>(110);
  const [gripperAngle, setGripperAngle] = useState<number>(45);

  // Live Telemetry Mock
  const [temp, setTemp] = useState<number>(27.4);
  const [humidity, setHumidity] = useState<number>(54.2);
  const [ping, setPing] = useState<number>(14);

  const activeTheme = THEME_ACCENTS[currentTheme];

  useEffect(() => {
    const interval = setInterval(() => {
      setTemp((prev) => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1));
      setHumidity((prev) => +(prev + (Math.random() * 0.6 - 0.3)).toFixed(1));
      setPing(Math.floor(12 + Math.random() * 8));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleResetArm = () => {
    setBaseAngle(90);
    setShoulderAngle(65);
    setElbowAngle(110);
    setGripperAngle(45);
    onShowToast('Calibrated ESP32 servo channels to default resting pose.');
  };

  return (
    <section id="robotics" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>04 — HARDWARE & IOT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            esp32 &
            <br />
            <span className="text-rose-500">robotics.</span>
          </h2>
        </div>

        {/* 2 Projects Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {ROBOTICS_PROJECTS.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/40 transition-all space-y-6 shadow-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-rose-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-500">Embedded Firmware & IoT</p>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed">
                {item.description}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/60 font-mono">
                {item.metrics.map((m, mIdx) => (
                  <div key={mIdx} className="space-y-0.5">
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider">{m.label}</div>
                    <div className="text-xs font-bold text-zinc-200">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-lg bg-zinc-950/90 border border-zinc-800 text-xs font-mono text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Live Hardware Simulation Station */}
        <div className="rounded-2xl bg-zinc-900/40 border border-zinc-800/90 overflow-hidden shadow-2xl backdrop-blur-sm">
          {/* Header Bar */}
          <div className="px-6 py-4 bg-zinc-900/90 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
              <div>
                <h4 className="font-mono text-sm font-bold text-white tracking-tight">
                  LIVE ESP32 PROTOCOL LAB
                </h4>
                <p className="font-mono text-[10px] text-zinc-500">
                  WebSocket 115200 Baud • JSON Bridge
                </p>
              </div>
            </div>

            {/* Toggle Controls */}
            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                onClick={() => setActiveTab('arm')}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  activeTab === 'arm'
                    ? 'bg-rose-950/60 border-rose-500/50 text-rose-300 font-bold'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                4DOF Arm Servo Studio
              </button>
              <button
                onClick={() => setActiveTab('telemetry')}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  activeTab === 'telemetry'
                    ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300 font-bold'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                IoT Telemetry Stream
              </button>
            </div>
          </div>

          {/* Interactive Content */}
          <div className="p-6 sm:p-8">
            {activeTab === 'arm' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Sliders */}
                <div className="lg:col-span-6 space-y-5 font-mono text-xs">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="uppercase font-bold tracking-wider">// PWM SERVO CHANNELS</span>
                    <button
                      onClick={handleResetArm}
                      className="inline-flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Calibrate</span>
                    </button>
                  </div>

                  {/* Channel 1: Base */}
                  <div className="space-y-1.5 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                    <div className="flex justify-between text-zinc-300">
                      <span>CH 01: Base Rotation</span>
                      <span className="text-rose-400 font-bold">{baseAngle}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="180"
                      value={baseAngle}
                      onChange={(e) => setBaseAngle(+e.target.value)}
                      className="w-full accent-rose-500 cursor-pointer"
                    />
                  </div>

                  {/* Channel 2: Shoulder */}
                  <div className="space-y-1.5 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                    <div className="flex justify-between text-zinc-300">
                      <span>CH 02: Shoulder Pitch</span>
                      <span className="text-amber-400 font-bold">{shoulderAngle}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="180"
                      value={shoulderAngle}
                      onChange={(e) => setShoulderAngle(+e.target.value)}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  {/* Channel 3: Elbow */}
                  <div className="space-y-1.5 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                    <div className="flex justify-between text-zinc-300">
                      <span>CH 03: Elbow Joint</span>
                      <span className="text-cyan-400 font-bold">{elbowAngle}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="180"
                      value={elbowAngle}
                      onChange={(e) => setElbowAngle(+e.target.value)}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                  </div>

                  {/* Channel 4: Gripper */}
                  <div className="space-y-1.5 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                    <div className="flex justify-between text-zinc-300">
                      <span>CH 04: End-Effector Claw</span>
                      <span className="text-emerald-400 font-bold">{gripperAngle}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={gripperAngle}
                      onChange={(e) => setGripperAngle(+e.target.value)}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Right: Live Payload Output */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-300 space-y-3">
                    <div className="text-zinc-500 text-[11px] flex items-center justify-between border-b border-zinc-900 pb-2">
                      <span>// WEBSOCKET OUTBOUND FRAME</span>
                      <span className="text-emerald-400">STATUS: TRANSMITTING</span>
                    </div>

                    <pre className="text-rose-400 text-xs overflow-x-auto">
{`{
  "target": "ESP32_ROBOT_ARM_4DOF",
  "protocol": "ws://192.168.1.144:81",
  "servos": {
    "base": ${baseAngle},
    "shoulder": ${shoulderAngle},
    "elbow": ${elbowAngle},
    "gripper": ${gripperAngle}
  },
  "interpolation": "cubic-ease",
  "crc": "0x4F9B"
}`}
                    </pre>

                    <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500">
                      <span>LATENCY: 12ms</span>
                      <span>BUFFER: 0 bytes dropped</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Telemetry View */
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono">
                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">ESP32 TEMPERATURE</div>
                  <div className="text-3xl font-black text-rose-400">{temp}°C</div>
                  <div className="text-[10px] text-zinc-400">Sensor: On-die BMP280</div>
                </div>

                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">HUMIDITY</div>
                  <div className="text-3xl font-black text-cyan-400">{humidity}%</div>
                  <div className="text-[10px] text-zinc-400">Sensor: DHT22 Telemetry</div>
                </div>

                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">NETWORK RTT PING</div>
                  <div className="text-3xl font-black text-emerald-400">{ping}ms</div>
                  <div className="text-[10px] text-zinc-400">Protocol: MQTT / QoS 1</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
