/**
 * 神社《調藥手札》資料庫（防卡關查表工具）
 * 支援中日雙語術語，讓玩家無須死背即可透過查表計算莫耳數與反應比例。
 */
export const CODEX_SECTIONS = [
  {
    id: "molar_mass",
    title: "靈材圖鑑（莫耳質量表）",
    titleI18n: {
      bilingual: "靈材圖鑑（莫耳質量表）[モル質量と物質の性質]",
      "zh-TW": "靈材圖鑑（莫耳質量表）",
      "ja-JP": "霊材図鑑（モル質量表・物質の性質）",
    },
    subtitle: "モル質量と物質の性質",
    entries: [
      {
        itemId: "limestone_chunk",
        name: "石灰岩塊 (CaCO₃)",
        nameI18n: {
          bilingual: "石灰岩塊 (CaCO₃) [炭酸カルシウム]",
          "zh-TW": "石灰岩塊 (CaCO₃)",
          "ja-JP": "炭酸カルシウム (CaCO₃)",
        },
        jaName: "炭酸カルシウム",
        molarMass: 100,
        unit: "g/mol",
        note: "每 1 mol 重 100 g。天然胃散的主要成分，1 份可中和 2 份胃酸（HCl），反應會產生二氧化碳氣泡。",
        noteI18n: {
          bilingual: "モル質量 M = 100 g/mol。1 mol 可中和 2 mol 鹽酸 (HCl)，反應產生二酸化炭素 (CO₂) 氣泡。",
          "zh-TW": "每 1 mol 重 100 g。天然胃散的主要成分，1 份可中和 2 份胃酸（HCl），反應會產生二氧化碳氣泡。",
          "ja-JP": "モル質量 100 g/mol。1 mol で塩酸 (HCl) 2 mol と反応し、二酸化炭素 (CO₂) を発生します。",
        },
      },
      {
        itemId: "white_crystal_salt",
        name: "白晶礦鹽 (NaOH)",
        nameI18n: {
          bilingual: "白晶礦鹽 (NaOH) [水酸化ナトリウム]",
          "zh-TW": "白晶礦鹽 (NaOH)",
          "ja-JP": "水酸化ナトリウム (NaOH)",
        },
        jaName: "水酸化ナトリウム",
        molarMass: 40,
        unit: "g/mol",
        note: "每 1 mol 重 40 g。強力除油清潔劑核心，溶於水完全解離出 OH⁻（一元強鹼）。",
        noteI18n: {
          bilingual: "モル質量 M = 40 g/mol。一元強鹼 [一価の強塩基]，水中完全電離出 Na⁺ 與 OH⁻。",
          "zh-TW": "每 1 mol 重 40 g。強力除油清潔劑核心，溶於水完全解離出 OH⁻（一元強鹼）。",
          "ja-JP": "モル質量 40 g/mol。一価の強塩基で、水に溶けると完全に Na⁺ と OH⁻ に電離します。",
        },
      },
      {
        itemId: "marsh_acid_berry",
        name: "沼澤酸漿果 (HCl)",
        nameI18n: {
          bilingual: "沼澤酸漿果 (HCl) [塩酸]",
          "zh-TW": "沼澤酸漿果 (HCl)",
          "ja-JP": "塩酸 (HCl)",
        },
        jaName: "塩酸",
        molarMass: 36.5,
        unit: "g/mol",
        note: "模擬胃酸成分，一元強酸（100% 完全解離為 H⁺ 與 Cl⁻）。",
        noteI18n: {
          bilingual: "モル質量 M = 36.5 g/mol。一元強酸 [一価の強酸]（電離度 α = 1.0，完全電離為 H⁺ 與 Cl⁻）。",
          "zh-TW": "模擬胃酸成分，一元強酸（100% 完全解離為 H⁺ 與 Cl⁻）。",
          "ja-JP": "モル質量 36.5 g/mol。一価の強酸（電離度 α = 1.0 で H⁺ と Cl⁻ に完全電離）。",
        },
      },
      {
        itemId: "ember_bloom",
        name: "赤焰硫磺花 (H₂SO₄)",
        nameI18n: {
          bilingual: "赤焰硫磺花 (H₂SO₄) [硫酸]",
          "zh-TW": "赤焰硫磺花 (H₂SO₄)",
          "ja-JP": "硫酸 (H₂SO₄)",
        },
        jaName: "硫酸",
        molarMass: 98,
        unit: "g/mol",
        note: "⚠️ 危險警告：二元強酸！1 份硫酸可放出 2 份 H⁺，中和能力是鹽酸的兩倍，切勿放過量！",
        noteI18n: {
          bilingual: "⚠️ モル質量 M = 98 g/mol。二元強酸 [二価の強酸]！1 mol 可放出 2 mol H⁺，中和能力是 HCl 的兩倍！",
          "zh-TW": "⚠️ 危險警告：二元強酸！1 份硫酸可放出 2 份 H⁺，中和能力是鹽酸的兩倍，切勿放過量！",
          "ja-JP": "⚠️ 警告：二価の強酸（モル質量 98 g/mol）！1 mol から 2 mol の H⁺ が電離するため、塩酸の 2 倍の中和力があります。",
        },
      },
      {
        itemId: "moonlight_mint",
        name: "月光薄荷 (CH₃COOH)",
        nameI18n: {
          bilingual: "月光薄荷 (CH₃COOH) [酢酸]",
          "zh-TW": "月光薄荷 (CH₃COOH)",
          "ja-JP": "酢酸 (CH₃COOH)",
        },
        jaName: "酢酸",
        molarMass: 60,
        unit: "g/mol",
        note: "溫和弱酸，在水中僅有極少數分子會解離出 H⁺，適合調製口感溫和的果露。",
        noteI18n: {
          bilingual: "モル質量 M = 60 g/mol。一元弱酸 [一価の弱酸]，水中僅依電離度 α 部分電離出 H⁺。",
          "zh-TW": "溫和弱酸，在水中僅有極少數分子會解離出 H⁺，適合調製口感溫和的果露。",
          "ja-JP": "モル質量 60 g/mol。一価の弱酸で、水中では電離度 α に応じて一部のみが H⁺ に電離します。",
        },
      },
    ],
  },
  {
    id: "formulas",
    title: "祖傳換算咒文（核心公式）",
    titleI18n: {
      bilingual: "祖傳換算咒文（核心公式）[物質量と中和の法則]",
      "zh-TW": "祖傳換算咒文（核心公式）",
      "ja-JP": "物質量・中和の重要公式",
    },
    subtitle: "物質量と中和の法則",
    entries: [
      {
        title: "1. 秤重變粒子數（質量 → 莫耳數）",
        titleI18n: {
          bilingual: "1. 質量與莫耳數換算 [質量 → 物質量 (mol)]",
          "zh-TW": "1. 秤重變粒子數（質量 → 莫耳數）",
          "ja-JP": "1. 質量から物質量 (mol) への換算",
        },
        formula: "莫耳數 n (mol) ＝ 秤出的克數 m (g) ÷ 靈材莫耳質量 M (g/mol)",
        formulaI18n: {
          bilingual: "物質量 n (mol) ＝ 質量 m (g) ÷ モル質量 M (g/mol)",
          "zh-TW": "莫耳數 n (mol) ＝ 秤出的克數 m (g) ÷ 靈材莫耳質量 M (g/mol)",
          "ja-JP": "物質量 n (mol) ＝ 質量 m (g) ÷ モル質量 M (g/mol)",
        },
        example:
          "範例：20 g 的純石灰岩塊（M = 100），莫耳數就是 20 ÷ 100 ＝ 0.2 mol。",
        exampleI18n: {
          bilingual: "範例：20 g 純 CaCO₃ (M = 100 g/mol) → 20 ÷ 100 ＝ 0.2 mol。",
          "zh-TW": "範例：20 g 的純石灰岩塊（M = 100），莫耳數就是 20 ÷ 100 ＝ 0.2 mol。",
          "ja-JP": "例：20 g の純 CaCO₃ (M = 100) → 20 ÷ 100 ＝ 0.2 mol。",
        },
      },
      {
        title: "2. 固體樣品純度換算（EJU 必考！）",
        titleI18n: {
          bilingual: "2. 固體樣品純度換算 [純度計算・EJU必出]",
          "zh-TW": "2. 固體樣品純度換算（EJU 必考！）",
          "ja-JP": "2. 固体試料の純度計算（EJU 頻出）",
        },
        formula: "有效純物質質量 (g) ＝ 樣品總重 (g) × 純度百分比 (%)",
        formulaI18n: {
          bilingual: "純物質の質量 (g) ＝ 試料の総質量 (g) × 純度 (%)",
          "zh-TW": "有效純物質質量 (g) ＝ 樣品總重 (g) × 純度百分比 (%)",
          "ja-JP": "純物質の質量 (g) ＝ 試料の総質量 (g) × 純度 (%)",
        },
        example:
          "範例：25 g 胃散（純度 80%），裡面真正的 CaCO₃ 只有 25 × 0.8 ＝ 20 g。",
        exampleI18n: {
          bilingual: "範例：25 g 胃散（純度 80%）→ 純 CaCO₃ ＝ 25 × 0.8 ＝ 20 g (0.2 mol)。",
          "zh-TW": "範例：25 g 胃散（純度 80%），裡面真正的 CaCO₃ 只有 25 × 0.8 ＝ 20 g。",
          "ja-JP": "例：25 g の胃薬（純度 80%）→ 純 CaCO₃ ＝ 25 × 0.8 ＝ 20 g (0.2 mol)。",
        },
      },
      {
        title: "3. 酸鹼中和黃金比例",
        titleI18n: {
          bilingual: "3. 酸鹼中和計量 [中和の量的関係]",
          "zh-TW": "3. 酸鹼中和黃金比例",
          "ja-JP": "3. 酸と塩基の中和の量的関係",
        },
        formula: "酸放出的 H⁺ 總莫耳數 ＝ 鹼放出的 OH⁻ 總莫耳數",
        formulaI18n: {
          bilingual: "酸の価数 × n(酸) ＝ 塩基の価数 × n(塩基)　（H⁺ 莫耳數 ＝ OH⁻ 莫耳數）",
          "zh-TW": "酸放出的 H⁺ 總莫耳數 ＝ 鹼放出的 OH⁻ 總莫耳數",
          "ja-JP": "酸の価数 × n(酸) ＝ 塩基の価数 × n(塩基)（H⁺ と OH⁻ が 1:1）",
        },
        example:
          "秘訣：二元酸（H₂SO₄）算 2 倍；碳酸鈣（CaCO₃）1 份可吃掉 2 份 H⁺！",
        exampleI18n: {
          bilingual: "秘訣：二価の酸 (H₂SO₄) 乘 2；CaCO₃ 1 mol 可消耗 2 mol HCl！",
          "zh-TW": "秘訣：二元酸（H₂SO₄）算 2 倍；碳酸鈣（CaCO₃）1 份可吃掉 2 份 H⁺！",
          "ja-JP": "ポイント：二価の酸 (H₂SO₄) は 2 倍で計算。CaCO₃ 1 mol は HCl 2 mol と反応！",
        },
      },
      {
        title: "4. STP 標準狀況氣體莫耳數",
        titleI18n: {
          bilingual: "4. 標準狀況 STP 氣體莫耳數 [標準状態の気体体積]",
          "zh-TW": "4. STP 標準狀況氣體莫耳數",
          "ja-JP": "4. 標準状態 (STP) の気体の物質量",
        },
        formula: "氣體莫耳數 n (mol) ＝ 體積 V (L) ÷ 22.4 L/mol",
        formulaI18n: {
          bilingual: "気体の物質量 n (mol) ＝ 体積 V (L) ÷ 22.4 L/mol",
          "zh-TW": "氣體莫耳數 n (mol) ＝ 體積 V (L) ÷ 22.4 L/mol",
          "ja-JP": "気体の物質量 n (mol) ＝ 体積 V (L) ÷ 22.4 L/mol",
        },
        example: "範例：STP 下 4.48 L 的 CO₂，莫耳數為 4.48 ÷ 22.4 ＝ 0.2 mol。",
        exampleI18n: {
          bilingual: "範例：標準状態 (0℃, 1 atm) 下 4.48 L CO₂ → 4.48 ÷ 22.4 ＝ 0.2 mol。",
          "zh-TW": "範例：STP 下 4.48 L 的 CO₂，莫耳數為 4.48 ÷ 22.4 ＝ 0.2 mol。",
          "ja-JP": "例：標準状態 (STP) で 4.48 L の CO₂ → 4.48 ÷ 22.4 ＝ 0.2 mol。",
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "失敗徵兆速查表",
    titleI18n: {
      bilingual: "失敗徵兆速查表 [調合失敗の診断]",
      "zh-TW": "失敗徵兆速查表",
      "ja-JP": "調合失敗の診断ガイド",
    },
    subtitle: "調合失敗の診断",
    entries: [
      {
        symptom: "藥鍋冒出刺鼻黑煙（產物過酸／過鹼）",
        symptomI18n: {
          bilingual: "藥鍋冒出刺鼻黑煙（產物過酸／過鹼）[過剰・限定反応物エラー]",
          "zh-TW": "藥鍋冒出刺鼻黑煙（產物過酸／過鹼）",
          "ja-JP": "薬釜から黒煙が出る（酸・塩基の過剰）",
        },
        cause: "限制反應物判斷錯誤，或忘記二元酸（H₂SO₄）會解離出雙倍 H⁺。",
        causeI18n: {
          bilingual: "限制反應物 [限定反応物] 判斷錯誤，或忘記二元酸 [二価の酸] (H₂SO₄) 會電離出雙倍 H⁺。",
          "zh-TW": "限制反應物判斷錯誤，或忘記二元酸（H₂SO₄）會解離出雙倍 H⁺。",
          "ja-JP": "限定反応物の判断ミス、または二価の酸 (H₂SO₄) が 2 倍の H⁺ を出す点を見落としています。",
        },
        fix: "重新檢查手札的莫耳數比例，減少過量那一方的投入顆粒數（1 顆 ＝ 0.1 mol）。",
        fixI18n: {
          bilingual: "重新檢查物質量比例，調整投入的模擬微粒數（1 モデル粒子 ＝ 0.1 mol）。",
          "zh-TW": "重新檢查手札的莫耳數比例，減少過量那一方的投入顆粒數（1 顆 ＝ 0.1 mol）。",
          "ja-JP": "手帖の物質量比を再確認し、投入する粒子数（1 モデル粒子 ＝ 0.1 mol）を調整しよう。",
        },
      },
      {
        symptom: "粒子碰撞後完全沒反應",
        symptomI18n: {
          bilingual: "粒子碰撞後完全沒反應 [反応条件不一致]",
          "zh-TW": "粒子碰撞後完全沒反應",
          "ja-JP": "粒子が衝突しても反応しない",
        },
        cause: "放入了不相容的材料，或未達到反應條件。",
        causeI18n: {
          bilingual: "放入了不相容的材料，或未達到反應條件。",
          "zh-TW": "放入了不相容的材料，或未達到反應條件。",
          "ja-JP": "不適切な試薬を入れたか、反応条件を満たしていません。",
        },
        fix: "確認委託單需要的化學物質（例如中和酸液必須搭配鹼性或碳酸鹽材料）。",
        fixI18n: {
          bilingual: "確認委託單需要的化學物質（例如中和酸液必須搭配塩基或炭酸塩材料）。",
          "zh-TW": "確認委託單需要的化學物質（例如中和酸液必須搭配鹼性或碳酸鹽材料）。",
          "ja-JP": "依頼書が求める物質（酸の中和には塩基や炭酸塩が必要など）を確認してください。",
        },
      },
    ],
  },
];
