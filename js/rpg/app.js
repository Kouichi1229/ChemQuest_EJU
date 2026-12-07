import { GameStateManager, GAME_STATES } from './core/gameState.js';
import { SceneManager } from './core/sceneManager.js';
import { ITEMS, getItemById } from '../data/items.js';
import { LOCATIONS } from '../data/locations.js';
import { QUESTS, getQuestById } from '../data/quests.js';
import { CODEX_SECTIONS } from '../data/codex.js';
import { t, pickText } from '../i18n.js';
import { soundFX } from '../sound.js';
import { SUBSTANCES } from '../substances.js';

const EXPLORE_IDS = ['HCl', 'H2SO4', 'NaOH', 'CaCO3', 'Cu', 'Na_plus'];
const discoveries = new Set(JSON.parse(localStorage.getItem('chemquest_alchemy_discoveries') || '[]'));

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

function buildQuestLevelConfig(quest) {
  if (!quest) return null;

  const configs = {
    quest_stomach_medicine: {
      equationDisplay: '1 CaCO₃ + 2 HCl → 1 CaCl₂ + 1 H₂O + 1 CO₂',
      equationHtml:
        '<span class="eq-coeff">1</span> CaCO₃ + <span class="eq-coeff">2</span> HCl → <span class="eq-coeff">1</span> CaCl₂ + <span class="eq-coeff">1</span> H₂O + <span class="eq-coeff">1</span> CO₂',
      reaction: {
        model: 'stoichiometric_reaction',
        reactants: { CaCO3: 1, HCl: 2 },
        products: { CaCl2: 1, H2O: 1, CO2: 1 }
      },
      controls: [
        { id: 'CaCO3', min: 0, max: 0.8, step: 0.1, default: 0.1 },
        { id: 'HCl', min: 0, max: 0.8, step: 0.1, default: 0.1 }
      ],
      targetInputs: { CaCO3: 0.2, HCl: 0.4 },
      prediction: {
        question: {
          bilingual: '預測：1 mol CaCO₃ 完全中和需要幾 mol HCl？',
          'zh-TW': '預測：1 mol CaCO₃ 完全中和需要幾 mol HCl？',
          'ja-JP': '予測：1 mol の CaCO₃ を完全中和するには HCl が何 mol 必要か？'
        },
        options: [
          { value: '2', label: { bilingual: '2 mol HCl [2倍]', 'zh-TW': '2 mol HCl', 'ja-JP': '2 mol の HCl' } },
          { value: '1', label: { bilingual: '1 mol HCl [1倍]', 'zh-TW': '1 mol HCl', 'ja-JP': '1 mol の HCl' } }
        ],
        correctValue: '2'
      },
      calculation: {
        prompt: {
          bilingual: '25 g 胃散（純度 80% CaCO₃）完全中和需要多少 mol HCl？',
          'zh-TW': '25 g 胃散（純度 80% CaCO₃）完全中和需要多少 mol HCl？',
          'ja-JP': '25 g の胃薬（純度 80% CaCO₃）を完全中和するのに必要な HCl は何 mol ですか？'
        },
        unit: 'mol',
        expected: 0.4,
        tolerance: 0.01,
        diagnoseError: (val) => (Math.abs(val - 0.2) < 0.02 ? 'NEUTRALIZATION_RATIO_ERROR' : 'LIMITING_REAGENT_ERROR')
      },
      sealContainers: [
        { value: '0.2', icon: '🧪', label: { bilingual: '0.2 mol 中和劑瓶 [0.2 mol 瓶]', 'zh-TW': '0.2 mol 中和劑瓶', 'ja-JP': '0.2 mol 中和剤瓶' } },
        { value: '0.4', icon: '⚗️', label: { bilingual: '0.4 mol 中和劑瓶 [0.4 mol 瓶]', 'zh-TW': '0.4 mol 中和劑瓶', 'ja-JP': '0.4 mol 中和剤瓶' } },
        { value: '0.8', icon: '🏺', label: { bilingual: '0.8 mol 中和劑瓶 [0.8 mol 瓶]', 'zh-TW': '0.8 mol 中和劑瓶', 'ja-JP': '0.8 mol 中和剤瓶' } }
      ],
      solutionSteps: {
        bilingual: '① 純 CaCO₃ = 25 g × 80% = 20 g\n② n(CaCO₃) = 20 ÷ 100 = 0.2 mol\n③ CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂，故需 0.4 mol HCl',
        'zh-TW': '① 純 CaCO₃ = 25 g × 80% = 20 g\n② n(CaCO₃) = 20 ÷ 100 = 0.2 mol\n③ 1:2 反應，故需 0.4 mol HCl',
        'ja-JP': '① 純 CaCO₃ = 25 g × 80% = 20 g\n② n(CaCO₃) = 20 ÷ 100 = 0.2 mol\n③ 係数比 1:2 より HCl は 0.4 mol 必要'
      }
    },
    quest_kitchen_cleaner: {
      equationDisplay: '1 H₂SO₄ + 2 NaOH → 1 Na₂SO₄ + 2 H₂O',
      equationHtml:
        '<span class="eq-coeff">1</span> H₂SO₄ + <span class="eq-coeff">2</span> NaOH → <span class="eq-coeff">1</span> Na₂SO₄ + <span class="eq-coeff">2</span> H₂O',
      reaction: {
        model: 'neutralization',
        reactants: { H2SO4: 1, NaOH: 2 },
        products: { Na2SO4: 1, H2O: 2 }
      },
      controls: [
        { id: 'NaOH', min: 0, max: 0.6, step: 0.1, default: 0.1 },
        { id: 'H2SO4', min: 0, max: 0.6, step: 0.1, default: 0.1 }
      ],
      targetInputs: { NaOH: 0.2, H2SO4: 0.1 },
      prediction: {
        question: {
          bilingual: '預測：H₂SO₄ 是幾元酸（1 mol 可放出幾 mol H⁺）？',
          'zh-TW': '預測：H₂SO₄ 是幾元酸（1 mol 可放出幾 mol H⁺）？',
          'ja-JP': '予測：H₂SO₄ は何価の酸（1 mol から何 mol の H⁺ を出すか）？'
        },
        options: [
          { value: '2', label: { bilingual: '二元酸 (2 mol H⁺) [二価の酸]', 'zh-TW': '二元酸 (2 mol H⁺)', 'ja-JP': '二価の酸 (2 mol H⁺)' } },
          { value: '1', label: { bilingual: '一元酸 (1 mol H⁺) [一価の酸]', 'zh-TW': '一元酸 (1 mol H⁺)', 'ja-JP': '一価の酸 (1 mol H⁺)' } }
        ],
        correctValue: '2'
      },
      calculation: {
        prompt: {
          bilingual: '中和 10 g 白晶礦鹽（純度 80% NaOH）需要多少 mol H₂SO₄？',
          'zh-TW': '中和 10 g 白晶礦鹽（純度 80% NaOH）需要多少 mol H₂SO₄？',
          'ja-JP': '10 g の白晶鉱塩（純度 80% NaOH）を中和するのに必要な H₂SO₄ は何 mol ですか？'
        },
        unit: 'mol',
        expected: 0.1,
        tolerance: 0.01,
        diagnoseError: (val) => (Math.abs(val - 0.2) < 0.02 ? 'VALENCE_IONIZATION_ERROR' : 'LIMITING_REAGENT_ERROR')
      },
      sealContainers: [
        { value: '0.1', icon: '⚗️', label: { bilingual: '0.1 mol 二元酸封印瓶 [0.1 mol 瓶]', 'zh-TW': '0.1 mol 二元酸封印瓶', 'ja-JP': '0.1 mol 二価の酸瓶' } },
        { value: '0.2', icon: '🧪', label: { bilingual: '0.2 mol 等量酸封印瓶 [0.2 mol 瓶]', 'zh-TW': '0.2 mol 等量酸封印瓶', 'ja-JP': '0.2 mol 等量酸瓶' } },
        { value: '0.4', icon: '🏺', label: { bilingual: '0.4 mol 濃酸封印瓶 [0.4 mol 瓶]', 'zh-TW': '0.4 mol 濃酸封印瓶', 'ja-JP': '0.4 mol 濃酸瓶' } }
      ],
      solutionSteps: {
        bilingual: '① 純 NaOH = 10 g × 80% = 8 g → 8 ÷ 40 = 0.2 mol\n② H₂SO₄ 為二元酸，1 mol 可中和 2 mol NaOH → 需 0.1 mol H₂SO₄',
        'zh-TW': '① 純 NaOH = 10 g × 80% = 8 g → 8 ÷ 40 = 0.2 mol\n② H₂SO₄ 為二元酸，故需 0.1 mol H₂SO₄',
        'ja-JP': '① 純 NaOH = 10 g × 80% = 8 g → 8 ÷ 40 = 0.2 mol\n② 二価の酸 H₂SO₄ は 0.1 mol でちょうど中和'
      }
    },
    quest_kappa_juice: {
      equationDisplay: 'CH₃COOH ⇌ CH₃COO⁻ + H⁺ (α = 0.1)',
      equationHtml: 'CH₃COOH ⇌ CH₃COO⁻ + H⁺ <span class="eq-note">(α = 0.1)</span>',
      reaction: {
        model: 'equilibrium_dissociation',
        reactants: { CH3COOH: 1, H2O: 1, HCl: 1 },
        products: {},
        alphaOverrides: { CH3COOH: 0.1 }
      },
      controls: [
        { id: 'CH3COOH', min: 0, max: 0.5, step: 0.1, default: 0.1 },
        { id: 'H2O', min: 0, max: 0.5, step: 0.1, default: 0.1 },
        { id: 'HCl', min: 0, max: 0.5, step: 0.1, default: 0.0 }
      ],
      targetInputs: { CH3COOH: 0.1, H2O: 0.2, HCl: 0 },
      prediction: {
        question: {
          bilingual: '預測：河童想要溫和微酸的果露，應該選擇哪一種酸？',
          'zh-TW': '預測：河童想要溫和微酸的果露，應該選擇哪一種酸？',
          'ja-JP': '予測：マイルドな酸味にするにはどの酸を選ぶべきか？'
        },
        options: [
          { value: 'CH3COOH', label: { bilingual: 'CH₃COOH 弱酸 [弱酸・酢酸]', 'zh-TW': 'CH₃COOH 弱酸', 'ja-JP': 'CH₃COOH（弱酸・酢酸）' } },
          { value: 'HCl', label: { bilingual: 'HCl 強酸 [強酸・塩酸]', 'zh-TW': 'HCl 強酸', 'ja-JP': 'HCl（強酸・塩酸）' } }
        ],
        correctValue: 'CH3COOH'
      },
      calculation: {
        prompt: {
          bilingual: '0.1 mol CH₃COOH（α = 0.1）在水中共解離出多少 mol H⁺？',
          'zh-TW': '0.1 mol CH₃COOH（α = 0.1）在水中共解離出多少 mol H⁺？',
          'ja-JP': '0.1 mol の CH₃COOH（α = 0.1）から電離する H⁺ は何 mol ですか？'
        },
        unit: 'mol',
        expected: 0.01,
        tolerance: 0.005,
        diagnoseError: (val) => (Math.abs(val - 0.1) < 0.02 ? 'DISSOCIATION_EQUILIBRIUM_ERROR' : 'ARITHMETIC_ERROR')
      },
      sealContainers: [
        { value: '0.01', icon: '🌿', label: { bilingual: '微酸封印瓶 (0.01 mol H⁺ / pH≈2)', 'zh-TW': '微酸封印瓶 (0.01 mol H⁺)', 'ja-JP': '微酸封印瓶 (0.01 mol H⁺)' } },
        { value: '0.1', icon: '🍋', label: { bilingual: '強酸封印瓶 (0.1 mol H⁺ / pH≈1)', 'zh-TW': '強酸封印瓶 (0.1 mol H⁺)', 'ja-JP': '強酸封印瓶 (0.1 mol H⁺)' } },
        { value: '0.001', icon: '💧', label: { bilingual: '極淡封印瓶 (0.001 mol H⁺ / pH≈3)', 'zh-TW': '極淡封印瓶 (0.001 mol H⁺)', 'ja-JP': '極淡封印瓶 (0.001 mol H⁺)' } }
      ],
      solutionSteps: {
        bilingual: '弱酸部分解離：n(H⁺) = c × α = 0.1 mol × 0.1 = 0.01 mol（遠小於強酸 HCl 的 0.1 mol）',
        'zh-TW': '弱酸部分解離：n(H⁺) = 0.1 mol × 0.1 = 0.01 mol',
        'ja-JP': '弱酸の部分電離：n(H⁺) = 0.1 mol × 0.1 = 0.01 mol'
      }
    },
    quest_lake_gas_bag: {
      equationDisplay: '1 CaCO₃ + 2 HCl → 1 CaCl₂ + 1 H₂O + 1 CO₂↑',
      equationHtml:
        '<span class="eq-coeff">1</span> CaCO₃ + <span class="eq-coeff">2</span> HCl → <span class="eq-coeff">1</span> CaCl₂ + <span class="eq-coeff">1</span> H₂O + <span class="eq-coeff">1</span> CO₂↑',
      reaction: {
        model: 'stoichiometric_reaction',
        reactants: { CaCO3: 1, HCl: 2 },
        products: { CaCl2: 1, H2O: 1, CO2: 1 }
      },
      controls: [
        { id: 'CaCO3', min: 0, max: 0.8, step: 0.1, default: 0.1 },
        { id: 'HCl', min: 0, max: 0.8, step: 0.1, default: 0.1 }
      ],
      targetInputs: { CaCO3: 0.2, HCl: 0.4 },
      prediction: {
        question: {
          bilingual: '預測：STP 標準狀況下 1 mol 氣體體積約為多少 L？',
          'zh-TW': '預測：STP 標準狀況下 1 mol 氣體體積約為多少 L？',
          'ja-JP': '予測：標準状態 (STP) で気体 1 mol の体積は約何 L か？'
        },
        options: [
          { value: '22.4', label: { bilingual: '22.4 L/mol [標準状態]', 'zh-TW': '22.4 L/mol', 'ja-JP': '22.4 L/mol' } },
          { value: '11.2', label: { bilingual: '11.2 L/mol', 'zh-TW': '11.2 L/mol', 'ja-JP': '11.2 L/mol' } }
        ],
        correctValue: '22.4'
      },
      calculation: {
        prompt: {
          bilingual: '0.2 mol CaCO₃ 與 0.4 mol HCl 完全反應，在 STP 下可產生多少 L CO₂？',
          'zh-TW': '0.2 mol CaCO₃ 與 0.4 mol HCl 完全反應，在 STP 下可產生多少 L CO₂？',
          'ja-JP': '0.2 mol CaCO₃ と 0.4 mol HCl が完全反応すると、STP で何 L の CO₂ が発生しますか？'
        },
        unit: 'L',
        expected: 4.48,
        tolerance: 0.05,
        diagnoseError: () => 'UNIT_CONVERSION_ERROR'
      },
      sealContainers: [
        { value: '2.24', icon: '🎈', label: { bilingual: '2.24 L 氣囊 [2.24 L 気嚢]', 'zh-TW': '2.24 L 氣囊', 'ja-JP': '2.24 L 気嚢' } },
        { value: '4.48', icon: '🎈', label: { bilingual: '4.48 L 氣囊 [4.48 L 気嚢]', 'zh-TW': '4.48 L 氣囊', 'ja-JP': '4.48 L 気嚢' } },
        { value: '6.72', icon: '🎈', label: { bilingual: '6.72 L 氣囊 [6.72 L 気嚢]', 'zh-TW': '6.72 L 氣囊', 'ja-JP': '6.72 L 気嚢' } }
      ],
      solutionSteps: {
        bilingual: '① 產生 0.2 mol CO₂\n② V(CO₂) = 0.2 mol × 22.4 L/mol = 4.48 L',
        'zh-TW': '① 產生 0.2 mol CO₂\n② V = 0.2 × 22.4 = 4.48 L',
        'ja-JP': '① CO₂ が 0.2 mol 発生\n② 体積 V = 0.2 mol × 22.4 L/mol = 4.48 L'
      }
    }
  };

  const cfg = configs[quest.id];
  if (!cfg) return null;

  return {
    id: quest.id,
    chapterId: 'ch6',
    title: quest.titleI18n || quest.title,
    mission: quest.storyI18n || quest.story,
    hint: quest.codexHintI18n || quest.codexHint,
    xpReward: quest.rewards?.xp || 50,
    ...cfg
  };
}

