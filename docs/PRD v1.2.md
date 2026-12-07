# ChemQuest — PRD v1.2 Change Proposal

## 1. Particle Representation

原本的「1 粒子單位 = 0.1 mol」修訂為：

**Visual Particle Token Model**

- 一個 Visual Particle Token 預設代表 0.1 mol。
- Visual Particle Token 不代表單一真實分子或離子。
- 實際化學計算使用原始莫耳數，不使用畫面粒子數量。
- 支援非整數莫耳數及比例視覺化。
- Canvas 不得作為化學數值的資料來源。
- 畫面應標示粒子縮放模型。

## 2. Chemistry Engine

增加以下計算能力：

- Mole and Mass Conversion
- Stoichiometric Calculation
- Limiting Reagent Calculation
- Complete Dissociation
- Equilibrium Dissociation
- Acid-Base Neutralization
- Ion Conservation
- Molar Concentration

化學模型至少支援：

- complete_dissociation
- equilibrium_dissociation
- stoichiometric_reaction

弱酸與弱鹼必須使用平衡模型，不得以隨機動畫決定解離程度。

## 3. Acid-Base Learning

Chapter 5 修訂為：

Electrolytes & Ionization

包含：

1. 強電解質與弱電解質。
2. 強酸與弱酸。
3. 強鹼與弱鹼。
4. 一元酸與二元酸。
5. HCl 完全解離模型。
6. CH3COOH 平衡解離模型。
7. H2SO4 分階段解離模型。
8. 解離程度與離子數量。

Chapter 6 修訂為：

Acid-Base Neutralization

包含：

1. 酸鹼反應式。
2. 化學計量比例。
3. H+ 與 OH- 的中和。
4. 水的生成。
5. 旁觀離子。
6. 限制反應物與剩餘物質。
7. 酸鹼濃度。
8. 基礎中和滴定。

## 4. Guided Collision Architecture

動畫系統分成三個獨立模組：

- Chemistry Engine：計算精確化學結果。
- Reaction Scheduler：根據結果產生動畫事件。
- Canvas Renderer：播放粒子碰撞與重組。

動畫不得決定化學反應結果。

動畫結束時，視覺粒子狀態必須與獨立 SimulationState 一致。

支援：

- Play
- Pause
- Step Forward
- Replay
- Speed Control

## 5. Laboratory State Machine

狀態改為：

- IDLE
- CONFIGURING
- CALCULATING
- ANIMATING
- PAUSED
- RESULT
- ERROR

關卡完成狀態獨立管理，不與實驗播放狀態混合。

## 6. Learning Assessment

增加：

- Pre-Experiment Prediction
- Interaction Check
- Calculation Check
- Reasoning Check
- Transfer Check

新增錯誤分類：

- EQUATION_BALANCE_ERROR
- DISSOCIATION_EQUILIBRIUM_ERROR
- SPECTATOR_ION_ERROR
- NEUTRALIZATION_RATIO_ERROR
- CONCENTRATION_ERROR
- UNIT_CONVERSION_ERROR

保留原有錯誤分類。

## 7. Chemistry Data Validation

每個化學反應資料必須通過：

- Substance Reference Validation
- Atom Conservation
- Charge Conservation
- Coefficient Validation
- Reaction Condition Validation

所有化學計算必須能夠脫離 UI 獨立測試。

## 8. EJU Curriculum Mapping

保留 JASSO 官方課綱的領域分類。

領域 I：物質的量與化學式。

領域 II：化學反應、酸鹼、氧化還原、化學平衡等。

本 MVP 聚焦於領域 I 的物質量與領域 II 的化學計量及酸鹼基礎，不宣稱已涵蓋完整 EJU 化學範圍。

## 9. Technical Architecture

維持 Vanilla HTML5 + CSS3 + ES Modules。

增加獨立的：

- reactionEngine.js
- equilibriumEngine.js
- reactionScheduler.js
- chemistryValidator.js

核心化學運算不得依賴 DOM、Canvas 或動畫狀態。

使用 Node.js 原生測試機制驗證化學計算。
