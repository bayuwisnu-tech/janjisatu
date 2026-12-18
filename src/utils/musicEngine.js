// Note frequency helper (MIDI note number -> Hz)
function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Extract YouTube Video ID from standard, short, or embed URLs
export function extractYouTubeId(url = '') {
  const str = String(url || '').trim();
  if (!str) return '';
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
    /^([A-Za-z0-9_-]{11})$/,
  ];
  for (const re of patterns) {
    const m = str.match(re);
    if (m && m[1]) return m[1];
  }
  return '';
}

/**
 * 6 Lush Romantic Wedding Ballad Presets (Polyphonic Piano + Warm Strings + Bass + Reverb)
 * Each preset defines a musical progression of bars:
 *  - bass: MIDI note for warm left-hand bass
 *  - pad: array of MIDI notes for dreamy string pad
 *  - arp: 8 eighth-note MIDI arpeggio steps
 *  - melody: 8 eighth-note MIDI melody steps (null = rest / sustain)
 */
export const MUSIC_PRESETS = [
  {
    id: 'marry-you-ballad',
    name: 'Marry You Vibe — Romantic Pop Piano',
    mood: 'Romantis Ceria · Ala Bruno Mars',
    stepMs: 310,
    style: 'ballad',
    bars: [
      // Bar 1: F Major (F3 - A3 - C4)
      {
        bass: 53,
        pad: [65, 69, 72],
        arp: [53, 60, 65, 69, 60, 65, 69, 65],
        melody: [77, null, 76, 77, 81, null, 77, null],
      },
      // Bar 2: Gm7 (G3 - Bb3 - D4 - F4)
      {
        bass: 55,
        pad: [62, 65, 70],
        arp: [55, 62, 67, 70, 62, 65, 70, 67],
        melody: [74, null, 74, 77, 79, null, 77, 74],
      },
      // Bar 3: Bbmaj7 (Bb2 - F3 - A3 - D4)
      {
        bass: 46,
        pad: [58, 65, 69],
        arp: [58, 62, 65, 69, 62, 65, 70, 65],
        melody: [77, null, 74, 72, 74, null, 77, null],
      },
      // Bar 4: F Major -> Csus4 turnaround
      {
        bass: 53,
        pad: [60, 65, 69],
        arp: [53, 60, 65, 69, 55, 60, 67, 64],
        melody: [72, null, 74, 77, 76, null, 72, null],
      },
    ],
  },
  {
    id: 'just-the-way-piano',
    name: 'Just The Way Vibe — Sweet Love Ballad',
    mood: 'Romantis Lembut · Ala Bruno Mars',
    stepMs: 340,
    style: 'ballad',
    bars: [
      // Fmaj7
      {
        bass: 53,
        pad: [64, 69, 72],
        arp: [53, 60, 64, 69, 60, 64, 72, 69],
        melody: [81, null, 79, 77, 76, null, 72, null],
      },
      // Dm7
      {
        bass: 50,
        pad: [62, 65, 69],
        arp: [50, 57, 62, 65, 57, 62, 69, 65],
        melody: [77, null, 76, 74, 72, null, 69, null],
      },
      // Bbmaj7
      {
        bass: 46,
        pad: [58, 62, 69],
        arp: [46, 58, 62, 65, 58, 62, 69, 65],
        melody: [74, null, 77, 79, 81, null, 77, null],
      },
      // F -> C/E
      {
        bass: 53,
        pad: [60, 65, 69],
        arp: [53, 60, 65, 69, 52, 60, 64, 67],
        melody: [77, null, 76, null, 74, 72, null, null],
      },
    ],
  },
  {
    id: 'perfect-waltz',
    name: 'Slow Dance Waltz — Romantic 6/8',
    mood: 'Dansa Romantis · Piano & Strings',
    stepMs: 360,
    style: 'ballad',
    bars: [
      // G Major
      {
        bass: 43,
        pad: [59, 62, 67],
        arp: [55, 59, 62, 67, 62, 59],
        melody: [74, null, 76, 79, null, 74],
      },
      // Em7
      {
        bass: 40,
        pad: [59, 62, 67],
        arp: [52, 59, 62, 67, 62, 59],
        melody: [71, null, 74, 76, null, 71],
      },
      // Cmaj7
      {
        bass: 48,
        pad: [60, 64, 67],
        arp: [48, 55, 60, 64, 60, 55],
        melody: [72, null, 74, 76, null, 74],
      },
      // Dsus4 -> D
      {
        bass: 50,
        pad: [62, 66, 69],
        arp: [50, 57, 62, 67, 66, 62],
        melody: [74, null, 72, 71, null, 69],
      },
    ],
  },
  {
    id: 'thousand-years-harp',
    name: 'Eternal Love — Bridal Piano & Harp',
    mood: 'Haru & Sakral · Kirab Pengantin',
    stepMs: 350,
    style: 'ballad',
    bars: [
      // Bb Major
      {
        bass: 46,
        pad: [58, 62, 65],
        arp: [58, 62, 65, 70, 65, 62],
        melody: [74, null, 77, 74, 72, null],
      },
      // Gm7
      {
        bass: 43,
        pad: [58, 62, 67],
        arp: [55, 58, 62, 67, 62, 58],
        melody: [74, null, 77, 79, 77, null],
      },
      // Ebmaj7
      {
        bass: 51,
        pad: [58, 63, 67],
        arp: [51, 58, 63, 67, 63, 58],
        melody: [75, null, 74, 70, 72, null],
      },
      // F Major
      {
        bass: 53,
        pad: [60, 65, 69],
        arp: [53, 60, 65, 69, 65, 60],
        melody: [72, null, 74, 72, null, null],
      },
    ],
  },
  {
    id: 'beautiful-in-white',
    name: 'Beautiful In White — Classic Wedding',
    mood: 'Klasik Abadi · Canon Piano',
    stepMs: 335,
    style: 'ballad',
    bars: [
      // C -> G/B
      {
        bass: 48,
        pad: [60, 64, 67],
        arp: [48, 55, 60, 64, 47, 55, 59, 62],
        melody: [76, null, 72, 74, 71, null, 67, null],
      },
      // Am7 -> Em
      {
        bass: 45,
        pad: [57, 60, 64],
        arp: [45, 52, 57, 60, 40, 52, 55, 59],
        melody: [72, null, 69, 71, 67, null, 64, null],
      },
      // F -> C/E
      {
        bass: 41,
        pad: [57, 60, 65],
        arp: [53, 57, 60, 65, 52, 55, 60, 64],
        melody: [69, null, 72, 74, 76, null, 72, null],
      },
      // Dm7 -> G7
      {
        bass: 50,
        pad: [59, 62, 67],
        arp: [50, 57, 62, 65, 43, 55, 59, 62],
        melody: [74, null, 72, 71, 74, null, 71, null],
      },
    ],
  },
  {
    id: 'javanese-gamelan',
    name: 'Gamelan Pendopo Jawa — Romantis',
    mood: 'Tradisional Sakral · Adat Jawa',
    stepMs: 420,
    style: 'gamelan',
    bars: [
      {
        bass: 48,
        pad: [60, 67],
        arp: [60, 61, 65, 67, 68, 67, 65, 61],
        melody: [72, null, 73, null, 77, null, 79, null],
      },
      {
        bass: 53,
        pad: [65, 72],
        arp: [65, 67, 68, 72, 68, 67, 65, 60],
        melody: [80, null, 79, null, 77, null, 72, null],
      },
    ],
  },
];

