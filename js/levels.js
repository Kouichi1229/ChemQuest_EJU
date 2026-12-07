/**
 * ChemQuest Curriculum Levels (MVP Playable Chapters: Ch 1, Ch 4, Ch 5, Ch 6).
 * Includes EJU Curriculum Domain Mapping (PRD v1.2 Section 8),
 * Pre-Experiment Prediction, Interaction Check, Calculation Check, Error Diagnosis,
 * and EJU Solution Breakdown.
 */

export const CHAPTERS = [
  {
    id: 'ch1',
    number: 1,
    ejuDomain: {
      bilingual: 'EJU 領域 I：物質的量與化學式 [物質量と化学式]',
      'zh-TW': 'EJU 領域 I：物質的量與化學式',
      'ja-JP': 'EJU 分野 I：物質量と化学式'
    },
    title: {
      bilingual: 'Chapter 1：莫耳與粒子計數 [物質量 (mol)]',
      'zh-TW': 'Chapter 1：莫耳與粒子計數',
      'ja-JP': 'Chapter 1：物質量 (mol) と粒子数'
    }
  },
  {
    id: 'ch2',
    number: 2,
    ejuDomain: {
      bilingual: 'EJU 領域 II：化學反應式與原子守恆 [化学反応式と原子保存]',
      'zh-TW': 'EJU 領域 II：化學反應式與原子守恆',
      'ja-JP': 'EJU 分野 II：化学反応式と原子保存'
    },
    title: {
      bilingual: 'Chapter 2：反應式與原子守恆 [化学反応式]',
      'zh-TW': 'Chapter 2：反應式與原子守恆',
      'ja-JP': 'Chapter 2：化学反応式と原子保存'
    }
  },
  {
    id: 'ch3',
    number: 3,
    ejuDomain: {
      bilingual: 'EJU 領域 II：化學計量與質量換算 [化学反応の量的関係]',
      'zh-TW': 'EJU 領域 II：化學計量與質量換算',
      'ja-JP': 'EJU 分野 II：化学反応と質量計算'
    },
    title: {
      bilingual: 'Chapter 3：化學計量比例與質量換算 [量的関係と質量]',
      'zh-TW': 'Chapter 3：化學計量比例與質量換算',
      'ja-JP': 'Chapter 3：化学量論比と質量換算'
    }
  },
  {
    id: 'ch4',
    number: 4,
    ejuDomain: {
      bilingual: 'EJU 領域 II：化學反應與計量 [化学反応と量的関係]',
      'zh-TW': 'EJU 領域 II：化學反應與計量',
      'ja-JP': 'EJU 分野 II：化学反応と量的関係'
    },
    title: {
      bilingual: 'Chapter 4：限制反應物與過量殘留 [限定反応物]',
      'zh-TW': 'Chapter 4：限制反應物與過量殘留',
      'ja-JP': 'Chapter 4：限定反応物と過剰物質'
    }
  },
  {
    id: 'ch5',
    number: 5,
    ejuDomain: {
      bilingual: 'EJU 領域 II：酸鹼與電離平衡 [酸・塩基と電離平衡]',
      'zh-TW': 'EJU 領域 II：酸鹼與電離平衡',
      'ja-JP': 'EJU 分野 II：酸・塩基と電離平衡'
    },
    title: {
      bilingual: 'Chapter 5：電解質解離與價數 [電解質と電離]',
      'zh-TW': 'Chapter 5：電解質解離與價數',
      'ja-JP': 'Chapter 5：電解質の電離と価数'
    }
  },
  {
    id: 'ch6',
    number: 6,
    ejuDomain: {
      bilingual: 'EJU 領域 II：酸鹼中和計量 [中和反応の量的関係]',
      'zh-TW': 'EJU 領域 II：酸鹼中和計量',
      'ja-JP': 'EJU 分野 II：中和反応とモル濃度'
    },
    title: {
      bilingual: 'Chapter 6：酸鹼中和與滴定基礎 [酸塩基の中和]',
      'zh-TW': 'Chapter 6：酸鹼中和與滴定基礎',
      'ja-JP': 'Chapter 6：酸と塩基の中和・濃度'
    }
  }
];

