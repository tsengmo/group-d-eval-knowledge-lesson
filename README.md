# D組：T4＋T2 評鑑知識庫與活動教案整合管線

## 簡介

本專案為 115 智慧雨林人才培育計畫專題 D 組的整合管線，結合 T4「評鑑知識庫與到期提醒」與 T2「分級教案與活動紀錄」。流程為：先由 T2 依功能分級生成團體活動教案與活動紀錄草稿，再由 T4 自動將產出標註對應的評鑑指標（B5／B7 團體活動、 B2 個案服務計畫）並給出歸檔建議，最後同步連動各個案即將到期的定期評估，產出「活動表現佐證＋評估提醒」整合報告，協助社工與照服員快速完成評鑑佐證整理。所有產出皆為 AI 草擬，須由社工／業務負責人審閱確認後方可使用。

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `src/dGroupPipeline.js` | 核心管線：`runDGroupIntegration()`，輸入活動日期、主題、分級、參與者與評估到期日，輸出教案草稿、活動紀錄草稿與 B2 評估到期提醒 |
| `scripts/runDemo.js` | 範例執行腳本：以 2026-12-09「冬季手作芳香包與懷舊分享」為例執行管線，並將結果寫入 `data/exports/` |
| `package.json` | 專案設定（Node.js ESM、零相依套件），提供 `npm run demo` 指令 |
| `data/exports/2026-12-09_D組T4+T2整合報告.json` | 範例執行產出的整合報告 |
| `index.html` | 瀏覽器版：不需安裝 Node.js，直接用瀏覽器開啟即可使用相同邏輯 |
| `docs/程式及步驟.md` | 程式與操作步驟說明文件 |

## 使用方式 / 安裝步驟

本專案為純軟體 Node.js 專案，零相依套件，不需安裝任何套件。

### Node.js 版

1. 確認已安裝 Node.js（建議 18 以上版本）：
   ```bash
   node --version
   ```
2. 執行範例：
   ```bash
   node scripts/runDemo.js
   ```
   或使用 npm 指令：
   ```bash
   npm run demo
   ```
3. 執行後會在終端機顯示歸檔建議、活動紀錄草稿與 B2 評估到期提醒，並將整合報告匯出至 `data/exports/2026-12-09_D組T4+T2整合報告.json`。

### 瀏覽器版

不需安裝 Node.js，直接用瀏覽器開啟專案根目錄的 `index.html` 即可。輸入活動日期、主題、分級、參與者與評估到期日，按下「執行整合管線」，頁面即顯示教案草稿、活動紀錄草稿與評估到期提醒，也可下載 JSON 報告。頁面內建「載入範例資料」按鈕，可一鍵填入與 `runDemo.js` 相同的範例。

## 技術棧

- Node.js（ES Modules，`type: module`）
- JavaScript（ES6+），零相依套件
- 瀏覽器版：純 HTML + CSS + JavaScript，無外部相依，可離線使用

## 注意事項

- 產出內容為 AI 草擬（`reviewStatus: DRAFT`），須由社工／業務負責人審閱確認後方可實施或歸檔。
- 活動實施前須確認吞嚥與輪椅煞車安全。
- 範例中的個案編號（如 `Case_A01`）僅為示意代號，不含真實個人資料。

## 展示與下載

- 線上展示（GitHub Pages）：https://tsengmo.github.io/group-d-eval-knowledge-lesson/
- 下載最新版（APK／EXE）：https://github.com/tsengmo/group-d-eval-knowledge-lesson/releases/latest
