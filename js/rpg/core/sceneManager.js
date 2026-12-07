/**
 * RPG Scene Manager.
 * Coordinates DOM visibility and scene lifecycle hooks (onEnter / onExit)
 * in response to GameStateManager transitions.
 */

import { GAME_STATES } from './gameState.js';

export class SceneManager {
  constructor(gameState) {
    this.gameState = gameState;
    this.scenes = new Map();
    this.activeSceneKey = null;

    this.gameState.subscribe(({ state, previousState, payload }) => {
      this._handleStateChange(state, previousState, payload);
    });
  }

  /**
   * Register a scene handler for a given GAME_STATES key.
   * @param {string} stateKey
   * @param {object} sceneHandler - { containerEl: HTMLElement, onEnter?: Function, onExit?: Function }
   */
  register(stateKey, sceneHandler) {
    this.scenes.set(stateKey, sceneHandler);
    if (sceneHandler.containerEl) {
      sceneHandler.containerEl.classList.add('hidden');
    }
  }

  start() {
    this._handleStateChange(this.gameState.currentState, null, {});
  }

  _handleStateChange(nextState, previousState, payload) {
    if (previousState && this.scenes.has(previousState)) {
      const prevScene = this.scenes.get(previousState);
      if (prevScene.onExit) {
        prevScene.onExit(this.gameState, payload);
      }
    }

    for (const [key, scene] of this.scenes.entries()) {
      if (scene.containerEl) {
        scene.containerEl.classList.toggle('hidden', key !== nextState);
      }
    }

    const rpgRoot = document.getElementById('rpg-root');
    if (rpgRoot) {
      rpgRoot.classList.toggle('hidden', nextState === GAME_STATES.ALCHEMY_PREPARE);
    }

    this.activeSceneKey = nextState;

    const nextScene = this.scenes.get(nextState);
    if (nextScene && nextScene.onEnter) {
      nextScene.onEnter(this.gameState, payload);
    }
  }
}
