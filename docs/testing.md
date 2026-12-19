# 測試與除錯 · Testing

[開發指南](README.md) · [程式架構](architecture.md) · [發布流程](deployment.md)

Run the Node tests, build both targets and open the same replay in a real browser. Unit tests exercise the simulation and data. Use the browser to check rendering, input, audio permissions and asset paths.

## 提交前 · Before a pull request

在完成 `npm ci` 的專案根目錄執行下列指令。建置時會自動執行 `npm run check`，只想查型別時可單獨執行。

```sh
npm test
npm run build
npm run build:pages
git diff --check
```

測試採用 Node 內建的 `node:test` 和 `node:assert/strict`，直接匯入 TypeScript 模組。測試資料來自儲存庫及合成回應，不依賴上游高鐵網站。新增規則時，在對應檔案加入能重現問題的案例，先單跑該檔，再跑整套測試。

```sh
node --test tests/driving.test.mjs
node --test --test-name-pattern="door" tests/driving.test.mjs
```

| 測試檔 | 驗證範圍 |
| --- | --- |
| [rail](../tests/rail.test.mjs)、[traffic](../tests/traffic.test.mjs) | 營運日、班表、各站時刻、速度、全日越行淨空與通過音效 |
| [driving](../tests/driving.test.mjs) | 車門連鎖、過站復原、緊急煞車、坡度與雙向快慢車全程駕駛 |
| [sim](../tests/sim.test.mjs) | 重播網址、模式切換、跨日、公告時效、靜態版不呼叫 API |
| [display](../tests/display.test.mjs) | 直向提示、旋轉暫停、駕駛狀態保留、畫質選擇、解析度上限、FPS 取樣及省電模式 |
| [districts](../tests/districts.test.mjs) | 站區資料、模型幾何、60 個鏡位、雙向軌道淨空、快速切站與旅程保留 |
| [geometry](../tests/geometry.test.mjs) | 苗栗同向越行、車廂遠近切換、雙向滑門位置、座椅幾何快取和繪圖量 |
| [scene-problems](../tests/scene-problems.test.mjs) | 3D 診斷、建議、離線與逾時、取消下載、異常檔案及診斷資訊遮蔽 |
| [feeds](../tests/feeds.test.mjs) | 12 站班表重組、異常資料、預估方向、快取與重試 |
| [cartography](../tests/cartography.test.mjs)、[geography](../tests/geography.test.mjs) | 車站側線、地圖圖層、隧道銜接、站台與地景檔案邊界 |
| [seating](../tests/seating.test.mjs) | 座位總數、首尾車、座位相機、月台門位與車窗 |
| [audio](../tests/audio.test.mjs)、[solar](../tests/solar.test.mjs) | 音訊訊號、提示觸發次數、日照方向與時刻 |
| [announcements](../tests/announcements.test.mjs) | 全班表報站、終點、跳站、試聽、倍速、音檔、字幕及中斷處理 |

## 可重現情境 · Browser checks

先以 `npm run dev` 開啟本機版，或在建置後執行下列指令。預覽伺服器保持運作時，在第二個終端機執行 `npm run verify:pages`。它會比對 HTTP 回應與 `dist-pages/` 的檔案內容，並檢查 HTML、CSS、JavaScript 和 MP3 的 MIME 類型。瀏覽器互動仍需另外檢查。

```sh
npm run preview:pages -- --host 127.0.0.1 --port 4183 --strictPort
```

使用 [README 的重播網址](../README.md) 進行線上驗證，或點下表開啟本機預覽。各情境都從暫停開始，先確認車次、時間和視角，再按 **P**。在網址末端加上 `&lang=en` 或 `&lang=zh` 可固定介面語言。廣播語言由設定獨立控制。

