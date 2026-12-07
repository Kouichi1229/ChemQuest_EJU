/**
 * Internationalization (i18n) Dictionary.
 * Supports:
 * - 'bilingual' (Default: Traditional Chinese with Japanese EJU terminology)
 * - 'zh-TW' (Traditional Chinese)
 * - 'ja-JP' (Japanese - EJU standard terminology)
 */

export const SUPPORTED_LANGS = ['bilingual', 'zh-TW', 'ja-JP'];

export const DICTIONARY = {
  app_title: {
    bilingual: 'ChemQuest 分子研究實驗室 [分子研究ラボ]',
    'zh-TW': 'ChemQuest 分子研究實驗室',
    'ja-JP': 'ChemQuest 分子研究ラボ'
  },
  lang_bilingual: {
    bilingual: '中日雙語',
    'zh-TW': '中日雙語',
    'ja-JP': '中日対照'
  },
  lang_zh: {
    bilingual: '繁體中文',
    'zh-TW': '繁體中文',
    'ja-JP': '繁體中文'
  },
  lang_ja: {
    bilingual: '日本語',
    'zh-TW': '日本語',
    'ja-JP': '日本語'
  },
  sound_on: {
    bilingual: '🔊 音效開 [音ON]',
    'zh-TW': '🔊 音效開',
    'ja-JP': '🔊 効果音ON'
  },
  sound_off: {
    bilingual: '🔇 靜音 [ミュート]',
    'zh-TW': '🔇 靜音',
    'ja-JP': '🔇 ミュート'
  },
  level_select_label: {
    bilingual: '關卡選擇 [ステージ選択]',
    'zh-TW': '關卡選擇',
    'ja-JP': 'ステージ選択'
  },
  xp_label: {
    bilingual: '經驗值 [XP]',
    'zh-TW': '經驗值',
    'ja-JP': '経験値'
  },
  rank_trainee: {
    bilingual: '實習生 [見習い研究員]',
    'zh-TW': '實習生',
    'ja-JP': '見習い研究員'
  },
  rank_junior: {
    bilingual: '初級研究員 [ジュニア研究員]',
    'zh-TW': '初級研究員',
    'ja-JP': 'ジュニア研究員'
  },
  rank_researcher: {
    bilingual: '正式研究員 [研究員]',
    'zh-TW': '正式研究員',
    'ja-JP': '研究員'
  },
  rank_senior: {
    bilingual: '資深研究員 [シニア研究員]',
    'zh-TW': '資深研究員',
    'ja-JP': 'シニア研究員'
  },
  rank_master: {
    bilingual: '首席化學家 [マスター化学者]',
    'zh-TW': '首席化學家',
    'ja-JP': 'マスター化学者'
  },
  col_mission: {
    bilingual: '任務與反應物配置 [ミッション・試薬設定]',
    'zh-TW': '任務與反應物配置',
    'ja-JP': 'ミッション・試薬設定'
  },
  col_canvas: {
    bilingual: 'Step 3：啟動觀察 [反応の観察]',
    'zh-TW': 'Step 3：啟動觀察',
    'ja-JP': 'Step 3：反応の観察'
  },
  col_analysis: {
    bilingual: '數據統計與推理驗證 [データ分析・推論]',
    'zh-TW': '數據統計與推理驗證',
    'ja-JP': 'データ分析・推論'
  },
  step_next_badge: {
    bilingual: '下一步 [次へ]',
    'zh-TW': '下一步',
    'ja-JP': '次へ'
  },
  particle_unit_short: {
    bilingual: '{count} 顆模擬微粒',
    'zh-TW': '{count} 顆微粒',
    'ja-JP': '{count} モデル粒子'
  },
  particle_scale_banner: {
    bilingual: '微粒縮放模型：1 模擬微粒 [モデル粒子] = 0.1 mol（化學計算使用精確莫耳數）',
    'zh-TW': '微粒縮放模型：1 模擬微粒 = 0.1 mol（化學計算使用精確莫耳數）',
    'ja-JP': '粒子スケール：1 モデル粒子 = 0.1 mol（計算は正確な物質量を使用）'
  },
  btn_hint: {
    bilingual: '實驗提示 [ヒント]',
    'zh-TW': '實驗提示',
    'ja-JP': 'ヒント'
  },
  btn_start: {
    bilingual: '啟動反應 [反応開始]',
    'zh-TW': '啟動反應',
    'ja-JP': '反応開始'
  },
  btn_start_rpg: {
    bilingual: '🔥 扇風點火（開始煉製）[点火して調合]',
    'zh-TW': '🔥 扇風點火（開始煉製）',
    'ja-JP': '🔥 火起こし・点火（調合開始）'
  },
  btn_reset: {
    bilingual: '重置實驗 [リセット]',
    'zh-TW': '重置實驗',
    'ja-JP': 'リセット'
  },
  btn_play: {
    bilingual: '播放 [再生]',
    'zh-TW': '播放',
    'ja-JP': '再生'
  },
  btn_pause: {
    bilingual: '暫停 [一時停止]',
    'zh-TW': '暫停',
    'ja-JP': '一時停止'
  },
  btn_step: {
    bilingual: '單步前進 [ステップ]',
    'zh-TW': '單步前進',
    'ja-JP': 'ステップ'
  },
  btn_replay: {
    bilingual: '重播 [リプレイ]',
    'zh-TW': '重播',
    'ja-JP': 'リプレイ'
  },
  speed_label: {
    bilingual: '速度 [速度]',
    'zh-TW': '速度',
    'ja-JP': '速度'
  },
  prediction_title: {
    bilingual: 'Step 1：實驗前預測 [実験前予測]',
    'zh-TW': 'Step 1：實驗前預測',
    'ja-JP': 'Step 1：実験前予測'
  },
  reactant_controls_title: {
    bilingual: 'Step 2：配置反應物 [試薬の投入]',
    'zh-TW': 'Step 2：配置反應物',
    'ja-JP': 'Step 2：試薬の投入'
  },
  table_title: {
    bilingual: '物種莫耳數與離子對照表 [物質量・イオン対照表]',
    'zh-TW': '物種莫耳數與離子對照表',
    'ja-JP': '物質量・イオン対照表'
  },
  col_species: {
    bilingual: '物種 [物質]',
    'zh-TW': '物種',
    'ja-JP': '物質'
  },
  col_before: {
    bilingual: '反應前 (mol)',
    'zh-TW': '反應前 (mol)',
    'ja-JP': '反応前 (mol)'
  },
  col_after: {
    bilingual: '反應後 (mol)',
    'zh-TW': '反應後 (mol)',
    'ja-JP': '反応後 (mol)'
  },
  col_particles: {
    bilingual: '模擬微粒 [モデル粒子]',
    'zh-TW': '模擬微粒',
    'ja-JP': 'モデル粒子'
  },
  calc_title: {
    bilingual: 'Step 4：數據推理與驗證 [推論・計算チェック]',
    'zh-TW': 'Step 4：數據推理與驗證',
    'ja-JP': 'Step 4：推論・計算チェック'
  },
  solution_title: {
    bilingual: '📐 EJU 解題拆解算式 [解法ステップ]',
    'zh-TW': '📐 EJU 解題拆解算式',
    'ja-JP': '📐 EJU 解法ステップ'
  },
  btn_submit_answer: {
    bilingual: '提交驗證 [解答を送信]',
    'zh-TW': '提交驗證',
    'ja-JP': '解答を送信'
  },
  btn_next_level: {
    bilingual: '下一關 [次のステージ]',
    'zh-TW': '下一關',
    'ja-JP': '次のステージ'
  },
  state_IDLE: {
    bilingual: '待機中 [待機]',
    'zh-TW': '待機中',
    'ja-JP': '待機中'
  },
  state_CONFIGURING: {
    bilingual: '配置反應物 [試薬設定中]',
    'zh-TW': '配置反應物',
    'ja-JP': '試薬設定中'
  },
  state_CALCULATING: {
    bilingual: '化學計量運算中 [計算中]',
    'zh-TW': '化學計量運算中',
    'ja-JP': '計算中'
  },
  state_ANIMATING: {
    bilingual: '反應進行中 [反応進行中]',
    'zh-TW': '反應進行中',
    'ja-JP': '反応進行中'
  },
  state_PAUSED: {
    bilingual: '已暫停 [一時停止]',
    'zh-TW': '已暫停',
    'ja-JP': '一時停止'
  },
  state_RESULT: {
    bilingual: '反應完成 [反応完了]',
    'zh-TW': '反應完成',
    'ja-JP': '反応完了'
  },
  state_ERROR: {
    bilingual: '操作異常 [エラー]',
    'zh-TW': '操作異常',
    'ja-JP': 'エラー'
  },
  phase_initial: {
    bilingual: '階段 1：初始反應物投入 [初期状態]',
    'zh-TW': '階段 1：初始反應物投入',
    'ja-JP': 'フェーズ 1：初期試薬の投入'
  },
  phase_dissociation: {
    bilingual: '階段 2：電解質水中解離 [電離フェーズ]',
    'zh-TW': '階段 2：電解質水中解離',
    'ja-JP': 'フェーズ 2：電解質の電離'
  },
  phase_equilibrium_dissociation: {
    bilingual: '階段 2：弱酸部分解離平衡 (α) [電離平衡]',
    'zh-TW': '階段 2：弱酸部分解離平衡 (α)',
    'ja-JP': 'フェーズ 2：弱酸の部分電離平衡 (α)'
  },
  phase_collision_reaction: {
    bilingual: '階段 3：分子碰撞與重組 [衝突・反応フェーズ]',
    'zh-TW': '階段 3：分子碰撞與重組',
    'ja-JP': 'フェーズ 3：分子衝突と組み換え'
  },
  phase_collision_neutralization: {
    bilingual: '階段 3：H⁺ 與 OH⁻ 碰撞中和 [中和反応フェーズ]',
    'zh-TW': '階段 3：H⁺ 與 OH⁻ 碰撞中和',
    'ja-JP': 'フェーズ 3：H⁺ と OH⁻ の中和衝突'
  },
  phase_final: {
    bilingual: '階段 4：最終產物與剩餘物 [最終状態]',
    'zh-TW': '階段 4：最終產物與剩餘物',
    'ja-JP': 'フェーズ 4：最終生成物と残余物'
  },
  phase_final_equilibrium: {
    bilingual: '階段 3：達成動態解離平衡 [電離平衡達成]',
    'zh-TW': '階段 3：達成動態解離平衡',
    'ja-JP': 'フェーズ 3：電離平衡の達成'
  },
  phase_final_counting: {
    bilingual: '階段 2：微粒與莫耳數確認 [物質量確認]',
    'zh-TW': '階段 2：微粒與莫耳數確認',
    'ja-JP': 'フェーズ 2：粒子数と物質量の確認'
  },
  fx_dissociate: {
    bilingual: '解離!',
    'zh-TW': '解離!',
    'ja-JP': '電離!'
  },
  fx_neutralize: {
    bilingual: '+H₂O 中和!',
    'zh-TW': '+H₂O 中和!',
    'ja-JP': '+H₂O 中和!'
  },
  fx_react: {
    bilingual: '反應重組!',
    'zh-TW': '反應重組!',
    'ja-JP': '反応!'
  },
  msg_run_experiment_first: {
    bilingual: '請先投入反應物並啟動反應，觀察實驗結果後再作答。',
    'zh-TW': '請先投入反應物並啟動反應，觀察實驗結果後再作答。',
    'ja-JP': '先に試薬を投入して反応を開始し、結果を観察してから解答してください。'
  },
  msg_success: {
    bilingual: '驗證通過！實驗操作與化學計算完全正確 [正解！]。獲得 +{xp} XP！',
    'zh-TW': '驗證通過！實驗操作與化學計算完全正確。獲得 +{xp} XP！',
    'ja-JP': '正解です！実験操作と化学計算が一致しました。+{xp} XP 獲得！'
  },
  err_INPUT_MISMATCH_ERROR: {
    bilingual: '【操作數量不符 INPUT_MISMATCH】請確認投入的反應物莫耳數是否符合任務指定條件。',
    'zh-TW': '【操作數量不符】請確認投入的反應物莫耳數是否符合任務指定條件。',
    'ja-JP': '【投入量不一致】ミッションで指定された試薬の物質量を確認してください。'
  },
  err_EQUATION_RATIO_ERROR: {
    bilingual: '【係數比例錯誤 EQUATION_RATIO】請檢查化學反應式的係數比例（莫耳數比）。',
    'zh-TW': '【係數比例錯誤】請檢查化學反應式的係數比例（莫耳數比）。',
    'ja-JP': '【係数比の誤り】化学反応式の係数比（物質量の比）を確認してください。'
  },
  err_LIMITING_REAGENT_ERROR: {
    bilingual: '【限制反應物誤判 LIMITING_REAGENT】請比較各反應物除以係數後的數值，較小者會先耗盡！',
    'zh-TW': '【限制反應物誤判】請比較各反應物除以係數後的數值，較小者會先耗盡！',
    'ja-JP': '【限定反応物の誤り】各反応物の物質量を係数で割り、小さい方が先に消費されます。'
  },
  err_VALENCE_IONIZATION_ERROR: {
    bilingual: '【價數解離陷阱 VALENCE_IONIZATION】注意二元酸（如 H₂SO₄）1 mol 可解離出 2 mol H⁺！',
    'zh-TW': '【價數解離陷阱】注意二元酸（如 H₂SO₄）1 mol 可解離出 2 mol H⁺！',
    'ja-JP': '【価数・電離の罠】二価の酸（H₂SO₄ など）は 1 mol から 2 mol の H⁺ が電離します！'
  },
  err_DISSOCIATION_EQUILIBRIUM_ERROR: {
    bilingual: '【弱酸平衡錯誤 DISSOCIATION_EQUILIBRIUM】弱酸不會 100% 解離，請乘上電離度 α！',
    'zh-TW': '【弱酸平衡錯誤】弱酸不會 100% 解離，請乘上電離度 α！',
    'ja-JP': '【電離平衡の誤り】弱酸は完全電離しません。電離度 α を掛けて計算してください！'
  },
  err_SPECTATOR_ION_ERROR: {
    bilingual: '【旁觀離子誤判 SPECTATOR_ION】Na⁺、Cl⁻、SO₄²⁻ 等旁觀離子不參與生成水的反應，數量不變。',
    'zh-TW': '【旁觀離子誤判】Na⁺、Cl⁻、SO₄²⁻ 等旁觀離子不參與生成水的反應，數量不變。',
    'ja-JP': '【傍観イオンの誤り】Na⁺・Cl⁻・SO₄²⁻ などは反応に関与せず、物質量は変化しません。'
  },
  err_NEUTRALIZATION_RATIO_ERROR: {
    bilingual: '【中和比例錯誤 NEUTRALIZATION_RATIO】酸鹼中和的核心是 H⁺ + OH⁻ → H₂O（1 : 1）。',
    'zh-TW': '【中和比例錯誤】酸鹼中和的核心是 H⁺ + OH⁻ → H₂O（1 : 1）。',
    'ja-JP': '【中和比の誤り】中和の本質は H⁺ + OH⁻ → H₂O（1 : 1）です。'
  },
  err_CONCENTRATION_ERROR: {
    bilingual: '【莫耳濃度計算錯誤 CONCENTRATION】莫耳濃度 M = 溶質莫耳數 (mol) ÷ 溶液體積 (L)。',
    'zh-TW': '【莫耳濃度計算錯誤】莫耳濃度 M = 溶質莫耳數 (mol) ÷ 溶液體積 (L)。',
    'ja-JP': '【モル濃度の誤り】モル濃度 (mol/L) = 溶質の物質量 (mol) ÷ 溶液の体積 (L) です。'
  },
  err_UNIT_CONVERSION_ERROR: {
    bilingual: '【單位換算錯誤 UNIT_CONVERSION】請確認莫耳數與質量 (g = mol × 莫耳質量) 的換算。',
    'zh-TW': '【單位換算錯誤】請確認莫耳數與質量 (g = mol × 莫耳質量) 的換算。',
    'ja-JP': '【単位換算の誤り】物質量と質量 (g = mol × モル質量) の換算を確認してください。'
  },
  err_EQUATION_BALANCE_ERROR: {
    bilingual: '【原子守恆錯誤 EQUATION_BALANCE】請確認反應前後各原子總數是否相等。',
    'zh-TW': '【原子守恆錯誤】請確認反應前後各原子總數是否相等。',
    'ja-JP': '【原子保存の誤り】反応前後で各原子の総数が等しいか確認してください。'
  },
  err_ARITHMETIC_ERROR: {
    bilingual: '【數值計算誤差 ARITHMETIC】觀念方向正確，請再仔細核算數值或小數點位數。',
    'zh-TW': '【數值計算誤差】觀念方向正確，請再仔細核算數值或小數點位數。',
    'ja-JP': '【数値計算ミス】考え方は正しいです。数値と小数点を再確認してください。'
  },
  rpg_shrine_title: {
    bilingual: '🌸 緋櫻神社 [緋桜神社]',
    'zh-TW': '🌸 緋櫻神社',
    'ja-JP': '🌸 緋桜神社'
  },
  rpg_shrine_name: {
    bilingual: '緋櫻神社 [緋桜神社]',
    'zh-TW': '緋櫻神社',
    'ja-JP': '緋桜神社'
  },
  rpg_app_title: {
    bilingual: '見習巫女・小春的調藥日誌 [見習い巫女・小春の調薬日誌]',
    'zh-TW': '見習巫女・小春的調藥日誌',
    'ja-JP': '見習い巫女・小春の調薬日誌'
  },
  rpg_miko_greeting: {
    bilingual: '「村民的委託、野外材料與藥鍋都準備好了。今天要先做什麼？」',
    'zh-TW': '「村民的委託、野外材料與藥鍋都準備好了。今天要先做什麼？」',
    'ja-JP': '「村人の依頼、野外の素材、薬釜の準備が整いました。今日は何から始めますか？」'
  },
  rpg_cat_greeting: {
    bilingual: '🐈 黑貓：「別忘了看《調藥手札》，化學可不會因為可愛就放水喵。」',
    'zh-TW': '🐈 黑貓：「別忘了看《調藥手札》，化學可不會因為可愛就放水喵。」',
    'ja-JP': '🐈 黒猫：「《調薬手帖》を見るのを忘れるなニャ。化学は可愛さでは容赦しないぞ。」'
  },
  rpg_bag_label: {
    bilingual: '背包 [バッグ]',
    'zh-TW': '背包',
    'ja-JP': 'バッグ'
  },
  rpg_btn_quests: {
    bilingual: '📜 查看委託 [依頼を見る]',
    'zh-TW': '📜 查看委託',
    'ja-JP': '📜 依頼を見る'
  },
  rpg_btn_map: {
    bilingual: '🗺️ 外出採集 [採集へ行く]',
    'zh-TW': '🗺️ 外出採集',
    'ja-JP': '🗺️ 採集へ行く'
  },
  rpg_btn_bag: {
    bilingual: '🎒 背包 [持ち物]',
    'zh-TW': '🎒 背包',
    'ja-JP': '🎒 持ち物'
  },
  rpg_btn_lab: {
    bilingual: '⚗️ 進入調藥室 [調薬室へ]',
    'zh-TW': '⚗️ 進入調藥室',
    'ja-JP': '⚗️ 調薬室へ'
  },
  rpg_btn_home: {
    bilingual: '返回神社 [神社へ戻る]',
    'zh-TW': '返回神社',
    'ja-JP': '神社へ戻る'
  },
  rpg_btn_back_shrine: {
    bilingual: '⛩ 返回神社 [神社へ戻る]',
    'zh-TW': '⛩ 返回神社',
    'ja-JP': '⛩ 神社へ戻る'
  },
  rpg_btn_codex: {
    bilingual: '📖 調藥手札 [調薬手帖]',
    'zh-TW': '📖 調藥手札',
    'ja-JP': '📖 調薬手帖'
  },
  rpg_btn_accept: {
    bilingual: '接受委託 [依頼を受ける]',
    'zh-TW': '接受委託',
    'ja-JP': '依頼を受ける'
  },
  rpg_btn_change_loc: {
    bilingual: '換個地點 [場所を変える]',
    'zh-TW': '換個地點',
    'ja-JP': '場所を変える'
  },
  rpg_btn_go_lab: {
    bilingual: '前往調藥室 [調薬室へ]',
    'zh-TW': '前往調藥室',
    'ja-JP': '調薬室へ'
  },
  rpg_quest_board_title: {
    bilingual: '委託公告板 [依頼掲示板]',
    'zh-TW': '委託公告板',
    'ja-JP': '依頼掲示板'
  },
  rpg_map_title: {
    bilingual: '緋櫻神社周邊・探索地圖 [神社周辺マップ]',
    'zh-TW': '緋櫻神社周邊・探索地圖',
    'ja-JP': '緋桜神社周辺・探索マップ'
  },
  rpg_map_hint: {
    bilingual: '選擇地點後，點擊場景中的材料進行採集。',
    'zh-TW': '選擇地點後，點擊場景中的材料進行採集。',
    'ja-JP': '場所を選択し、フィールド上の素材をクリックして採集しましょう。'
  },
  rpg_bag_title: {
    bilingual: '材料背包 [素材バッグ]',
    'zh-TW': '材料背包',
    'ja-JP': '素材バッグ'
  },
  rpg_bag_empty: {
    bilingual: '背包目前是空的，去地圖採集一些材料吧。',
    'zh-TW': '背包目前是空的，去地圖採集一些材料吧。',
    'ja-JP': 'バッグは空です。マップで素材を採集しましょう。'
  },
  rpg_codex_title: {
    bilingual: '📖 神社調藥手札 [神社調薬手帖]',
    'zh-TW': '📖 神社調藥手札',
    'ja-JP': '📖 神社調薬手帖'
  },
  rpg_gather_prefix: {
    bilingual: '採集 [採集]：',
    'zh-TW': '採集：',
    'ja-JP': '採集：'
  },
  rpg_gather_hint: {
    bilingual: '點擊材料將其存入背包。',
    'zh-TW': '點擊材料將其存入背包。',
    'ja-JP': '素材をクリックしてバッグに収納します。'
  },
  rpg_gather_done: {
    bilingual: '已採集 {count} 個 [採集済み]',
    'zh-TW': '已採集 {count} 個',
    'ja-JP': '採集済み {count} 個'
  },
  rpg_gather_need: {
    bilingual: '點擊採集 × {count}',
    'zh-TW': '點擊採集 × {count}',
    'ja-JP': 'クリックで採集 × {count}'
  },
  rpg_gather_got: {
    bilingual: '取得 {name} × 1！[入手！]',
    'zh-TW': '取得 {name} × 1！',
    'ja-JP': '{name} × 1 を入手しました！'
  },
  rpg_gather_bag_full: {
    bilingual: '背包已滿或已達本次採集上限。',
    'zh-TW': '背包已滿或已達本次採集上限。',
    'ja-JP': 'バッグがいっぱいか、今回の採集上限に達しました。'
  },
  rpg_active_quest_label: {
    bilingual: '進行中委託 [進行中の依頼]',
    'zh-TW': '進行中委託',
    'ja-JP': '進行中の依頼'
  },
  rpg_codex_hint_label: {
    bilingual: '《調藥手札》提示 [調薬手帖のヒント]',
    'zh-TW': '《調藥手札》提示',
    'ja-JP': '《調薬手帖》のヒント'
  },
  rpg_quest_completed_badge: {
    bilingual: '✓ 已完成 [達成済み]',
    'zh-TW': '✓ 已完成',
    'ja-JP': '✓ 達成済み'
  },
  rpg_quest_active_badge: {
    bilingual: '★ 進行中 [受注中]',
    'zh-TW': '★ 進行中',
    'ja-JP': '★ 受注中'
  },
  rpg_settlement_title: {
    bilingual: '✨ 委託達成！[依頼達成！]',
    'zh-TW': '✨ 委託達成！',
    'ja-JP': '✨ 依頼達成！'
  },
  rpg_btn_deliver: {
    bilingual: '⛩ 交付領賞（返回神社）[報酬を受け取る]',
    'zh-TW': '⛩ 交付領賞（返回神社）',
    'ja-JP': '⛩ 報酬を受け取る（神社へ）'
  },
  rpg_btn_stay_lab: {
    bilingual: '留在調藥室 [調薬室に残る]',
    'zh-TW': '留在調藥室',
    'ja-JP': '調薬室に残る'
  },
  rpg_reward_gold: {
    bilingual: '金幣 [ゴールド]',
    'zh-TW': '金幣',
    'ja-JP': 'ゴールド'
  },
  rpg_reward_xp: {
    bilingual: '經驗值 [経験値]',
    'zh-TW': '經驗值',
    'ja-JP': '経験値'
  },
  rpg_reward_item: {
    bilingual: '獲得調製品 [調合品]',
    'zh-TW': '獲得調製品',
    'ja-JP': '調合品獲得'
  },
  rpg_already_claimed: {
    bilingual: '（此委託已完成過，本次不重複發放獎勵）[報酬受取済み]',
    'zh-TW': '（此委託已完成過，本次不重複發放獎勵）',
    'ja-JP': '（この依頼は達成済みのため、初回報酬は受取済みです）'
  },
  rpg_btn_practice: {
    bilingual: '📚 自由練習模式（EJU 題庫）[自由演習モード]',
    'zh-TW': '📚 自由練習模式（EJU 題庫）',
    'ja-JP': '📚 自由演習モード（EJU 問題集）'
  },
  rpg_no_quest_title: {
    bilingual: '尚未接取神社委託 [依頼未受注]',
    'zh-TW': '尚未接取神社委託',
    'ja-JP': '神社の依頼が未受注です'
  },
  rpg_no_quest_prompt: {
    bilingual: '請先至神社接取委託，或選擇「自由練習模式（EJU 題庫）」。',
    'zh-TW': '請先至神社接取委託，或選擇「自由練習模式（EJU 題庫）」。',
    'ja-JP': '先に神社で依頼を受注するか、「自由演習モード（EJU 問題集）」を選択してください。'
  },
  rpg_bag_stock: {
    bilingual: '背包庫存 [在庫]',
    'zh-TW': '背包庫存',
    'ja-JP': 'バッグ在庫'
  },
  rpg_btn_close: {
    bilingual: '✖ 關閉 [閉じる]',
    'zh-TW': '✖ 關閉',
    'ja-JP': '✖ 閉じる'
  },
  rpg_no_quest_controls_prompt: {
    bilingual: '請先至神社接取委託或選擇自由調藥材料 [先に神社で依頼を受けるか、自由演習を選択してください]',
    'zh-TW': '請先至神社接取委託或選擇自由調藥材料',
    'ja-JP': '先に神社で依頼を受注するか、自由演習モードを選択してください'
  },
  rpg_ap_label: {
    bilingual: '行動力 AP',
    'zh-TW': '行動力 AP',
    'ja-JP': '行動力 AP'
  },
  rpg_btn_rest: {
    bilingual: '🍵 神社休息（恢復 AP）[神社で休憩]',
    'zh-TW': '🍵 神社休息（恢復 AP）',
    'ja-JP': '🍵 神社で休憩（AP全快）'
  },
  rpg_ap_restored: {
    bilingual: '✨ 在緋櫻神社品茶休息，行動力已恢復至 3 / 3 AP！[APが全快しました]',
    'zh-TW': '✨ 在緋櫻神社品茶休息，行動力已恢復至 3 / 3 AP！',
    'ja-JP': '✨ 緋桜神社で休憩し、行動力が 3 / 3 AP に回復しました！'
  },
  rpg_ap_empty: {
    bilingual: '⚡ 行動力已歸零！請先返回神社休息恢復體力才能再次出發。[AP切れ！神社で休憩しよう]',
    'zh-TW': '⚡ 行動力已歸零！請先返回神社休息恢復體力才能再次出發。',
    'ja-JP': '⚡ 行動力が 0 です！神社に戻って休憩してから再出発しましょう。'
  },
  rpg_identify_btn: {
    bilingual: '🔍 試紙／火石鑑定 (0 AP) [鑑定]',
    'zh-TW': '🔍 試紙／火石鑑定 (0 AP)',
    'ja-JP': '🔍 試験紙／火打ち石鑑定 (0 AP)'
  },
  rpg_gather_btn: {
    bilingual: '⛏️ 採集 (1 AP) [採集]',
    'zh-TW': '⛏️ 採集 (1 AP)',
    'ja-JP': '⛏️ 採集する (1 AP)'
  },
  rpg_hotbar_title: {
    bilingual: '🎒 背包材料快捷列（點擊直接投入藥鍋，每顆 0.1 mol）[バッグ素材ショートカット]',
    'zh-TW': '🎒 背包材料快捷列（點擊直接投入藥鍋，每顆 0.1 mol）',
    'ja-JP': '🎒 バッグ素材ショートカット（クリックで釜に 0.1 mol 投入）'
  },
  rpg_seal_prompt: {
    bilingual: '🔮 請根據手札計算結果，選擇正確的封印容器完成委託交付：[封印容器を選択して納品]',
    'zh-TW': '🔮 請根據手札計算結果，選擇正確的封印容器完成委託交付：',
    'ja-JP': '🔮 手帖の計算結果に合う封印容器を選んで納品しよう：'
  }
};

export function t(key, lang = 'bilingual', vars = {}) {
  const entry = DICTIONARY[key];
  let text = entry ? (entry[lang] || entry.bilingual) : key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}

export function pickText(obj, lang = 'bilingual') {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.bilingual || obj['zh-TW'] || obj['ja-JP'] || '';
}
