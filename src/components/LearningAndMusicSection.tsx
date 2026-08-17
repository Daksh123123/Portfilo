import React from 'react';
import { Volume2, VolumeX, Sparkles, Disc, Music, Headphones, Radio } from 'lucide-react';
import { CURRENTLY_LEARNING, MUSIC_SECTION } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';
import { lofiPlayer } from '../utils/audioSynth';

interface LearningAndMusicSectionProps {
  currentTheme: ThemeAccentKey;
  isPlayingMusic: boolean;
  setIsPlayingMusic: (val: boolean) => void;
  onShowToast: (msg: string) => void;
}

export const LearningAndMusicSection: React.FC<LearningAndMusicSectionProps> = ({
  currentTheme,
  isPlayingMusic,
  setIsPlayingMusic,
  onShowToast,
}) => {
  const activeTheme = THEME_ACCENTS[currentTheme];

  const handleToggleMusic = () => {
    const isNowPlaying = lofiPlayer.toggle();
    setIsPlayingMusic(isNowPlaying);
    onShowToast(isNowPlaying ? '🎵 Playing ambient lofi synthesis' : '🔇 Audio paused');
  };

  return (
    <section id="learning" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: 05 Currently Learning */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>05 — ALWAYS GROWING</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                currently
                <br />
                <span className="text-teal-400">learning.</span>
              </h2>
            </div>

            <p className="text-sm text-zinc-400 font-mono">
              // Ongoing technical study, certifications, and experiments
            </p>

            {/* Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {CURRENTLY_LEARNING.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all font-mono text-xs text-zinc-300 flex items-start gap-3 group"
                >
                  <span className="text-cyan-400 font-bold text-sm leading-none mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 06 Music & Rhythm */}
          <div id="music" className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>06 — SOUND & FOCUS</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                music &
                <br />
                <span className="text-purple-400">rhythm.</span>
              </h2>
            </div>

            {/* Interactive Music Player Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-sm space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-purple-400 ${
                      isPlayingMusic ? 'animate-spin' : ''
                    }`}
                    style={{ animationDuration: '4s' }}
                  >
                    <Disc className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-bold text-white">
                      Ambient Synthesizer Engine
                    </h3>
                    <p className="font-mono text-[10px] text-zinc-500">
                      Lofi Chords • Web Audio API (C min 7, Ab maj 7, Eb maj 7)
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleToggleMusic}
                  className={`p-3 rounded-full border transition-all ${
                    isPlayingMusic
                      ? 'bg-purple-600 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700'
                  }`}
                  title={isPlayingMusic ? 'Pause Audio' : 'Play Ambient Lofi Synth'}
                >
                  {isPlayingMusic ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Equalizer Visualizer */}
              <div className="flex items-end justify-between gap-1.5 h-10 px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-900">
                {[40, 75, 55, 90, 65, 80, 45, 95, 70, 85, 60, 100, 50, 70, 40].map(
                  (height, i) => (
                    <div
                      key={i}
                      className={`w-full rounded-full transition-all duration-300 ${
                        isPlayingMusic
                          ? 'bg-gradient-to-t from-purple-500 to-cyan-400 animate-pulse'
                          : 'bg-zinc-800'
                      }`}
                      style={{
                        height: isPlayingMusic ? `${Math.max(15, height * 0.8)}%` : '15%',
                        animationDelay: `${i * 0.08}s`,
                      }}
                    />
                  )
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                {MUSIC_SECTION.description}
              </p>

              {/* Quote */}
              <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 font-mono text-xs text-purple-300 italic border-l-4 border-l-purple-500">
                {MUSIC_SECTION.quote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
