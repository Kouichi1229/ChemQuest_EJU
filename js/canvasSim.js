/**
 * HTML5 Canvas 2D Particle Renderer & Guided Collision Playback Engine.
 * Purely visual — NEVER computes chemical outcomes.
 * Always reconciles visual tokens with the scheduler's snapshotTokens at every phase.
 */

import { SUBSTANCES } from './substances.js';
import { PHASE_TYPES } from './reactionScheduler.js';

export class CanvasSim {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.ripples = [];
    this.floatingTexts = [];
    this.schedule = [];
    this.currentStep = 0;
    this.phaseElapsedMs = 0;
    this.speed = 1.0;
    this.isPlaying = false;
    this.rafId = null;
    this.lastTimestamp = 0;

    this.onPhaseChange = null;
    this.onComplete = null;
    this.onEffect = null;
    this.effectLabels = {
      dissociate: '解離!',
      neutralize: '+H₂O 中和!',
      react: '反應!'
    };

    this.resize();
  }

  resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    const width = rect && rect.width > 0 ? Math.floor(rect.width) : 560;
    const height = 360;
    const dpr = window.devicePixelRatio || 1;
    this.width = width;
    this.height = height;
    this.canvas.width = width * dpr;
    this.canvas.height = height * dpr;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  _spawnParticle(speciesId, x, y, vx, vy) {
    const sub = SUBSTANCES[speciesId] || {
      formula: speciesId,
      color: '#94a3b8',
      radius: 13,
      charge: 0
    };
    const pad = sub.radius + 14;
    const px = x ?? pad + Math.random() * Math.max(40, this.width - pad * 2);
    const py = y ?? pad + Math.random() * Math.max(40, this.height - pad * 2);
    const angle = Math.random() * Math.PI * 2;
    const baseSpeed = 0.45 + Math.random() * 0.45;
    return {
      speciesId,
      formula: sub.formula,
      color: sub.color,
      radius: sub.radius,
      charge: sub.charge || 0,
      x: px,
      y: py,
      vx: vx ?? Math.cos(angle) * baseSpeed,
      vy: vy ?? Math.sin(angle) * baseSpeed,
      pulse: 1.0
    };
  }

  setEffectLabels(labels) {
    this.effectLabels = { ...this.effectLabels, ...labels };
  }

  _spawnRipple(x, y, color = '#38bdf8') {
    this.ripples.push({
      x,
      y,
      radius: 10,
      maxRadius: 48,
      alpha: 0.9,
      color
    });
  }

  _spawnFloatingText(x, y, text, color = '#f8fafc') {
    this.floatingTexts.push({
      x,
      y: y - 10,
      text,
      alpha: 1.0,
      vy: -0.65,
      color
    });
  }

  /**
   * Reconcile particle array to match exact tokenMap counts.
   * Preserves existing positions for matching species to avoid jarring jumps.
   * Returns newly spawned particles so we can trigger visual effects at their coordinates.
   */
  _syncParticlesToTokens(tokenMap) {
    const nextParticles = [];
    const newlySpawned = [];
    const poolBySpecies = {};

    for (const p of this.particles) {
      if (!poolBySpecies[p.speciesId]) poolBySpecies[p.speciesId] = [];
      poolBySpecies[p.speciesId].push(p);
    }

    for (const [speciesId, count] of Object.entries(tokenMap || {})) {
      const targetCount = Math.max(0, Math.round(count));
      const existing = poolBySpecies[speciesId] || [];
      for (let i = 0; i < targetCount; i++) {
        if (i < existing.length) {
          existing[i].pulse = 1.0;
          nextParticles.push(existing[i]);
        } else {
          const spawned = this._spawnParticle(speciesId);
          spawned.pulse = 1.45;
          nextParticles.push(spawned);
          newlySpawned.push(spawned);
        }
      }
    }

    this.particles = nextParticles;
    return newlySpawned;
  }

  _triggerPhaseEffects(event, newlySpawned) {
    if (!event) return;
    if (event.phase === PHASE_TYPES.DISSOCIATION) {
      const sample = newlySpawned.slice(0, 5);
      sample.forEach((p, idx) => {
        this._spawnRipple(p.x, p.y, '#facc15');
        if (idx === 0) {
          this._spawnFloatingText(p.x, p.y, this.effectLabels.dissociate, '#fde047');
        }
      });
      if (sample.length > 0) this.onEffect?.('dissociate');
    } else if (event.phase === PHASE_TYPES.COLLISION || (event.phase === PHASE_TYPES.FINAL && newlySpawned.length > 0)) {
      const hasWater = newlySpawned.some((p) => p.speciesId === 'H2O');
      const sample = newlySpawned.slice(0, 6);
      sample.forEach((p, idx) => {
        this._spawnRipple(p.x, p.y, hasWater ? '#38bdf8' : '#a855f7');
        if (idx < 2) {
          const label = hasWater ? this.effectLabels.neutralize : this.effectLabels.react;
          this._spawnFloatingText(p.x, p.y, label, '#7dd3fc');
        }
      });
      if (sample.length > 0) this.onEffect?.('collision');
    }
  }

  loadPreview(tokenMap) {
    this.stopLoop();
    this.schedule = [];
    this.ripples = [];
    this.floatingTexts = [];
    this.currentStep = 0;
    this.isPlaying = false;
    this._syncParticlesToTokens(tokenMap);
    this._startAmbientLoop();
  }

  loadSchedule(schedule, { onPhaseChange, onComplete, onEffect } = {}) {
    this.stopLoop();
    this.schedule = schedule || [];
    this.ripples = [];
    this.floatingTexts = [];
    this.currentStep = 0;
    this.phaseElapsedMs = 0;
    this.isPlaying = false;
    this.onPhaseChange = onPhaseChange || null;
    this.onComplete = onComplete || null;
    this.onEffect = onEffect || null;

    if (this.schedule.length > 0) {
      this._syncParticlesToTokens(this.schedule[0].snapshotTokens);
      this.onPhaseChange?.(this.schedule[0], 0, this.schedule.length);
    }
    this.draw();
  }

  play() {
    if (this.schedule.length === 0) return;
    if (this.currentStep >= this.schedule.length - 1) {
      // Already at final step
      this.isPlaying = false;
      this.draw();
      this._startAmbientLoop();
      this.onComplete?.();
      return;
    }
    this.isPlaying = true;
    this.lastTimestamp = performance.now();
    this._startLoop();
  }

  pause() {
    this.isPlaying = false;
    this.stopLoop();
    this.draw();
  }

  stepForward() {
    if (this.schedule.length === 0) return false;
    this.pause();

    if (this.currentStep < this.schedule.length - 1) {
      this.currentStep += 1;
      this.phaseElapsedMs = 0;
      const event = this.schedule[this.currentStep];
      const newlySpawned = this._syncParticlesToTokens(event.snapshotTokens);
      this._triggerPhaseEffects(event, newlySpawned);
      this.onPhaseChange?.(event, this.currentStep, this.schedule.length);
      this.draw();
      this._startAmbientLoop();

      if (this.currentStep >= this.schedule.length - 1) {
        this.onComplete?.();
      }
      return true;
    }
    return false;
  }

  replay() {
    if (this.schedule.length === 0) return;
    this.pause();
    this.currentStep = 0;
    this.phaseElapsedMs = 0;
    const first = this.schedule[0];
    this._syncParticlesToTokens(first.snapshotTokens);
    this.onPhaseChange?.(first, 0, this.schedule.length);
    this.play();
  }

  setSpeed(multiplier) {
    this.speed = Math.max(0.25, Number(multiplier) || 1.0);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _startAmbientLoop() {
    this.stopLoop();
    this.lastTimestamp = performance.now();
    const tick = (now) => {
      if (this.isPlaying) return;
      const dt = Math.max(0, Math.min(50, now - this.lastTimestamp));
      this.lastTimestamp = now;
      this._updatePhysics(dt * this.speed);
      this.draw();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  _startLoop() {
    this.stopLoop();
    this.lastTimestamp = performance.now();
    const tick = (now) => {
      if (!this.isPlaying) return;

      const dt = Math.max(0, Math.min(50, now - this.lastTimestamp));
      this.lastTimestamp = now;

      this._updatePhysics(dt * this.speed);

      if (this.schedule.length > 0) {
        if (this.currentStep >= this.schedule.length - 1) {
          this.isPlaying = false;
          this.draw();
          this._startAmbientLoop();
          this.onComplete?.();
          return;
        }

        const currentEvent = this.schedule[this.currentStep];
        this.phaseElapsedMs += dt * this.speed;

        // Guided attraction effect during COLLISION phase
        if (currentEvent.phase === PHASE_TYPES.COLLISION) {
          this._applyGuidedAttraction();
        }

        if (this.phaseElapsedMs >= currentEvent.durationMs) {
          this.phaseElapsedMs = 0;
          if (this.currentStep < this.schedule.length - 1) {
            this.currentStep += 1;
            const nextEvent = this.schedule[this.currentStep];
            const newlySpawned = this._syncParticlesToTokens(nextEvent.snapshotTokens);
            this._triggerPhaseEffects(nextEvent, newlySpawned);
            this.onPhaseChange?.(nextEvent, this.currentStep, this.schedule.length);

            if (this.currentStep >= this.schedule.length - 1) {
              this.isPlaying = false;
              this.draw();
              this._startAmbientLoop();
              this.onComplete?.();
              return;
            }
          }
        }
      }

      this.draw();
      if (this.isPlaying) {
        this.rafId = requestAnimationFrame(tick);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  _applyGuidedAttraction() {
    // Gently pull H+ toward OH- or H2 toward O2 for visual collision clarity
    const attractPairs = [
      ['H_plus', 'OH_minus'],
      ['H2', 'O2'],
      ['C', 'O2']
    ];
    for (const [aId, bId] of attractPairs) {
      const groupA = this.particles.filter((p) => p.speciesId === aId);
      const groupB = this.particles.filter((p) => p.speciesId === bId);
      const count = Math.min(groupA.length, groupB.length);
      for (let i = 0; i < count; i++) {
        const a = groupA[i];
        const b = groupB[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const force = 0.08;
        a.vx += (dx / dist) * force;
        a.vy += (dy / dist) * force;
        b.vx -= (dx / dist) * force;
        b.vy -= (dy / dist) * force;
      }
    }
  }

  _updatePhysics(dtMs) {
    const scale = dtMs / 16.67;
    for (const p of this.particles) {
      // Clamp velocity
      const maxV = 2.2;
      const speed = Math.hypot(p.vx, p.vy);
      if (speed > maxV) {
        p.vx = (p.vx / speed) * maxV;
        p.vy = (p.vy / speed) * maxV;
      }

      p.x += p.vx * scale;
      p.y += p.vy * scale;

      const pad = p.radius + 8;
      if (p.x < pad) {
        p.x = pad;
        p.vx = Math.abs(p.vx);
      } else if (p.x > this.width - pad) {
        p.x = this.width - pad;
        p.vx = -Math.abs(p.vx);
      }
      if (p.y < pad) {
        p.y = pad;
        p.vy = Math.abs(p.vy);
      } else if (p.y > this.height - pad) {
        p.y = this.height - pad;
        p.vy = -Math.abs(p.vy);
      }

      if (p.pulse > 1.0) {
        p.pulse = Math.max(1.0, p.pulse - 0.02 * scale);
      }
    }

    // Update energy ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.radius += 1.6 * scale;
      r.alpha -= 0.03 * scale;
      if (r.alpha <= 0 || r.radius >= r.maxRadius) {
        this.ripples.splice(i, 1);
      }
    }

    // Update floating collision texts
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y += ft.vy * scale;
      ft.alpha -= 0.02 * scale;
      if (ft.alpha <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle lab grid background
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    const grid = 36;
    for (let x = grid; x < this.width; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = grid; y < this.height; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // Draw particles
    for (const p of this.particles) {
      const r = p.radius * p.pulse;

      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();

      // Charge ring indicator for ions
      if (p.charge !== 0) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 3, 0, Math.PI * 2);
        ctx.strokeStyle = p.charge > 0 ? '#fda4af' : '#67e8f9';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Formula label
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.formula, p.x, p.y);
    }

    // Draw energy ripple rings
    for (const r of this.ripples) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = Math.max(0, r.alpha);
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    // Draw floating text labels (+H2O, 解離!)
    for (const ft of this.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.alpha);
      ctx.font = 'bold 13px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = ft.color;
      ctx.textAlign = 'center';
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 4;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }
}
