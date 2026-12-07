# Interactive Chemistry RPG

## Product Requirements Document — PRD v1.1 (Updated for MVP & Antigravity)

**產品代號：** ChemQuest（暫定）  
**版本：** v1.1  
**產品類型：** Educational RPG / Interactive Chemistry Learning  
**目標平台：** Desktop Web、Mobile Web  
**目標使用者：** EJU 考生、台灣高中生、化學自學者  
**商業模式：** 完全免費，無須註冊  
**技術原則：** Frontend-only、Static Hosting、No Backend、Zero External Paid APIs

---

# 1. Product Vision

建立一套透過 RPG 闖關、粒子操作與互動實驗，協助學習者建立化學微觀直覺及解題能力的免費網頁學習平台。

核心理念：
**Learn by Experimenting, Understand by Reasoning.**

玩家不只是閱讀化學知識，而是必須親自操作化學粒子、完成反應、觀察實驗結果，並將實驗經驗轉換成數學計算與考試推理能力。

---

# 2. Product Goals

## 2.1 核心目標

1. 建立微觀粒子（解離、碰撞、重組）與巨觀化學量（莫耳數、濃度、質量）之間的連結。
2. 將抽象化學反應轉換為可操作的互動體驗。
3. 訓練玩家拆解複合型化學計算題。
4. 透過錯誤診斷及重複挑戰建立正確觀念。
5. 提供「繁體中文 / 日本語 / 中日雙語對照」EJU 術語切換。

## 2.2 MVP 成功標準

玩家能夠在完成化學計量與酸鹼實驗室後：

- 正確解釋莫耳數與粒子數量的關係。
- 正確配平基本化學反應式並判斷原子守恆。
- 判斷限制反應物及過量反應物。
- 理解強/弱電解質解離差異，並計算酸鹼中和之粒子數量與莫耳數。
- 不依賴粒子動畫，獨立完成相同觀念的陌生考試題。

---

# 3. Target Audience

- **Primary Users：** EJU（日本留學試驗）化學考生，需理解日本高中化學範圍（含 2026 新制課綱）及熟悉日文化學術語。
- **Secondary Users：** 台灣高中學生，需要補強化學概念及計算能力。
- **Additional Users：** 離開高中一段時間，希望重新學習化學的成人自學者。

---

# 4. MVP Scope (Lean & Focused)

## 4.1 Included

### A. 輕量化 RPG 系統（單頁整合）

- 玩家進度本機自動保存（`localStorage`）。
- 研究員等級（Trainee → Junior Researcher → Researcher → Senior Researcher → Master Chemist）與累積 XP。
- 關卡解鎖與 1～3 星級評價（使用提示仍可過關）。

### B. 化學計量與酸鹼實驗室（核心教學模組）

- 粒子與莫耳數概念（1 粒子單位 = 0.1 mol 視覺化對應）。
- 化學反應式辨識與配平。
- 限制反應物與過量反應物判斷。
- 質量與產率基礎計算。
- **強弱電解質解離（如 H₂SO₄ 拆解為 2H⁺ + SO₄²⁻、CH₃COOH 動態平衡）。**
- **酸鹼中和計量與旁觀離子觀察。**

### C. 教學與互動引擎

- HTML5 Canvas 2D 粒子物理與「目標導向碰撞（Guided Collision）」動畫。
- 即時物質數量統計表（反應前 vs 反應後）。
- 分步解題推理驗證（Reasoning & Apply Check）。
- 錯誤類型診斷與即時提示系統。

### D. 國際化與雙語系統（EJU 核心賣點）

- 支援三種顯示模式：**`bilingual`（中日對照，預設開啟）**、`zh-TW`（繁體中文）、`ja-JP`（日本語）。
- 化學公式、符號與數值獨立於語言字典之外。

## 4.2 Excluded (Post-MVP / v1.1+)

- 線上帳號、雲端同步、全球排行榜、多人連線。
- 獨立的知識庫頁面（Knowledge Archive）與存檔匯出/匯入功能（MVP 僅用 `localStorage`）。
- 完整無機化學系統分析（沉澱表偵探模式，留待 v2.0）。
- 有機化學反應工廠（官能基組裝模式，留待 v3.0）。

---

# 5. Game World & Progression

玩家進入化學研究學院的第一个開放區域：**Molecular Research Lab（分子研究實驗室）**。  
升級依據為累積 XP，不以單次答題正確率懲罰玩家。每個關卡依據「答題正確率、提示使用次數、實驗操作正確性」給予 1～3 星。

---

# 6. Core Gameplay Loop

**Predict → Manipulate → Observe → Reason → Apply → Reward**

1. 閱讀任務目標與化學方程式。
2. 操作左側控制面板，投入指定或預測數量的反應物（觀察解離狀態）。
3. 啟動反應，觀察中央畫布的微觀粒子碰撞與重組動畫。
4. 對照右側統計表的「反應前 / 反應後」莫耳數變化。
5. 回答右側推理計算題，驗證觀念並獲得 XP 與星級。

---

# 7. Curriculum Chapters (MVP 6 Chapters)