function evaluateQuestSimulation(quest, simState, inputMoles) {
  const target = quest?.chemistryTarget;
  if (!target || !simState) return { matched: false, errorCode: 'DEFAULT' };

  const expectedReactants = target.reactants || {};
  for (const [speciesId, expectedMol] of Object.entries(expectedReactants)) {
    const actual = Number(inputMoles[speciesId]) || 0;
    if (Math.abs(actual - expectedMol) > 0.01) {
      if (quest.id === 'quest_kitchen_cleaner') {
        const naoh = Number(inputMoles.NaOH) || 0;
        const h2so4 = Number(inputMoles.H2SO4) || 0;
        if (h2so4 > 0 && Math.abs(h2so4 - naoh) <= 0.01) {
          return { matched: false, errorCode: 'VALENCE_IONIZATION_ERROR' };
        }
        return { matched: false, errorCode: 'LIMITING_REAGENT_ERROR' };
      }
      if (quest.id === 'quest_stomach_medicine') {
        const caco3 = Number(inputMoles.CaCO3) || 0;
        const hcl = Number(inputMoles.HCl) || 0;
        if (caco3 > 0 && hcl > 0 && Math.abs(hcl - 2 * caco3) > 0.01) {
          return { matched: false, errorCode: 'NEUTRALIZATION_RATIO_ERROR' };
        }
        return { matched: false, errorCode: 'LIMITING_REAGENT_ERROR' };
      }
      return { matched: false, errorCode: 'DEFAULT' };
    }
  }

  // Ensure no unexpected trap reactants (e.g., HCl in quest_kappa_juice)
  for (const [speciesId, actualMol] of Object.entries(inputMoles)) {
    if (expectedReactants[speciesId] === undefined && (Number(actualMol) || 0) > 0.01) {
      if (quest.id === 'quest_kappa_juice' && speciesId === 'HCl') {
        return { matched: false, errorCode: 'DISSOCIATION_EQUILIBRIUM_ERROR' };
      }
      return { matched: false, errorCode: 'DEFAULT' };
    }
  }

  if (target.gasVolumeL !== undefined) {
    const co2Mol = Number(simState.produced?.CO2) || 0;
    const volumeL = co2Mol * 22.4;
    if (Math.abs(volumeL - target.gasVolumeL) > 0.05) {
      return { matched: false, errorCode: 'DEFAULT' };
    }
  }

  return { matched: true, errorCode: null };
}

