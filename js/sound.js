/**
 * Lightweight Web Audio API 8-bit Sound Synthesizer.
 * Pure browser audio — zero external assets required.
 */

class SoundEffects {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  _ensureContext() {
    if (this.muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone({ freq = 440, endFreq = null, duration = 0.08, type = 'sine', gain = 0.08, delay = 0 }) {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    amp.gain.setValueAtTime(0.001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _noise({ duration = 0.45, startCutoff = 900, endCutoff = 80, gain = 0.14, delay = 0 }) {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(startCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, endCutoff), now + duration);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  /** 復古 8-bit 按鍵音 */
  playClick() {
    this._tone({ freq: 660, endFreq: 880, duration: 0.045, type: 'square', gain: 0.05 });
  }

  /** 採集獲得道具的上升三連音 */
  playCollect() {
    this._tone({ freq: 523.25, duration: 0.08, type: 'square', gain: 0.055, delay: 0 });
    this._tone({ freq: 659.25, duration: 0.08, type: 'square', gain: 0.055, delay: 0.075 });
    this._tone({ freq: 783.99, duration: 0.12, type: 'square', gain: 0.06, delay: 0.15 });
    this._tone({ freq: 1046.5, duration: 0.18, type: 'triangle', gain: 0.07, delay: 0.22 });
  }

  /** 倒藥水氣泡音效 */
  playPour() {
    const bubbles = [
      { freq: 260, endFreq: 480, delay: 0, dur: 0.07 },
      { freq: 340, endFreq: 580, delay: 0.07, dur: 0.07 },
      { freq: 290, endFreq: 520, delay: 0.14, dur: 0.08 },
      { freq: 380, endFreq: 680, delay: 0.22, dur: 0.08 },
      { freq: 440, endFreq: 760, delay: 0.30, dur: 0.09 }
    ];
    for (const b of bubbles) {
      this._tone({ freq: b.freq, endFreq: b.endFreq, duration: b.dur, type: 'sine', gain: 0.075, delay: b.delay });
    }
  }

  playDissociate() {
    this._tone({ freq: 440, endFreq: 880, duration: 0.14, type: 'sine', gain: 0.07 });
    this._tone({ freq: 660, endFreq: 990, duration: 0.12, type: 'sine', gain: 0.05, delay: 0.05 });
  }

  playCollision() {
    this._tone({ freq: 320, endFreq: 640, duration: 0.12, type: 'triangle', gain: 0.09 });
  }

  /** 調藥成功與蓋章的和風清脆鈴聲 */
  playSuccess() {
    // Stamp thud
    this._tone({ freq: 180, endFreq: 90, duration: 0.07, type: 'triangle', gain: 0.09, delay: 0 });
    // Japanese pentatonic bell chimes (D5 - G5 - A5 - D6)
    this._tone({ freq: 587.33, duration: 0.16, type: 'sine', gain: 0.08, delay: 0.04 });
    this._tone({ freq: 783.99, duration: 0.18, type: 'sine', gain: 0.08, delay: 0.13 });
    this._tone({ freq: 880.0, duration: 0.2, type: 'sine', gain: 0.085, delay: 0.22 });
    this._tone({ freq: 1174.66, duration: 0.38, type: 'sine', gain: 0.1, delay: 0.31 });
    this._tone({ freq: 2349.32, duration: 0.32, type: 'triangle', gain: 0.04, delay: 0.31 });
  }

  /** 調藥失敗炸鍋的低頻爆炸聲 */
  playExplode() {
    this._noise({ duration: 0.55, startCutoff: 950, endCutoff: 70, gain: 0.15, delay: 0 });
    this._tone({ freq: 140, endFreq: 32, duration: 0.48, type: 'sawtooth', gain: 0.1, delay: 0 });
    this._tone({ freq: 95, endFreq: 28, duration: 0.52, type: 'square', gain: 0.06, delay: 0.03 });
  }

  playError() {
    this._tone({ freq: 220, endFreq: 160, duration: 0.18, type: 'sawtooth', gain: 0.05 });
  }
}

export const soundFX = new SoundEffects();