| 情境 | 操作及預期結果 |
| --- | --- |
| [新竹報站](http://127.0.0.1:4183/?train=0803&at=06:58:10&mode=ride&view=window&quality=eco&lang=zh) | 確認提示音、站名、六家線轉乘，國語後接英文。中途暫停再繼續，語音應接續播放。 |
| [台中終點](http://127.0.0.1:4183/?train=1505&at=08:40:10&mode=drive&quality=eco&lang=zh) | 試聽後關閉設定，再開始駕駛。應播出台中與終點提醒。橫向時英文字幕須避開煞車資訊。 |
| [苗栗越行](http://127.0.0.1:4183/?train=1505&at=08:23:09&mode=ride&view=exterior&light=day) | 外部視角看到 1505 停站，約 08:23:15 有同向 0205 通過。按 **C** 切至月台，兩列車分處不同股道。 |
| [0803 進站](http://127.0.0.1:4183/?train=0803&at=07:10:15&mode=drive&light=day) | 駕駛室從隧道內開始。保持輔助開啟和初始煞車段位，可加快至 10×。檢查苗栗停車成績及開門，再按 **D** 關門。上鎖後按 **W** 起步。 |
| [台中發車](http://127.0.0.1:4183/?train=0803&at=07:31:51&mode=ride&view=trackside&seat=4-8A&light=sunset) | 確認月台視角對準第 4 車，開啟聲音，關門時提示一次。07:32 發車。 |
| [0108 商務車](http://127.0.0.1:4183/?train=0108&at=08:14&mode=ride&view=cabin&seat=6-8A&light=auto) | 第 6 車 8A。按 **C** 切到座位視角，再按 **E** 選另一側座位，確認窗景方向改變。 |

### 站外與省電模式 · Station and Eco checks

1. 從[台北站前](http://127.0.0.1:4183/?station=taipei&light=day&lang=zh)切到京站，開啟 Google 地圖確認中心跟著改變。用 **←**、**→** 和下拉選單換站，接著從站前切到鳥瞰，按 **R** 重設，再切換日夜。切到[左營行人視角](http://127.0.0.1:4183/?station=zuoying&spot=4&light=day)，站名應完整顯示在樓梯上方，拖曳後鏡頭仍停在原地。
2. 開啟[苗栗客家圓樓](http://127.0.0.1:4183/?station=miaoli&spot=3&light=sunset&lang=en)，檢查圓樓、水岸與橋。模擬慢速網路，連續點選新竹、苗栗及台中，最終畫面應只有台中。阻擋一站的 JSON 再重試，確認取消阻擋後可恢復。
3. 在 0803 進站重播按大樓圖示，應開啟苗栗。切換其他站再返回，核對時間仍為 07:10:15，段位不變，直到手動繼續。等背景資料載入結束，確認靜止時不再繪製，拖曳或縮放後立即更新。
4. 在設定選擇精緻，再用[這個連結](http://127.0.0.1:4183/?train=0803&at=07:00:19&mode=ride&view=exterior&quality=eco)進入新竹。確認 `terrain/districts/hsinchu.json`、`terrain/cover/hsinchu.bin`、`models/hsinchu.glb` 均成功載入。繼續後檢查省電模式繪圖上限約 30 FPS，移除 `quality` 參數重新載入後仍為精緻。

### 撰寫重播網址 · Replay parameters

[openReplay](../src/replay.ts) 使用內建班表。從 `?train=0803` 開始，其他參數用 `&` 連接。無效車次會保留一般開場。指定有效車次後，重播會暫停等候操作。

| 參數 | 值 |
| --- | --- |
| `train` | 完整車次字串，保留前導零 |
| `at` | 台北時間 `HH:mm` 或 `HH:mm:ss`。起站發車前 60 秒起至終點抵達前有效，凌晨 03:00 前屬前一營運日 |
| `mode` | `ride` 或 `drive`，省略時留在地圖 |
| `view` | `cab`、`cabin`、`window`、`exterior`、`trackside`，用於搭乘或駕駛 |
| `seat` | 車號、連字號、排號與英文座號，例如 `6-8A`。月台視角會定位到該車的門邊 |
| `light` | `auto`、`day`、`sunset`、`night` |
| `lang` | `zh` 或 `en` |

### 畫面及網路 · UI and network

- 桌面以 1440 × 900 測試。用滑鼠和鍵盤從地圖搜尋車次，開啟時刻表、座位和設定，再縮放、切換視角和返回地圖。無觸控的桌面窄視窗保留直向操作。
- 從地圖反覆進出 3D，確認畫布沒有累積、離開後無行駛音。以開發者工具檢查 Console 和 Network。使用 Pages 時，資源應載自專案子路徑，不應請求 `/api/`。
- 本機版另查[三個端點](data.md)。中斷外部網路或模擬 503 時，內建車次應可繼續行駛。恢復連線後，確認同步時鐘才會將回放切換到可用的當日班表。

### 橫向觸控測試 · Landscape on phones and tablets

可比對 [852 × 393 手機駕駛畫面](../screenshots/phone-landscape.jpg)和 [1180 × 760 平板地圖](../screenshots/tablet-landscape.jpg)。兩者都選擇 0803 次，手機使用日間光照，在 07:10:23 行駛中截圖，平板在 07:20:00 暫停於地圖。

1. 啟用觸控模擬。使用 667 × 301、852 × 337、956 × 440、1024 × 676 和 1180 × 720 等橫向 CSS 視窗，並測試實機 Safari 工具列展開與收合。確認[安全區域](https://webkit.org/blog/7929/designing-websites-for-iphone-x/)內能點選主要控制項，兩側缺口與底部手勢區不會遮住按鈕。觸控區大小參考 [Apple 遊戲介面指南](https://developer.apple.com/videos/play/wwdc2024/10085/)。
2. 手機應可直接點頂列「時刻表」和「車站」。開關車次卡、清單、時間倍率和圖層，連點「地名」兩次，確認地圖沒有意外放大。平板較寬時，核對左右面板及中央路線。切換英文再試一次。
3. 以直向開啟 0803 駕駛重播，只應看到旋轉提示。轉橫後點「繼續行駛」，調整煞車並切換外部視角。轉直數秒再轉橫，時間、車次、段位和視角種類應保持，點「繼續行駛」才會前進。重複數次，確認只有一個旅程畫布。
4. 搭乘時切換到第 6 車 8A，再換到 8E。測試單指轉向、雙指縮放、靜音與恢復音效。即使瀏覽器無法播放聲音，提示也不應攔截操作。
5. 在實機用相同重播、視角和 1× 速度測量。行駛中開啟「設定 → 3D 畫質」，等取樣穩定後記錄機型、系統版本、實際畫質、FPS 及是否發熱。以「效能優先」重試。桌面瀏覽器模擬可檢查尺寸和操作，無法代表行動 GPU 的實際效能。
6. 使用 [README 的重播連結](../README.md) 檢查畫質。從苗栗交會的車外視角觀察車身、門窗和車頭，確認遠近切換時沒有閃爍。在商務車廂切換精緻與效能優先，確認座位和窗景正常。啟動 0803 次隧道進站重播，確認駛出洞口時山景和街道恢復。自動測試見 [display.test.mjs](../tests/display.test.mjs) 及 [geometry.test.mjs](../tests/geometry.test.mjs)。

<a id="3d-recovery"></a>

## 3D 故障排查 · Recovering a 3D view

行車畫面切換成地圖時仍可操作列車。點上方的錯誤名稱或「處理方式」查看詳細原因。站外導覽的提示在畫面中央。開啟說明會暫停駕駛，處理完後按「繼續行駛」。一般重試會保留位置與畫質，重新載入整頁則會重設行程。

![模擬 WebGL 2 無法啟動時，橫向手機可複製診斷資訊、原地重試或選擇省電模式](../screenshots/3d-recovery.jpg)

| 畫面訊息 | 建議處理方式 |
| --- | --- |
| WebGL 2 無法啟動 | 桌面使用 [Chrome](https://support.google.com/meet/answer/9302964) 或 [Edge](https://learn.microsoft.com/en-us/troubleshoot/microsoft-edge/performance/edge-high-cpu-memory) 時，檢查設定中的圖形加速選項，開啟後重新啟動瀏覽器。手機可先關閉其他 3D 分頁，改用 Safari 或 Chrome 開啟連結 |
| 繪圖中斷、記憶體不足、著色器失敗 | 關閉其他 3D 分頁或暫停高負載圖形工作。按「省電模式重試」可儲存省電設定。已在省電模式時按「重試 3D」。若反覆出現，再檢查系統與驅動程式更新 |
| 連線中斷、下載失敗或逾時 | 恢復網路後重試。診斷會列出檔名。若有 HTTP 狀態碼，請一併提供 |
| 伺服器異常（如 503） | 稍候再試。同一檔案持續下載失敗時，請回報檔名及狀態碼 |
| 找不到檔案（404）、檔案異常、程式載入失敗 | 確認網路後重新載入取得最新版。更新網站後，舊分頁可能仍在[請求舊版程式檔](https://vite.dev/guide/build.html#load-error-handling)。若持續找不到相同檔案，開發者需比對部署內容和路徑 |
| 3D 程式錯誤 | 直接重試。若在相同地點再次發生，按「複製資訊」，隨重現步驟回報，不必先改畫質 |

### 瀏覽器回歸測試

1. 開啟[1563 次苗栗進站](http://127.0.0.1:4183/?train=1563&at=22:49:46&mode=drive&view=cab&quality=eco&lang=zh)，按「繼續行駛」。在內建班表 22:50:16，0295 次可從同向股道越行。確認全程保留 3D。關閉輔助、按 X 惰行重試，超過停車點後應可回到月台。
2. 只在測試分頁使用下列指令模擬 [WebGL 中斷](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event)。確認提示可展開、複製、關閉。按「重試 3D」後原位置應保留，且只剩一張 3D 畫布。

```js
const gl = document.querySelector('.journey-scene canvas').getContext('webgl2')
gl.getExtension('WEBGL_lose_context')?.loseContext()
```

3. 在開發者工具封鎖 `terrain/centre.bin`，進入行程確認有檔名和下載提示。解除封鎖再重試。改封鎖 `terrain/districts/miaoli.json`，進入苗栗站外導覽，切換到台中時應能顯示新站，不再保留苗栗錯誤。

## 常見問題 · Troubleshooting

| 症狀 | 排查方式 |
| --- | --- |
| Node 無法載入 `.ts` | 用 `node --version` 確認版本，建議 Node.js 24，切換版本後重跑 `npm ci` |
| 首頁可見，3D 或地形載入失敗 | 檢查 WebGL 2、硬體加速與 Network 裡的 `terrain/`、`surfaces/` 和動態 JS。檢查 `base: './'` 和部署目錄。無 WebGL 2 可用時仍可看地圖與儀表 |
| 車子不動 | 檢查是否暫停、段位、車門與連鎖狀態。手動停站須完整開關門。搭乘模式會等到表定發車時間 |
| 沒有音效 | 點一下頁面，確認 **M**、音量與分頁靜音設定。檢查 `audio/processor.js` 的請求和瀏覽器音訊權限 |
| 發布後內容比對失敗 | 確認建置自相同版本、正確分支與網址。等 Pages 完成部署再比對。只差文字檔時檢查 Git 換行轉換 |
| 更新班表後案例失敗 | 先查車次、停站和時刻差異，重選等效情境，保留原測試要保障的行為 |

回報問題時附上提交版本、完整重播網址、瀏覽器與螢幕尺寸、語言、操作順序及預期與實際結果。若只發生在本機版，請附班表日期及端點狀態碼。
