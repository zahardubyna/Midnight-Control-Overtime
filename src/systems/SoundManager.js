MC.SoundManager = class SoundManager {
  constructor() {
    this.ctx = null;
    this.musicMode = 'none';
    this.musicStep = 0;
    this.nextNoteTime = 0;
    this.musicTimer = null;
    this.noiseBuffer = null;
    this.musicVolume = 8;
    this.sfxVolume = 8;
    try {
      const saved = JSON.parse(localStorage.getItem('mc_volume') || 'null');
      if (saved) { this.musicVolume = saved.music; this.sfxVolume = saved.sfx; }
    } catch (e) { /* storage blocked: keep defaults */ }
  }

  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.55; this.master.connect(this.ctx.destination);
    this.sfxBus = this.ctx.createGain(); this.sfxBus.connect(this.master);
    this.musicBus = this.ctx.createGain(); this.musicBus.connect(this.master);
    this.applyVolumes();
  }

  setMusicVolume(v) { this.musicVolume = MC.Utils.clamp(v, 0, 10); this.applyVolumes(); this.saveVolumes(); }
  setSfxVolume(v) { this.sfxVolume = MC.Utils.clamp(v, 0, 10); this.applyVolumes(); this.saveVolumes(); }
  applyVolumes() {
    if (!this.ctx) return;
    this.musicBus.gain.value = this.musicVolume / 10 * 0.9;
    this.sfxBus.gain.value = this.sfxVolume / 10 * 1.1;
  }
  saveVolumes() {
    try { localStorage.setItem('mc_volume', JSON.stringify({ music: this.musicVolume, sfx: this.sfxVolume })); } catch (e) { /* ignore */ }
  }

  tone({ type = 'square', from = 440, to = null, duration = 0.12, volume = 0.3, attack = 0.005, bus = null, delay = 0 }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + duration);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain); gain.connect(bus || this.sfxBus);
    osc.start(t); osc.stop(t + duration + 0.02);
  }

  noise({ duration = 0.15, volume = 0.3, freq = 1200, toFreq = null, q = 1, filter = 'bandpass', delay = 0 }) {
    if (!this.ctx) return;
    if (!this.noiseBuffer) {
      this.noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter(); f.type = filter; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (toFreq) f.frequency.exponentialRampToValueAtTime(toFreq, t + duration);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, t); gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(f); f.connect(gain); gain.connect(this.sfxBus);
    src.start(t); src.stop(t + duration + 0.02);
  }

  play(name, arg) {
    const fx = MC.SoundManager.EFFECTS[name];
    if (fx && this.ctx && this.sfxVolume > 0) fx(this, arg);
  }

  music(mode) {
    if (!this.ctx || mode === this.musicMode) return;
    this.musicMode = mode;
    this.musicStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    if (!this.musicTimer) this.musicTimer = setInterval(() => this.scheduleMusic(), 60);
  }

  scheduleMusic() {
    if (!this.ctx) return;
    const secondsPerStep = { boss2: 0.13, calm: 0.24 }[this.musicMode] || 0.18;
    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      if (this.musicMode !== 'none' && this.musicVolume > 0) this.playMusicStep(this.musicStep, this.nextNoteTime - this.ctx.currentTime);
      this.musicStep++;
      this.nextNoteTime += secondsPerStep;
    }
  }

  playMusicStep(step, delay) {
    const M = MC.SoundManager.MUSIC;
    const note = n => 440 * Math.pow(2, (n - 69) / 12);
    const fast = this.musicMode === 'boss2';
    const chord = M.progression[Math.floor(step / 8) % M.progression.length];
    const bus = this.musicBus;
    if (step % 8 === 0) {
      chord.forEach(n => this.tone({ type: 'triangle', from: note(n), duration: fast ? 0.9 : 1.6, volume: 0.09, attack: 0.05, bus, delay }));
    }
    if (step % 2 === 0) this.tone({ type: 'square', from: note(chord[0] - 12), duration: 0.16, volume: 0.07, bus, delay });
    const melodyNote = M.melody[step % M.melody.length];
    if (this.musicMode === 'calm') {
      if (step % 4 === 0) this.tone({ type: 'sine', from: note(chord[2] + 12), duration: 0.5, volume: 0.05, bus, delay });
    } else if (melodyNote) {
      this.tone({ type: 'square', from: note(melodyNote), duration: fast ? 0.12 : 0.18, volume: 0.05, bus, delay });
    }
  }
};

