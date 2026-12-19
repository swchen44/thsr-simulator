# 開發指南 · Developer guide

[線上遊玩 · Play](https://swchen44.github.io/thsr-simulator/) · [操作說明 · Player guide](../README.md) · [資料出處 · Sources](../DATA.md)

從 `main` 開始開發。專案已附時刻表、軌道、地形和材質，npm 套件與字型版本固定在 [package-lock.json](../package-lock.json)。修改介面、列車或音效時，不必下載台灣地圖原始檔，也不需要 API 金鑰。

Use `main` for development. The simulator ships with a timetable and processed map data. Node.js and npm are sufficient for normal development. Python is only needed to rebuild geographic assets.

## 第一次啟動 · First run

準備 Git 和 Node.js 24，最低支援 Node.js 22.18。請在要存放專案的目錄執行下列指令。Windows PowerShell 與 macOS、Linux 的指令相同。

```sh
git clone https://github.com/swchen44/thsr-simulator.git
cd thsr-simulator
npm ci
npm run dev
```

開啟終端機印出的網址，通常是 [http://localhost:5173/](http://localhost:5173/)。第一次開啟會顯示路網地圖。按 `/`，輸入 `0803`，選取車次再按「搭乘」。載入 3D 後按 `C` 切換視角、`Esc` 回到地圖。按 `Ctrl+C` 關閉伺服器。

Open the URL printed by Vite. Search for `0803`, select **Ride**, cycle views with **C**, then return to the map with **Esc**. For a repeatable test, append `?train=0803&at=07:10:15&mode=drive&light=day&lang=en` to the root URL and press **P**.

## 常用指令 · Commands

| 指令 | 用途 | Output |
| --- | --- | --- |
| `npm ci` | 依 `package-lock.json` 安裝固定版本 | Local dependencies |
| `npm run dev` | 熱更新前端與本機資料端點 | Vite dev server |
| `npm run check` | TypeScript 嚴格型別檢查 | No output files |
| `npm test` | Node 內建測試，使用本機資料 | No network or GPU required |
| `npm run build` | 更新授權聲明、檢查型別、建置本機版 | `dist/` |
| `npm start` | 啟動建置好的本機版與資料端點 | [127.0.0.1:4173](http://127.0.0.1:4173/) |
| `npm run preview` | 透過 Vite 預覽本機版，含資料端點 | `dist/` |
| `npm run build:pages` | 建置 GitHub Pages 靜態版 | `dist-pages/` |
| `npm run preview:pages -- --host 127.0.0.1 --port 4183 --strictPort` | 預覽靜態版 | [127.0.0.1:4183](http://127.0.0.1:4183/) |
| `npm run verify:pages` | 在第二個終端機比對靜態預覽與本機檔案 | HTTP, MIME and byte checks |
| `npm run data:today` | 讀取 12 站並**覆寫**內建班表 | `src/data/schedule.json` |

建置指令會更新 [授權聲明](../public/THIRD-PARTY.txt)，並重建對應的輸出目錄。請修改 `src/`、`public/` 或 `server/` 裡的來源檔。`docs/` 只放開發文件，`gh-pages` 只放已發布的網站。兩個預覽伺服器的預設連接埠可能相同，請按表中指令為靜態預覽指定 4183。

## 從哪裡改 · Change map

| 想做的事 | 從這些檔案開始 | 優先驗證 |
| --- | --- | --- |
| 新增地圖操作、車次搜尋或站別篩選 | [Map.tsx](../src/Map.tsx)、[Panels.tsx](../src/Panels.tsx)、[Dialogs.tsx](../src/Dialogs.tsx) | 中英文、手機、縮放與鍵盤操作 |
| 修改時間或切換模式 | [sim.ts](../src/sim.ts)、[replay.ts](../src/replay.ts) | `node --test tests/sim.test.mjs` |
| 修改手機、平板橫向介面與畫質 | [main.tsx](../src/main.tsx)、[landscape.css](../src/landscape.css)、[quality.ts](../src/scene/quality.ts) | `node --test tests/display.test.mjs`，再做[橫向觸控測試](testing.md) |
| 修改加速、停站或列車交會 | [rail.ts](../src/rail.ts)、[driving.ts](../src/driving.ts)、[layout.ts](../src/layout.ts) | `node --test tests/rail.test.mjs tests/driving.test.mjs tests/traffic.test.mjs` |
| 改車廂、座位、門位 | [seating.ts](../src/seating.ts)、[train.ts](../src/scene/train.ts)、[cabin.ts](../src/scene/cabin.ts)、[stations.ts](../src/scene/stations.ts) | `node --test tests/seating.test.mjs`，再看雙向月台 |
| 改站房、站前街道、轉乘站或地標 | [車站開發指南](stations.md)、[場景](../src/scene/district/)、[視角](../src/stationViews.ts)、[Blender 腳本](../tools/landmarks.py) | `node --test tests/districts.test.mjs`，再進入站外導覽檢查 |
| 新增鏡頭或調整光照 | [Ride.tsx](../src/Ride.tsx)、[world.ts](../src/scene/world.ts)、[solar.ts](../src/solar.ts) | 日夜、隧道、視角切換和效能 |
| 修改音效 | [audio.ts](../src/audio.ts)、[rail.js](../public/audio/rail.js) | `node --test tests/audio.test.mjs` 和實際播放 |
| 到站廣播、字幕、語音 | [播報流程及製作指南](announcements.md)、[廣播稿](../src/data/announcements.json) | `node --test tests/announcements.test.mjs tests/audio.test.mjs` |
| 適應高鐵網站的資料格式變更 | [feeds.mjs](../server/feeds.mjs)、[timetable.mjs](../server/timetable.mjs) | `node --test tests/feeds.test.mjs` 和本機端點 |

## 做一個小改動 · First contribution

例如要新增到站提示，先在 [Ride.tsx](../src/Ride.tsx) 的 `journeyCue` 找到顯示條件。沿用 `sim.tr('English', '繁體中文')`，同時修改可見文字與無障礙標籤。若條件涉及煞車或門鎖，讓 [Driver](../src/driving.ts) 決定是否允許動作，畫面只讀取該結果。用同一個重播網址切換 `lang=zh` 與 `lang=en` 測試。

Make a feature branch from `main`. Keep both languages in sync and add a regression test for changes to simulation rules. In the pull request, include a replay URL, expected behaviour, test commands and screenshots for visual changes. Keep local caches and build output out of the source commit.

## 延伸閱讀 · Next steps

- [程式架構與模擬規則 · Architecture](architecture.md) 說明時間、單位、渲染和音效。
- [車站與地標 · Stations](stations.md) 提供 12 站對照表、材質、模型、座標與 Blender 背景匯出流程。
- [資料規格與重建 · Data](data.md) 列出 API、班表和地圖檔案格式。
- [測試與除錯 · Testing](testing.md) 提供固定重播情境與故障排查。
- [發布與回復 · Deployment](deployment.md) 說明如何更新 GitHub Pages，以及如何自行架設 Node 版。
