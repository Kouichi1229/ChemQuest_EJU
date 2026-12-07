/**
 * Shrine Idle Scene (SHRINE_IDLE).
 * Displays the pixel-art shrine background, miko sprite, cat companion,
 * dialogue box, and the three primary Phase 1 action buttons:
 * - 接取委託 (Quest Board preview)
 * - 外出採集 (World Map)
 * - 進入調藥室 (Existing ChemQuest Chemistry Lab)
 */

import { GAME_STATES } from '../core/gameState.js';

export function createShrineScene(gameState) {
  const containerEl = document.getElementById('rpg-shrine-view');
  const btnQuest = document.getElementById('btn-shrine-quest');
  const btnGather = document.getElementById('btn-shrine-gather');
  const btnAlchemy = document.getElementById('btn-shrine-alchemy');
  const dialogueSpeaker = document.getElementById('shrine-dialogue-speaker');
  const dialogueText = document.getElementById('shrine-dialogue-text');
  const mikoImg = document.getElementById('shrine-miko-sprite');
  const catImg = document.getElementById('shrine-cat-sprite');

  const setDialogue = (speaker, text, mikoSprite = 'assets/characters/miko_normal.png', catSprite = 'assets/characters/cat_normal.png') => {
    if (dialogueSpeaker) dialogueSpeaker.textContent = speaker;
    if (dialogueText) dialogueText.textContent = text;
    if (mikoImg) mikoImg.src = mikoSprite;
    if (catImg) catImg.src = catSprite;
  };

  if (btnQuest) {
    btnQuest.addEventListener('click', () => {
      setDialogue(
        '神社貓咪',
        '「委託公告板還在整理中喵！先去『外出採集』看看地圖，或直接『進入調藥室』練習調藥吧。」',
        'assets/characters/miko_think.png',
        'assets/characters/cat_normal.png'
      );
    });
  }

  if (btnGather) {
    btnGather.addEventListener('click', () => {
      gameState.transition(GAME_STATES.WORLD_MAP);
    });
  }

  if (btnAlchemy) {
    btnAlchemy.addEventListener('click', () => {
      gameState.transition(GAME_STATES.ALCHEMY_PREPARE);
    });
  }

  return {
    containerEl,
    onEnter(state) {
      const goldEl = document.getElementById('rpg-hud-gold');
      const levelEl = document.getElementById('rpg-hud-level');
      if (goldEl) goldEl.textContent = `${state.player.gold} G`;
      if (levelEl) levelEl.textContent = `Lv.${state.player.level}`;

      setDialogue(
        '見習巫女・小春',
        '「歡迎來到山間神社！今天要準備接取委託、外出採集材料，還是進入調藥室進行實驗呢？」',
        'assets/characters/miko_normal.png',
        'assets/characters/cat_normal.png'
      );
    }
  };
}