// Curated romantic YouTube song inspirations for quick pick in Admin Editor
export const ROMANTIC_YOUTUBE_SUGGESTIONS = [
  {
    title: 'Bruno Mars — Marry You (Official Lyric)',
    url: 'https://www.youtube.com/watch?v=dElRVQFqj-k',
  },
  {
    title: 'Bruno Mars — Just The Way You Are',
    url: 'https://www.youtube.com/watch?v=LjhCEhWiKXk',
  },
  {
    title: 'Ed Sheeran — Perfect',
    url: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g',
  },
  {
    title: 'John Legend — All of Me',
    url: 'https://www.youtube.com/watch?v=450p7goxZqg',
  },
  {
    title: 'Shane Filan — Beautiful In White',
    url: 'https://www.youtube.com/watch?v=XRuDQ6aYeD0',
  },
];

function createSoftReverb(ctx, seconds = 2.2, decay = 2.4) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

export class BackgroundMusicController {
  constructor() {
    this.audioEl = null;
    this.ytIframe = null;
    this.ctx = null;
    this.timer = null;
    this.isPlaying = false;
    this.barIndex = 0;
    this.stepIndex = 0;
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
    if (this.ytIframe) {
      this.ytIframe.remove();
      this.ytIframe = null;
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  playPianoTone(ctx, dest, freq, now, volume = 0.1, duration = 2.0, bright = 2200) {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    harmonicGain.gain.setValueAtTime(0.24, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.02, now + 0.45);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bright, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + duration * 0.7);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  playWarmPad(ctx, dest, midiNotes, now, duration = 2.8) {
    midiNotes.forEach((m) => {
      const freq = midiToFreq(m);
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      oscA.type = 'sawtooth';
      oscA.frequency.setValueAtTime(freq, now);
      oscA.detune.setValueAtTime(-5, now);

      oscB.type = 'triangle';
      oscB.frequency.setValueAtTime(freq, now);
      oscB.detune.setValueAtTime(5, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.024, now + 0.75);
      gain.gain.linearRampToValueAtTime(0.018, now + duration - 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.3);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + duration + 0.35);
      oscB.stop(now + duration + 0.35);
    });
  }

  async play(musicConfig) {
    this.stop();
    if (!musicConfig || !musicConfig.enabled) return false;

    // Mode 1: YouTube Embed Audio Player (for official Bruno Mars / pop songs!)
    if (musicConfig.type === 'youtube' && musicConfig.youtubeUrl?.trim()) {
      const vid = extractYouTubeId(musicConfig.youtubeUrl);
      if (vid && typeof document !== 'undefined') {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${vid}?autoplay=1&loop=1&playlist=${vid}&controls=0&playsinline=1&enablejsapi=1`;
        iframe.allow = 'autoplay; encrypted-media';
        iframe.title = 'Background Wedding Music';
        iframe.style.position = 'fixed';
        iframe.style.width = '1px';
        iframe.style.height = '1px';
        iframe.style.opacity = '0.001';
        iframe.style.pointerEvents = 'none';
        iframe.style.bottom = '0';
        iframe.style.left = '0';
        document.body.appendChild(iframe);
        this.ytIframe = iframe;
        this.isPlaying = true;
        return true;
      }
    }

    // Mode 2: Uploaded MP3/M4A/OGG or Direct Audio URL
    const customSource =
      (musicConfig.type === 'upload' || musicConfig.type === 'url') &&
      musicConfig.customUrl?.trim();

    if (customSource) {
      try {
        const audio = new Audio(musicConfig.customUrl.trim());
        audio.loop = true;
        audio.volume = 0.68;
        this.audioEl = audio;
        await audio.play();
        this.isPlaying = true;
        return true;
      } catch {
        this.audioEl = null;
      }
    }

    // Mode 3: Lush Polyphonic Romantic Piano + Strings Ballad Synthesizer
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

      // Master bus + gentle hall reverb
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.85, ctx.currentTime);

      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.76, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.36, ctx.currentTime);

      const reverb = createSoftReverb(ctx, 2.3, 2.5);
      dryGain.connect(master);
      reverb.connect(wetGain);
      wetGain.connect(master);
      master.connect(ctx.destination);

      const bus = ctx.createGain();
      bus.connect(dryGain);
      bus.connect(reverb);

      this.barIndex = 0;
      this.stepIndex = 0;
      this.isPlaying = true;

      const tick = () => {
        if (!this.isPlaying || !this.ctx) return;
        const bar = preset.bars[this.barIndex % preset.bars.length];
        const stepsInBar = bar.arp.length;
        const step = this.stepIndex;
        const now = this.ctx.currentTime;
        const barDuration = (stepsInBar * preset.stepMs) / 1000;

        // Start of bar: warm bass + lush string pad chord
        if (step === 0) {
          this.playPianoTone(this.ctx, bus, midiToFreq(bar.bass), now, 0.13, barDuration + 0.5, 900);
          this.playWarmPad(this.ctx, bus, bar.pad, now, barDuration);
        }

        // Flowing romantic piano arpeggio
        const arpMidi = bar.arp[step];
        if (arpMidi) {
          const isAccent = step % 2 === 0;
          const bright = preset.style === 'gamelan' ? 3200 : 1850;
          this.playPianoTone(
            this.ctx,
            bus,
            midiToFreq(arpMidi),
            now,
            isAccent ? 0.068 : 0.048,
            1.65,
            bright
          );
        }

        // Expressive right-hand romantic melody line
        const melMidi = bar.melody?.[step];
        if (melMidi) {
          this.playPianoTone(
            this.ctx,
            bus,
            midiToFreq(melMidi),
            now,
            0.115,
            2.35,
            2500
          );
        }

        this.stepIndex += 1;
        if (this.stepIndex >= stepsInBar) {
          this.stepIndex = 0;
          this.barIndex = (this.barIndex + 1) % preset.bars.length;
        }
      };

      tick();
      this.timer = setInterval(tick, preset.stepMs || 320);
      return true;
    } catch {
      return false;
    }
  }
}
