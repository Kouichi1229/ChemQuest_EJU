/**
 * ChemQuest Main Application Controller.
 * Manages:
 * - Laboratory State Machine (IDLE / CONFIGURING / CALCULATING / ANIMATING / PAUSED / RESULT / ERROR)
 * - Step Focus Spotlight (Step 1 Prediction -> Step 2 Configure -> Step 3 Observe -> Step 4 Reason)
 * - Independent RPG Progression & localStorage persistence
 * - Bilingual (default) / zh-TW / ja-JP i18n rendering
 * - Web Audio synthesized sound effects & EJU solution breakdown
 */

import { SUBSTANCES, DEFAULT_TOKEN_SCALE_MOL } from './substances.js';
import { CHAPTERS, LEVELS } from './levels.js';
import { runSimulation } from './reactionEngine.js';
import { molesToTokens } from './equilibriumEngine.js';
import { validateReactionDefinition } from './chemistryValidator.js';
import { buildReactionSchedule, PHASE_TYPES } from './reactionScheduler.js';
import { CanvasSim } from './canvasSim.js';
import { t, pickText } from './i18n.js';
import { soundFX } from './sound.js';
import { bootRPG } from './rpg/app.js';

export const LAB_STATES = {
  IDLE: 'IDLE',
  CONFIGURING: 'CONFIGURING',
  CALCULATING: 'CALCULATING',
  ANIMATING: 'ANIMATING',
  PAUSED: 'PAUSED',
  RESULT: 'RESULT',
  ERROR: 'ERROR'
};

const STORAGE_KEY = 'chemquest_save_v1';

const RANKS = [
  { minXp: 0, key: 'rank_trainee' },
  { minXp: 200, key: 'rank_junior' },
  { minXp: 500, key: 'rank_researcher' },
  { minXp: 900, key: 'rank_senior' },
  { minXp: 1400, key: 'rank_master' }
];

class ChemQuestApp {
  constructor() {
    this.saveData = this._loadSave();
    this.lang = this.saveData.lang || 'bilingual';
    this.muted = Boolean(this.saveData.muted);
    soundFX.setMuted(this.muted);

    this.labState = LAB_STATES.IDLE;
    this.currentLevelIndex = Math.min(
      this.saveData.currentLevelIndex || 0,
      LEVELS.length - 1
    );

    this.inputMoles = {};
    this.simState = null;
    this.schedule = [];
    this.currentPhaseEvent = null;
    this.selectedPrediction = null;
    this.hintUsed = false;
    this.attempts = 0;
    this.levelSolvedThisRun = false;
    this.hasIgnitedThisRun = false;
    this.selectedSealContainer = null;
    this.isRpgMode = true;
    this.activeQuest = null;
    this.questLevelOverride = null;
    this.onQuestSimulationCallback = null;
    this.onQuestSolvedCallback = null;
    this.onAnswerErrorCallback = null;
    this.onLangChangeCallback = null;
    this.getBagStockForSubstance = null;
    this.onAdjustSubstanceInRpg = null;
    this.onIgniteInRpg = null;
    this.onResetInRpg = null;
    this.onPourInRpg = null;
    this.onPrepareRpgSimulation = null;

    this.canvasSim = new CanvasSim(document.getElementById('reaction-canvas'));
    window.addEventListener('resize', () => {
      this.canvasSim.resize();
      this.canvasSim.draw();
    });

    this._validateAllLevels();
    this._bindEvents();
    this.loadLevel(this.currentLevelIndex);
  }

