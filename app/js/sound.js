/**
 * LoopCraft Garden — Calm Lo-Fi Sound & Greenhouse Ambience Engine
 * Pure Web Audio API (zero external audio files, zero pops/clicks).
 */

const PREFS_KEY = "loopcraft_garden_audio_v1";

function loadAudioPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        sfxEnabled: parsed.sfxEnabled !== false,
        ambienceEnabled: false, // Always start ambience off until clicked (respects browser autoplay)
        volume: typeof parsed.volume === "number" ? parsed.volume : 0.45,
      };
    }
  } catch {}
  return { sfxEnabled: true, ambienceEnabled: false, volume: 0.45 };
}

function saveAudioPrefs(prefs) {
  try {
    localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({ sfxEnabled: prefs.sfxEnabled, volume: prefs.volume })
    );
  } catch {}
}

class LoFiSoundEngine {
  constructor() {
    this.prefs = loadAudioPrefs();
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.ambienceGain = null;
    this.rainNode = null;
    this.chordTimer = null;
    this.chordIndex = 0;
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.prefs.volume;
      this.masterGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.85;
      this.sfxGain.connect(this.masterGain);

      this.ambienceGain = this.ctx.createGain();
      this.ambienceGain.gain.value = 0.0001;
      this.ambienceGain.connect(this.masterGain);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getPrefs() {
    return { ...this.prefs };
  }

  setSfxEnabled(enabled) {
    this.prefs.sfxEnabled = Boolean(enabled);
    saveAudioPrefs(this.prefs);
    if (this.prefs.sfxEnabled) {
      this.playSoftTap();
    }
  }

  setVolume(val) {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    this.prefs.volume = clamped;
    saveAudioPrefs(this.prefs);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.04);
    }
  }

  setAmbienceEnabled(enabled) {
    this.prefs.ambienceEnabled = Boolean(enabled);
    if (this.prefs.ambienceEnabled) {
      this.startAmbience();
    } else {
      this.stopAmbience();
    }
  }

  /**
   * Warm lo-fi Rhodes / kalimba note passed through a soft low-pass filter.
   */
  playTone(freq, { startOffset = 0, duration = 0.45, gain = 0.14, type = "triangle", cutoff = 1150, target = "sfx" } = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    // Slight warm detune for authentic lo-fi tape feel
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.detune.setValueAtTime((Math.random() - 0.5) * 6, now);

    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, now);
    filter.Q.setValueAtTime(0.7, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(env);
    env.connect(target === "ambience" ? this.ambienceGain : this.sfxGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.03);
    subOsc.stop(now + duration + 0.03);
  }

  // Ultra-subtle wooden kalimba tap for navigation & clicks
  playSoftTap() {
    if (!this.prefs.sfxEnabled) return;
    this.playTone(392, { duration: 0.09, gain: 0.055, type: "sine", cutoff: 900 });
  }

  // Gentle warm blip when executing code
  playRun() {
    if (!this.prefs.sfxEnabled) return;
    this.playTone(329.63, { duration: 0.16, gain: 0.065, type: "triangle", cutoff: 950 });
  }

  // Reassuring two-note detective clue chime
  playHint() {
    if (!this.prefs.sfxEnabled) return;
    this.playTone(440, { startOffset: 0, duration: 0.24, gain: 0.07, type: "triangle", cutoff: 1050 });
    this.playTone(392, { startOffset: 0.1, duration: 0.3, gain: 0.065, type: "sine", cutoff: 950 });
  }

  // Gentle leaf-chime when saving a note or syncing
  playNoteSave() {
    if (!this.prefs.sfxEnabled) return;
    this.playTone(349.23, { startOffset: 0, duration: 0.22, gain: 0.07, type: "triangle", cutoff: 1100 });
    this.playTone(440, { startOffset: 0.08, duration: 0.32, gain: 0.075, type: "sine", cutoff: 1200 });
  }

  // Calm, non-jarring muted wood/Rhodes double note when tests fail
  playFail() {
    if (!this.prefs.sfxEnabled) return;
    this.playTone(246.94, { startOffset: 0, duration: 0.22, gain: 0.08, type: "triangle", cutoff: 620 });
    this.playTone(220.0, { startOffset: 0.12, duration: 0.34, gain: 0.075, type: "sine", cutoff: 540 });
  }

  // Dreamy lo-fi Maj7 (Budding) or Maj9 (Evergreen) arpeggio on challenge pass!
  playSuccess(isEvergreen = true) {
    if (!this.prefs.sfxEnabled) return;
    const notes = isEvergreen
      ? [261.63, 329.63, 392.0, 493.88, 587.33] // Cmaj9
      : [261.63, 329.63, 392.0, 493.88];        // Cmaj7

    notes.forEach((freq, idx) => {
      this.playTone(freq, {
        startOffset: idx * 0.075,
        duration: 0.72,
        gain: 0.075,
        type: "triangle",
        cutoff: 1250,
      });
    });
  }

  // =========================================================================
  // Cozy Greenhouse Rain + Sparse Drifting Lo-Fi Rhodes Chords
  // =========================================================================
  startAmbience() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Smooth fade-in
    this.ambienceGain.gain.cancelScheduledValues(ctx.currentTime);
    this.ambienceGain.gain.setTargetAtTime(0.45, ctx.currentTime, 0.6);

    if (!this.rainNode) {
      // 3-second seamless soft brown/pink rain noise buffer
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        // Tiny occasional soft vinyl crackle pop
        if (Math.random() < 0.00018) {
          data[i] += (Math.random() - 0.5) * 0.14;
        }
        data[i] *= 1.4;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 520;

      const highpass = ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 95;

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.24;

      source.connect(highpass);
      highpass.connect(lowpass);
      lowpass.connect(rainGain);
      rainGain.connect(this.ambienceGain);
      source.start();

      this.rainNode = source;
    }

    // Gentle drifting lo-fi Rhodes chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
    const chords = [
      [130.81, 196.0, 246.94, 329.63], // Cmaj7
      [110.0, 196.0, 261.63, 329.63],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [146.83, 196.0, 246.94, 329.63], // G6
    ];

    const playNextChord = () => {
      if (!this.prefs.ambienceEnabled) return;
      const chord = chords[this.chordIndex % chords.length];
      this.chordIndex++;
      chord.forEach((freq, i) => {
        this.playTone(freq, {
          startOffset: i * 0.11,
          duration: 4.8,
          gain: 0.032,
          type: "sine",
          cutoff: 680,
          target: "ambience",
        });
      });
    };

    clearInterval(this.chordTimer);
    playNextChord();
    this.chordTimer = setInterval(playNextChord, 5800);
  }

  stopAmbience() {
    clearInterval(this.chordTimer);
    this.chordTimer = null;
    if (this.ambienceGain && this.ctx) {
      this.ambienceGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.ambienceGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.35);
    }
    if (this.rainNode) {
      const node = this.rainNode;
      this.rainNode = null;
      setTimeout(() => {
        try {
          node.stop();
          node.disconnect();
        } catch {}
      }, 900);
    }
  }
}

export const soundEngine = new LoFiSoundEngine();
