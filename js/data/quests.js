/**
 * 緋櫻神社委託任務與劇情劇本庫
 * 所有材料 ID 皆對應 js/data/items.js，數值皆符合 1 Particle Token = 0.1 mol 規範。
 */
export const QUESTS = [
  {
    id: "quest_stomach_medicine",
    title: "【委託】村長的暴飲暴食胃散",
    titleI18n: {
      bilingual: "【委託】村長的暴飲暴食胃散 [胃薬の純度と中和]",
      "zh-TW": "【委託】村長的暴飲暴食胃散",
      "ja-JP": "【依頼】村長の食べ過ぎ胃薬（純度と中和）",
    },
    client: "捂著肚子的村長",
    clientI18n: {
      bilingual: "捂著肚子的村長 [お腹を押さえる村長]",
      "zh-TW": "捂著肚子的村長",
      "ja-JP": "お腹を押さえる村長",
    },
    difficulty: "★☆☆ 基礎計量與純度",
    difficultyI18n: {
      bilingual: "★☆☆ 基礎計量與純度 [物質量・純度]",
      "zh-TW": "★☆☆ 基礎計量與純度",
      "ja-JP": "★☆☆ 物質量と純度",
    },
    story:
      "哎唷……昨晚祭典吃太多烤肉，胃酸燒得受不了！我帶了一包「石灰岩胃散」總重 25 g（純度 80%），請幫我用模擬胃酸（HCl）測試需要多少酸才能完全中和它！",
    storyI18n: {
      bilingual:
        "哎唷……昨晚祭典吃太多烤肉，胃酸燒得受不了！我帶了一包「石灰岩胃散 (CaCO₃)」總重 25 g（純度 80%），請幫我用模擬胃酸 (HCl) 測試需要多少物質量 [物質量] 才能完全中和 [完全中和] 它！",
      "zh-TW":
        "哎唷……昨晚祭典吃太多烤肉，胃酸燒得受不了！我帶了一包「石灰岩胃散」總重 25 g（純度 80%），請幫我用模擬胃酸（HCl）測試需要多少酸才能完全中和它！",
      "ja-JP":
        "いてて……昨夜の祭りで焼き肉を食べすぎて胃酸が止まらん！総質量 25 g（純度 80%）の「石灰岩胃薬 (CaCO₃)」を持ってきたので、模擬胃酸 (HCl) 何 mol で完全中和できるか調べてくれ！",
    },
    codexHint:
      "提示：先查《調藥手札》算出純 CaCO₃ 有幾克，再除以莫耳質量 100 換成 mol。記得 1 份 CaCO₃ 需要 2 份 HCl 喔！",
    codexHintI18n: {
      bilingual:
        "提示：先查《調藥手札》算出純 CaCO₃ 有幾克，再除以莫耳質量 [モル質量] 100 g/mol 換成 mol。記得 1 mol CaCO₃ 需要 2 mol HCl 喔！",
      "zh-TW":
        "提示：先查《調藥手札》算出純 CaCO₃ 有幾克，再除以莫耳質量 100 換成 mol。記得 1 份 CaCO₃ 需要 2 份 HCl 喔！",
      "ja-JP":
        "ヒント：《調薬手帖》で純 CaCO₃ の質量を求め、モル質量 100 g/mol で割って物質量 (mol) に換算しよう。CaCO₃ 1 mol に対し HCl は 2 mol 必要です！",
    },
    requiredItems: [
      { itemId: "limestone_chunk", count: 2 }, // 代表 0.2 mol CaCO3
      { itemId: "marsh_acid_berry", count: 4 }, // 代表 0.4 mol HCl
    ],
    chemistryTarget: {
      reactants: { CaCO3: 0.2, HCl: 0.4 },
      rewardItemId: "purification_potion",
      rewardItemName: "清澈淨化靈水",
    },
    dialogues: {
      accept: "拜託巫女大人了！這包 25 g 的胃散就交給妳化驗了！",
      success:
        "咕嚕咕嚕……太神奇了！胃裡的灼熱感瞬間消失，氣泡排出來後整個人舒坦多了！",
      catSuccess: "哼，總算沒把村長的胃變成採石場，算妳勉強及格。",
      catErrors: {
        LIMITING_REAGENT_ERROR:
          "喵！一顆碳酸鈣要吃掉兩個氫離子，妳放的比例不對，村長喝下去胃裡還會剩一堆石頭粉啦！",
        NEUTRALIZATION_RATIO_ERROR:
          "喂！比例算錯了啦，快打開旁邊的《調藥手札》看看 CaCO₃ 跟 HCl 的係數比！",
        DEFAULT: "連胃散都能調出黑煙，妳確定這不是毒藥嗎？",
      },
    },
    rewards: { gold: 150, xp: 50 },
  },
  {
    id: "quest_kitchen_cleaner",
    title: "【委託】酒館老闆的強力除油劑",
    titleI18n: {
      bilingual: "【委託】酒館老闆的強力除油劑 [二元酸と中和滴定]",
      "zh-TW": "【委託】酒館老闆的強力除油劑",
      "ja-JP": "【依頼】酒場店主の強力油落とし（二価の酸と中和）",
    },
    client: "滿頭大汗的酒館老闆",
    clientI18n: {
      bilingual: "滿頭大汗的酒館老闆 [汗だくの酒場店主]",
      "zh-TW": "滿頭大汗的酒館老闆",
      "ja-JP": "汗だくの酒場店主",
    },
    difficulty: "★★☆ 未知純度與二元酸陷阱",
    difficultyI18n: {
      bilingual: "★★☆ 未知純度與二元酸陷阱 [純度・二価の酸]",
      "zh-TW": "★★☆ 未知純度與二元酸陷阱",
      "ja-JP": "★★☆ 純度と二価の酸の罠",
    },
    story:
      "廚房抽油煙機卡滿了千年油垢！我買了一塊 10 g 的「白晶礦鹽（NaOH，純度 80%）」，請用神社的「赤焰硫磺花（H₂SO₄）」幫我滴定確認它的有效成分！",
    storyI18n: {
      bilingual:
        "廚房抽油煙機卡滿了千年油垢！我買了一塊 10 g 的「白晶礦鹽 (NaOH，純度 80%)」，請用「赤焰硫磺花 (H₂SO₄)」幫我進行中和滴定 [中和滴定] 確認有效成分！",
      "zh-TW":
        "廚房抽油煙機卡滿了千年油垢！我買了一塊 10 g 的「白晶礦鹽（NaOH，純度 80%）」，請用神社的「赤焰硫磺花（H₂SO₄）」幫我滴定確認它的有效成分！",
      "ja-JP":
        "厨房の換気扇が頑固な油汚れで大変だ！10 g の「白晶鉱塩 (NaOH、純度 80%)」を買ったので、「赤焔硫黄花 (H₂SO₄)」で中和滴定して有効成分を確かめてくれ！",
    },
    codexHint:
      "警告：10 g × 80% ＝ 8 g 純 NaOH（0.2 mol）。但硫酸（H₂SO₄）是二元酸，1 份抵 2 份鹼，千萬別放一樣多！",
    codexHintI18n: {
      bilingual:
        "警告：10 g × 80% ＝ 8 g 純 NaOH (0.2 mol)。硫酸 (H₂SO₄) 是二元酸 [二価の酸]，1 mol 可放出 2 mol H⁺，千萬別放一樣多！",
      "zh-TW":
        "警告：10 g × 80% ＝ 8 g 純 NaOH（0.2 mol）。但硫酸（H₂SO₄）是二元酸，1 份抵 2 份鹼，千萬別放一樣多！",
      "ja-JP":
        "警告：10 g × 80% ＝ 8 g の純 NaOH (0.2 mol)。硫酸 (H₂SO₄) は二価の酸なので、1 mol で 2 mol の H⁺ を放出します。同じ mol 数を入れないように！",
    },
    requiredItems: [
      { itemId: "white_crystal_salt", count: 2 }, // 代表 0.2 mol NaOH
      { itemId: "ember_bloom", count: 1 }, // 代表 0.1 mol H2SO4
    ],
    chemistryTarget: {
      reactants: { NaOH: 0.2, H2SO4: 0.1 },
      rewardItemId: "high_energy_electrolyte_potion",
      rewardItemName: "高能電解靈藥",
    },
    dialogues: {
      accept: "這塊礦鹽貴得很，要是純度不夠我一定要找商人算帳！",
      success:
        "剛剛好完全中和！看來這批白晶礦鹽確實有 80% 純度，這下廚房油垢有救了！",
      catSuccess: "不錯嘛，竟然沒掉進二元酸的雙倍陷阱裡，有看手札果然有差。",
      catErrors: {
        VALENCE_IONIZATION_ERROR:
          "喵嗚！手札上不是畫了骷髏頭嗎？硫酸（H₂SO₄）是二元酸，妳放雙倍下去直接變成腐蝕地板的王水了！",
        LIMITING_REAGENT_ERROR:
          "酸跟鹼的離子數量沒對齊喔，再算一次 8 g 的 NaOH 到底是幾 mol！",
        DEFAULT: "藥鍋冒紫煙了！快重算一次莫耳數比例！",
      },
    },
    rewards: { gold: 250, xp: 80 },
  },
  {
    id: "quest_kappa_juice",
    title: "【委託】怕酸河童的溫和果露",
    titleI18n: {
      bilingual: "【委託】怕酸河童的溫和果露 [強酸と弱酸の電離]",
      "zh-TW": "【委託】怕酸河童的溫和果露",
      "ja-JP": "【依頼】酸っぱいのが苦手な河童の特製シロップ（強酸と弱酸）",
    },
    client: "愛哭的河童小弟",
    clientI18n: {
      bilingual: "愛哭的河童小弟 [泣き虫の河童]",
      "zh-TW": "愛哭的河童小弟",
      "ja-JP": "泣き虫の河童",
    },
    difficulty: "★☆☆ 強酸與弱酸解離",
    difficultyI18n: {
      bilingual: "★☆☆ 強酸與弱酸解離 [強酸・弱酸の電離度]",
      "zh-TW": "★☆☆ 強酸與弱酸解離",
      "ja-JP": "★☆☆ 強酸と弱酸の電離",
    },
    story:
      "嗚哇～上次喝了沼澤酸漿果（HCl）差點把舌頭酸掉！我想喝一點點酸酸甜甜、不要那麼刺激的「溫和草本露水」，幫我用 0.1 mol 的天然酸調製吧！",
    storyI18n: {
      bilingual:
        "嗚哇～上次喝了沼澤酸漿果 (HCl) 差點把舌頭酸掉！我想喝一點點酸酸甜甜的「溫和草本露水」，請用 0.1 mol 的弱酸 [弱酸] 與 0.2 mol 純淨水調製吧！",
      "zh-TW":
        "嗚哇～上次喝了沼澤酸漿果（HCl）差點把舌頭酸掉！我想喝一點點酸酸甜甜、不要那麼刺激的「溫和草本露水」，幫我用 0.1 mol 的天然酸調製吧！",
      "ja-JP":
        "うわーん！前に塩酸 (HCl) を飲んで舌がしびれちゃった！刺激の少ない「マイルドハーブ露」が飲みたいから、0.1 mol の弱酸と 0.2 mol の純水で作ってよ！",
    },
    codexHint:
      "提示：同樣是 0.1 mol，強酸（HCl）會 100% 解離出滿滿 H⁺；應該去竹林採集只會部分解離的「月光薄荷（CH₃COOH）」！",
    codexHintI18n: {
      bilingual:
        "提示：同樣是 0.1 mol，強酸 (HCl) 會完全解離 [完全電離]；應該選擇只會部分解離的弱酸「月光薄荷 (CH₃COOH，酢酸)」搭配 0.2 mol 水 (H₂O)！",
      "zh-TW":
        "提示：同樣是 0.1 mol，強酸（HCl）會 100% 解離出滿滿 H⁺；應該去竹林採集只會部分解離的「月光薄荷（CH₃COOH）」！",
      "ja-JP":
        "ヒント：同じ 0.1 mol でも強酸 (HCl) は完全電離してしまいます。一部しか電離しない弱酸「月光ミント (CH₃COOH：酢酸)」0.1 mol と水 (H₂O) 0.2 mol を使おう！",
    },
    requiredItems: [
      { itemId: "moonlight_mint", count: 1 }, // 0.1 mol CH3COOH
      { itemId: "pure_spring_water", count: 2 }, // 稀釋溶劑
    ],
    chemistryTarget: {
      reactants: { CH3COOH: 0.1, H2O: 0.2 },
      rewardItemId: "gentle_herbal_dew",
      rewardItemName: "溫和草本露水",
    },
    dialogues: {
      accept: "吸溜……拜託不要再放那種會讓舌頭麻掉的強酸了！",
      success: "好好喝！微酸回甘完全不刺喉嚨，這就是部分解離的溫柔滋味嗎！",
      catSuccess: "算妳有良心，沒拿鹽酸去欺負小妖怪。",
      catErrors: {
        DISSOCIATION_EQUILIBRIUM_ERROR:
          "喂！妳放成強酸了吧？看看畫布上滿滿的 H⁺ 離子，河童喝下去會直接噴火的！",
        DEFAULT: "材料選錯囉，去竹林小徑找找看溫和的弱酸藥草吧！",
      },
    },
    rewards: { gold: 120, xp: 40 },
  },
  {
    id: "quest_lake_gas_bag",
    title: "【委託】湖底神社寶箱的浮力氣囊",
    titleI18n: {
      bilingual: "【委託】湖底神社寶箱的浮力氣囊 [標準状態 (STP) の気体体積]",
      "zh-TW": "【委託】湖底神社寶箱的浮力氣囊",
      "ja-JP": "【依頼】湖底神社の宝箱と浮力気嚢（標準状態の気体体積）",
    },
    client: "湖底神社的守箱精",
    clientI18n: {
      bilingual: "湖底神社的守箱精 [湖底神社の宝箱精霊]",
      "zh-TW": "湖底神社的守箱精",
      "ja-JP": "湖底神社の宝箱精霊",
    },
    difficulty: "★★☆ 碳酸鹽反應與 STP 氣體莫耳數",
    difficultyI18n: {
      bilingual: "★★☆ 碳酸鹽反應與 STP 氣體莫耳數 [炭酸塩・標準状態 22.4 L/mol]",
      "zh-TW": "★★☆ 碳酸鹽反應與 STP 氣體莫耳數",
      "ja-JP": "★★☆ 炭酸塩の反応と標準状態 (STP) の気体物質量",
    },
    story: "寶箱沉在湖底了！請讓石灰岩塊（CaCO₃）0.2 mol 與沼澤酸漿果（HCl）0.4 mol 反應，收集 4.48 L 的 CO₂ 為氣囊充氣。",
    storyI18n: {
      bilingual: "寶箱沉在湖底了！請讓石灰岩塊 (CaCO₃) 0.2 mol 與沼澤酸漿果 (HCl) 0.4 mol 反應，收集 STP [標準状態] 下 4.48 L 的 CO₂ 為氣囊充氣。",
      "zh-TW": "寶箱沉在湖底了！請讓石灰岩塊（CaCO₃）0.2 mol 與沼澤酸漿果（HCl）0.4 mol 反應，收集 4.48 L 的 CO₂ 為氣囊充氣。",
      "ja-JP": "宝箱が湖底に沈んでしまった！石灰岩 (CaCO₃) 0.2 mol と塩酸 (HCl) 0.4 mol を反応させ、標準状態 (STP) で 4.48 L の二酸化炭素 (CO₂) を発生させて気嚢を膨らませよう。",
    },
    codexHint: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂。STP 下 n = V ÷ 22.4 L/mol；4.48 L CO₂ 對應 0.2 mol。",
    codexHintI18n: {
      bilingual: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂。標準狀況 STP [標準状態] 下 n = V ÷ 22.4 L/mol；4.48 L CO₂ 對應 0.2 mol。",
      "zh-TW": "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂。STP 下 n = V ÷ 22.4 L/mol；4.48 L CO₂ 對應 0.2 mol。",
      "ja-JP": "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂。標準状態 (STP) では n = V ÷ 22.4 L/mol；4.48 L の CO₂ は 0.2 mol に相当します。",
    },
    requiredItems: [{ itemId: "limestone_chunk", count: 2 }, { itemId: "marsh_acid_berry", count: 4 }],
    chemistryTarget: { reactants: { CaCO3: 0.2, HCl: 0.4 }, gasVolumeL: 4.48, rewardItemId: "purification_potion", rewardItemName: "湖底寶箱氣囊" },
    dialogues: { accept: "氣囊就拜託你們了！", success: "CO₂ 氣囊鼓起來了，寶箱得救啦！", catSuccess: "這次氣體莫耳數算對了，寶箱總算不用當魚窩。", catErrors: { DEFAULT: "喵！記得 STP 下 1 mol 氣體是 22.4 L，比例也要符合反應式！" } },
    rewards: { gold: 300, xp: 100 }
  }

];

export function getQuestById(questId) {
  return QUESTS.find((q) => q.id === questId) || null;
}
