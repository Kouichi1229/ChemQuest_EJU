/**
 * Centralized RPG Finite State Machine (FSM) & Game State Store.
 * Pure JS module — NO DOM dependencies.
 * Keeps RPG progression strictly decoupled from the existing chemistry engine.
 */

export const GAME_STATES = {
  SHRINE_IDLE: 'SHRINE_IDLE',
  QUEST_BOARD: 'QUEST_BOARD',
  WORLD_MAP: 'WORLD_MAP',
  GATHERING: 'GATHERING',
  RETURNING: 'RETURNING',
  INVENTORY: 'INVENTORY',
  ALCHEMY_PREPARE: 'ALCHEMY_PREPARE',
  ALCHEMY_RUNNING: 'ALCHEMY_RUNNING',
  ALCHEMY_RESULT: 'ALCHEMY_RESULT',
  DELIVERY: 'DELIVERY',
  REWARD: 'REWARD'
};

export const GAME_EVENTS = {
  QUEST_ACCEPTED: 'QUEST_ACCEPTED',
  LOCATION_SELECTED: 'LOCATION_SELECTED',
  GATHERING_COMPLETED: 'GATHERING_COMPLETED',
  MATERIAL_COLLECTED: 'MATERIAL_COLLECTED',
  RETURNED_TO_SHRINE: 'RETURNED_TO_SHRINE',
  ALCHEMY_STARTED: 'ALCHEMY_STARTED',
  CHEMISTRY_COMPLETED: 'CHEMISTRY_COMPLETED',
  ALCHEMY_SUCCEEDED: 'ALCHEMY_SUCCEEDED',
  ALCHEMY_FAILED: 'ALCHEMY_FAILED',
  QUEST_DELIVERED: 'QUEST_DELIVERED',
  REWARD_CLAIMED: 'REWARD_CLAIMED'
};

const ALLOWED_TRANSITIONS = {
  [GAME_STATES.SHRINE_IDLE]: [
    GAME_STATES.QUEST_BOARD,
    GAME_STATES.WORLD_MAP,
    GAME_STATES.INVENTORY,
    GAME_STATES.ALCHEMY_PREPARE,
    GAME_STATES.DELIVERY
  ],
  [GAME_STATES.QUEST_BOARD]: [GAME_STATES.SHRINE_IDLE, GAME_STATES.WORLD_MAP],
  [GAME_STATES.WORLD_MAP]: [GAME_STATES.SHRINE_IDLE, GAME_STATES.GATHERING],
  [GAME_STATES.GATHERING]: [GAME_STATES.WORLD_MAP, GAME_STATES.RETURNING, GAME_STATES.SHRINE_IDLE],
  [GAME_STATES.RETURNING]: [GAME_STATES.SHRINE_IDLE, GAME_STATES.INVENTORY],
  [GAME_STATES.INVENTORY]: [GAME_STATES.SHRINE_IDLE, GAME_STATES.ALCHEMY_PREPARE],
  [GAME_STATES.ALCHEMY_PREPARE]: [GAME_STATES.SHRINE_IDLE, GAME_STATES.ALCHEMY_RUNNING],
  [GAME_STATES.ALCHEMY_RUNNING]: [GAME_STATES.ALCHEMY_RESULT],
  [GAME_STATES.ALCHEMY_RESULT]: [GAME_STATES.ALCHEMY_PREPARE, GAME_STATES.DELIVERY, GAME_STATES.SHRINE_IDLE],
  [GAME_STATES.DELIVERY]: [GAME_STATES.REWARD, GAME_STATES.SHRINE_IDLE],
  [GAME_STATES.REWARD]: [GAME_STATES.SHRINE_IDLE]
};

export class GameStateManager {
  constructor(initialState = GAME_STATES.SHRINE_IDLE) {
    this.currentState = initialState;
    this.previousState = null;
    this.selectedLocationId = null;
    this.player = {
      level: 1,
      experience: 0,
      gold: 100,
      ap: 3,
      maxAp: 3
    };
    this.inventory = {
      capacity: 20,
      slots: []
    };
    this.quests = {
      active: [],
      completed: [],
      claimed: []
    };
    this.world = {
      unlockedLocations: ['bamboo_forest', 'crystal_creek', 'sulfur_cave']
    };
    this._listeners = new Set();
    this._restore();
  }

  canTransition(nextState) {
    if (!Object.values(GAME_STATES).includes(nextState)) {
      return false;
    }
    if (nextState === this.currentState) {
      return true;
    }
    const allowed = ALLOWED_TRANSITIONS[this.currentState] || [];
    return allowed.includes(nextState);
  }

  transition(nextState, payload = {}) {
    if (!this.canTransition(nextState)) {
      console.warn(`[GameState] Invalid transition: ${this.currentState} -> ${nextState}`);
      return false;
    }

    this.previousState = this.currentState;
    this.currentState = nextState;

    if (payload.locationId !== undefined) {
      this.selectedLocationId = payload.locationId;
    }

    this._save();
    this._notify({
      state: this.currentState,
      previousState: this.previousState,
      payload
    });

    return true;
  }

  _restore() {
    try {
      const saved = JSON.parse(localStorage.getItem('chemquest_rpg_save_v1') || 'null');
      if (saved) {
        this.player = {
          ...this.player,
          ...saved.player,
          ap: typeof saved.player?.ap === 'number' ? Math.max(0, Math.min(this.player.maxAp, saved.player.ap)) : this.player.maxAp,
          maxAp: 3
        };
        this.inventory = { ...this.inventory, ...saved.inventory };
        this.quests = { ...this.quests, ...saved.quests };
        this.world = { ...this.world, ...saved.world };
        this.selectedLocationId = saved.selectedLocationId || null;
      }
    } catch { /* unavailable storage or invalid save */ }
  }

  _save() {
    try {
      localStorage.setItem('chemquest_rpg_save_v1', JSON.stringify({ player: this.player, inventory: this.inventory, quests: this.quests, world: this.world, selectedLocationId: this.selectedLocationId }));
    } catch { /* storage quota or privacy mode */ }
  }

  addItem(itemId, quantity = 1) {
    const slot = this.inventory.slots.find((entry) => entry.itemId === itemId);
    if (!slot && this.inventory.slots.length >= this.inventory.capacity) return false;
    if (slot) slot.quantity += quantity;
    else this.inventory.slots.push({ itemId, quantity });
    this._save();
    this._notify({ event: GAME_EVENTS.MATERIAL_COLLECTED, itemId, quantity });
    return true;
  }

  removeItem(itemId, quantity = 1) {
    const slot = this.inventory.slots.find((entry) => entry.itemId === itemId);
    if (!slot || slot.quantity < quantity) return false;
    slot.quantity -= quantity;
    if (slot.quantity <= 0) {
      this.inventory.slots = this.inventory.slots.filter((entry) => entry.itemId !== itemId);
    }
    this._save();
    return true;
  }

  getItemCount(itemId) {
    const slot = this.inventory.slots.find((entry) => entry.itemId === itemId);
    return slot ? slot.quantity : 0;
  }

  consumeAp(amount = 1) {
    if (this.player.ap < amount) return false;
    this.player.ap -= amount;
    this._save();
    return true;
  }

  restAtShrine() {
    this.player.ap = this.player.maxAp;
    this._save();
    return this.player.ap;
  }

  subscribe(listener) {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }

  _notify(event) {
    for (const listener of this._listeners) {
      listener(event, this);
    }
  }
}
