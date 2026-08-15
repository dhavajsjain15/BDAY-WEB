// Web Audio API Synthesizer for 100% reliable interactive sound effects

class SoundEffectsService {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private getContext(): AudioContext | null {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  // Play candle blowing wind sound effect
  public playBlowSound() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    filter.Q.setValueAtTime(3, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + 1.5);
  }

  // Play balloon popping sound effect
  public playPopSound() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.6, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }

  // Play celebratory firework explosion sound
  public playFireworkSound() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // High whistle upward
    const whistle = ctx.createOscillator();
    const whistleGain = ctx.createGain();
    whistle.type = 'sine';
    whistle.frequency.setValueAtTime(300, ctx.currentTime);
    whistle.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.3);

    whistleGain.gain.setValueAtTime(0.15, ctx.currentTime);
    whistleGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    whistle.connect(whistleGain);
    whistleGain.connect(ctx.destination);
    whistle.start();
    whistle.stop(ctx.currentTime + 0.3);

    // Boom explosion noise
    setTimeout(() => {
      if (!ctx || this.isMuted) return;
      const bufferSize = ctx.sampleRate * 0.8;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.7);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
      noise.stop(ctx.currentTime + 0.8);
    }, 280);
  }

  // Play glass clink toast sound
  public playGlassClink() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  }

  // Play Happy Birthday tune using Web Audio Synthesizer
  public playBirthdaySong() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [
      { f: 261.63, d: 0.3, pause: 0.1 }, // Happy
      { f: 261.63, d: 0.3, pause: 0.1 }, // Birthday
      { f: 293.66, d: 0.5, pause: 0.1 }, // to
      { f: 261.63, d: 0.5, pause: 0.1 }, // you
      { f: 349.23, d: 0.5, pause: 0.1 }, // Happy
      { f: 329.63, d: 0.9, pause: 0.2 }, // Birthday

      { f: 261.63, d: 0.3, pause: 0.1 }, // Happy
      { f: 261.63, d: 0.3, pause: 0.1 }, // Birthday
      { f: 293.66, d: 0.5, pause: 0.1 }, // to
      { f: 261.63, d: 0.5, pause: 0.1 }, // you
      { f: 392.00, d: 0.5, pause: 0.1 }, // Happy
      { f: 349.23, d: 0.9, pause: 0.2 }, // Birthday

      { f: 261.63, d: 0.3, pause: 0.1 }, // Happy
      { f: 261.63, d: 0.3, pause: 0.1 }, // Birthday
      { f: 523.25, d: 0.5, pause: 0.1 }, // Dear
      { f: 440.00, d: 0.5, pause: 0.1 }, // [Name]
      { f: 349.23, d: 0.5, pause: 0.1 },
      { f: 329.63, d: 0.5, pause: 0.1 },
      { f: 293.66, d: 0.8, pause: 0.2 },

      { f: 466.16, d: 0.3, pause: 0.1 },
      { f: 466.16, d: 0.3, pause: 0.1 },
      { f: 440.00, d: 0.5, pause: 0.1 },
      { f: 349.23, d: 0.5, pause: 0.1 },
      { f: 392.00, d: 0.5, pause: 0.1 },
      { f: 349.23, d: 1.2, pause: 0.4 }
    ];

    let time = ctx.currentTime + 0.1;
    notes.forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.25, time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, time + note.d);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(time);
      osc.stop(time + note.d);

      time += note.d + note.pause;
    });
  }
}

export const soundEffects = new SoundEffectsService();