- **Chapter 1：The Mole（莫耳與粒子計數）** — 理解粒子數量與莫耳數的視覺對應。
- **Chapter 2：Chemical Equation & Balancing（反應式與原子守恆）** — 理解反應物、生成物與係數意義。
- **Chapter 3：Stoichiometric Ratio & Mass（化學計量比例與質量換算）** — 由反應物推算生成物莫耳數與質量。
- **Chapter 4：Limiting Reagent（限制反應物與過量殘留）** — 判斷誰先被消耗完畢及剩餘量計算。
- **Chapter 5：Electrolytes & Ionization（電解質解離與價數）** — 觀察一元/二元強酸（HCl vs H₂SO₄）與弱酸（CH₃COOH）在水中解離出的真實離子數量差異。
- **Chapter 6：Acid-Base Neutralization（酸鹼中和計量）** — 結合價數概念，操作 H⁺ 與 OH⁻ 的碰撞中和並計算生成水與剩餘離子。

---

# 8. User Interface (Streamlined Single-App Layout)

為降低單人開發成本並提升學習專注度，MVP 採用**「頂部導航列 ＋ 三欄式實驗室」**單頁應用（SPA）設計：

- **Header（頂部狀態列）：** 品牌 Logo、章節/關卡快速切換選單、研究員等級徽章、XP 進度條、語言模式切換器（中日對照 / 繁中 / 日文）。
- **Left Column（任務與操作區）：** 任務目標說明、提示折疊面板、反應物加減按鈕（顯示莫耳數）、啟動反應與重置按鈕。
- **Center Column（微觀粒子實驗區）：** 動態化學方程式橫幅、HTML5 Canvas 2D 粒子反應艙、狀態提示列。
- **Right Column（數據與推論區）：** 即時物種莫耳數對照表（反應前/反應後）、實驗推理計算題輸入框與錯誤診斷回饋區。
- **Responsive Design：** Mobile Web（螢幕寬度 < 960px）自動轉為垂直單欄堆疊布局。

---

# 9. Learning Assessment & Error Diagnosis

每一關包含 **Interaction Check（操作數量是否符合實驗條件）** 與 **Calculation Check（計算結果是否正確）**。

錯誤診斷需針對以下類型給予具體文字引導：

- `INPUT_MISMATCH_ERROR`（未依任務要求投入正確反應物數量）
- `EQUATION_RATIO_ERROR`（忽略化學反應式係數比例）
- `LIMITING_REAGENT_ERROR`（誤判限制反應物與過量反應物）
- `VALENCE_IONIZATION_ERROR`（忽略二元酸/鹼解離出雙倍離子的價數陷阱）
- `ARITHMETIC_ERROR`（一般數值計算誤差）

---

# 10. Internationalization (i18n)

所有 UI 文案、任務描述、題目與錯誤提示皆抽離至獨立字典檔（`i18n.js`），支援：

- `bilingual`（預設：繁體中文為主，關鍵化學術語附帶日文漢字標註，如 `限制反應物 [制限反応物]`）
- `zh-TW`（純繁體中文）
- `ja-JP`（純日本語，符合 EJU 考題用語）

---

# 11. Privacy and Availability

- 純前端靜態網頁（Static Web），可直接部署於 GitHub Pages 或 Vercel。
- 無需登入註冊，不收集任何個人資料，所有進度儲存於瀏覽器 `localStorage`。

---

# 12. Product Quality & Simulation Principles

1. **科學正確性優先於動畫效果：** 化學計算結果必須由數學模型在按下反應瞬間精準算出，絕不依賴物理引擎的隨機碰撞結果。
2. **目標導向碰撞同步（Guided Collision Playback）：** 動畫引擎必須根據後台預計算的「消耗粒子數」與「生成粒子數」，在反應動畫期間引導配對粒子互相吸引並轉化，確保動畫結束時畫面上的粒子數量與右側數據表 100% 一致。
3. **數據與表現分離：** 關卡參數、反應規則、語言字典必須與 Canvas 繪圖邏輯完全解耦。

---

# 13. Technical Architecture (For Code Generation)

請採用**原生模組化前端架構（Vanilla HTML5 + CSS3 + ES6 Modules）**，無需繁重打包工具即可運行，資料夾結構規範如下：

```text
chemquest/
├── index.html              # 主應用程式結構（Header + 三欄式實驗室）
├── css/
│   └── style.css           # 深色實驗室主題樣式與 RWD 響應式布局
└── js/
    ├── main.js             # 應用程式進入點、狀態機控制 (IDLE / REACTING / DONE) 與 localStorage 存檔
    ├── i18n.js             # 多語系字典檔 (bilingual / zh-TW / ja-JP)
    ├── levels.js           # Chapter 1~6 關卡設定檔（反應式、物種、解離規則、題目與錯誤診斷）
    ├── chemEngine.js       # 純數學化學計量計算核心（計算限制反應物、解離數量、反應後產物）
    └── canvasSim.js        # HTML5 Canvas 2D 粒子渲染與 Guided Collision 動畫引擎
```
