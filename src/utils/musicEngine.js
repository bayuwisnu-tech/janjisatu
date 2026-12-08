export const MUSIC_PRESETS = [
  {
    id: 'romantic-piano',
    name: 'Romantic Piano Serenade',
    mood: 'Lembut & Romantis',
    tempo: 680,
    wave: 'sine',
    // C major / Am7 / Fmaj7 / G6 gentle arpeggio in Hz
    notes: [
      261.63, 329.63, 392.0, 523.25, 493.88, 392.0,
      220.0, 261.63, 329.63, 440.0, 392.0, 329.63,
      174.61, 220.0, 261.63, 349.23, 329.63, 261.63,
      196.0, 246.94, 293.66, 392.0, 329.63, 293.66,
    ],
  },
  {
    id: 'royal-harp',
    name: 'Royal Classical Harp',
    mood: 'Klasik & Anggun',
    tempo: 600,
    wave: 'triangle',
    notes: [
      293.66, 369.99, 440.0, 587.33, 554.37, 440.0,
      246.94, 293.66, 369.99, 493.88, 440.0, 369.99,
      196.0, 246.94, 293.66, 392.0, 369.99, 293.66,
      220.0, 277.18, 329.63, 440.0, 369.99, 329.63,
    ],
  },
  {
    id: 'velvet-strings',
    name: 'Evening Ballroom Waltz',
    mood: 'Mewah & Sinematik',
    tempo: 780,
    wave: 'sine',
    notes: [
      233.08, 293.66, 349.23, 466.16, 440.0, 349.23,
      196.0, 233.08, 293.66, 392.0, 349.23, 293.66,
      155.56, 196.0, 233.08, 311.13, 293.66, 233.08,
      174.61, 220.0, 261.63, 349.23, 293.66, 261.63,
    ],
  },
  {
    id: 'garden-acoustic',
    name: 'Morning Garden Acoustic',
    mood: 'Hangat & Natural',
    tempo: 620,
    wave: 'triangle',
    notes: [
      196.0, 246.94, 293.66, 392.0, 493.88, 392.0,
      164.81, 196.0, 246.94, 329.63, 392.0, 329.63,
      130.81, 196.0, 261.63, 329.63, 392.0, 329.63,
      146.83, 220.0, 293.66, 369.99, 329.63, 293.66,
    ],
  },
  {
    id: 'minimal-keys',
    name: 'Minimalist Piano Prelude',
    mood: 'Modern & Tenang',
    tempo: 820,
    wave: 'sine',
    notes: [
      329.63, 392.0, 493.88, 659.25,
      293.66, 369.99, 440.0, 587.33,
      261.63, 329.63, 392.0, 523.25,
      246.94, 293.66, 392.0, 493.88,
    ],
  },
  {
    id: 'ocean-breeze',
    name: 'Coastal Breeze Chimes',
    mood: 'Damai & Dreamy',
    tempo: 740,
    wave: 'sine',
    notes: [
      261.63, 392.0, 493.88, 523.25, 659.25, 523.25,
      220.0, 329.63, 392.0, 440.0, 523.25, 440.0,
      174.61, 261.63, 329.63, 349.23, 440.0, 349.23,
      196.0, 293.66, 392.0, 493.88, 392.0, 293.66,
    ],
  },
  {
    id: 'javanese-gamelan',
    name: 'Gamelan Pendopo Jawa',
    mood: 'Tradisional & Sakral',
    tempo: 540,
    wave: 'triangle',
    // Pelog-inspired pentatonic chimes (C, Db, F, G, Ab)
    notes: [
      261.63, 277.18, 349.23, 392.0, 415.3, 392.0, 349.23, 277.18,
      261.63, 349.23, 392.0, 523.25, 415.3, 392.0, 349.23, 261.63,
    ],
  },
];

export class BackgroundMusicController {
  constructor() {
    this.audioEl = null;
    this.ctx = null;
    this.timer = null;
    this.isPlaying = false;
    this.step = 0;
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  async play(musicConfig) {
    this.stop();
    if (!musicConfig || !musicConfig.enabled) return false;

    const customSource =
      (musicConfig.type === 'upload' || musicConfig.type === 'url') &&
      musicConfig.customUrl?.trim();

    if (customSource) {
      try {
        const audio = new Audio(musicConfig.customUrl.trim());
        audio.loop = true;
        audio.volume = 0.65;
        this.audioEl = audio;
        await audio.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Fallback to built-in synth if URL cannot be played
        this.audioEl = null;
      }
    }

    // Play built-in warm Web Audio romantic arpeggio
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.ctx = ctx;
      const preset =
        MUSIC_PRESETS.find((p) => p.id === musicConfig.presetId) || MUSIC_PRESETS[0];
      this.step = 0;
      this.isPlaying = true;

      const triggerNote = () => {
        if (!this.isPlaying || !this.ctx) return;
        const freq = preset.notes[this.step % preset.notes.length];
        this.step += 1;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = preset.wave || 'sine';
        osc.frequency.setValueAtTime(freq, now);

        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);

        const overtoneGain = this.ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.08, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.085, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

        osc.connect(filter);
        overtone.connect(overtoneGain);
        overtoneGain.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 2.3);
        overtone.stop(now + 2.3);
      };

      triggerNote();
      this.timer = setInterval(triggerNote, preset.tempo || 680);
      return true;
    } catch {
      return false;
    }
  }
}