  _loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lang: parsed.lang || 'bilingual',
          muted: Boolean(parsed.muted),
          xp: Number(parsed.xp) || 0,
          currentLevelIndex: Number(parsed.currentLevelIndex) || 0,
          completed: parsed.completed || {}
        };
      }
    } catch {
      // Ignore storage errors
    }
    return {
      lang: 'bilingual',
      muted: false,
      xp: 0,
      currentLevelIndex: 0,
      completed: {}
    };
  }

  _persistSave() {
    try {
      this.saveData.lang = this.lang;
      this.saveData.muted = this.muted;
      this.saveData.currentLevelIndex = this.currentLevelIndex;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.saveData));
    } catch {
      // Ignore storage errors
    }
  }

  _validateAllLevels() {
    for (const lvl of LEVELS) {
      const res = validateReactionDefinition(lvl.reaction);
      if (!res.valid) {
        console.warn(`Level ${lvl.id} reaction validation warnings:`, res.errors);
      }
    }
  }

  get currentLevel() {
    if (this.isRpgMode) {
      return this.questLevelOverride || null;
    }
    return LEVELS[this.currentLevelIndex];
  }

  setQuestMode(quest, questLevelConfig = null) {
    this.isRpgMode = true;
    this.blindExploreMode = false;
    this.activeQuest = quest || null;
    this.questLevelOverride = questLevelConfig || null;
    this.resetLevel();
  }

  setPracticeMode() {
    this.isRpgMode = false;
    this.blindExploreMode = false;
    this.activeQuest = null;
    this.questLevelOverride = null;
    this.loadLevel(this.currentLevelIndex);
  }

  _getRankKey(xp) {
    let key = RANKS[0].key;
    for (const r of RANKS) {
      if (xp >= r.minXp) key = r.key;
    }
    return key;
  }

  _setLabState(nextState) {
    this.labState = nextState;
    const badge = document.getElementById('lab-state-badge');
    if (badge) {
      badge.textContent = t(`state_${nextState}`, this.lang);
      badge.dataset.state = nextState;
    }
    this._updatePlaybackButtons();
    this._updateEquationHighlight();
    this._updateStepFocus();
  }

  _updateEquationHighlight() {
    const eqBanner = document.getElementById('equation-banner');
    if (!eqBanner) return;
    const isReactingPhase =
      this.labState === LAB_STATES.ANIMATING ||
      (this.labState === LAB_STATES.PAUSED &&
        this.currentPhaseEvent &&
        this.currentPhaseEvent.phase !== PHASE_TYPES.INITIAL);
    eqBanner.classList.toggle('eq-reacting', Boolean(isReactingPhase));
  }

  _updateStepFocus() {
    let activeStep = 1;
    if (this.labState === LAB_STATES.RESULT) {
      activeStep = 4;
    } else if (
      this.labState === LAB_STATES.ANIMATING ||
      this.labState === LAB_STATES.PAUSED ||
      this.labState === LAB_STATES.CALCULATING
    ) {
      activeStep = 3;
    } else if (this.selectedPrediction !== null || this.labState === LAB_STATES.CONFIGURING) {
      activeStep = 2;
    } else {
      activeStep = 1;
    }

    for (let step = 1; step <= 4; step++) {
      const card = document.getElementById(`step-${step}-card`);
      if (!card) continue;
      const isCurrent = step === activeStep && !this.levelSolvedThisRun;
      card.classList.toggle('step-active', isCurrent);
      card.classList.toggle('step-dimmed', !isCurrent && !this.levelSolvedThisRun && step > activeStep);

      const badge = card.querySelector('.step-badge');
      if (badge) {
        badge.textContent = t('step_next_badge', this.lang);
        badge.classList.toggle('hidden', !isCurrent);
      }
    }
  }

  _bindEvents() {
    // Mute toggle
    document.getElementById('btn-mute').addEventListener('click', () => {
      this.muted = !this.muted;
      soundFX.setMuted(this.muted);
      this._persistSave();
      this._renderHeader();
    });

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundFX.playClick();
        this.lang = btn.dataset.lang;
        this._persistSave();
        this.renderAll();
        if (this.onLangChangeCallback) {
          this.onLangChangeCallback(this.lang);
        }
      });
    });

    // Level selector
    document.getElementById('level-select').addEventListener('change', (e) => {
      const idx = Number(e.target.value);
      if (!Number.isNaN(idx)) {
        this.loadLevel(idx);
      }
    });

    // Hint toggle
    document.getElementById('btn-hint').addEventListener('click', () => {
      const box = document.getElementById('hint-box');
      const isHidden = box.classList.toggle('hidden');
      if (!isHidden) {
        this.hintUsed = true;
      }
    });

    // Start & Reset
    document.getElementById('btn-start').addEventListener('click', () => this.startReaction());
    document.getElementById('btn-reset').addEventListener('click', () => this.resetLevel());

    // Playback controls
    document.getElementById('btn-play').addEventListener('click', () => {
      if (this.schedule.length === 0) {
        this.startReaction({ autoPlay: true });
        return;
      }
      if (
        this.labState === LAB_STATES.RESULT ||
        this.canvasSim.currentStep >= this.schedule.length - 1
      ) {
        this._setLabState(LAB_STATES.ANIMATING);
        this.canvasSim.replay();
        return;
      }
      this._setLabState(LAB_STATES.ANIMATING);
      this.canvasSim.play();
    });

    document.getElementById('btn-pause').addEventListener('click', () => {
      if (this.labState === LAB_STATES.ANIMATING) {
        this.canvasSim.pause();
        this._setLabState(LAB_STATES.PAUSED);
      }
    });

    document.getElementById('btn-step').addEventListener('click', () => {
      if (this.schedule.length === 0) {
        this.startReaction({ autoPlay: false });
        if (this.schedule.length > 1) {
          const advanced = this.canvasSim.stepForward();
          if (advanced) {
            this._setLabState(
              this.canvasSim.currentStep >= this.schedule.length - 1
                ? LAB_STATES.RESULT
                : LAB_STATES.PAUSED
            );
            if (this.labState === LAB_STATES.RESULT) this._renderCalculationSection();
          }
        }
        return;
      }
      if (this.labState === LAB_STATES.RESULT) return;
      const advanced = this.canvasSim.stepForward();
      if (advanced) {
        if (this.canvasSim.currentStep >= this.schedule.length - 1) {
          this._setLabState(LAB_STATES.RESULT);
          this._renderCalculationSection();
          if ((this.activeQuest || this.blindExploreMode) && this.onQuestSimulationCallback) {
            this.onQuestSimulationCallback(this.simState, this.inputMoles);
          }
        } else {
          this._setLabState(LAB_STATES.PAUSED);
        }
      }
    });

    document.getElementById('btn-replay').addEventListener('click', () => {
      if (this.schedule.length === 0) return;
      this._setLabState(LAB_STATES.ANIMATING);
      this.canvasSim.replay();
    });

    document.getElementById('speed-select').addEventListener('change', (e) => {
      this.canvasSim.setSpeed(Number(e.target.value));
    });

    // Submit answer
    document.getElementById('btn-submit-answer').addEventListener('click', () => {
      this.checkAnswer();
    });

    // Next level
    document.getElementById('btn-next-level').addEventListener('click', () => {
      if (this.currentLevelIndex < LEVELS.length - 1) {
        this.loadLevel(this.currentLevelIndex + 1);
      }
    });
  }

  loadLevel(index) {
    this.currentLevelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    this._persistSave();
    this.resetLevel();
  }

  resetLevel() {
    if (this.isRpgMode && this.onResetInRpg) {
      this.onResetInRpg(this.hasIgnitedThisRun);
    }
    const lvl = this.currentLevel;
    this.inputMoles = {};
    if (lvl) {
      for (const ctrl of lvl.controls) {
        this.inputMoles[ctrl.id] = this.isRpgMode ? 0 : ctrl.default;
      }
    }
    this.simState = null;
    this.schedule = [];
    this.currentPhaseEvent = null;
    this.selectedPrediction = null;
    this.hintUsed = false;
    this.attempts = 0;
    this.levelSolvedThisRun = false;
    this.hasIgnitedThisRun = false;
    this.selectedSealContainer = null;

    document.getElementById('hint-box').classList.add('hidden');
    document.getElementById('answer-input').value = '';
    document.getElementById('feedback-box').className = 'feedback-box hidden';
    document.getElementById('solution-box').classList.add('hidden');
    document.getElementById('btn-next-level').classList.add('hidden');
    document.getElementById('phase-banner').textContent = t('state_IDLE', this.lang);

    this._setLabState(LAB_STATES.IDLE);
    this._updatePreviewTokens();
    this.renderAll();
  }

  _updatePreviewTokens() {
    const tokens = {};
    for (const [id, mol] of Object.entries(this.inputMoles)) {
      const count = molesToTokens(mol, DEFAULT_TOKEN_SCALE_MOL);
      if (count > 0) tokens[id] = count;
    }
    this.canvasSim.loadPreview(tokens);
  }

  adjustReactant(id, delta) {
    if (this.labState === LAB_STATES.ANIMATING || !this.currentLevel) return;
    if (this.isRpgMode && this.hasIgnitedThisRun) {
      soundFX.playError();
      return;
    }
    const ctrl = this.currentLevel.controls.find((c) => c.id === id);
    if (!ctrl) return;
    const next = Math.round((this.inputMoles[id] + delta) * 100) / 100;
    if (next < ctrl.min || next > ctrl.max) return;

    if (this.isRpgMode && this.onAdjustSubstanceInRpg) {
      const ok = this.onAdjustSubstanceInRpg(id, delta);
      if (!ok) return;
    }

    this.inputMoles[id] = next;

    if (delta > 0 && this.isRpgMode && this.onPourInRpg) {
      this.onPourInRpg();
    } else {
      soundFX.playClick();
    }

    // Reset any prior simulation result when inputs change
    this.simState = null;
    this.schedule = [];
    this.currentPhaseEvent = null;
    this._setLabState(LAB_STATES.CONFIGURING);
    this._updatePreviewTokens();
    this._renderControls();
    this._renderSpeciesTable();
  }

  startReaction({ autoPlay = true } = {}) {
    const lvl = this.currentLevel;
    if (!lvl) return;
    if (this.isRpgMode) {
      const totalMoles = Object.values(this.inputMoles).reduce((sum, v) => sum + (Number(v) || 0), 0);
      if (totalMoles <= 0) {
        const feedback = document.getElementById('feedback-box');
        if (feedback) {
          feedback.className = 'feedback-box warning';
          feedback.textContent = '藥鍋是空的！請先點擊下方背包快捷列投入材料再點火！';
        }
        soundFX.playError();
        return;
      }
      this.hasIgnitedThisRun = true;
      this.onPrepareRpgSimulation?.(this.inputMoles);
      if (this.onIgniteInRpg) {
        this.onIgniteInRpg();
      }
      this._renderControls();
    }
    this._setLabState(LAB_STATES.CALCULATING);
    soundFX.playPour();

    this.canvasSim.setEffectLabels({
      dissociate: t('fx_dissociate', this.lang),
      neutralize: t('fx_neutralize', this.lang),
      react: t('fx_react', this.lang)
    });

    try {
      this.simState = runSimulation(lvl.reaction, this.inputMoles);
      this.schedule = buildReactionSchedule(lvl.reaction, this.simState);
    } catch (err) {
      console.error(err);
      this._setLabState(LAB_STATES.ERROR);
      return;
    }

    this.canvasSim.loadSchedule(this.schedule, {
      onPhaseChange: (event, stepIdx, totalSteps) => {
        this.currentPhaseEvent = event;
        const banner = document.getElementById('phase-banner');
        banner.textContent = `[${stepIdx + 1}/${totalSteps}] ${t(event.labelKey, this.lang)}`;
        this._renderSpeciesTable();
        this._updateEquationHighlight();
      },
      onEffect: (fxType) => {
        if (fxType === 'dissociate') {
          soundFX.playDissociate();
        } else if (fxType === 'collision') {
          soundFX.playCollision();
        }
      },
      onComplete: () => {
        this._setLabState(LAB_STATES.RESULT);
        this._renderSpeciesTable();
        this._renderCalculationSection();
        if ((this.activeQuest || this.blindExploreMode) && this.onQuestSimulationCallback) {
          this.onQuestSimulationCallback(this.simState, this.inputMoles);
        }
      }
    });

    if (autoPlay) {
      this._setLabState(LAB_STATES.ANIMATING);
      this.canvasSim.play();
    } else {
      this._setLabState(LAB_STATES.PAUSED);
    }
  }

  checkAnswer() {
    const lvl = this.currentLevel;
    if (!lvl) return;
    const feedback = document.getElementById('feedback-box');

    if (!this.simState || this.labState !== LAB_STATES.RESULT) {
      feedback.className = 'feedback-box warning';
      feedback.textContent = t('msg_run_experiment_first', this.lang);
      soundFX.playError();
      return;
    }

    // 1. Interaction Check (did user set the mission's required reactant moles?)
    for (const [id, targetMol] of Object.entries(lvl.targetInputs || {})) {
      const actual = Number(this.inputMoles[id]) || 0;
      if (Math.abs(actual - targetMol) > 0.01) {
        this.attempts += 1;
        feedback.className = 'feedback-box error';
        feedback.textContent = t('err_INPUT_MISMATCH_ERROR', this.lang);
        soundFX.playError();
        if (this.onAnswerErrorCallback) this.onAnswerErrorCallback('INPUT_MISMATCH_ERROR');
        return;
      }
    }

    // 2. Calculation Check
    const rawVal = document.getElementById('answer-input').value.trim();
    const numVal = Number(rawVal);
    if (rawVal === '' || Number.isNaN(numVal)) {
      this.attempts += 1;
      feedback.className = 'feedback-box error';
      feedback.textContent = t('err_ARITHMETIC_ERROR', this.lang);
      soundFX.playError();
      return;
    }

    const calc = lvl.calculation;
    if (Math.abs(numVal - calc.expected) <= calc.tolerance) {
      // Success! Calculate 1-3 stars
      let stars = 3;
      if (this.hintUsed) stars -= 1;
      if (this.attempts > 0) stars -= 1;
      stars = Math.max(1, stars);

      const prev = this.saveData.completed[lvl.id];
      let earnedXp = 0;
      if (!prev) {
        earnedXp = lvl.xpReward;
        this.saveData.xp += earnedXp;
      }
      this.saveData.completed[lvl.id] = {
        stars: Math.max(stars, prev?.stars || 0)
      };
      this.levelSolvedThisRun = true;
      this._persistSave();

      soundFX.playSuccess();

      feedback.className = 'feedback-box success';
      const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      feedback.textContent = `${starStr}  ${t('msg_success', this.lang, { xp: earnedXp })}`;

      // Show EJU Solution Breakdown
      if (lvl.solutionSteps) {
        document.getElementById('solution-title').textContent = t('solution_title', this.lang);
        document.getElementById('solution-steps').textContent = pickText(lvl.solutionSteps, this.lang);
        document.getElementById('solution-box').classList.remove('hidden');
      }

      if (!this.isRpgMode && this.currentLevelIndex < LEVELS.length - 1) {
        document.getElementById('btn-next-level').classList.remove('hidden');
      }
      this._updateStepFocus();
      this._renderSpeciesTable();
      this._renderCalculationSection();
      this._renderHeader();
      this._renderLevelSelector();

      if (this.isRpgMode && this.activeQuest && this.onQuestSolvedCallback) {
        this.onQuestSolvedCallback(this.activeQuest);
      }
    } else {
      this.attempts += 1;
      const errCode = calc.diagnoseError ? calc.diagnoseError(numVal) : 'ARITHMETIC_ERROR';
      feedback.className = 'feedback-box error';
      feedback.textContent = t(`err_${errCode}`, this.lang);
      soundFX.playError();
      this._renderCalculationSection();
      if (this.onAnswerErrorCallback) this.onAnswerErrorCallback(errCode);
    }
  }

  _updatePlaybackButtons() {
    const hasSchedule = this.schedule.length > 0;
    const isAnimating = this.labState === LAB_STATES.ANIMATING;
    const isResult = this.labState === LAB_STATES.RESULT;
    document.getElementById('btn-play').disabled = !hasSchedule || isAnimating;
    document.getElementById('btn-pause').disabled = !isAnimating;
    document.getElementById('btn-step').disabled = isAnimating || isResult;
    document.getElementById('btn-replay').disabled = !hasSchedule;
  }

  renderAll() {
    this._renderHeader();
    this._renderLevelSelector();
    this._renderMissionAndPrediction();
    this._renderControls();
    this._renderSpeciesTable();
    this._renderCalculationSection();
    this._renderLegend();
    this._setLabState(this.labState);
  }

  _renderHeader() {
    document.getElementById('app-title').textContent = t('app_title', this.lang);
    document.getElementById('rank-badge').textContent = t(
      this._getRankKey(this.saveData.xp),
      this.lang
    );
    document.getElementById('xp-text').textContent = `${this.saveData.xp} XP`;
    const nextRank = RANKS.find((r) => r.minXp > this.saveData.xp) || RANKS[RANKS.length - 1];
    const pct = Math.min(100, Math.round((this.saveData.xp / Math.max(200, nextRank.minXp)) * 100));
    document.getElementById('xp-fill').style.width = `${pct}%`;

    const muteBtn = document.getElementById('btn-mute');
    muteBtn.textContent = t(this.muted ? 'sound_off' : 'sound_on', this.lang);
    muteBtn.setAttribute('aria-pressed', String(this.muted));

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === this.lang);
      const key =
        btn.dataset.lang === 'bilingual'
          ? 'lang_bilingual'
          : btn.dataset.lang === 'zh-TW'
            ? 'lang_zh'
            : 'lang_ja';
      btn.textContent = t(key, this.lang);
    });
  }

  _renderLevelSelector() {
    const select = document.getElementById('level-select');
    select.innerHTML = '';
    for (const ch of CHAPTERS) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = pickText(ch.title, this.lang);
      LEVELS.forEach((lvl, idx) => {
        if (lvl.chapterId !== ch.id) return;
        const opt = document.createElement('option');
        opt.value = idx;
        const done = this.saveData.completed[lvl.id];
        const stars = done ? ` (${'★'.repeat(done.stars)})` : '';
        opt.textContent = `${pickText(lvl.title, this.lang)}${stars}`;
        if (idx === this.currentLevelIndex) opt.selected = true;
        optgroup.appendChild(opt);
      });
      select.appendChild(optgroup);
    }
  }

  _renderMissionAndPrediction() {
    const lvl = this.currentLevel;

    document.getElementById('col-mission-title').textContent = t('col_mission', this.lang);
    document.getElementById('col-canvas-title').textContent = t('col_canvas', this.lang);
    document.getElementById('col-analysis-title').textContent = t('col_analysis', this.lang);
    document.getElementById('particle-scale-banner').textContent = t('particle_scale_banner', this.lang);

    document.getElementById('btn-hint').textContent = t('btn_hint', this.lang);
    document.getElementById('btn-start').textContent = t(
      this.isRpgMode ? 'btn_start_rpg' : 'btn_start',
      this.lang
    );
    document.getElementById('btn-reset').textContent = t('btn_reset', this.lang);
    document.getElementById('btn-play').textContent = t('btn_play', this.lang);
    document.getElementById('btn-pause').textContent = t('btn_pause', this.lang);
    document.getElementById('btn-step').textContent = t('btn_step', this.lang);
    document.getElementById('btn-replay').textContent = t('btn_replay', this.lang);
    document.getElementById('speed-label').textContent = t('speed_label', this.lang);

    // In RPG mode, hide V1.1 chapter/mission header & hint card (shown in RPG quest banner instead)
    const hideLegacyMission = this.isRpgMode;
    document.getElementById('step-1-card').classList.toggle('hidden', hideLegacyMission);
    document.getElementById('eju-domain-tag').classList.toggle('hidden', hideLegacyMission);
    document.getElementById('level-title').classList.toggle('hidden', hideLegacyMission);
    document.getElementById('mission-desc').classList.toggle('hidden', hideLegacyMission);
    document.getElementById('btn-hint').classList.toggle('hidden', hideLegacyMission);
    if (hideLegacyMission) {
      document.getElementById('hint-box').classList.add('hidden');
    }

    const eqBanner = document.getElementById('equation-banner');
    document.getElementById('prediction-title').textContent = t('prediction_title', this.lang);
    const predContainer = document.getElementById('prediction-options');
    predContainer.innerHTML = '';

    if (!lvl) {
      eqBanner.textContent = '';
      document.getElementById('prediction-question').textContent = t('rpg_no_quest_prompt', this.lang);
      return;
    }

    const ch = CHAPTERS.find((c) => c.id === lvl.chapterId);
    document.getElementById('eju-domain-tag').textContent = pickText(ch?.ejuDomain, this.lang);
    document.getElementById('level-title').textContent = pickText(lvl.title, this.lang);
    document.getElementById('mission-desc').textContent = pickText(lvl.mission, this.lang);

    if (lvl.equationHtml) {
      eqBanner.innerHTML = lvl.equationHtml;
    } else {
      eqBanner.textContent = lvl.equationDisplay;
    }

    document.getElementById('hint-box').textContent = pickText(lvl.hint, this.lang);

    // Prediction card
    document.getElementById('prediction-question').textContent = pickText(
      lvl.prediction.question,
      this.lang
    );
    for (const opt of lvl.prediction.options) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pred-btn';
      btn.textContent = pickText(opt.label, this.lang);
      if (this.selectedPrediction === opt.value) {
        btn.classList.add(
          opt.value === lvl.prediction.correctValue ? 'correct' : 'wrong'
        );
      }
      btn.addEventListener('click', () => {
        this.selectedPrediction = opt.value;
        soundFX.playClick();
        this._renderMissionAndPrediction();
        this._updateStepFocus();
      });
      predContainer.appendChild(btn);
    }
  }

  _renderControls() {
    const lvl = this.currentLevel;
    document.getElementById('reactant-controls-title').textContent = t(
      'reactant_controls_title',
      this.lang
    );
    const container = document.getElementById('reactant-controls');
    document.getElementById('rpg-inventory-hotbar')?.classList.toggle('hidden', !this.isRpgMode);
    container.innerHTML = '';

    const startBtn = document.getElementById('btn-start');
    const resetBtn = document.getElementById('btn-reset');
    if (!lvl) {
      const msg = document.createElement('p');
      msg.className = 'rpg-empty-prompt';
      msg.textContent = t('rpg_no_quest_controls_prompt', this.lang);
      container.appendChild(msg);
      if (startBtn) startBtn.disabled = true;
      if (resetBtn) resetBtn.disabled = true;
      return;
    }

    if (startBtn) startBtn.disabled = false;
    if (resetBtn) resetBtn.disabled = false;

    for (const ctrl of lvl.controls) {
      const sub = SUBSTANCES[ctrl.id];
      const val = this.inputMoles[ctrl.id] ?? ctrl.default;
      const particleCount = molesToTokens(val, DEFAULT_TOKEN_SCALE_MOL);
      const particleLabel = t('particle_unit_short', this.lang, { count: particleCount });
      const bagStock =
        this.isRpgMode && this.getBagStockForSubstance
          ? this.getBagStockForSubstance(ctrl.id)
          : null;
      const bagHtml = bagStock
        ? `<span class="control-bag-stock">🎒 ${t('rpg_bag_stock', this.lang)}: ${bagStock.itemName} × ${bagStock.quantity}</span>`
        : '';

      const row = document.createElement('div');
      row.className = 'control-row';

      const info = document.createElement('div');
      info.className = 'control-info';
      info.innerHTML = `
        <span class="species-dot" style="background:${sub.color}"></span>
        <strong>${sub.formula}</strong>
        <span class="control-meta">${val.toFixed(1)} mol (${particleLabel})</span>
        ${bagHtml}
      `;

      const btns = document.createElement('div');
      btns.className = 'control-btns';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.textContent = '−';
      minusBtn.disabled = val <= ctrl.min || (this.isRpgMode && this.hasIgnitedThisRun);
      minusBtn.addEventListener('click', () => this.adjustReactant(ctrl.id, -ctrl.step));

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.textContent = '+';
      plusBtn.disabled = val >= ctrl.max || (this.isRpgMode && this.hasIgnitedThisRun);
      plusBtn.addEventListener('click', () => this.adjustReactant(ctrl.id, ctrl.step));

      btns.append(minusBtn, plusBtn);
      row.append(info, btns);
      container.appendChild(row);
    }
  }

  _renderSpeciesTable() {
    document.getElementById('table-title').textContent = t('table_title', this.lang);
    document.getElementById('th-species').textContent = t('col_species', this.lang);
    document.getElementById('th-before').textContent = t('col_before', this.lang);
    document.getElementById('th-after').textContent = t('col_after', this.lang);
    document.getElementById('th-particles').textContent = t('col_particles', this.lang);

    const tbody = document.getElementById('species-tbody');
    tbody.innerHTML = '';

    const beforeMap = this.simState ? this.simState.before : this.inputMoles;
    const afterMap = this.currentPhaseEvent
      ? this.currentPhaseEvent.snapshotMoles
      : this.simState
        ? this.simState.after
        : this.inputMoles;
    const tokenMap = this.currentPhaseEvent
      ? this.currentPhaseEvent.snapshotTokens
      : this.simState
        ? this.simState.tokensAfter
        : null;

    const allIds = new Set([
      ...Object.keys(beforeMap || {}),
      ...Object.keys(afterMap || {})
    ]);

    for (const id of allIds) {
      const sub = SUBSTANCES[id];
      if (!sub) continue;
      const bVal = beforeMap[id] ?? 0;
      const aVal = afterMap[id] ?? 0;
      const tokVal = tokenMap ? (tokenMap[id] ?? 0) : molesToTokens(aVal, DEFAULT_TOKEN_SCALE_MOL);

      const afterDisplay = !this.simState
        ? '—'
        : this.levelSolvedThisRun
          ? aVal.toFixed(2)
          : '<span class="fog-value">???</span>';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span class="species-dot" style="background:${sub.color}"></span> ${sub.formula}</td>
        <td>${bVal.toFixed(2)}</td>
        <td>${afterDisplay}</td>
        <td>${tokVal}</td>
      `;
      tbody.appendChild(tr);
    }
  }

  _renderCalculationSection() {
    const lvl = this.currentLevel;
    document.getElementById('calc-title').textContent = this.isRpgMode ? '🔮 封印成果' : t('calc_title', this.lang);
    document.getElementById('btn-submit-answer').textContent = t('btn_submit_answer', this.lang);
    document.getElementById('btn-next-level').textContent = t('btn_next_level', this.lang);

    const submitBtn = document.getElementById('btn-submit-answer');
    const inputRow = document.getElementById('calc-input-row');
    const sealBox = document.getElementById('seal-container-options');

    if (!lvl) {
      document.getElementById('calc-prompt').textContent = t('rpg_no_quest_prompt', this.lang);
      document.getElementById('calc-unit').textContent = '';
      if (submitBtn) submitBtn.disabled = true;
      if (inputRow) inputRow.classList.add('hidden');
      if (sealBox) sealBox.classList.add('hidden');
      document.getElementById('step-4-card')?.classList.add('hidden');
      return;
    }

    if (submitBtn) submitBtn.disabled = false;
    document.getElementById('calc-prompt').textContent = this.isRpgMode ? '依據反應結果，選擇合適的封印容器。' : pickText(lvl.calculation.prompt, this.lang);
    document.getElementById('calc-unit').textContent = lvl.calculation.unit;

    const useSealContainers = Boolean(this.isRpgMode && this.activeQuest && this.labState === LAB_STATES.RESULT && lvl.sealContainers?.length);
    const step4 = document.getElementById('step-4-card');
    if (step4) {
      step4.classList.toggle('hidden', this.isRpgMode && !useSealContainers);
      step4.classList.toggle('show-rpg-seals', useSealContainers);
    }
    if (inputRow) inputRow.classList.toggle('hidden', this.isRpgMode || useSealContainers);
    if (submitBtn) submitBtn.classList.toggle('hidden', useSealContainers);
    document.getElementById('calc-prompt')?.classList.toggle('hidden', this.isRpgMode);
    if (sealBox) {
      sealBox.classList.toggle('hidden', !useSealContainers);
      sealBox.innerHTML = '';
      if (useSealContainers) {
        const promptHint = document.createElement('p');
        promptHint.className = 'seal-hint';
        promptHint.textContent = t('rpg_seal_prompt', this.lang);
        sealBox.appendChild(promptHint);

        const grid = document.createElement('div');
        grid.className = 'seal-btn-grid';
        for (const opt of lvl.sealContainers) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'seal-container-btn';
          if (this.selectedSealContainer === opt.value) {
            const isExpected = Math.abs(Number(opt.value) - lvl.calculation.expected) <= lvl.calculation.tolerance;
            btn.classList.add(isExpected ? 'correct' : 'wrong');
          }
          btn.disabled = this.levelSolvedThisRun;
          btn.innerHTML = `
            <span class="seal-icon">${opt.icon || '⚗️'}</span>
            <span class="seal-label">${pickText(opt.label, this.lang)}</span>
          `;
          btn.addEventListener('click', () => {
            this.selectedSealContainer = opt.value;
            const input = document.getElementById('answer-input');
            if (input) input.value = opt.value;
            this.checkAnswer();
          });
          grid.appendChild(btn);
        }
        sealBox.appendChild(grid);
      }
    }

    if (this.levelSolvedThisRun && lvl.solutionSteps) {
      document.getElementById('solution-title').textContent = t('solution_title', this.lang);
      document.getElementById('solution-steps').textContent = pickText(lvl.solutionSteps, this.lang);
    }
  }

  _renderLegend() {
    const legend = document.getElementById('particle-legend');
    legend.innerHTML = '';
    const lvl = this.currentLevel;
    if (!lvl) return;
    const species = new Set([
      ...Object.keys(lvl.reaction.reactants || {}),
      ...Object.keys(lvl.reaction.products || {})
    ]);
    if (lvl.reaction.model === 'neutralization' || lvl.reaction.model.includes('dissociation')) {
      species.add('H_plus');
      if (lvl.reaction.reactants.NaOH) {
        species.add('OH_minus');
        species.add('Na_plus');
      }
      if (lvl.reaction.reactants.HCl) species.add('Cl_minus');
      if (lvl.reaction.reactants.H2SO4) species.add('SO4_2minus');
      if (lvl.reaction.reactants.CH3COOH) species.add('CH3COO_minus');
    }

    for (const id of species) {
      const sub = SUBSTANCES[id];
      if (!sub) continue;
      const item = document.createElement('span');
      item.className = 'legend-item';
      item.innerHTML = `<span class="species-dot" style="background:${sub.color}"></span>${sub.formula}`;
      legend.appendChild(item);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new ChemQuestApp();
  bootRPG(app);
});