const IDENTIFICATION_CLUES = {
  marsh_acid_berry: {
    badge: '🔴 石蕊試紙變紅（強酸）',
    clue: '試紙瞬間轉為深紅（pH < 2），釋出強酸 HCl 氣息！'
  },
  ember_bloom: {
    badge: '🔴 試紙變紅微焦（二元強酸）',
    clue: '試紙變深紅且略帶焦痕，這是二元強酸 H₂SO₄ 的特徵！'
  },
  moonlight_mint: {
    badge: '🟠 試紙呈溫和橘紅（弱酸）',
    clue: '廣用試紙呈溫和橘紅（pH ≈ 4），為溫和弱酸 CH₃COOH（醋酸）！'
  },
  white_crystal_salt: {
    badge: '🔵 試紙變藍 ＋ 黃色火花（強鹼/鈉）',
    clue: '試紙變深藍（強鹼），火石激發明亮黃色焰色火花（含 Na⁺ / NaOH）！'
  },
  pure_spring_water: {
    badge: '🟢 試紙維持中性（純淨水）',
    clue: '試紙呈中性淡綠（pH = 7），是純淨無雜質的溶劑 H₂O！'
  },
  limestone_chunk: {
    badge: '🫧 滴酸冒出劇烈氣泡（碳酸鈣）',
    clue: '滴入測試酸液立刻冒出大量 CO₂ 氣泡，確認為碳酸鈣 CaCO₃！'
  },
  blue_copper_ore: {
    badge: '💚 火石噴出藍綠火花（銅礦）',
    clue: '火石敲擊噴出藍綠色焰色火花（Cu²⁺ 銅礦特徵，非本次酸鹼藥材）！'
  },
  hematite_sand: {
    badge: '✨ 火石迸出金橘火星（鐵礦）',
    clue: '火石敲擊迸出金橘色火星（赤鐵礦 Fe，非本次酸鹼藥材）！'
  }
};

function buildGatheringNodes(loc, quest) {
  const pool = [...(loc?.itemIds || [])];
  if (pool.length === 0) return [];
  const chosenIds = [];

  if (quest?.requiredItems) {
    for (const req of quest.requiredItems) {
      if (pool.includes(req.itemId) && chosenIds.length < 3) {
        chosenIds.push(req.itemId);
      }
    }
  }

  // Ensure variety from the location's remaining items
  for (const id of pool) {
    if (chosenIds.length >= 3) break;
    if (!chosenIds.includes(id)) {
      chosenIds.push(id);
    }
  }

  let idx = 0;
  while (chosenIds.length < 3) {
    chosenIds.push(pool[idx % pool.length]);
    idx += 1;
  }

  // Shuffle the 3 nodes so identification is meaningful
  for (let i = chosenIds.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chosenIds[i], chosenIds[j]] = [chosenIds[j], chosenIds[i]];
  }

  return chosenIds.map((itemId, index) => ({
    index,
    itemId,
    identified: false,
    collected: false
  }));
}

