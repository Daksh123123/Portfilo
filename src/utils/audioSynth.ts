// Web Audio API ambient lofi / melodic synthesizer for Daksh's portfolio music player
class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private intervalId: number | null = null;
  private gainNode: GainNode | null = null;

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggle(): boolean {
    this.init();
    if (!this.ctx) return false;

    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }

  private start() {
    if (!this.ctx) return;
    this.isPlaying = true;

    // Master gain
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.12, this.ctx.currentTime);
    this.gainNode.connect(this.ctx.destination);

    // Minor pentatonic / lofi chord progression notes: C minor / Ab / Eb / Bb
    const scales = [
      [261.63, 311.13, 392.0, 466.16], // C min 7
      [207.65, 261.63, 311.13, 392.0],  // Ab maj 7
      [155.56, 196.0, 233.08, 311.13],  // Eb maj 7
      [233.08, 293.66, 349.23, 440.0],  // Bb maj
    ];

    let chordIdx = 0;

    const playChord = () => {
      if (!this.ctx || !this.gainNode || !this.isPlaying) return;
      const currentChord = scales[chordIdx % scales.length];
      chordIdx++;

      currentChord.forEach((freq, idx) => {
        if (!this.ctx || !this.gainNode) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800 + Math.random() * 400, this.ctx.currentTime);

        const now = this.ctx.currentTime;
        noteGain.gain.setValueAtTime(0, now);
        noteGain.gain.linearRampToValueAtTime(0.06, now + 0.4);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.gainNode);

        osc.start(now);
        osc.stop(now + 3.5);
      });
    };

    playChord();
    this.intervalId = window.setInterval(playChord, 3200);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const lofiPlayer = new LofiAudioEngine();