export const LEVELS = [
  // ==================== CHAPTER 1: THE MOLE ====================
  {
    id: 'ch1-1',
    chapterId: 'ch1',
    title: {
      bilingual: '1-1 視覺粒子模型與莫耳質量 [物質量と質量]',
      'zh-TW': '1-1 視覺粒子模型與莫耳質量',
      'ja-JP': '1-1 粒子モデルとモル質量'
    },
    equationDisplay: '1 H₂O (M = 18.0 g/mol)',
    equationHtml: '<span class="eq-coeff">1</span> H₂O <span class="eq-note">(M = 18.0 g/mol)</span>',
    mission: {
      bilingual: '投入 0.5 mol 的水 (H₂O)，觀察反應艙中的模擬微粒 [モデル粒子]（1 模擬微粒 = 0.1 mol），並計算這些水的總質量 (g)。',
      'zh-TW': '投入 0.5 mol 的水 (H₂O)，觀察反應艙中的模擬微粒（1 模擬微粒 = 0.1 mol），並計算這些水的總質量 (g)。',
      'ja-JP': '0.5 mol の水 (H₂O) を投入し、モデル粒子数（1 モデル粒子 = 0.1 mol）を確認して、総質量 (g) を求めよ。'
    },
    hint: {
      bilingual: '質量 (g) = 莫耳數 (mol) × 莫耳質量 (g/mol)。H₂O 的莫耳質量為 18.0 g/mol；0.5 mol 對應 5 顆模擬微粒。',
      'zh-TW': '質量 (g) = 莫耳數 (mol) × 莫耳質量 (g/mol)。H₂O 的莫耳質量為 18.0 g/mol；0.5 mol 對應 5 顆模擬微粒。',
      'ja-JP': '質量 (g) = 物質量 (mol) × モル質量 (g/mol)。H₂O のモル質量は 18.0 g/mol、0.5 mol は 5 モデル粒子です。'
    },
    reaction: {
      model: 'mole_counting',
      reactants: { H2O: 1 },
      products: {}
    },
    controls: [
      { id: 'H2O', min: 0, max: 1.0, step: 0.1, default: 0.2 }
    ],
    targetInputs: { H2O: 0.5 },
    prediction: {
      question: {
        bilingual: '預測：0.5 mol 的 H₂O 在「1 模擬微粒 = 0.1 mol」模型下會顯示幾顆模擬微粒？',
        'zh-TW': '預測：0.5 mol 的 H₂O 在「1 模擬微粒 = 0.1 mol」模型下會顯示幾顆模擬微粒？',
        'ja-JP': '予測：0.5 mol の H₂O は「1 モデル粒子 = 0.1 mol」で何個表示されるか？'
      },
      options: [
        { value: '5', label: { bilingual: '5 顆模擬微粒 [5 モデル粒子]', 'zh-TW': '5 顆模擬微粒', 'ja-JP': '5 モデル粒子' } },
        { value: '10', label: { bilingual: '10 顆模擬微粒 [10 モデル粒子]', 'zh-TW': '10 顆模擬微粒', 'ja-JP': '10 モデル粒子' } },
        { value: '0.5', label: { bilingual: '0.5 顆模擬微粒 [0.5 モデル粒子]', 'zh-TW': '0.5 顆模擬微粒', 'ja-JP': '0.5 モデル粒子' } }
      ],
      correctValue: '5'
    },
    calculation: {
      prompt: {
        bilingual: '請計算 0.5 mol H₂O 的質量為多少克 (g)？',
        'zh-TW': '請計算 0.5 mol H₂O 的質量為多少克 (g)？',
        'ja-JP': '0.5 mol の H₂O の質量は何グラム (g) ですか？'
      },
      unit: 'g',
      expected: 9.0,
      tolerance: 0.05,
      diagnoseError: (val) => {
        if (Math.abs(val - 18.0) < 0.1) return 'UNIT_CONVERSION_ERROR';
        if (Math.abs(val - 0.5) < 0.05) return 'UNIT_CONVERSION_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '0.5 mol H₂O × 18.0 g/mol = 9.0 g\n（對應 0.5 ÷ 0.1 = 5 顆模擬微粒 [5 モデル粒子]）',
      'zh-TW': '0.5 mol H₂O × 18.0 g/mol = 9.0 g\n（對應 0.5 ÷ 0.1 = 5 顆模擬微粒）',
      'ja-JP': '0.5 mol H₂O × 18.0 g/mol = 9.0 g\n（0.5 ÷ 0.1 = 5 モデル粒子に対応）'
    },
    xpReward: 100
  },
  {
    id: 'ch1-2',
    chapterId: 'ch1',
    title: {
      bilingual: '1-2 銅原子的莫耳與質量換算 [原子量と物質量]',
      'zh-TW': '1-2 銅原子的莫耳與質量換算',
      'ja-JP': '1-2 銅原子の物質量と質量換算'
    },
    equationDisplay: '1 Cu (M = 63.5 g/mol)',
    equationHtml: '<span class="eq-coeff">1</span> Cu <span class="eq-note">(M = 63.5 g/mol)</span>',
    mission: {
      bilingual: '投入 0.2 mol 的銅 (Cu) 原子，並計算其質量 (g)。',
      'zh-TW': '投入 0.2 mol 的銅 (Cu) 原子，並計算其質量 (g)。',
      'ja-JP': '0.2 mol の銅 (Cu) 原子を投入し、その質量 (g) を計算せよ。'
    },
    hint: {
      bilingual: 'Cu 的莫耳質量為 63.5 g/mol。0.2 × 63.5 = ?',
      'zh-TW': 'Cu 的莫耳質量為 63.5 g/mol。0.2 × 63.5 = ?',
      'ja-JP': 'Cu のモル質量は 63.5 g/mol です。0.2 × 63.5 を計算しましょう。'
    },
    reaction: {
      model: 'mole_counting',
      reactants: { Cu: 1 },
      products: {}
    },
    controls: [
      { id: 'Cu', min: 0, max: 1.0, step: 0.1, default: 0.1 }
    ],
    targetInputs: { Cu: 0.2 },
    prediction: {
      question: {
        bilingual: '預測：0.2 mol Cu 的質量會比 1 mol Cu 大還是小？',
        'zh-TW': '預測：0.2 mol Cu 的質量會比 1 mol Cu 大還是小？',
        'ja-JP': '予測：0.2 mol の Cu は 1 mol の Cu より重いか軽いか？'
      },
      options: [
        { value: 'smaller', label: { bilingual: '較小 (0.2 倍) [軽い]', 'zh-TW': '較小 (0.2 倍)', 'ja-JP': '軽い (0.2 倍)' } },
        { value: 'larger', label: { bilingual: '較大 (5 倍) [重い]', 'zh-TW': '較大 (5 倍)', 'ja-JP': '重い (5 倍)' } }
      ],
      correctValue: 'smaller'
    },
    calculation: {
      prompt: {
        bilingual: '請計算 0.2 mol Cu 的質量 (g)：',
        'zh-TW': '請計算 0.2 mol Cu 的質量 (g)：',
        'ja-JP': '0.2 mol の Cu の質量 (g) を入力してください：'
      },
      unit: 'g',
      expected: 12.7,
      tolerance: 0.05,
      diagnoseError: (val) => {
        if (Math.abs(val - 63.5) < 0.2) return 'UNIT_CONVERSION_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '0.2 mol Cu × 63.5 g/mol = 12.7 g',
      'zh-TW': '0.2 mol Cu × 63.5 g/mol = 12.7 g',
      'ja-JP': '0.2 mol Cu × 63.5 g/mol = 12.7 g'
    },
    xpReward: 120
  },

  // ==================== CHAPTER 2: EQUATION & CONSERVATION ====================
  {
    id: 'ch2-1',
    chapterId: 'ch2',
    title: {
      bilingual: '2-1 丙烷完全燃燒：係數與生成物總莫耳數 [完全燃焼と係数]',
      'zh-TW': '2-1 丙烷完全燃燒：係數與生成物總莫耳數',
      'ja-JP': '2-1 プロパンの完全燃焼：係数と生成物の物質量'
    },
    equationDisplay: '1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O',
    equationHtml: '<span class="eq-coeff">1</span> C₃H₈ + <span class="eq-coeff">5</span> O₂ → <span class="eq-coeff">3</span> CO₂ + <span class="eq-coeff">4</span> H₂O',
    mission: {
      bilingual: '投入 0.2 mol 丙烷 (C₃H₈) 與 1.0 mol 氧氣 (O₂)，觀察反應後原子守恆，並計算生成的 CO₂ 與 H₂O 合計總莫耳數。',
      'zh-TW': '投入 0.2 mol 丙烷 (C₃H₈) 與 1.0 mol 氧氣 (O₂)，觀察反應後原子守恆，並計算生成的 CO₂ 與 H₂O 合計總莫耳數。',
      'ja-JP': '0.2 mol のプロパン (C₃H₈) と 1.0 mol の酸素 (O₂) を反応させ、生成する CO₂ と H₂O の合計物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '係數比 C₃H₈ : O₂ : CO₂ : H₂O = 1 : 5 : 3 : 4。0.2 mol C₃H₈ 會生成 0.6 mol CO₂ 與 0.8 mol H₂O。',
      'zh-TW': '係數比 C₃H₈ : O₂ : CO₂ : H₂O = 1 : 5 : 3 : 4。0.2 mol C₃H₈ 會生成 0.6 mol CO₂ 與 0.8 mol H₂O。',
      'ja-JP': '係数比 1 : 5 : 3 : 4 より、0.2 mol の C₃H₈ から CO₂ が 0.6 mol、H₂O が 0.8 mol 生成します。'
    },
    reaction: {
      model: 'stoichiometric_reaction',
      reactants: { C3H8: 1, O2: 5 },
      products: { CO2: 3, H2O: 4 }
    },
    controls: [
      { id: 'C3H8', min: 0, max: 0.5, step: 0.1, default: 0.1 },
      { id: 'O2', min: 0, max: 1.5, step: 0.1, default: 0.5 }
    ],
    targetInputs: { C3H8: 0.2, O2: 1.0 },
    prediction: {
      question: {
        bilingual: '預測：1 個 C₃H₈ 分子燃燒時，會生成多少個 CO₂ 分子？',
        'zh-TW': '預測：1 個 C₃H₈ 分子燃燒時，會生成多少個 CO₂ 分子？',
        'ja-JP': '予測：1 分子の C₃H₈ が燃焼すると、CO₂ は何分子生成するか？'
      },
      options: [
        { value: '3', label: { bilingual: '3 個 CO₂（碳原子守恆）', 'zh-TW': '3 個 CO₂（碳原子守恆）', 'ja-JP': '3 分子（炭素原子の保存）' } },
        { value: '1', label: { bilingual: '1 個 CO₂', 'zh-TW': '1 個 CO₂', 'ja-JP': '1 分子' } }
      ],
      correctValue: '3'
    },
    calculation: {
      prompt: {
        bilingual: '反應後生成的 CO₂ 與 H₂O 合計共有多少 mol？',
        'zh-TW': '反應後生成的 CO₂ 與 H₂O 合計共有多少 mol？',
        'ja-JP': '反応後に生成した CO₂ と H₂O の合計は何 mol ですか？'
      },
      unit: 'mol',
      expected: 1.4,
      tolerance: 0.02,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.6) < 0.02 || Math.abs(val - 0.8) < 0.02) return 'EQUATION_RATIO_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① CO₂ = 0.2 mol × 3 = 0.6 mol\n② H₂O = 0.2 mol × 4 = 0.8 mol\n③ 生成物合計 = 0.6 + 0.8 = 1.4 mol',
      'zh-TW': '① CO₂ = 0.2 mol × 3 = 0.6 mol\n② H₂O = 0.2 mol × 4 = 0.8 mol\n③ 生成物合計 = 0.6 + 0.8 = 1.4 mol',
      'ja-JP': '① CO₂ = 0.2 mol × 3 = 0.6 mol\n② H₂O = 0.2 mol × 4 = 0.8 mol\n③ 生成物合計 = 0.6 + 0.8 = 1.4 mol'
    },
    xpReward: 140
  },
  {
    id: 'ch2-2',
    chapterId: 'ch2',
    title: {
      bilingual: '2-2 【目標挑戰】哈伯法製氨 [目標チャレンジ：アンモニア合成]',
      'zh-TW': '2-2 【目標挑戰】哈伯法製氨',
      'ja-JP': '2-2 【目標チャレンジ】ハーバー法によるアンモニア合成'
    },
    equationDisplay: '1 N₂ + 3 H₂ → 2 NH₃',
    equationHtml: '<span class="eq-coeff">1</span> N₂ + <span class="eq-coeff">3</span> H₂ → <span class="eq-coeff">2</span> NH₃',
    mission: {
      bilingual: '【目標挑戰】請自行調整 N₂ 與 H₂ 的投入量，精準生成 0.4 mol 的 NH₃，且反應物完全用盡無剩餘！',
      'zh-TW': '【目標挑戰】請自行調整 N₂ 與 H₂ 的投入量，精準生成 0.4 mol 的 NH₃，且反應物完全用盡無剩餘！',
      'ja-JP': '【目標チャレンジ】N₂ と H₂ の投入量を自分で調整し、反応物を余らせずに 0.4 mol の NH₃ を正確に生成させよ！'
    },
    hint: {
      bilingual: '依係數比 N₂ : H₂ : NH₃ = 1 : 3 : 2，欲生成 0.4 mol NH₃ 需投入多少 N₂ 與 H₂？',
      'zh-TW': '依係數比 N₂ : H₂ : NH₃ = 1 : 3 : 2，欲生成 0.4 mol NH₃ 需投入多少 N₂ 與 H₂？',
      'ja-JP': '係数比 1 : 3 : 2 より、0.4 mol の NH₃ を作るのに必要な N₂ と H₂ を逆算しましょう。'
    },
    reaction: {
      model: 'stoichiometric_reaction',
      reactants: { N2: 1, H2: 3 },
      products: { NH3: 2 }
    },
    controls: [
      { id: 'N2', min: 0, max: 0.6, step: 0.1, default: 0.1 },
      { id: 'H2', min: 0, max: 1.2, step: 0.1, default: 0.3 }
    ],
    targetInputs: { N2: 0.2, H2: 0.6 },
    prediction: {
      question: {
        bilingual: '預測：N₂ + 3 H₂ → 2 NH₃ 完全反應後，反應艙內的「分子總數」會如何變化？',
        'zh-TW': '預測：N₂ + 3 H₂ → 2 NH₃ 完全反應後，反應艙內的「分子總數」會如何變化？',
        'ja-JP': '予測：N₂ + 3 H₂ → 2 NH₃ の反応後、容器内の「分子総数」はどうなるか？'
      },
      options: [
        { value: 'decrease', label: { bilingual: '減少（4 變 2，原子守恆但分子數不守恆）', 'zh-TW': '減少（4 變 2，原子守恆但分子數不守恆）', 'ja-JP': '減少する（4 → 2、原子は保存）' } },
        { value: 'same', label: { bilingual: '不變 [変化しない]', 'zh-TW': '不變', 'ja-JP': '変化しない' } }
      ],
      correctValue: 'decrease'
    },
    calculation: {
      prompt: {
        bilingual: '為了精準生成 0.4 mol NH₃ 且無剩餘，你投入的 H₂ 與 N₂ 合計總莫耳數為多少 mol？',
        'zh-TW': '為了精準生成 0.4 mol NH₃ 且無剩餘，你投入的 H₂ 與 N₂ 合計總莫耳數為多少 mol？',
        'ja-JP': '0.4 mol の NH₃ を余りなく生成するために投入した N₂ と H₂ の合計物質量は何 mol ですか？'
      },
      unit: 'mol',
      expected: 0.8,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.4) < 0.02 || Math.abs(val - 0.6) < 0.02) return 'EQUATION_RATIO_ERROR';
        return 'EQUATION_BALANCE_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 依係數 1 : 3 : 2，生成 0.4 mol NH₃ 需 0.2 mol N₂ 與 0.6 mol H₂\n② 反應前總分子數 = 0.2 + 0.6 = 0.8 mol（反應後降為 0.4 mol，原子完全守恆）',
      'zh-TW': '① 依係數 1 : 3 : 2，生成 0.4 mol NH₃ 需 0.2 mol N₂ 與 0.6 mol H₂\n② 反應前總分子數 = 0.2 + 0.6 = 0.8 mol（反應後降為 0.4 mol，原子完全守恆）',
      'ja-JP': '① 係数比 1 : 3 : 2 より、N₂ = 0.2 mol, H₂ = 0.6 mol\n② 反応前の合計物質量 = 0.2 + 0.6 = 0.8 mol（反応後は 0.4 mol に減少）'
    },
    xpReward: 140
  },

  // ==================== CHAPTER 3: STOICHIOMETRY & MASS ====================
  {
    id: 'ch3-1',
    chapterId: 'ch3',
    title: {
      bilingual: '3-1 碳酸鈣熱分解：質量推算莫耳數 [熱分解と物質量]',
      'zh-TW': '3-1 碳酸鈣熱分解：質量推算莫耳數',
      'ja-JP': '3-1 炭酸カルシウムの熱分解：質量と物質量'
    },
    equationDisplay: '1 CaCO₃ → 1 CaO + 1 CO₂  (CaCO₃ = 100.0 g/mol)',
    equationHtml: '<span class="eq-coeff">1</span> CaCO₃ → <span class="eq-coeff">1</span> CaO + <span class="eq-coeff">1</span> CO₂ <span class="eq-note">(M = 100.0 g/mol)</span>',
    mission: {
      bilingual: '將 50.0 g 的碳酸鈣 (CaCO₃，莫耳質量 100.0 g/mol) 換算為莫耳數後投入加熱分解，計算生成的 CO₂ 莫耳數。',
      'zh-TW': '將 50.0 g 的碳酸鈣 (CaCO₃，莫耳質量 100.0 g/mol) 換算為莫耳數後投入加熱分解，計算生成的 CO₂ 莫耳數。',
      'ja-JP': '50.0 g の炭酸カルシウム (CaCO₃, 100.0 g/mol) を物質量に換算して投入し、熱分解で生じる CO₂ の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '先算 CaCO₃ 莫耳數：50.0 g ÷ 100.0 g/mol = 0.5 mol。再依係數 1 : 1 推算 CO₂。',
      'zh-TW': '先算 CaCO₃ 莫耳數：50.0 g ÷ 100.0 g/mol = 0.5 mol。再依係數 1 : 1 推算 CO₂。',
      'ja-JP': 'CaCO₃ の物質量 = 50.0 g ÷ 100.0 g/mol = 0.5 mol。係数比は 1 : 1 です。'
    },
    reaction: {
      model: 'stoichiometric_reaction',
      reactants: { CaCO3: 1 },
      products: { CaO: 1, CO2: 1 }
    },
    controls: [
      { id: 'CaCO3', min: 0, max: 1.0, step: 0.1, default: 0.2 }
    ],
    targetInputs: { CaCO3: 0.5 },
    prediction: {
      question: {
        bilingual: '預測：50.0 g 的 CaCO₃ (M = 100.0 g/mol) 相當於多少 mol？',
        'zh-TW': '預測：50.0 g 的 CaCO₃ (M = 100.0 g/mol) 相當於多少 mol？',
        'ja-JP': '予測：50.0 g の CaCO₃ (M = 100.0 g/mol) は何 mol に相当するか？'
      },
      options: [
        { value: '0.5', label: { bilingual: '0.5 mol', 'zh-TW': '0.5 mol', 'ja-JP': '0.5 mol' } },
        { value: '2.0', label: { bilingual: '2.0 mol', 'zh-TW': '2.0 mol', 'ja-JP': '2.0 mol' } }
      ],
      correctValue: '0.5'
    },
    calculation: {
      prompt: {
        bilingual: '50.0 g CaCO₃ 完全熱分解後，會產生多少 mol 的 CO₂？',
        'zh-TW': '50.0 g CaCO₃ 完全熱分解後，會產生多少 mol 的 CO₂？',
        'ja-JP': '50.0 g の CaCO₃ が完全分解すると、CO₂ は何 mol 生じますか？'
      },
      unit: 'mol',
      expected: 0.5,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 22.0) < 0.5) return 'UNIT_CONVERSION_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① n(CaCO₃) = 50.0 g ÷ 100.0 g/mol = 0.5 mol\n② 依係數 1 : 1，n(CO₂) = 0.5 mol',
      'zh-TW': '① n(CaCO₃) = 50.0 g ÷ 100.0 g/mol = 0.5 mol\n② 依係數 1 : 1，n(CO₂) = 0.5 mol',
      'ja-JP': '① n(CaCO₃) = 50.0 g ÷ 100.0 g/mol = 0.5 mol\n② 係数比 1 : 1 より、n(CO₂) = 0.5 mol'
    },
    xpReward: 150
  },
  {
    id: 'ch3-2',
    chapterId: 'ch3',
    title: {
      bilingual: '3-2 【目標挑戰】鎂帶燃燒 [目標チャレンジ：マグネシウムの燃焼]',
      'zh-TW': '3-2 【目標挑戰】鎂帶燃燒',
      'ja-JP': '3-2 【目標チャレンジ】マグネシウムの燃焼'
    },
    equationDisplay: '2 Mg + 1 O₂ → 2 MgO  (Mg = 24.3, MgO = 40.3 g/mol)',
    equationHtml: '<span class="eq-coeff">2</span> Mg + <span class="eq-coeff">1</span> O₂ → <span class="eq-coeff">2</span> MgO <span class="eq-note">(MgO = 40.3 g/mol)</span>',
    mission: {
      bilingual: '【目標挑戰】請自行調整 Mg 與 O₂ 的投入量，精準生成 16.12 g (0.4 mol) 的氧化鎂 (MgO)，且反應物完全用盡無剩餘！',
      'zh-TW': '【目標挑戰】請自行調整 Mg 與 O₂ 的投入量，精準生成 16.12 g (0.4 mol) 的氧化鎂 (MgO)，且反應物完全用盡無剩餘！',
      'ja-JP': '【目標チャレンジ】Mg と O₂ の投入量を調整し、過不足なく 16.12 g (0.4 mol) の MgO を正確に生成させよ！'
    },
    hint: {
      bilingual: '依係數 2 : 1 : 2，生成 0.4 mol MgO 需 0.4 mol Mg 與 0.2 mol O₂。Mg 的莫耳質量為 24.3 g/mol。',
      'zh-TW': '依係數 2 : 1 : 2，生成 0.4 mol MgO 需 0.4 mol Mg 與 0.2 mol O₂。Mg 的莫耳質量為 24.3 g/mol。',
      'ja-JP': '係数比 2 : 1 : 2 より、0.4 mol の MgO を作るには Mg = 0.4 mol, O₂ = 0.2 mol が必要です。'
    },
    reaction: {
      model: 'stoichiometric_reaction',
      reactants: { Mg: 2, O2: 1 },
      products: { MgO: 2 }
    },
    controls: [
      { id: 'Mg', min: 0, max: 0.8, step: 0.1, default: 0.2 },
      { id: 'O2', min: 0, max: 0.5, step: 0.1, default: 0.1 }
    ],
    targetInputs: { Mg: 0.4, O2: 0.2 },
    prediction: {
      question: {
        bilingual: '預測：生成 0.4 mol MgO 所需的 O₂ 與 Mg 莫耳數比例為何？',
        'zh-TW': '預測：生成 0.4 mol MgO 所需的 O₂ 與 Mg 莫耳數比例為何？',
        'ja-JP': '予測：MgO を生成するとき、消費される Mg と O₂ の物質量比は？'
      },
      options: [
        { value: '2_1', label: { bilingual: 'Mg : O₂ = 2 : 1', 'zh-TW': 'Mg : O₂ = 2 : 1', 'ja-JP': 'Mg : O₂ = 2 : 1' } },
        { value: '1_1', label: { bilingual: 'Mg : O₂ = 1 : 1', 'zh-TW': 'Mg : O₂ = 1 : 1', 'ja-JP': 'Mg : O₂ = 1 : 1' } }
      ],
      correctValue: '2_1'
    },
    calculation: {
      prompt: {
        bilingual: '為生成 16.12 g (0.4 mol) 的 MgO，反應共消耗了多少克 (g) 的 Mg？（Mg = 24.3 g/mol）',
        'zh-TW': '為生成 16.12 g (0.4 mol) 的 MgO，反應共消耗了多少克 (g) 的 Mg？（Mg = 24.3 g/mol）',
        'ja-JP': '16.12 g (0.4 mol) の MgO を生成するために消費された Mg は何グラム (g) ですか？（Mg = 24.3 g/mol）'
      },
      unit: 'g',
      expected: 9.72,
      tolerance: 0.1,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.4) < 0.05) return 'UNIT_CONVERSION_ERROR';
        if (Math.abs(val - 4.86) < 0.1) return 'EQUATION_RATIO_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 依係數 2 : 1 : 2，生成 0.4 mol MgO 需 0.4 mol Mg 與 0.2 mol O₂\n② m(Mg) = 0.4 mol × 24.3 g/mol = 9.72 g',
      'zh-TW': '① 依係數 2 : 1 : 2，生成 0.4 mol MgO 需 0.4 mol Mg 與 0.2 mol O₂\n② m(Mg) = 0.4 mol × 24.3 g/mol = 9.72 g',
      'ja-JP': '① 係数比 2 : 1 : 2 より、n(Mg) = 0.4 mol, n(O₂) = 0.2 mol\n② m(Mg) = 0.4 mol × 24.3 g/mol = 9.72 g'
    },
    xpReward: 160
  },

  // ==================== CHAPTER 4: LIMITING REAGENT ====================
  {
    id: 'ch4-1',
    chapterId: 'ch4',
    title: {
      bilingual: '4-1 氫氣與氧氣燃燒：限制反應物 [限定反応物]',
      'zh-TW': '4-1 氫氣與氧氣燃燒：限制反應物',
      'ja-JP': '4-1 水素と酸素の反応：限定反応物'
    },
    equationDisplay: '2 H₂ + 1 O₂ → 2 H₂O',
    equationHtml: '<span class="eq-coeff">2</span> H₂ + <span class="eq-coeff">1</span> O₂ → <span class="eq-coeff">2</span> H₂O',
    mission: {
      bilingual: '投入 0.6 mol H₂ 與 0.5 mol O₂，啟動反應並觀察哪一種氣體會過量殘留，計算反應後剩餘多少 mol O₂。',
      'zh-TW': '投入 0.6 mol H₂ 與 0.5 mol O₂，啟動反應並觀察哪一種氣體會過量殘留，計算反應後剩餘多少 mol O₂。',
      'ja-JP': '0.6 mol の H₂ と 0.5 mol の O₂ を投入して反応させ、反応後に残る過剰な O₂ の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '根據 2 H₂ + O₂ → 2 H₂O，0.6 mol H₂ 只需要 0.3 mol O₂ 即可完全反應。',
      'zh-TW': '根據 2 H₂ + O₂ → 2 H₂O，0.6 mol H₂ 只需要 0.3 mol O₂ 即可完全反應。',
      'ja-JP': '反応式 2 H₂ + O₂ → 2 H₂O より、0.6 mol の H₂ と完全に反応する O₂ は 0.3 mol です。'
    },
    reaction: {
      model: 'stoichiometric_reaction',
      reactants: { H2: 2, O2: 1 },
      products: { H2O: 2 }
    },
    controls: [
      { id: 'H2', min: 0, max: 1.0, step: 0.1, default: 0.2 },
      { id: 'O2', min: 0, max: 1.0, step: 0.1, default: 0.2 }
    ],
    targetInputs: { H2: 0.6, O2: 0.5 },
    prediction: {
      question: {
        bilingual: '預測：0.6 mol H₂ 與 0.5 mol O₂ 反應時，誰是限制反應物 [限定反応物]？',
        'zh-TW': '預測：0.6 mol H₂ 與 0.5 mol O₂ 反應時，誰是限制反應物？',
        'ja-JP': '予測：0.6 mol の H₂ と 0.5 mol の O₂ が反応するとき、限定反応物はどれか？'
      },
      options: [
        { value: 'H2', label: { bilingual: 'H₂ 先耗盡 [H₂ が先に尽きる]', 'zh-TW': 'H₂ 先耗盡', 'ja-JP': 'H₂ が先に尽きる' } },
        { value: 'O2', label: { bilingual: 'O₂ 先耗盡 [O₂ が先に尽きる]', 'zh-TW': 'O₂ 先耗盡', 'ja-JP': 'O₂ が先に尽きる' } }
      ],
      correctValue: 'H2'
    },
    calculation: {
      prompt: {
        bilingual: '反應結束後，反應艙內剩餘的過量 O₂ 為多少 mol？',
        'zh-TW': '反應結束後，反應艙內剩餘的過量 O₂ 為多少 mol？',
        'ja-JP': '反応終了後、残った過剰な O₂ は何 mol ですか？'
      },
      unit: 'mol',
      expected: 0.2,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.3) < 0.02) return 'EQUATION_RATIO_ERROR';
        if (Math.abs(val - 0.6) < 0.02) return 'LIMITING_REAGENT_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 判斷限制反應物：H₂ (0.6 ÷ 2 = 0.3) < O₂ (0.5 ÷ 1 = 0.5) → H₂ 耗盡\n② 消耗 O₂：0.6 mol H₂ × (1/2) = 0.3 mol O₂\n③ 剩餘 O₂：0.5 − 0.3 = 0.2 mol',
      'zh-TW': '① 判斷限制反應物：H₂ (0.6 ÷ 2 = 0.3) < O₂ (0.5 ÷ 1 = 0.5) → H₂ 耗盡\n② 消耗 O₂：0.6 mol H₂ × (1/2) = 0.3 mol O₂\n③ 剩餘 O₂：0.5 − 0.3 = 0.2 mol',
      'ja-JP': '① 限定反応物：H₂ (0.6 ÷ 2 = 0.3) < O₂ (0.5 ÷ 1 = 0.5) → H₂ が全消費\n② 消費 O₂：0.6 mol H₂ × (1/2) = 0.3 mol O₂\n③ 残余 O₂：0.5 − 0.3 = 0.2 mol'
    },
    xpReward: 150
  },
  {
    id: 'ch4-2',
    chapterId: 'ch4',
    title: {
      bilingual: '4-2 【目標挑戰】碳的燃燒與過量控制 [目標チャレンジ：限定反応物]',
      'zh-TW': '4-2 【目標挑戰】碳的燃燒與過量控制',
      'ja-JP': '4-2 【目標チャレンジ】炭素の燃焼と過剰物質'
    },
    equationDisplay: '1 C + 1 O₂ → 1 CO₂',
    equationHtml: '<span class="eq-coeff">1</span> C + <span class="eq-coeff">1</span> O₂ → <span class="eq-coeff">1</span> CO₂',
    mission: {
      bilingual: '【目標挑戰】請自行配置 C 與 O₂ 的投入量，使反應剛好生成 0.3 mol CO₂，且反應後過量剩餘 0.2 mol 的 C！',
      'zh-TW': '【目標挑戰】請自行配置 C 與 O₂ 的投入量，使反應剛好生成 0.3 mol CO₂，且反應後過量剩餘 0.2 mol 的 C！',
      'ja-JP': '【目標チャレンジ】C と O₂ の投入量を調整し、CO₂ を 0.3 mol 生成させ、かつ C が 0.2 mol 過剰に残るようにせよ！'
    },
    hint: {
      bilingual: '生成 0.3 mol CO₂ 會消耗 0.3 mol C 與 0.3 mol O₂；若要讓 C 剩餘 0.2 mol，最初應投入多少 C？',
      'zh-TW': '生成 0.3 mol CO₂ 會消耗 0.3 mol C 與 0.3 mol O₂；若要讓 C 剩餘 0.2 mol，最初應投入多少 C？',
      'ja-JP': '0.3 mol の CO₂ を作るのに 0.3 mol の C と O₂ が消費されます。C を 0.2 mol 余らせるには最初 C を何 mol にすべきか考えましょう。'
    },
    reaction: {
      model: 'stoichiometric_reaction',
      reactants: { C: 1, O2: 1 },
      products: { CO2: 1 }
    },
    controls: [
      { id: 'C', min: 0, max: 1.0, step: 0.1, default: 0.2 },
      { id: 'O2', min: 0, max: 1.0, step: 0.1, default: 0.2 }
    ],
    targetInputs: { C: 0.5, O2: 0.3 },
    prediction: {
      question: {
        bilingual: '預測：在「生成 0.3 mol CO₂ 且剩餘 0.2 mol C」的條件下，誰是限制反應物？',
        'zh-TW': '預測：在「生成 0.3 mol CO₂ 且剩餘 0.2 mol C」的條件下，誰是限制反應物？',
        'ja-JP': '予測：CO₂ が 0.3 mol 生じ、C が 0.2 mol 残るとき、限定反応物はどれか？'
      },
      options: [
        { value: 'O2', label: { bilingual: 'O₂（先耗盡）[O₂ が先に尽きる]', 'zh-TW': 'O₂（先耗盡）', 'ja-JP': 'O₂（先に消費される）' } },
        { value: 'C', label: { bilingual: 'C（先耗盡）[C が先に尽きる]', 'zh-TW': 'C（先耗盡）', 'ja-JP': 'C（先に消費される）' } }
      ],
      correctValue: 'O2'
    },
    calculation: {
      prompt: {
        bilingual: '若想將反應後剩餘的 0.2 mol C 也完全燃燒掉，還需額外補充多少 mol 的 O₂？',
        'zh-TW': '若想將反應後剩餘的 0.2 mol C 也完全燃燒掉，還需額外補充多少 mol 的 O₂？',
        'ja-JP': '反応後に残った 0.2 mol の C を完全に燃焼させるには、追加で何 mol の O₂ が必要ですか？'
      },
      unit: 'mol',
      expected: 0.2,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.5) < 0.02 || Math.abs(val - 0.3) < 0.02) return 'LIMITING_REAGENT_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 需投入 0.5 mol C 與 0.3 mol O₂（O₂ 為限制反應物）\n② 消耗 0.3 mol C，剩餘 0.5 − 0.3 = 0.2 mol C\n③ 依 1 : 1 比例，再燒掉剩餘 0.2 mol C 需補充 0.2 mol O₂',
      'zh-TW': '① 需投入 0.5 mol C 與 0.3 mol O₂（O₂ 為限制反應物）\n② 消耗 0.3 mol C，剩餘 0.5 − 0.3 = 0.2 mol C\n③ 依 1 : 1 比例，再燒掉剩餘 0.2 mol C 需補充 0.2 mol O₂',
      'ja-JP': '① C = 0.5 mol, O₂ = 0.3 mol を投入（O₂ が限定反応物）\n② 残余 C = 0.5 − 0.3 = 0.2 mol\n③ 係数比 1 : 1 より、残った 0.2 mol の C を燃やすには 0.2 mol の O₂ が必要'
    },
    xpReward: 150
  },

  // ==================== CHAPTER 5: ELECTROLYTES & IONIZATION ====================
  {
    id: 'ch5-1',
    chapterId: 'ch5',
    title: {
      bilingual: '5-1 二元強酸的分階段解離 [二価の強酸の電離]',
      'zh-TW': '5-1 二元強酸的分階段解離',
      'ja-JP': '5-1 二価の強酸 (H₂SO₄) の電離'
    },
    equationDisplay: '1 H₂SO₄ → 2 H⁺ + 1 SO₄²⁻',
    equationHtml: '<span class="eq-coeff">1</span> H₂SO₄ → <span class="eq-coeff">2</span> H⁺ + <span class="eq-coeff">1</span> SO₄²⁻',
    mission: {
      bilingual: '投入 0.3 mol 的硫酸 (H₂SO₄)，使用「單步前進」觀察解離階段，並計算完全解離後共有多少 mol 的 H⁺ 離子。',
      'zh-TW': '投入 0.3 mol 的硫酸 (H₂SO₄)，使用「單步前進」觀察解離階段，並計算完全解離後共有多少 mol 的 H⁺ 離子。',
      'ja-JP': '0.3 mol の硫酸 (H₂SO₄) を投入し、電離後に生成する H⁺ イオンの物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: 'H₂SO₄ 是二元強酸，1 mol H₂SO₄ 完全解離可產生 2 mol H⁺ 與 1 mol SO₄²⁻。',
      'zh-TW': 'H₂SO₄ 是二元強酸，1 mol H₂SO₄ 完全解離可產生 2 mol H⁺ 與 1 mol SO₄²⁻。',
      'ja-JP': 'H₂SO₄ は二価の酸なので、1 mol から 2 mol の H⁺ が生じます。'
    },
    reaction: {
      model: 'staged_dissociation',
      reactants: { H2SO4: 1 },
      products: { H_plus: 2, SO4_2minus: 1 }
    },
    controls: [
      { id: 'H2SO4', min: 0, max: 0.6, step: 0.1, default: 0.1 }
    ],
    targetInputs: { H2SO4: 0.3 },
    prediction: {
      question: {
        bilingual: '預測：0.3 mol H₂SO₄ 與 0.3 mol HCl 相比，誰產生的 H⁺ 較多？',
        'zh-TW': '預測：0.3 mol H₂SO₄ 與 0.3 mol HCl 相比，誰產生的 H⁺ 較多？',
        'ja-JP': '予測：0.3 mol の H₂SO₄ と 0.3 mol の HCl では、どちらが H⁺ を多く生じるか？'
      },
      options: [
        { value: 'H2SO4', label: { bilingual: 'H₂SO₄ (2 倍 H⁺)', 'zh-TW': 'H₂SO₄ (2 倍 H⁺)', 'ja-JP': 'H₂SO₄ (2 倍の H⁺)' } },
        { value: 'same', label: { bilingual: '一樣多 [同じ]', 'zh-TW': '一樣多', 'ja-JP': '同じ' } }
      ],
      correctValue: 'H2SO4'
    },
    calculation: {
      prompt: {
        bilingual: '0.3 mol H₂SO₄ 完全解離後，溶液中共有多少 mol 的 H⁺？',
        'zh-TW': '0.3 mol H₂SO₄ 完全解離後，溶液中共有多少 mol 的 H⁺？',
        'ja-JP': '0.3 mol の H₂SO₄ が完全電離したとき、H⁺ は何 mol 生じますか？'
      },
      unit: 'mol',
      expected: 0.6,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.3) < 0.02) return 'VALENCE_IONIZATION_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '0.3 mol H₂SO₄ × 2 價 = 0.6 mol H⁺\n（同時產生 0.3 mol SO₄²⁻）',
      'zh-TW': '0.3 mol H₂SO₄ × 2 價 = 0.6 mol H⁺\n（同時產生 0.3 mol SO₄²⁻）',
      'ja-JP': '0.3 mol H₂SO₄ × 2 価 = 0.6 mol H⁺\n（SO₄²⁻ は 0.3 mol 生成）'
    },
    xpReward: 180
  },
  {
    id: 'ch5-2',
    chapterId: 'ch5',
    title: {
      bilingual: '5-2 弱酸的電離度與平衡模型 [弱酸の電離平衡 (α)]',
      'zh-TW': '5-2 弱酸的電離度與平衡模型',
      'ja-JP': '5-2 弱酸の電離度 (α) と電離平衡'
    },
    equationDisplay: 'CH₃COOH ⇌ H⁺ + CH₃COO⁻  (α = 0.10)',
    equationHtml: '<span class="eq-coeff">1</span> CH₃COOH ⇌ <span class="eq-coeff">1</span> H⁺ + <span class="eq-coeff">1</span> CH₃COO⁻ <span class="eq-note">(α = 0.10)</span>',
    mission: {
      bilingual: '投入 1.0 mol 醋酸 (CH₃COOH)，在此平衡模型中電離度 α = 0.10（10% 解離）。觀察未解離分子與離子數量，並計算平衡時的 H⁺ 莫耳數。',
      'zh-TW': '投入 1.0 mol 醋酸 (CH₃COOH)，在此平衡模型中電離度 α = 0.10（10% 解離）。觀察未解離分子與離子數量，並計算平衡時的 H⁺ 莫耳數。',
      'ja-JP': '1.0 mol の酢酸 (CH₃COOH, 電離度 α = 0.10) を投入し、平衡状態における H⁺ の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '弱酸平衡：n(H⁺) = 初始莫耳數 × α = 1.0 × 0.10；未解離的 CH₃COOH 為 1.0 × (1 - α)。',
      'zh-TW': '弱酸平衡：n(H⁺) = 初始莫耳數 × α = 1.0 × 0.10；未解離的 CH₃COOH 為 1.0 × (1 - α)。',
      'ja-JP': '弱酸の電離平衡では、n(H⁺) = 初めの物質量 × α となります。'
    },
    reaction: {
      model: 'equilibrium_dissociation',
      reactants: { CH3COOH: 1 },
      products: {},
      alphaOverrides: { CH3COOH: 0.1 }
    },
    controls: [
      { id: 'CH3COOH', min: 0, max: 1.5, step: 0.1, default: 0.5 }
    ],
    targetInputs: { CH3COOH: 1.0 },
    prediction: {
      question: {
        bilingual: '預測：平衡時溶液中哪一種微粒的數量最多？',
        'zh-TW': '預測：平衡時溶液中哪一種微粒的數量最多？',
        'ja-JP': '予測：平衡時、溶液中で最も数が多い粒子はどれか？'
      },
      options: [
        { value: 'CH3COOH', label: { bilingual: '未解離的 CH₃COOH 分子', 'zh-TW': '未解離的 CH₃COOH 分子', 'ja-JP': '未電離の CH₃COOH 分子' } },
        { value: 'H_plus', label: { bilingual: 'H⁺ 離子', 'zh-TW': 'H⁺ 離子', 'ja-JP': 'H⁺ イオン' } }
      ],
      correctValue: 'CH3COOH'
    },
    calculation: {
      prompt: {
        bilingual: '平衡時溶液中的 H⁺ 為多少 mol？（α = 0.10）',
        'zh-TW': '平衡時溶液中的 H⁺ 為多少 mol？（α = 0.10）',
        'ja-JP': '平衡時の H⁺ は何 mol ですか？（α = 0.10）'
      },
      unit: 'mol',
      expected: 0.1,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 1.0) < 0.05) return 'DISSOCIATION_EQUILIBRIUM_ERROR';
        if (Math.abs(val - 0.9) < 0.05) return 'DISSOCIATION_EQUILIBRIUM_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: 'n(H⁺) = n₀ × α = 1.0 mol × 0.10 = 0.1 mol\n未解離 CH₃COOH = 1.0 × (1 − 0.10) = 0.9 mol',
      'zh-TW': 'n(H⁺) = n₀ × α = 1.0 mol × 0.10 = 0.1 mol\n未解離 CH₃COOH = 1.0 × (1 − 0.10) = 0.9 mol',
      'ja-JP': 'n(H⁺) = n₀ × α = 1.0 mol × 0.10 = 0.1 mol\n未電離 CH₃COOH = 1.0 × (1 − 0.10) = 0.9 mol'
    },
    xpReward: 200
  },
  {
    id: 'ch5-3',
    chapterId: 'ch5',
    title: {
      bilingual: '5-3 同濃度強酸與弱酸比較 [強酸と弱酸の比較 (α = 0.04)]',
      'zh-TW': '5-3 同濃度強酸與弱酸比較',
      'ja-JP': '5-3 強酸と弱酸の比較 (α = 0.04)'
    },
    equationDisplay: 'CH₃COOH ⇌ H⁺ + CH₃COO⁻  (α = 0.04)',
    equationHtml: '<span class="eq-coeff">1</span> CH₃COOH ⇌ <span class="eq-coeff">1</span> H⁺ + <span class="eq-coeff">1</span> CH₃COO⁻ <span class="eq-note">(α = 0.04)</span>',
    mission: {
      bilingual: '投入 0.5 mol 醋酸 (CH₃COOH, α = 0.04)，觀察自由 H⁺ 離子數量遠少於同莫耳數強酸 (0.5 mol HCl) 的現象，並計算平衡時的 H⁺ 莫耳數。',
      'zh-TW': '投入 0.5 mol 醋酸 (CH₃COOH, α = 0.04)，觀察自由 H⁺ 離子數量遠少於同莫耳數強酸 (0.5 mol HCl) 的現象，並計算平衡時的 H⁺ 莫耳數。',
      'ja-JP': '0.5 mol の酢酸 (CH₃COOH, 電離度 α = 0.04) を投入し、自由 H⁺ イオンが 0.5 mol よりはるかに少ないことを確認して、平衡時の H⁺ の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '弱酸電離出的 H⁺ = 0.5 mol × 0.04 = 0.02 mol，遠小於強酸的 0.5 mol！',
      'zh-TW': '弱酸電離出的 H⁺ = 0.5 mol × 0.04 = 0.02 mol，遠小於強酸的 0.5 mol！',
      'ja-JP': 'n(H⁺) = 0.5 mol × 0.04 = 0.02 mol となり、強酸 (0.5 mol) より大幅に少なくなります。'
    },
    reaction: {
      model: 'equilibrium_dissociation',
      reactants: { CH3COOH: 1 },
      products: {},
      alphaOverrides: { CH3COOH: 0.04 }
    },
    controls: [
      { id: 'CH3COOH', min: 0, max: 1.0, step: 0.1, default: 0.2 }
    ],
    targetInputs: { CH3COOH: 0.5 },
    prediction: {
      question: {
        bilingual: '預測：0.5 mol CH₃COOH (α = 0.04) 解離出的 H⁺ 與 0.5 mol HCl 相比如何？',
        'zh-TW': '預測：0.5 mol CH₃COOH (α = 0.04) 解離出的 H⁺ 與 0.5 mol HCl 相比如何？',
        'ja-JP': '予測：0.5 mol の CH₃COOH から生じる H⁺ は 0.5 mol の HCl と比べてどうか？'
      },
      options: [
        { value: 'much_less', label: { bilingual: '遠少於 0.5 mol [はるかに少ない]', 'zh-TW': '遠少於 0.5 mol', 'ja-JP': '0.5 mol よりはるかに少ない' } },
        { value: 'equal', label: { bilingual: '一樣都是 0.5 mol [同じ 0.5 mol]', 'zh-TW': '一樣都是 0.5 mol', 'ja-JP': '同じ 0.5 mol' } }
      ],
      correctValue: 'much_less'
    },
    calculation: {
      prompt: {
        bilingual: '平衡時溶液中的自由 H⁺ 為多少 mol？（α = 0.04）',
        'zh-TW': '平衡時溶液中的自由 H⁺ 為多少 mol？（α = 0.04）',
        'ja-JP': '平衡時の自由な H⁺ は何 mol ですか？（α = 0.04）'
      },
      unit: 'mol',
      expected: 0.02,
      tolerance: 0.005,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.5) < 0.02) return 'DISSOCIATION_EQUILIBRIUM_ERROR';
        if (Math.abs(val - 0.48) < 0.02) return 'DISSOCIATION_EQUILIBRIUM_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① n(H⁺) = n₀ × α = 0.5 mol × 0.04 = 0.02 mol\n② 未解離 CH₃COOH = 0.5 × (1 − 0.04) = 0.48 mol\n（0.02 mol ≪ 0.5 mol，展現弱酸僅微弱解離的特性）',
      'zh-TW': '① n(H⁺) = n₀ × α = 0.5 mol × 0.04 = 0.02 mol\n② 未解離 CH₃COOH = 0.5 × (1 − 0.04) = 0.48 mol\n（0.02 mol ≪ 0.5 mol，展現弱酸僅微弱解離的特性）',
      'ja-JP': '① n(H⁺) = 0.5 mol × 0.04 = 0.02 mol\n② 未電離 CH₃COOH = 0.5 × (1 − 0.04) = 0.48 mol\n（強酸 0.5 mol に比べて極めて少ない）'
    },
    xpReward: 200
  },

  // ==================== CHAPTER 6: ACID-BASE NEUTRALIZATION ====================
  {
    id: 'ch6-1',
    chapterId: 'ch6',
    title: {
      bilingual: '6-1 強酸強鹼中和與旁觀離子 [中和と傍観イオン]',
      'zh-TW': '6-1 強酸強鹼中和與旁觀離子',
      'ja-JP': '6-1 強酸と強塩基の中和・傍観イオン'
    },
    equationDisplay: '1 HCl + 1 NaOH → 1 NaCl + 1 H₂O',
    equationHtml: '<span class="eq-coeff">1</span> HCl + <span class="eq-coeff">1</span> NaOH → <span class="eq-coeff">1</span> NaCl + <span class="eq-coeff">1</span> H₂O',
    mission: {
      bilingual: '投入 0.4 mol HCl 與 0.4 mol NaOH，觀察解離後的 H⁺ 與 OH⁻ 如何碰撞中和生成水，而 Na⁺ 與 Cl⁻ 作為旁觀離子留存。請計算反應後生成的 H₂O 莫耳數。',
      'zh-TW': '投入 0.4 mol HCl 與 0.4 mol NaOH，觀察解離後的 H⁺ 與 OH⁻ 如何碰撞中和生成水，而 Na⁺ 與 Cl⁻ 作為旁觀離子留存。請計算反應後生成的 H₂O 莫耳數。',
      'ja-JP': '0.4 mol の HCl と 0.4 mol の NaOH を反応させ、生成する H₂O の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: 'H⁺ 與 OH⁻ 以 1:1 中和生成 H₂O。0.4 mol H⁺ + 0.4 mol OH⁻ → 0.4 mol H₂O。',
      'zh-TW': 'H⁺ 與 OH⁻ 以 1:1 中和生成 H₂O。0.4 mol H⁺ + 0.4 mol OH⁻ → 0.4 mol H₂O。',
      'ja-JP': 'H⁺ と OH⁻ は 1:1 で中和して H₂O を生じます。Na⁺ と Cl⁻ は傍観イオンです。'
    },
    reaction: {
      model: 'neutralization',
      reactants: { HCl: 1, NaOH: 1 },
      products: { NaCl: 1, H2O: 1 }
    },
    controls: [
      { id: 'HCl', min: 0, max: 0.8, step: 0.1, default: 0.2 },
      { id: 'NaOH', min: 0, max: 0.8, step: 0.1, default: 0.2 }
    ],
    targetInputs: { HCl: 0.4, NaOH: 0.4 },
    prediction: {
      question: {
        bilingual: '預測：中和反應完成後，Na⁺ 與 Cl⁻ 離子的數量會改變嗎？',
        'zh-TW': '預測：中和反應完成後，Na⁺ 與 Cl⁻ 離子的數量會改變嗎？',
        'ja-JP': '予測：中和反応後、Na⁺ と Cl⁻ の数は変化するか？'
      },
      options: [
        { value: 'unchanged', label: { bilingual: '不變（旁觀離子）[変化しない]', 'zh-TW': '不變（旁觀離子）', 'ja-JP': '変化しない（傍観イオン）' } },
        { value: 'zero', label: { bilingual: '全部消耗為 0 [すべて消費される]', 'zh-TW': '全部消耗為 0', 'ja-JP': 'すべて消費される' } }
      ],
      correctValue: 'unchanged'
    },
    calculation: {
      prompt: {
        bilingual: '完全中和後，共生成多少 mol 的 H₂O？',
        'zh-TW': '完全中和後，共生成多少 mol 的 H₂O？',
        'ja-JP': '中和によって生成した H₂O は何 mol ですか？'
      },
      unit: 'mol',
      expected: 0.4,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.8) < 0.02) return 'NEUTRALIZATION_RATIO_ERROR';
        return 'ARITHMETIC_ERROR';
      }
    },
    solutionSteps: {
      bilingual: 'H⁺ (0.4 mol) + OH⁻ (0.4 mol) → H₂O (0.4 mol)\n旁觀離子：Na⁺ = 0.4 mol, Cl⁻ = 0.4 mol',
      'zh-TW': 'H⁺ (0.4 mol) + OH⁻ (0.4 mol) → H₂O (0.4 mol)\n旁觀離子：Na⁺ = 0.4 mol, Cl⁻ = 0.4 mol',
      'ja-JP': 'H⁺ (0.4 mol) + OH⁻ (0.4 mol) → H₂O (0.4 mol)\n傍観イオン：Na⁺ = 0.4 mol, Cl⁻ = 0.4 mol'
    },
    xpReward: 200
  },
  {
    id: 'ch6-2',
    chapterId: 'ch6',
    title: {
      bilingual: '6-2 【目標挑戰】二元酸中和與濃度 [目標チャレンジ：二価の酸の中和]',
      'zh-TW': '6-2 【目標挑戰】二元酸中和與濃度',
      'ja-JP': '6-2 【目標チャレンジ】二価の酸の中和とモル濃度'
    },
    equationDisplay: '1 H₂SO₄ + 2 NaOH → 1 Na₂SO₄ + 2 H₂O  (V = 1.0 L)',
    equationHtml: '<span class="eq-coeff">1</span> H₂SO₄ + <span class="eq-coeff">2</span> NaOH → <span class="eq-coeff">1</span> Na₂SO₄ + <span class="eq-coeff">2</span> H₂O <span class="eq-note">(V = 1.0 L)</span>',
    mission: {
      bilingual: '【目標挑戰】在 1.0 L 溶液中自行配置 H₂SO₄ 與 NaOH 的投入量，使其剛好生成 0.4 mol H₂O，且反應後溶液呈酸性並剩餘 0.2 mol H⁺！',
      'zh-TW': '【目標挑戰】在 1.0 L 溶液中自行配置 H₂SO₄ 與 NaOH 的投入量，使其剛好生成 0.4 mol H₂O，且反應後溶液呈酸性並剩餘 0.2 mol H⁺！',
      'ja-JP': '【目標チャレンジ】1.0 L の溶液で H₂SO₄ と NaOH の投入量を調整し、H₂O が 0.4 mol 生成して H⁺ が 0.2 mol 余るようにせよ！'
    },
    hint: {
      bilingual: '生成 0.4 mol H₂O 需要 0.4 mol OH⁻ (即 0.4 mol NaOH)；若要剩餘 0.2 mol H⁺，總共需 0.6 mol H⁺ (即多少 mol H₂SO₄？)。',
      'zh-TW': '生成 0.4 mol H₂O 需要 0.4 mol OH⁻ (即 0.4 mol NaOH)；若要剩餘 0.2 mol H⁺，總共需 0.6 mol H⁺ (即多少 mol H₂SO₄？)。',
      'ja-JP': '0.4 mol の H₂O を作るには 0.4 mol の NaOH が必要。H⁺ を 0.2 mol 余らせるには合計 0.6 mol の H⁺（H₂SO₄ 0.3 mol）が必要です。'
    },
    reaction: {
      model: 'neutralization',
      reactants: { H2SO4: 1, NaOH: 2 },
      products: { Na2SO4: 1, H2O: 2 },
      totalVolumeLiters: 1.0
    },
    controls: [
      { id: 'H2SO4', min: 0, max: 0.5, step: 0.1, default: 0.1 },
      { id: 'NaOH', min: 0, max: 0.8, step: 0.1, default: 0.2 }
    ],
    targetInputs: { H2SO4: 0.3, NaOH: 0.4 },
    prediction: {
      question: {
        bilingual: '預測：為達成「生成 0.4 mol H₂O 且剩餘 0.2 mol H⁺」，需要投入多少 mol H₂SO₄？',
        'zh-TW': '預測：為達成「生成 0.4 mol H₂O 且剩餘 0.2 mol H⁺」，需要投入多少 mol H₂SO₄？',
        'ja-JP': '予測：H₂O 0.4 mol 生成かつ H⁺ 0.2 mol 残余とするには、H₂SO₄ は何 mol 必要か？'
      },
      options: [
        { value: '0.3', label: { bilingual: '0.3 mol H₂SO₄ (釋出 0.6 mol H⁺)', 'zh-TW': '0.3 mol H₂SO₄ (釋出 0.6 mol H⁺)', 'ja-JP': '0.3 mol H₂SO₄ (H⁺ 0.6 mol)' } },
        { value: '0.6', label: { bilingual: '0.6 mol H₂SO₄', 'zh-TW': '0.6 mol H₂SO₄', 'ja-JP': '0.6 mol H₂SO₄' } }
      ],
      correctValue: '0.3'
    },
    calculation: {
      prompt: {
        bilingual: '溶液總體積為 1.0 L，反應後剩餘的 [H⁺] 莫耳濃度為多少 mol/L？',
        'zh-TW': '溶液總體積為 1.0 L，反應後剩餘的 [H⁺] 莫耳濃度為多少 mol/L？',
        'ja-JP': '溶液の総体積を 1.0 L とするとき、反応後に残る [H⁺] は何 mol/L ですか？'
      },
      unit: 'mol/L',
      expected: 0.2,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0) < 0.01) return 'VALENCE_IONIZATION_ERROR';
        if (Math.abs(val - 0.1) < 0.02) return 'NEUTRALIZATION_RATIO_ERROR';
        return 'CONCENTRATION_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 投入 0.3 mol H₂SO₄ × 2價 = 0.6 mol H⁺；0.4 mol NaOH = 0.4 mol OH⁻\n② 生成 0.4 mol H₂O，剩餘 H⁺ = 0.6 − 0.4 = 0.2 mol\n③ [H⁺] = 0.2 mol ÷ 1.0 L = 0.2 mol/L',
      'zh-TW': '① 投入 0.3 mol H₂SO₄ × 2價 = 0.6 mol H⁺；0.4 mol NaOH = 0.4 mol OH⁻\n② 生成 0.4 mol H₂O，剩餘 H⁺ = 0.6 − 0.4 = 0.2 mol\n③ [H⁺] = 0.2 mol ÷ 1.0 L = 0.2 mol/L',
      'ja-JP': '① 0.3 mol H₂SO₄ × 2価 = 0.6 mol H⁺；0.4 mol NaOH = 0.4 mol OH⁻\n② H₂O 0.4 mol 生成、残余 H⁺ = 0.6 − 0.4 = 0.2 mol\n③ [H⁺] = 0.2 mol ÷ 1.0 L = 0.2 mol/L'
    },
    xpReward: 250
  },
  {
    id: 'ch6-3',
    chapterId: 'ch6',
    title: {
      bilingual: '6-3 弱酸完全中和陷阱 [弱酸の中和の罠]',
      'zh-TW': '6-3 弱酸完全中和陷阱',
      'ja-JP': '6-3 弱酸の完全中和：必要塩基量'
    },
    equationDisplay: '1 CH₃COOH + 1 NaOH → 1 CH₃COONa + 1 H₂O',
    equationHtml: '<span class="eq-coeff">1</span> CH₃COOH + <span class="eq-coeff">1</span> NaOH → <span class="eq-coeff">1</span> CH₃COONa + <span class="eq-coeff">1</span> H₂O',
    mission: {
      bilingual: '在燒杯中混合 0.3 mol 醋酸 (CH₃COOH) 與 0.3 mol 氫氧化鈉 (NaOH)，觀察反應過程並計算生成的 H₂O 莫耳數。',
      'zh-TW': '在燒杯中混合 0.3 mol 醋酸 (CH₃COOH) 與 0.3 mol 氫氧化鈉 (NaOH)，觀察反應過程並計算生成的 H₂O 莫耳數。',
      'ja-JP': 'ビーカー内で 0.3 mol の酢酸 (CH₃COOH) と 0.3 mol の水酸化ナトリウム (NaOH) を混合し、反応過程を観察して生成する H₂O の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '加入 OH⁻ 會不斷消耗 H⁺ 並推動弱酸平衡向右完全反應，因此 0.3 mol CH₃COOH 仍需 0.3 mol NaOH 才能完全中和！',
      'zh-TW': '加入 OH⁻ 會不斷消耗 H⁺ 並推動弱酸平衡向右完全反應，因此 0.3 mol CH₃COOH 仍需 0.3 mol NaOH 才能完全中和！',
      'ja-JP': 'OH⁻ が H⁺ を消費すると平衡が右へ移動するため、結局 0.3 mol の CH₃COOH には 0.3 mol の NaOH が必要です。'
    },
    reaction: {
      model: 'neutralization',
      reactants: { CH3COOH: 1, NaOH: 1 },
      products: { CH3COONa: 1, H2O: 1 },
      alphaOverrides: { CH3COOH: 0.1 }
    },
    controls: [
      { id: 'CH3COOH', min: 0, max: 0.6, step: 0.1, default: 0.1 },
      { id: 'NaOH', min: 0, max: 0.6, step: 0.1, default: 0.1 }
    ],
    targetInputs: { CH3COOH: 0.3, NaOH: 0.3 },
    prediction: {
      question: {
        bilingual: '預測：完全中和 0.3 mol 弱酸 CH₃COOH 所需的 NaOH 與 0.3 mol 強酸 HCl 相比如何？',
        'zh-TW': '預測：完全中和 0.3 mol 弱酸 CH₃COOH 所需的 NaOH 與 0.3 mol 強酸 HCl 相比如何？',
        'ja-JP': '予測：0.3 mol の CH₃COOH の完全中和に必要な NaOH は、0.3 mol の HCl と比べてどうか？'
      },
      options: [
        { value: 'same', label: { bilingual: '完全相同 (皆需 0.3 mol NaOH) [同じ]', 'zh-TW': '完全相同 (皆需 0.3 mol NaOH)', 'ja-JP': '同じ (0.3 mol 必要)' } },
        { value: 'less', label: { bilingual: '較少（只中和已解離的 H⁺）[少ない]', 'zh-TW': '較少（只中和已解離的 H⁺）', 'ja-JP': '少ない（電離分のみ）' } }
      ],
      correctValue: 'same'
    },
    calculation: {
      prompt: {
        bilingual: '0.3 mol CH₃COOH 與 0.3 mol NaOH 完全中和後，共生成多少 mol 的 H₂O？',
        'zh-TW': '0.3 mol CH₃COOH 與 0.3 mol NaOH 完全中和後，共生成多少 mol 的 H₂O？',
        'ja-JP': '0.3 mol の CH₃COOH と 0.3 mol の NaOH の中和で生成する H₂O は何 mol ですか？'
      },
      unit: 'mol',
      expected: 0.3,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0.03) < 0.01) return 'DISSOCIATION_EQUILIBRIUM_ERROR';
        return 'NEUTRALIZATION_RATIO_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 中和反應看總酸量而非電離度：CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O\n② 0.3 mol CH₃COOH 與 0.3 mol NaOH 1:1 完全反應\n③ 生成 H₂O = 0.3 mol（CH₃COO⁻ = 0.3 mol, Na⁺ = 0.3 mol）',
      'zh-TW': '① 中和反應看總酸量而非電離度：CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O\n② 0.3 mol CH₃COOH 與 0.3 mol NaOH 1:1 完全反應\n③ 生成 H₂O = 0.3 mol（CH₃COO⁻ = 0.3 mol, Na⁺ = 0.3 mol）',
      'ja-JP': '① 中和量は電離度 α ではなく酸の総物質量で決まる\n② CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O (1 : 1)\n③ 生成 H₂O = 0.3 mol'
    },
    xpReward: 240
  },
  {
    id: 'ch6-4',
    chapterId: 'ch6',
    title: {
      bilingual: '6-4 酸鹼過量與溶液酸鹼性 [酸塩基の過剰と液性]',
      'zh-TW': '6-4 酸鹼過量與溶液酸鹼性',
      'ja-JP': '6-4 酸・塩基の過剰と残余 H⁺'
    },
    equationDisplay: '1 H₂SO₄ + 2 NaOH → 1 Na₂SO₄ + 2 H₂O',
    equationHtml: '<span class="eq-coeff">1</span> H₂SO₄ + <span class="eq-coeff">2</span> NaOH → <span class="eq-coeff">1</span> Na₂SO₄ + <span class="eq-coeff">2</span> H₂O',
    mission: {
      bilingual: '投入 0.2 mol H₂SO₄ 與 0.3 mol NaOH，觀察中和後仍有過量的 H⁺ 離子留存，計算中和後剩餘的 H⁺ 莫耳數。',
      'zh-TW': '投入 0.2 mol H₂SO₄ 與 0.3 mol NaOH，觀察中和後仍有過量的 H⁺ 離子留存，計算中和後剩餘的 H⁺ 莫耳數。',
      'ja-JP': '0.2 mol の H₂SO₄ と 0.3 mol の NaOH を混合し、中和後に過剰として残る H⁺ の物質量 (mol) を求めよ。'
    },
    hint: {
      bilingual: '0.2 mol H₂SO₄ 提供 0.4 mol H⁺；0.3 mol NaOH 提供 0.3 mol OH⁻。剩餘 H⁺ = 0.4 − 0.3 mol。',
      'zh-TW': '0.2 mol H₂SO₄ 提供 0.4 mol H⁺；0.3 mol NaOH 提供 0.3 mol OH⁻。剩餘 H⁺ = 0.4 − 0.3 mol。',
      'ja-JP': '0.2 mol の H₂SO₄ は 0.4 mol の H⁺ を出し、0.3 mol の OH⁻ と中和して 0.1 mol 残ります。'
    },
    reaction: {
      model: 'neutralization',
      reactants: { H2SO4: 1, NaOH: 2 },
      products: { Na2SO4: 1, H2O: 2 }
    },
    controls: [
      { id: 'H2SO4', min: 0, max: 0.5, step: 0.1, default: 0.1 },
      { id: 'NaOH', min: 0, max: 0.8, step: 0.1, default: 0.2 }
    ],
    targetInputs: { H2SO4: 0.2, NaOH: 0.3 },
    prediction: {
      question: {
        bilingual: '預測：哪一種離子在反應後會過量剩餘？',
        'zh-TW': '預測：哪一種離子在反應後會過量剩餘？',
        'ja-JP': '予測：反応後、どちらのイオンが過剰に残りますか？'
      },
      options: [
        { value: 'H_plus', label: { bilingual: 'H⁺ 過量（溶液呈酸性）', 'zh-TW': 'H⁺ 過量（溶液呈酸性）', 'ja-JP': 'H⁺ が過剰（酸性）' } },
        { value: 'OH_minus', label: { bilingual: 'OH⁻ 過量（溶液呈鹼性）', 'zh-TW': 'OH⁻ 過量（溶液呈鹼性）', 'ja-JP': 'OH⁻ が過剰（塩基性）' } }
      ],
      correctValue: 'H_plus'
    },
    calculation: {
      prompt: {
        bilingual: '中和反應結束後，溶液中過量剩餘的 H⁺ 為多少 mol？',
        'zh-TW': '中和反應結束後，溶液中過量剩餘的 H⁺ 為多少 mol？',
        'ja-JP': '中和反応終了後、過剰に残った H⁺ は何 mol ですか？'
      },
      unit: 'mol',
      expected: 0.1,
      tolerance: 0.01,
      diagnoseError: (val) => {
        if (Math.abs(val - 0) < 0.01) return 'VALENCE_IONIZATION_ERROR';
        if (Math.abs(val - 0.3) < 0.02) return 'NEUTRALIZATION_RATIO_ERROR';
        return 'LIMITING_REAGENT_ERROR';
      }
    },
    solutionSteps: {
      bilingual: '① 總 H⁺ = 0.2 mol H₂SO₄ × 2價 = 0.4 mol\n② 總 OH⁻ = 0.3 mol NaOH × 1價 = 0.3 mol\n③ 剩餘過量 H⁺ = 0.4 − 0.3 = 0.1 mol（溶液呈酸性）',
      'zh-TW': '① 總 H⁺ = 0.2 mol H₂SO₄ × 2價 = 0.4 mol\n② 總 OH⁻ = 0.3 mol NaOH × 1價 = 0.3 mol\n③ 剩餘過量 H⁺ = 0.4 − 0.3 = 0.1 mol（溶液呈酸性）',
      'ja-JP': '① 全 H⁺ = 0.2 mol × 2価 = 0.4 mol\n② 全 OH⁻ = 0.3 mol × 1価 = 0.3 mol\n③ 過剰 H⁺ = 0.4 − 0.3 = 0.1 mol（溶液は酸性）'
    },
    xpReward: 250
  }
];