export function bootRPG(app = null) {
  const state = new GameStateManager();
  const sceneManager = new SceneManager(state);
  const view = document.getElementById('rpg-view');
  let chosenQuest = getQuestById(state.quests.active[0]) || null;
  let gatheringNodes = [];
  let gatherMessageText = '';
  let shrineNotice = '';
  let stagedBySubstance = {};
  let lastEffectTimer = null;
  let failedBrews = Number(localStorage.getItem('chemquest_failed_brews') || 0);
  let brewCombo = 0;

  const getLang = () => app?.lang || 'bilingual';

  const show = (markup) => {
    view.innerHTML = markup;
  };

  const shell = (title, body, actions = '') => {
    const lang = getLang();
    const apZeroClass = state.player.ap <= 0 ? 'ap-empty' : '';
    return `<div class="rpg-shell">
      <div class="rpg-topline">
        <b>${esc(t('rpg_shrine_title', lang))}</b>
        <span>
          <strong class="rpg-ap-pill ${apZeroClass}">⚡ ${esc(t('rpg_ap_label', lang))} ${state.player.ap}/${state.player.maxAp}</strong>
          　Lv.${state.player.level}　${state.player.gold} G　${esc(t('rpg_bag_label', lang))} ${state.inventory.slots.length}/${state.inventory.capacity}
        </span>
      </div>
      <h1>${esc(title)}</h1>
      ${body}
      <nav>${actions}</nav>
    </div>`;
  };

  const button = (id, label, cls = '') =>
    `<button type="button" class="btn ${cls}" data-action="${id}">${esc(label)}</button>`;

  const renderQuestBanner = () => {
    const lab = document.getElementById('alchemy-lab');
    if (!lab) return;
    let banner = document.getElementById('rpg-quest-banner');
    if (!banner) {
      banner = document.createElement('section');
      banner.id = 'rpg-quest-banner';
      banner.className = 'rpg-quest-banner';
      lab.prepend(banner);
    }
    const lang = getLang();
    if (!chosenQuest) {
      banner.innerHTML = `
        <div class="quest-banner-header">
          <div>
            <span class="quest-banner-badge">⛩ RPG</span>
            <strong class="quest-banner-title">${esc(t('rpg_no_quest_title', lang))}</strong>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-banner-quests" class="btn btn-primary btn-sm">${esc(t('rpg_btn_quests', lang))}</button>
            <button type="button" id="btn-banner-practice" class="btn btn-secondary btn-sm">${esc(t('rpg_btn_practice', lang))}</button>
            <button type="button" id="btn-banner-codex" class="btn btn-secondary btn-sm">${esc(t('rpg_btn_codex', lang))}</button>
          </div>
        </div>
        <p class="quest-banner-story">${esc(t('rpg_no_quest_prompt', lang))}</p>
      `;
      banner.querySelector('#btn-banner-quests').onclick = () => {
        soundFX.playClick();
        document.body.classList.remove('rpg-alchemy-mode');
        document.getElementById('alchemy-lab').classList.add('hidden');
        document.getElementById('rpg-root').classList.remove('hidden');
        state.transition(GAME_STATES.SHRINE_IDLE);
        state.transition(GAME_STATES.QUEST_BOARD);
      };
      banner.querySelector('#btn-banner-practice').onclick = () => {
        soundFX.playClick();
        enterPracticeMode();
      };
      banner.querySelector('#btn-banner-codex').onclick = () => {
        soundFX.playClick();
        renderCodex();
      };
      return;
    }
    const title = pickText(chosenQuest.titleI18n || chosenQuest.title, lang);
    const client = pickText(chosenQuest.clientI18n || chosenQuest.client, lang);
    const difficulty = pickText(chosenQuest.difficultyI18n || chosenQuest.difficulty, lang);
    const story = pickText(chosenQuest.storyI18n || chosenQuest.story, lang);
    const hint = pickText(chosenQuest.codexHintI18n || chosenQuest.codexHint, lang);

    banner.innerHTML = `
      <div class="quest-banner-header">
        <div>
          <span class="quest-banner-badge">${esc(t('rpg_active_quest_label', lang))}</span>
          <strong class="quest-banner-title">${esc(title)}</strong>
          <small class="quest-banner-meta">${esc(client)} · ${esc(difficulty)}</small>
        </div>
        <button type="button" id="btn-banner-codex" class="btn btn-secondary btn-sm">${esc(t('rpg_btn_codex', lang))}</button>
      </div>
      <p class="quest-banner-story">${esc(story)}</p>
      <p class="quest-banner-hint"><strong>${esc(t('rpg_codex_hint_label', lang))}：</strong>${esc(hint)}</p>
    `;
    banner.querySelector('#btn-banner-codex').onclick = () => {
      soundFX.playClick();
      renderCodex();
    };
  };

  const renderShrine = () => {
    const lang = getLang();
    const restBtn =
      state.player.ap < state.player.maxAp
        ? button('rest', t('rpg_btn_rest', lang), 'btn-accent')
        : '';
    const noticeHtml = shrineNotice
      ? `<p class="shrine-notice">${esc(shrineNotice)}</p>`
      : '';
    shrineNotice = '';
    show(
      shell(
        t('rpg_app_title', lang),
        `<div class="shrine-scene">
          <img src="assets/characters/miko_normal.png" alt="巫女小春">
          <div>
            <h2>${esc(t('rpg_shrine_name', lang))}</h2>
            <p>${esc(t('rpg_miko_greeting', lang))}</p>
            <p>${esc(t('rpg_cat_greeting', lang))}</p>
            ${noticeHtml}
          </div>
          <img class="cat-sprite" src="assets/characters/cat_normal.png" alt="黑貓">
        </div>`,
        button('quests', t('rpg_btn_quests', lang)) +
          button('map', t('rpg_btn_map', lang)) +
          restBtn +
          button('bag', t('rpg_btn_bag', lang)) +
          button('lab', t('rpg_btn_lab', lang), 'btn-primary') +
          button('practice', t('rpg_btn_practice', lang))
      )
    );
  };

  const renderQuests = () => {
    const lang = getLang();
    show(
      shell(
        t('rpg_quest_board_title', lang),
        `<div class="quest-list">${QUESTS.map((q) => {
          const isCompleted = state.quests.completed.includes(q.id);
          const isActive = chosenQuest?.id === q.id;
          const badge = isActive
            ? `<span class="quest-status active">${esc(t('rpg_quest_active_badge', lang))}</span>`
            : isCompleted
              ? `<span class="quest-status done">${esc(t('rpg_quest_completed_badge', lang))}</span>`
              : '';
          return `<article class="quest-card">
            <div class="quest-card-top">
              <h2>${esc(pickText(q.titleI18n || q.title, lang))}</h2>
              ${badge}
            </div>
            <small>${esc(pickText(q.clientI18n || q.client, lang))} · ${esc(pickText(q.difficultyI18n || q.difficulty, lang))}</small>
            <p>${esc(pickText(q.storyI18n || q.story, lang))}</p>
            <p class="hint">${esc(pickText(q.codexHintI18n || q.codexHint, lang))}</p>
            <div class="quest-rewards-preview">🏆 ${q.rewards.gold} G · ${q.rewards.xp} XP</div>
            <button type="button" class="btn btn-primary" data-quest="${esc(q.id)}">${esc(t('rpg_btn_accept', lang))}</button>
          </article>`;
        }).join('')}</div>`,
        button('home', t('rpg_btn_home', lang))
      )
    );
  };

  const renderMap = () => {
    const lang = getLang();
    const apEmpty = state.player.ap <= 0;
    const apBanner = apEmpty
      ? `<div class="ap-warning-banner">${esc(t('rpg_ap_empty', lang))}</div>`
      : `<p class="ap-info-banner">⚡ ${esc(t('rpg_ap_label', lang))}：<strong>${state.player.ap} / ${state.player.maxAp}</strong>（每次採集消耗 1 AP，鑑定不扣 AP）</p>`;
    show(
      shell(
        t('rpg_map_title', lang),
        `${apBanner}
        <div class="map-wrap">
          <img src="assets/svg/world_map.svg" alt="像素風世界地圖">
          ${LOCATIONS.map(
            (l, i) =>
              `<button type="button" class="map-pin pin-${i}" data-location="${l.id}" ${apEmpty ? 'disabled' : ''}>${esc(pickText(l.nameI18n || l.name, lang))}</button>`
          ).join('')}
        </div>
        <p>${esc(t('rpg_map_hint', lang))}</p>`,
        button('return', apEmpty ? t('rpg_btn_rest', lang) : t('rpg_btn_home', lang), apEmpty ? 'btn-primary' : '')
      )
    );
  };

  const renderGathering = () => {
    const lang = getLang();
    const loc = LOCATIONS.find((l) => l.id === state.selectedLocationId);
    if (!loc) return renderMap();
    if (gatheringNodes.length === 0) {
      gatheringNodes = buildGatheringNodes(loc, chosenQuest);
    }
    const locName = pickText(loc.nameI18n || loc.name, lang);
    const apEmpty = state.player.ap <= 0;
    const statusBanner = apEmpty
      ? `<div class="ap-warning-banner">${esc(t('rpg_ap_empty', lang))}</div>`
      : `<div class="ap-info-banner">⚡ ${esc(t('rpg_ap_label', lang))}：<strong>${state.player.ap} / ${state.player.maxAp}</strong>　|　先用「試紙／火石」免費鑑定特徵，再決定是否採集！</div>`;

    show(
      shell(
        `${t('rpg_gather_prefix', lang)}${locName}`,
        `${statusBanner}
        <div class="gather-scene" style="background-image:linear-gradient(#10201866,#102018bb),url('${loc.bgImage}')">
          <div class="gather-nodes">${gatheringNodes
            .map((node, i) => {
              const item = getItemById(node.itemId);
              const clue = IDENTIFICATION_CLUES[node.itemId] || {
                badge: '✨ 化學反應特徵',
                clue: item?.description || ''
              };
              if (node.collected) {
                return `<div class="gather-node-card collected">
                  <img src="${item.icon}" alt="">
                  <b>${esc(item.name)}</b>
                  <span class="node-done-tag">✅ 已採集入袋</span>
                </div>`;
              }
              if (!node.identified) {
                return `<div class="gather-node-card unidentified">
                  <div class="mystery-orb">✨❓</div>
                  <b>未鑑定的發光採集點 #${i + 1}</b>
                  <small class="node-sub">散發著未知的靈力波動…</small>
                  <div class="node-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-identify="${i}">${esc(t('rpg_identify_btn', lang))}</button>
                  </div>
                </div>`;
              }
              const formula = item?.chemistry?.materialId || item?.chemistry?.formula || '';
              return `<div class="gather-node-card identified">
                <img src="${item.icon}" alt="">
                <b>${esc(item.name)} ${formula ? `<small>(${esc(formula)})</small>` : ''}</b>
                <span class="clue-badge">${esc(clue.badge)}</span>
                <p class="clue-text">${esc(clue.clue)}</p>
                <div class="node-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-gather="${i}" ${apEmpty ? 'disabled' : ''}>${esc(t('rpg_gather_btn', lang))}</button>
                </div>
              </div>`;
            })
            .join('')}</div>
        </div>
        <p id="gather-message">${esc(gatherMessageText || t('rpg_gather_hint', lang))}</p>`,
        button('map', t('rpg_btn_change_loc', lang)) +
          button('return', apEmpty ? t('rpg_btn_rest', lang) : t('rpg_btn_home', lang), 'btn-primary')
      )
    );
  };

  const renderBag = () => {
    const lang = getLang();
    show(
      shell(
        t('rpg_bag_title', lang),
        `<div class="bag-grid">${
          state.inventory.slots.length
            ? state.inventory.slots
                .map((slot) => {
                  const item = getItemById(slot.itemId);
                  return `<article><img class="rpg-item-icon" src="${item?.icon || ''}" alt=""><b>${esc(item?.name || slot.itemId)} × ${slot.quantity}</b><p>${esc(item?.description)}</p></article>`;
                })
                .join('')
            : `<p>${esc(t('rpg_bag_empty', lang))}</p>`
        }</div>`,
        button('home', t('rpg_btn_home', lang)) + button('lab', t('rpg_btn_go_lab', lang), 'btn-primary')
      )
    );
  };

  const renderCodex = () => {
    const lang = getLang();
    document.getElementById('codex-modal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'codex-modal';
    modal.className = 'codex-backdrop';
    modal.innerHTML = `<section class="codex-paper">
      <div class="codex-header">
        <h2>${esc(t('rpg_codex_title', lang))}</h2>
        <button type="button" class="codex-close" aria-label="關閉">${esc(t('rpg_btn_close', lang))}</button>
      </div>
      <div class="codex-body">
        <section><h3>調藥手札・發現圖鑑</h3><p>已解鎖 ${discoveries.size} 種現象 · 炸鍋 ${failedBrews} 次</p>${failedBrews >= 5 ? '<p>稱號：💥 炸鍋見習生</p>' : failedBrews >= 2 ? '<p>稱號：🧪 酸鹼破壞神</p>' : ''}${['中和靈水','碳酸氣泡','藍綠焰火','金色焰火'].map((name) => `<article><b>${discoveries.has(name) ? name : '？？？（尚未發現的未知反應）'}</b><p>${discoveries.has(name) ? ({ '中和靈水':'酸と塩基が反応して水と塩を生じる中和反応。 / 酸鹼中和生成水與鹽。','碳酸氣泡':'炭酸塩と酸から二酸化炭素が発生。 / 碳酸鹽遇酸產生二氧化碳。','藍綠焰火':'銅イオンの発光スペクトル。 / 銅離子的特徵焰色。','金色焰火':'ナトリウムの発光スペクトル。 / 鈉的特徵焰色。' })[name] : '尚未發現'}</p></article>`).join('')}</section>
        ${CODEX_SECTIONS.map(
          (section) => `<section>
            <h3>${esc(pickText(section.titleI18n || section.title, lang))}</h3>
            ${section.entries
              .map(
                (e) => `<article>
                  <b>${esc(pickText(e.nameI18n || e.titleI18n || e.title || e.name, lang))}</b>
                  ${e.formula || e.formulaI18n ? `<p>${esc(pickText(e.formulaI18n || e.formula, lang))}</p><p>${esc(pickText(e.exampleI18n || e.example, lang))}</p>` : ''}
                  ${e.note || e.noteI18n ? `<p>${esc(pickText(e.noteI18n || e.note, lang))}</p>` : ''}
                  ${e.symptom || e.symptomI18n ? `<p>${esc(pickText(e.symptomI18n || e.symptom, lang))}<br>${esc(pickText(e.causeI18n || e.cause, lang))}<br>${esc(pickText(e.fixI18n || e.fix, lang))}</p>` : ''}
                </article>`
              )
              .join('')}
          </section>`
        ).join('')}
      </div>
    </section>`;
    document.body.append(modal);
    modal.querySelector('.codex-close').onclick = () => {
      soundFX.playClick();
      modal.remove();
    };
  };

  const showSettlementModal = (quest, rewardSummary) => {
    document.getElementById('quest-settlement-modal')?.remove();
    const lang = getLang();
    const modal = document.createElement('div');
    modal.id = 'quest-settlement-modal';
    modal.className = 'settlement-backdrop';
    modal.innerHTML = `
      <section class="settlement-card">
        <div class="settlement-visuals">
          <img class="settlement-miko" src="assets/characters/miko_happy.png" alt="巫女小春">
          <img class="settlement-stamp" src="assets/svg/stamp_success.svg" alt="委託達成印章">
        </div>
        <h2>${esc(t('rpg_settlement_title', lang))}</h2>
        <p class="settlement-quest-name">${esc(pickText(quest.titleI18n || quest.title, lang))}</p>
        <blockquote class="settlement-dialogue">${esc(quest.dialogues.success)}</blockquote>
        <p class="settlement-cat">🐈 ${esc(quest.dialogues.catSuccess)}</p>
        <div class="settlement-rewards">
          <span>💰 ${esc(t('rpg_reward_gold', lang))}: +${rewardSummary.gold} G</span>
          <span>⭐ ${esc(t('rpg_reward_xp', lang))}: +${rewardSummary.xp} XP</span>
          <span>🧪 ${esc(t('rpg_reward_item', lang))}: ${esc(quest.chemistryTarget.rewardItemName)}</span>
        </div>
        ${rewardSummary.alreadyClaimed ? `<p class="settlement-note">${esc(t('rpg_already_claimed', lang))}</p>` : ''}
        <div class="settlement-actions">
          <button type="button" id="btn-deliver-quest" class="btn btn-primary">${esc(t('rpg_btn_deliver', lang))}</button>
          <button type="button" id="btn-stay-lab" class="btn btn-secondary">${esc(t('rpg_btn_stay_lab', lang))}</button>
        </div>
      </section>
    `;
    document.body.append(modal);

    modal.querySelector('#btn-deliver-quest').onclick = () => {
      soundFX.playClick();
      modal.remove();
      document.body.classList.remove('rpg-alchemy-mode');
      document.getElementById('alchemy-effects')?.classList.remove('visible');
      document.getElementById('alchemy-lab').classList.add('hidden');
      document.getElementById('level-select')?.classList.add('hidden');
      document.getElementById('rpg-root').classList.remove('hidden');
      app?.setQuestMode(null, null);
      state.transition(GAME_STATES.SHRINE_IDLE);
    };

    modal.querySelector('#btn-stay-lab').onclick = () => {
      soundFX.playClick();
      modal.remove();
    };
  };

  let pourTimer = null;
  const triggerCauldronPour = () => {
    const pourImg = document.getElementById('cauldron-pour-img');
    if (!pourImg) return;
    if (pourTimer) {
      clearTimeout(pourTimer);
      pourTimer = null;
    }
    pourImg.classList.remove('hidden', 'pouring');
    void pourImg.offsetWidth; // restart animation cleanly
    pourImg.classList.add('pouring');
    pourTimer = setTimeout(() => {
      pourImg.classList.remove('pouring');
      pourImg.classList.add('hidden');
    }, 1150);
  };

  const updateCompanionBar = (mikoSprite, catSprite, speaker, text) => {
    const mikoEl = document.getElementById('companion-miko-img');
    const catEl = document.getElementById('companion-cat-img');
    const speakerEl = document.getElementById('companion-speaker');
    const textEl = document.getElementById('companion-text');
    if (mikoEl && mikoSprite) mikoEl.src = mikoSprite;
    if (catEl && catSprite) catEl.src = catSprite;
    if (speakerEl && speaker) speakerEl.textContent = speaker;
    if (textEl && text) textEl.textContent = text;
  };

  const renderInventoryHotbar = () => {
    const hotbar = document.getElementById('rpg-inventory-hotbar');
    const slotsEl = document.getElementById('rpg-hotbar-slots');
    const titleEl = document.getElementById('rpg-hotbar-title');
    if (!hotbar || !slotsEl) return;

    const isRpgWorkshop = document.body.classList.contains('rpg-alchemy-mode');
    if (!isRpgWorkshop) {
      hotbar.classList.add('hidden');
      return;
    }

    hotbar.classList.remove('hidden');
    document.getElementById('brew-actions')?.classList.toggle('hidden', !app?.hasIgnitedThisRun);
    const comboStatus = document.getElementById('brew-combo-status');
    if (comboStatus) comboStatus.textContent = brewCombo >= 5 ? '✨ 火候完美！極品煉成' : `節奏連段 ${brewCombo} / 5${brewCombo % 2 === 0 ? ' · 下一拍扇風' : ' · 下一拍攪拌'}`;
    if (titleEl) titleEl.textContent = '🎒 背包靈材';
    const displayIds = new Set();

    for (const req of chosenQuest?.requiredItems || []) {
      displayIds.add(req.itemId);
    }
    for (const slot of state.inventory.slots) {
      const it = getItemById(slot.itemId);
      if (it?.category === 'material') {
        displayIds.add(it.id);
      }
    }

    if (displayIds.size === 0) {
      slotsEl.innerHTML = `<span class="hotbar-empty">${esc(t('rpg_bag_empty', getLang()))}</span>`;
      return;
    }

    slotsEl.innerHTML = Array.from(displayIds)
      .map((itemId) => {
        const item = getItemById(itemId);
        if (!item) return '';
        const qty = state.getItemCount(itemId);
        const matId = item.id === 'blue_copper_ore' ? 'Cu' : item.id === 'white_crystal_salt' ? 'NaOH' : item.chemistry?.materialId;
        const substance = SUBSTANCES[matId];
        const formula = substance?.formula || item.chemistry?.formula || matId;
        const selected = Math.round((app?.inputMoles?.[matId] || 0) * 10);
        const disabledAttr = qty <= 0 || app?.hasIgnitedThisRun ? 'disabled' : '';
        return `<button type="button" class="hotbar-slot ${selected ? 'selected' : ''}" data-hotbar-item="${esc(itemId)}" ${disabledAttr} title="${esc(item.name)}">
          <img src="${item.icon}" alt="">
          <div class="hotbar-slot-info">
            <span class="hotbar-name">${esc(item.name)}</span>
            <small class="hotbar-formula">${formula ? `${esc(formula)} · 每份 0.1 mol${selected ? `（已投入 ${selected} 份）` : ''}` : '無對應化學物質'}</small>
          </div>
          <span class="hotbar-qty">×${qty}</span>
        </button>`;
      })
      .join('');
  };

  const enterLab = () => {
    document.body.classList.add('rpg-alchemy-mode');
    document.getElementById('rpg-root').classList.add('hidden');
    document.getElementById('alchemy-lab').classList.remove('hidden');
    document.getElementById('level-select')?.classList.add('hidden');
    show('');
    stagedBySubstance = {};
    if (app) {
      const explore = buildQuestLevelConfig(chosenQuest || QUESTS[0]);
      explore.controls = EXPLORE_IDS.map((id) => ({ id, min: 0, max: 0.4, step: 0.1, default: 0 }));
      explore.reaction = { model: 'neutralization', reactants: { HCl: 1, NaOH: 1 }, products: { NaCl: 1, H2O: 1 } };
      app.setQuestMode(chosenQuest, explore);
      // Free mixing is only for the workshop entered without an accepted quest.
      // Keeping this true during quests bypassed evaluateQuestSimulation and stranded quest progress.
      app.blindExploreMode = !chosenQuest;
      app.onPrepareRpgSimulation = (inputs) => {
        const ids = Object.keys(inputs).filter((id) => inputs[id] > 0);
        if (ids.includes('CaCO3') && (ids.includes('HCl') || ids.includes('H2SO4'))) {
          const acid = ids.includes('HCl') ? 'HCl' : 'H2SO4';
          explore.reaction = { model: 'stoichiometric_reaction', reactants: { CaCO3: 1, [acid]: acid === 'HCl' ? 2 : 1 }, products: { [acid === 'HCl' ? 'CaCl2' : 'CaSO4']: 1, H2O: 1, CO2: 1 } };
        } else if (ids.includes('NaOH') && (ids.includes('HCl') || ids.includes('H2SO4'))) {
          const acid = ids.includes('HCl') ? 'HCl' : 'H2SO4';
          explore.reaction = { model: 'neutralization', reactants: { [acid]: 1, NaOH: acid === 'HCl' ? 1 : 2 }, products: { NaCl: 1, H2O: 1 } };
        } else {
          const id = ids.includes('Cu') ? 'Cu' : 'NaOH';
          explore.reaction = { model: 'stoichiometric_reaction', reactants: { [id]: 1 }, products: { [id]: 1 } };
        }
      };
      app.onResetInRpg = (alreadyIgnited) => {
        brewCombo = 0;
        if (lastEffectTimer) clearTimeout(lastEffectTimer);
        lastEffectTimer = null;
        const effects = document.getElementById('alchemy-effects');
        effects?.classList.remove('visible');
        if (effects) {
          effects.querySelector('.effect-stage')?.replaceChildren();
          effects.querySelector('.effect-dialogue')?.replaceChildren();
        }
        if (alreadyIgnited) {
          setTimeout(renderInventoryHotbar, 0);
          return;
        }
        for (const id of EXPLORE_IDS) {
          const item = ITEMS.find((it) => (it.id === 'blue_copper_ore' ? 'Cu' : it.id === 'white_crystal_salt' ? 'NaOH' : it.chemistry?.materialId) === id);
          const qty = Math.round((app.inputMoles[id] || 0) * 10);
          if (item && qty) state.addItem(item.id, qty);
        }
        setTimeout(renderInventoryHotbar, 0);
      };
      app.onIgniteInRpg = () => {
        brewCombo = 0;
        renderInventoryHotbar();
      };
      app.onPourInRpg = () => {
        triggerCauldronPour();
        playAlchemyEffect('pour');
        soundFX.playPour();
        renderInventoryHotbar();
      };
      const hintText = chosenQuest ? pickText(chosenQuest.codexHintI18n || chosenQuest.codexHint, getLang()) : '自由探索：試著混合不同靈材，觀察藥鍋現象。';
      updateCompanionBar(
        'assets/characters/miko_normal.png',
        'assets/characters/cat_normal.png',
        '見習巫女 小春 ＆ 黑貓墨丸',
        `${chosenQuest ? `準備調配「${pickText(chosenQuest.titleI18n || chosenQuest.title, getLang())}」！` : '盲測探索開始！'} 點擊背包靈材投料，再點火煉製吧！${hintText}`
      );
    }
    renderQuestBanner();
    renderInventoryHotbar();
  };

  const enterPracticeMode = () => {
    document.body.classList.remove('rpg-alchemy-mode');
    document.getElementById('rpg-root').classList.add('hidden');
    document.getElementById('alchemy-lab').classList.remove('hidden');
    document.getElementById('rpg-quest-banner')?.remove();
    document.getElementById('rpg-inventory-hotbar')?.classList.add('hidden');
    document.getElementById('level-select')?.classList.remove('hidden');
    show('');
    app?.setPracticeMode();
  };

  const scenes = {
    [GAME_STATES.SHRINE_IDLE]: { render: renderShrine },
    [GAME_STATES.QUEST_BOARD]: { render: renderQuests },
    [GAME_STATES.WORLD_MAP]: { render: renderMap },
    [GAME_STATES.GATHERING]: { render: renderGathering },
    [GAME_STATES.INVENTORY]: { render: renderBag },
    [GAME_STATES.ALCHEMY_PREPARE]: { render: enterLab }
  };

  for (const [key, handler] of Object.entries(scenes)) {
    sceneManager.register(key, { onEnter: handler.render });
  }
  sceneManager.start();

  document.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    const questId = event.target.closest('[data-quest]')?.dataset.quest;
    const locationId = event.target.closest('[data-location]')?.dataset.location;
    const identifyIdx = event.target.closest('[data-identify]')?.dataset.identify;
    const gatherIdx = event.target.closest('[data-gather]')?.dataset.gather;
    const hotbarItemId = event.target.closest('[data-hotbar-item]')?.dataset.hotbarItem;

    const brewAction = event.target.closest('[data-brew-action]')?.dataset.brewAction;
    if (brewAction && app && app.labState !== 'RESULT') {
      const expected = brewCombo % 2 === 0 ? 'fan' : 'stir';
      if (brewAction === expected && brewCombo < 5) {
        brewCombo += 1;
        soundFX.playClick();
        if (brewCombo === 5) soundFX.playSuccess();
      } else {
        brewCombo = 0;
        soundFX.playError();
      }
      renderInventoryHotbar();
      return;
    }

    if (event.target.closest('#companion-cat-img')) {
      const line = failedBrews >= 5 ? '炸鍋見習生！我已經把逃生路線背熟了喵。' : failedBrews >= 2 ? '酸鹼破壞神，要不要先看一眼反應係數？' : '摸我可以，拿正確反應式來換罐罐喵。';
      updateCompanionBar('assets/characters/miko_normal.png', 'assets/characters/cat_normal.png', '黑貓墨丸', line);
      soundFX.playClick();
      return;
    }

    if (action) soundFX.playClick();
    if (action === 'home') state.transition(GAME_STATES.SHRINE_IDLE);
    if (action === 'quests') state.transition(GAME_STATES.QUEST_BOARD);
    if (action === 'map') state.transition(GAME_STATES.WORLD_MAP);
    if (action === 'bag') state.transition(GAME_STATES.INVENTORY);
    if (action === 'lab') state.transition(GAME_STATES.ALCHEMY_PREPARE);
    if (action === 'practice') enterPracticeMode();
    if (action === 'rest') {
      state.restAtShrine();
      shrineNotice = t('rpg_ap_restored', getLang());
      renderShrine();
    }
    if (action === 'return') {
      if (state.player.ap < state.player.maxAp) {
        state.restAtShrine();
        shrineNotice = t('rpg_ap_restored', getLang());
      }
      state.transition(GAME_STATES.SHRINE_IDLE);
    }

    if (questId) {
      soundFX.playClick();
      chosenQuest = getQuestById(questId);
      state.quests.active = [questId];
      state._save();
      state.transition(GAME_STATES.WORLD_MAP);
    }

    if (locationId) {
      if (state.player.ap <= 0) {
        soundFX.playError();
        return;
      }
      soundFX.playClick();
      const loc = LOCATIONS.find((l) => l.id === locationId);
      gatheringNodes = buildGatheringNodes(loc, chosenQuest);
      gatherMessageText = '';
      state.transition(GAME_STATES.GATHERING, { locationId });
    }

    if (identifyIdx !== undefined) {
      const idx = Number(identifyIdx);
      const node = gatheringNodes[idx];
      if (node && !node.identified && !node.collected) {
        soundFX.playDissociate();
        node.identified = true;
        const item = getItemById(node.itemId);
        const clue = IDENTIFICATION_CLUES[node.itemId];
        gatherMessageText = `🔍 鑑定結果：${clue?.badge || item?.name} — ${clue?.clue || ''}`;
        renderGathering();
      }
    }

    if (gatherIdx !== undefined) {
      const lang = getLang();
      const idx = Number(gatherIdx);
      const node = gatheringNodes[idx];
      if (!node || node.collected) return;
      if (!node.identified) {
        soundFX.playError();
        gatherMessageText = '請先使用試紙／火石鑑定採集點，再決定是否消耗 AP。';
        renderGathering();
        return;
      }
      if (state.player.ap <= 0) {
        soundFX.playError();
        gatherMessageText = t('rpg_ap_empty', lang);
        renderGathering();
        return;
      }
      if (!state.addItem(node.itemId, 1)) {
        soundFX.playError();
        gatherMessageText = t('rpg_gather_bag_full', lang);
        renderGathering();
        return;
      }
      state.consumeAp(1);
      soundFX.playCollect();
      node.identified = true;
      node.collected = true;
      const item = getItemById(node.itemId);
      gatherMessageText =
        state.player.ap <= 0
          ? `${t('rpg_gather_got', lang, { name: item.name })} ${t('rpg_ap_empty', lang)}`
          : t('rpg_gather_got', lang, { name: item.name });
      renderGathering();
    }

    if (hotbarItemId && app) {
      const item = getItemById(hotbarItemId);
      const matId = item?.id === 'blue_copper_ore' ? 'Cu' : item?.id === 'white_crystal_salt' ? 'NaOH' : item?.chemistry?.materialId;
      const hasCtrl = Boolean(matId && EXPLORE_IDS.includes(matId));
      const existing = Object.keys(app.inputMoles).filter((id) => app.inputMoles[id] > 0);
      const count = Math.round((app.inputMoles[matId] || 0) * 10);
      if (!hasCtrl || (count === 0 && existing.length >= 2) || count >= 4) {
        soundFX.playError();
        updateCompanionBar(
          'assets/characters/miko_think.png',
          'assets/characters/cat_shock.png',
          '黑貓 墨丸（配方提醒！）',
          '最多選兩種材料，每種最多四份喔！'
        );
        return;
      }
      if (!state.removeItem(hotbarItemId, 1)) return;
      app.adjustReactant(matId, 0.1);
      renderInventoryHotbar();
      const feedback = document.getElementById('feedback-box');
      if (feedback) feedback.textContent = '';
    }
  });

  const effectLayer = document.createElement('div');
  effectLayer.id = 'alchemy-effects';
  effectLayer.className = 'alchemy-effects';
  effectLayer.innerHTML = '<div class="effect-stage"></div><div class="effect-dialogue"></div>';
  document.getElementById('alchemy-lab').append(effectLayer);

  const playAlchemyEffect = (kind, catMessage = '') => {
    if (lastEffectTimer) {
      clearTimeout(lastEffectTimer);
      lastEffectTimer = null;
    }
    const stage = effectLayer.querySelector('.effect-stage');
    const dialogue = effectLayer.querySelector('.effect-dialogue');
    const success = kind === 'success';
    const isRpgWorkshop = document.body.classList.contains('rpg-alchemy-mode');

    stage.innerHTML = success
      ? '<div class="discovery-sparkles" aria-hidden="true">✦　✧　✦　✧　✦</div><img class="effect-burst" src="assets/svg/synthesis_success.svg" alt="合成成功"><img class="effect-stamp" src="assets/svg/stamp_success.svg" alt="成功印章">'
      : kind === 'copper' || kind === 'sodium'
        ? `<img class="effect-burst" src="assets/svg/firework_${kind === 'copper' ? 'cu' : 'na'}.svg" alt="焰色反應">`
      : kind === 'bubbles'
        ? '<div class="co2-bubbles" aria-label="二氧化碳白色氣泡"><i></i><i></i><i></i><i></i><i></i></div>'
      : kind === 'pour'
        ? '<img class="effect-pour" src="assets/svg/potion_pour.svg" alt="倒入材料">'
        : '<img class="effect-burst" src="assets/svg/synthesis_explode.svg" alt="藥鍋爆炸">';

    if (isRpgWorkshop) {
      dialogue.innerHTML = '';
    } else {
      dialogue.innerHTML = success
        ? `<img src="assets/characters/miko_happy.png" alt="開心的巫女"><span>🐈 ${esc(catMessage || '做得不錯，這次的化學計算有過關喵！')}</span>`
        : kind === 'error'
          ? `<img src="assets/characters/miko_exploded.png" alt="炸毛的巫女"><span>🐈 ${esc(catMessage || '嘖，先看清楚反應條件和手札再來一次喵。')}</span>`
          : '';
    }

    effectLayer.classList.add('visible');
    if (kind === 'pour') {
      lastEffectTimer = setTimeout(() => effectLayer.classList.remove('visible'), 1200);
    } else if (kind === 'error') {
      lastEffectTimer = setTimeout(() => effectLayer.classList.remove('visible'), 4200);
    } else {
      lastEffectTimer = setTimeout(() => effectLayer.classList.remove('visible'), 4200);
    }
  };

  document.getElementById('alchemy-lab').addEventListener('click', (event) => {
    if (event.target.closest('#btn-start')) {
      triggerCauldronPour();
      playAlchemyEffect('pour');
      updateCompanionBar(
        'assets/characters/miko_think.png',
        'assets/characters/cat_normal.png',
        '見習巫女 小春 ＆ 黑貓墨丸',
        '靈材入鍋啦！快從靈力微觀鏡觀察粒子碰撞與反應結果！'
      );
      return;
    }
    const ctrlBtn = event.target.closest('.control-btns button');
    if (ctrlBtn) {
      if (ctrlBtn.textContent.trim() === '+') {
        triggerCauldronPour();
      }
      updateCompanionBar(
        'assets/characters/miko_think.png',
        'assets/characters/cat_normal.png',
        '見習巫女 小春 ＆ 黑貓墨丸',
        '正在調整靈材投入量…記得對照反應式係數與背包庫存喔！'
      );
      return;
    }
    if (event.target.closest('.pred-btn')) {
      updateCompanionBar(
        'assets/characters/miko_normal.png',
        'assets/characters/cat_normal.png',
        '見習巫女 小春 ＆ 黑貓墨丸',
        '預測完成後，就可以調整第二步的靈材份量並點「開始反應」囉！'
      );
    }
  });

  if (app) {
    app.getBagStockForSubstance = (substanceId) => {
      const item = ITEMS.find((it) => it.chemistry?.materialId === substanceId);
      if (!item) return null;
      const slot = state.inventory.slots.find((s) => s.itemId === item.id);
      return {
        itemName: item.name,
        quantity: slot ? slot.quantity : 0
      };
    };

    app.onQuestSimulationCallback = (simState, inputMoles) => {
      if (app.blindExploreMode) {
        const acid = Math.max((inputMoles.HCl || 0) + 2 * (inputMoles.H2SO4 || 0), 0);
        const base = inputMoles.NaOH || 0;
        let name, kind, message;
        if ((inputMoles.CaCO3 || 0) > 0 && acid > 0) {
          name = '碳酸氣泡'; kind = 'bubbles';
          message = acid < 2 * inputMoles.CaCO3 ? '白色 CO₂ 氣泡升起；酸是限量試劑，還有石灰岩留在鍋底。' : acid > 2 * inputMoles.CaCO3 ? '白色 CO₂ 氣泡升起；石灰岩反應完了，溶液仍有過量酸。' : '白色 CO₂ 氣泡湧出藥鍋！湧泉氣泡靈藥完成。';
        } else if (acid > 0 && base > 0 && Math.abs(acid - base) < 0.011) {
          name = '中和靈水'; kind = 'success'; message = '試紙翠綠，中性 pH 7！清澈淨化靈水完成。';
        } else if (acid > 0 && base > 0) {
          name = null; kind = 'error'; message = acid > base ? '酸鹼已部分中和，但酸過量，試紙仍呈紅色；調整莫耳數讓 H⁺ 與 OH⁻ 等量。' : '酸鹼已部分中和，但鹼過量，試紙仍呈藍色；調整莫耳數讓 H⁺ 與 OH⁻ 等量。';
        } else if ((inputMoles.Cu || 0) > 0) {
          name = '藍綠焰火'; kind = 'copper'; message = '藍綠色焰火升起，解鎖祭典焰火粉！';
        } else if ((inputMoles.Na_plus || inputMoles.NaOH || 0) > 0) {
          name = '金色焰火'; kind = 'sodium'; message = '金黃色焰火升起，解鎖祭典焰火粉！';
        } else { kind = 'error'; message = '材料沒有產生可觀察的反應。'; }
        if (kind === 'error') {
          failedBrews += 1;
          localStorage.setItem('chemquest_failed_brews', String(failedBrews));
          const title = failedBrews >= 5 ? '💥 炸鍋見習生' : failedBrews >= 2 ? '🧪 酸鹼破壞神' : '調藥練習生';
          message += ` 墨丸稱號：「${title}」！`;
        }
        const newDiscovery = Boolean(name && kind !== 'error' && !discoveries.has(name));
        if (name && kind !== 'error') {
          discoveries.add(name);
          localStorage.setItem('chemquest_alchemy_discoveries', JSON.stringify([...discoveries]));
        }
        if (newDiscovery) {
          state.player.gold += 30;
          state.player.experience += 15;
          while (state.player.experience >= state.player.level * 100) state.player.level += 1;
          state._save();
          app.saveData.xp += 15;
          app._persistSave();
          app._renderHeader();
          message += ' 📖 首次發現！賞金 +30 G、+15 XP。';
        }
        soundFX[kind === 'error' ? 'playExplode' : 'playSuccess']();
        playAlchemyEffect(kind, message);
        updateCompanionBar(kind === 'error' ? 'assets/characters/miko_exploded.png' : 'assets/characters/miko_happy.png', kind === 'error' ? 'assets/characters/cat_shock.png' : 'assets/characters/cat_normal.png', '見習巫女 小春 ＆ 黑貓墨丸', message);
        return;
      }
      if (!chosenQuest) return;
      const evaluation = evaluateQuestSimulation(chosenQuest, simState, inputMoles);

      if (evaluation.matched) {
        soundFX.playSuccess();
        playAlchemyEffect('success', chosenQuest.dialogues.catSuccess);
        updateCompanionBar(
          'assets/characters/miko_happy.png',
          'assets/characters/cat_normal.png',
          '見習巫女 小春 ＆ 黑貓墨丸',
          `✨ ${chosenQuest.dialogues.catSuccess || chosenQuest.dialogues.success}`
        );

        const alreadyClaimed = state.quests.completed.includes(chosenQuest.id);
        let goldGain = 0;
        let xpGain = 0;
        if (!alreadyClaimed) {
          goldGain = (chosenQuest.rewards.gold || 0) * (brewCombo >= 5 ? 2 : 1);
          xpGain = chosenQuest.rewards.xp || 0;
          state.player.gold += goldGain;
          state.player.experience += xpGain;
          while (state.player.experience >= state.player.level * 100) {
            state.player.level += 1;
          }
          if (chosenQuest.chemistryTarget.rewardItemId) {
            state.addItem(chosenQuest.chemistryTarget.rewardItemId, 1);
          }
          state.quests.completed.push(chosenQuest.id);
          if (!state.quests.claimed.includes(chosenQuest.id)) {
            state.quests.claimed.push(chosenQuest.id);
          }
          state._save();

          app.saveData.xp += xpGain;
          app._persistSave();
          app._renderHeader();
        }

        setTimeout(() => {
          showSettlementModal(chosenQuest, {
            gold: goldGain,
            xp: xpGain,
            alreadyClaimed
          });
        }, 650);
      } else {
        const errCode = evaluation.errorCode || 'DEFAULT';
        const catLine =
          chosenQuest.dialogues.catErrors?.[errCode] ||
          chosenQuest.dialogues.catErrors?.DEFAULT ||
          '藥鍋冒黑煙了喵！再確認一次反應物比例！';
        soundFX.playExplode();
        playAlchemyEffect('error', catLine);
        updateCompanionBar(
          'assets/characters/miko_exploded.png',
          'assets/characters/cat_shock.png',
          '黑貓 墨丸（炸鍋警報！）',
          `💥 ${catLine}`
        );
      }
    };

    app.onAnswerErrorCallback = (errCode) => {
      if (!chosenQuest) return;
      const catLine =
        chosenQuest.dialogues.catErrors?.[errCode] ||
        chosenQuest.dialogues.catErrors?.DEFAULT ||
        '計算結果不對喵，再翻翻《調藥手札》吧！';
      soundFX.playExplode();
      playAlchemyEffect('error', catLine);
      updateCompanionBar(
        'assets/characters/miko_exploded.png',
        'assets/characters/cat_shock.png',
        '黑貓 墨丸（公式檢查！）',
        `💥 ${catLine}`
      );
    };

    app.onQuestSolvedCallback = (quest) => {
      const alreadyClaimed = state.quests.completed.includes(quest.id);
      let gold = 0;
      let xp = 0;
      if (!alreadyClaimed) {
        gold = quest.rewards.gold || 0;
        xp = quest.rewards.xp || 0;
        state.player.gold += gold;
        state.player.experience += xp;
        while (state.player.experience >= state.player.level * 100) state.player.level += 1;
        if (quest.chemistryTarget.rewardItemId) state.addItem(quest.chemistryTarget.rewardItemId, 1);
        state.quests.completed.push(quest.id);
        if (!state.quests.claimed.includes(quest.id)) state.quests.claimed.push(quest.id);
        state._save();
        app.saveData.xp += xp;
        app._persistSave();
        app._renderHeader();
      }
      showSettlementModal(quest, { gold, xp, alreadyClaimed });
    };

    app.onLangChangeCallback = () => {
      const lang = getLang();
      const homeBtn = document.getElementById('btn-rpg-home');
      const codexBtn = document.getElementById('btn-codex');
      if (homeBtn) homeBtn.textContent = t('rpg_btn_back_shrine', lang);
      if (codexBtn) codexBtn.textContent = t('rpg_btn_codex', lang);

      if (state.currentState === GAME_STATES.ALCHEMY_PREPARE) {
        renderQuestBanner();
      } else {
        scenes[state.currentState]?.render?.();
      }
      if (document.getElementById('codex-modal')) {
        renderCodex();
      }
    };
  }

  const top = document.querySelector('.header-left');
  const lang = getLang();
  if (top && !document.getElementById('btn-rpg-home')) {
    const back = document.createElement('button');
    back.type = 'button';
    back.id = 'btn-rpg-home';
    back.className = 'btn btn-secondary btn-sm';
    back.textContent = t('rpg_btn_back_shrine', lang);
    back.onclick = () => {
      soundFX.playClick();
      document.body.classList.remove('rpg-alchemy-mode');
      effectLayer.classList.remove('visible');
      document.getElementById('quest-settlement-modal')?.remove();
      document.getElementById('alchemy-lab').classList.add('hidden');
      document.getElementById('level-select')?.classList.add('hidden');
      document.getElementById('rpg-root').classList.remove('hidden');
      app?.setQuestMode(null, null);
      state.transition(GAME_STATES.SHRINE_IDLE);
    };
    top.append(back);
  }
  if (top && !document.getElementById('btn-codex')) {
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'btn-codex';
    b.className = 'btn btn-secondary btn-sm';
    b.textContent = t('rpg_btn_codex', lang);
    b.onclick = () => {
      soundFX.playClick();
      renderCodex();
    };
    top.append(b);
  }
}