MC.SoundManager.MUSIC = {
  progression: [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]],
  melody: [74, 72, 69, 72, 74, 77, 76, 74, 70, 69, 67, 69, 70, 72, 74, 0, 72, 71, 72, 76, 79, 76, 72, 67, 73, 74, 76, 73, 69, 0, 69, 0],
};

MC.SoundManager.EFFECTS = {
  shoot: s => { s.tone({ from: 520, to: 180, duration: 0.08, volume: 0.12 }); s.noise({ duration: 0.05, volume: 0.12, freq: 2500 }); },
  boing: (s, n = 1) => {
    const base = 220 * Math.pow(1.26, n);
    s.tone({ type: 'sine', from: base, to: base * 2.2, duration: 0.16, volume: 0.28 });
    s.tone({ type: 'triangle', from: base * 0.5, to: base * 1.1, duration: 0.12, volume: 0.15 });
  },
  hit: s => { s.tone({ from: 180, to: 90, duration: 0.07, volume: 0.18 }); s.noise({ duration: 0.06, volume: 0.18, freq: 800 }); },
  block: s => { s.tone({ from: 900, to: 700, duration: 0.05, volume: 0.12 }); s.tone({ from: 1300, duration: 0.04, volume: 0.08, delay: 0.03 }); },
  hurt: s => { s.tone({ type: 'sawtooth', from: 400, to: 80, duration: 0.3, volume: 0.25 }); s.noise({ duration: 0.2, volume: 0.2, freq: 400 }); },
  roll: s => s.noise({ duration: 0.2, volume: 0.18, freq: 600, toFreq: 2400, q: 0.7 }),
  bat: s => s.tone({ from: 1800, to: 2600, duration: 0.05, volume: 0.05 }),
  clink: s => { s.tone({ type: 'triangle', from: 2200, to: 1900, duration: 0.07, volume: 0.12 }); s.tone({ type: 'sine', from: 3300, duration: 0.05, volume: 0.06, delay: 0.02 }); },
  shatter: s => { s.noise({ duration: 0.25, volume: 0.25, freq: 5000, q: 0.8, filter: 'highpass' }); s.tone({ type: 'triangle', from: 2600, to: 1200, duration: 0.12, volume: 0.08 }); },
  squeak: s => s.tone({ type: 'square', from: 1400, to: 300, duration: 0.18, volume: 0.1 }),
  paper: s => s.noise({ duration: 0.09, volume: 0.12, freq: 4000, q: 2 }),
  poof: s => { s.noise({ duration: 0.5, volume: 0.35, freq: 300, toFreq: 60, q: 0.8, filter: 'lowpass' }); s.tone({ type: 'triangle', from: 300, to: 60, duration: 0.5, volume: 0.2 }); },
  sad: s => [392, 370, 349, 262].forEach((f, i) => s.tone({ type: 'triangle', from: f, duration: 0.35, volume: 0.2, delay: i * 0.28 })),
  stamp: s => { s.noise({ duration: 0.25, volume: 0.5, freq: 150, filter: 'lowpass' }); s.tone({ type: 'sine', from: 90, to: 40, duration: 0.25, volume: 0.5 }); },
  slam: s => { s.noise({ duration: 0.4, volume: 0.6, freq: 120, filter: 'lowpass' }); s.tone({ type: 'sine', from: 70, to: 35, duration: 0.4, volume: 0.6 }); },
  nail: s => { s.tone({ from: 1400, to: 900, duration: 0.05, volume: 0.15 }); s.noise({ duration: 0.05, volume: 0.2, freq: 3000 }); },
  click: s => s.tone({ from: 660, duration: 0.04, volume: 0.1 }),
  select: s => s.tone({ from: 880, to: 1320, duration: 0.1, volume: 0.12 }),
  pen: s => s.noise({ duration: 0.18, volume: 0.08, freq: 5000, q: 3 }),
  sparkle: s => [1046, 1318, 1568, 2093, 2637].forEach((f, i) => s.tone({ type: 'sine', from: f, duration: 0.25, volume: 0.08, delay: i * 0.07 })),
  drop: s => {
    s.tone({ type: 'sine', from: 300, to: 700, duration: 0.18, volume: 0.2 });
    s.tone({ type: 'sine', from: 250, to: 500, duration: 0.15, volume: 0.12, delay: 0.35 });
    s.tone({ type: 'sine', from: 220, to: 380, duration: 0.12, volume: 0.08, delay: 0.6 });
  },
};
