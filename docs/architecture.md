# 程式架構與模擬規則 · Architecture

[開發指南](README.md) · [資料規格](data.md) · [測試](testing.md)

[main.tsx](../src/main.tsx) 建立一個 [Simulator](../src/sim.ts)，先解析網址，再掛載 React。要追查「這列車為什麼顯示在這裡」，從 `sim.current` 開始。搭乘與地圖模式讀取 `stateAt(service, time)`，駕駛模式改讀 `Driver.snapshot()`。兩條路徑都傳回同一種 `TrainState`。

The clock and selected service belong to one `Simulator`. Scheduled motion and manual driving produce the same state shape, so the HUD, map, 3D scene and audio all observe the same train.

```mermaid
flowchart TD
    Saved["src/data/schedule.json"] --> Rail["rail.ts · services"]
    Operator["THSRC"] --> Node["server/ · Node only"]
    Node -->|schedule| Rail
    Node -->|status and queues| Sim
    Rail --> Sim["sim.ts · clock and selected service"]
    URL["replay.ts · URL"] --> Sim
    Sim -->|map or ride| Auto["stateAt"]
    Sim -->|drive| Driver["Driver.advance"]
    Auto --> Train["TrainState"]
    Driver --> Train
    Train --> UI["React map and HUD"]
    Train --> Scene["scene/world.ts · Three.js"]
    Train --> Audio["audio.ts · Web Audio"]
    Assets["public/terrain and surfaces"] --> Scene
```

## 時間與狀態 · Time and state

- `taipei()` 用 UTC+8 計算營運日，03:00 換日。`sim.time` 是該營運日午夜起算的秒數。隔日 00:15 對應 `87300` 秒，畫面才轉成 `00:15`。請先比較完整秒數，再格式化時間。
- `live` 表示時鐘跟隨台北現在時間。`realtime` 還要求本日班表已驗證。Pages 靜態版可以選「現在」，但 `realtime` 一直為 `false`。首次載入時若內建班表沒有行駛中車次，會從 09:42 開始模擬。
- `openReplay` 在讀取當日班表之前執行，先選內建車次、時間與視角，然後暫停。`sync()` 會解除手動駕駛，回到台北時間。新的當日班表先進入 `latestDay`，避免回放或駕駛途中突然換班表。
- `requestAnimationFrame` 驅動 `tick`。每幀的真實時間差最多 0.25 秒，模擬步長為該差值乘倍率，暫停時為零。頁籤在背景時，手動行程可能落後牆上時間。跟隨台北時間時會重新取目前時間。
- `sim.frame(fn)` 接收真實秒數與模擬步長，適合動畫和音訊。React 透過 `useSyncExternalStore` 訂閱 `emit()`，一般行駛約每 200 毫秒更新一次。介面操作可以立即 `emit()`。元件卸載時呼叫訂閱傳回的清理函式。

## 觸控裝置與畫質 · Touch and rendering quality

觸控偵測和版面寬度分開處理。[sim.ts](../src/sim.ts) 以 `pointer: coarse` 或 `any-pointer: coarse` 辨識觸控操作，並監聽視窗方向。寬度不超過 980 CSS px 時使用收合式車次清單。修改門檻時同步維護 [responsive.css](../src/responsive.css) 與 [landscape.css](../src/landscape.css) 的斷點。較寬的平板橫向顯示雙側面板。

直向觸控視窗只顯示旋轉提示。轉直時取消繪圖回呼，卸載音訊及 WebGL 場景，保留同一個 `Simulator`。若正在搭乘或駕駛，會切換為暫停的模擬時間，保留車次、座位、鏡頭種類及駕駛狀態。轉回橫向會重新建立場景並等候使用者點「繼續行駛」。地圖若原先跟隨台北時間，恢復後會重新同步。這個設計不依賴瀏覽器強制鎖定螢幕方向。

[quality.ts](../src/scene/quality.ts) 依裝置能力選擇起始畫質。觸控裝置的「自動」從「平衡」開始，持續慢幀時降為「效能優先」。偵測到軟體繪圖時直接從效能優先開始。觸控平衡與效能優先的繪圖緩衝區上限分別為 120 萬、56 萬像素，另有像素密度限制。精緻模式可手動選取。HTML 介面不隨 3D 解析度縮小。

「省電」共用效能優先的細節和像素上限。`DrawBudget` 只限制 WebGL 繪圖，每秒最多約 30 幀，模擬時鐘、聲音和輸入仍依瀏覽器回呼運作。設定選單可即時切換幀率和細節。下次建立 WebGL 2 場景時會停用多重取樣並傳入 [`powerPreference: 'low-power'`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext#powerpreference) 提示，由瀏覽器決定繪圖裝置。`?quality=eco` 只覆寫當次設定。

暫停時等候分批建置的軌道與地形完成，之後停止重畫。檔案貼圖載入、站區模型抵達、切換車次或視角、調整畫質與視窗大小均可觸發更新。加入新非同步資產時要檢查 [World.draw](../src/scene/world.ts) 與 `World.tour` 兩處是否需要更新重畫條件。

觸控裝置的平衡畫質及各裝置的效能優先模式會降低重複模型的複雜度。[train.ts](../src/scene/train.ts) 依相機視野與距離切換中間車廂模型，保留兩端車頭、車窗間距及滑門位置。接近與遠離時的門檻略有不同，以免模型反覆切換。[cabin.ts](../src/scene/cabin.ts) 減少座椅圓角和窗框的曲線分段，切換至精緻模式時重新建立完整模型。調整細節時要在 [kit.ts](../src/scene/kit.ts) 的幾何快取鍵納入分段數。

列車進入隧道後，[world.ts](../src/scene/world.ts) 會略過濃霧遮蔽的遠方區塊。區塊仍在記憶體內，接近洞口時恢復繪製。修改霧的濃度時要一併核對可見距離和出入口。

畫質設定旁的 FPS 根據實際時間內完成的繪圖幀數計算，每次取樣至少 1.5 秒。切換畫質、暫停、切到背景或卸載場景後會重新取樣。模擬倍率不參與幀數換算。測量結果只反映當下的瀏覽器、硬體與場景。

## 單位與方向 · Units and direction

| 欄位 | 定義 |
| --- | --- |
| `service.id` | 保留前導零的字串，例如 `0803` |
| `service.dir` | 南下 `1`，北上 `-1`。方向決定里程增減，速度大小非負 |
| `state.m` | 以南港停車標記為 0 的公尺數，代表整列車中心，往左營增加 |
| `state.v`、`state.a` | m/s 與 m/s²。HUD 以 `v × 3.6` 顯示 km/h，`speedLimit` 已使用 km/h |
| `state.stop` | 在該車次 `service.stops` 中已抵達的最後一站索引 |
| `state.next.i` | 在全線 12 站陣列中的站號，快車會跳站。到終點時請先判斷 `ended` |
| `state.doors` | 0 為全關，1 為全開。能否加速以 `Driver.interlocked` 為準 |
| `grade(m, dir)` | 304 公尺列車兩端的平均坡度，行駛方向上坡為正。乘 1000 得千分比 |

例如 `0803` 南下時，新竹的全線索引是 4。對一班跳過板橋與桃園的車來說，新竹在停站陣列中的索引可能更小。尋找站名時請取 `stations[service.stops[state.stop].i]`。

## 列車運動 · Movement

[rail.ts](../src/rail.ts) 以相鄰停靠站為單位建立速度曲線。`profileSolver` 每段至多 80 公尺，先正向計算牽引與阻力，再反向計算可煞停速度，最後搜尋符合時刻表的巡航速度。`passingProfile` 在不改變到發時刻的前提下調整部分越行時機。站內到發清單共用 `departuresAt`，查通過站的車次時不可把它當成停靠清單。

[driving.ts](../src/driving.ts) 以最長 0.05 秒的小步長積分。`setNotch` 接受 -8 至 5，其中 -8 為緊急煞車、0 為惰行。關閉輔助後，中途站仍需在標記前後 8 公尺內停車並完成開關門。速限與終點站防護仍有效。由駕駛切回搭乘時，`timetableTimeAt` 依目前位置反查班表時間，因此時鐘可能改變。

[layout.ts](../src/layout.ts) 決定站內股道、板橋上下層及列車淨空。`nearbyTrains` 分別取最近的對向列車及可在相鄰股道越行的同向列車。偏離班表的手動行程可能與其他車次衝突，3D 場景會隱藏重疊列車。模擬器沒有接入實際號誌或行控系統。

## 地圖、3D 與音訊 · Rendering and sound

1. [Map.tsx](../src/Map.tsx) 透過 `servicePosition` 取得方向別軌跡與停靠站側線。[MapDetail.tsx](../src/MapDetail.tsx) 依縮放載入區域與近距離圖層。修改編碼時同步調整 [cartography.ts](../src/cartography.ts)。
2. [Ride.tsx](../src/Ride.tsx) 的 `Scene` 在進入行程或開啟站外導覽後載入 3D。[alignment.ts](../src/scene/alignment.ts) 將 TWD97 TM2 座標轉入場景，X 為東距減 250000，Y 為高度，Z 為 2650000 減北距，單位皆為公尺。`Alignment.frame` 從南下線移至雙軌中心，再由 `routeLane` 選股道。
3. [world.ts](../src/scene/world.ts) 依攝影機位置載入 200 公尺區塊。軌道與月台在 [infrastructure.ts](../src/scene/infrastructure.ts) 和 [stations.ts](../src/scene/stations.ts)，地形與街景在 [landscape.ts](../src/scene/landscape.ts) 和 [streets.ts](../src/scene/streets.ts)。`World.dispose()` 清除事件、觀察器、材質、幾何和渲染資源。新增渲染目標也要在切換品質與離開場景時釋放。
4. [seating.ts](../src/seating.ts) 共用實體車號、行進方向、座位、車窗與月台門位。變更首尾車時同時檢查北上及南下的 `carIndex`、`cabinPlan` 和 `platformDoor`。
5. [audio.ts](../src/audio.ts) 由 `audioFrame` 取速度、牽引、通過列車與隧道狀態。`soundCues` 比較相鄰狀態發出一次性事件。瀏覽器以 [AudioWorklet](../public/audio/processor.js) 執行 [RailSound](../public/audio/rail.js)，不支援時使用相同合成器的主執行緒回呼。新增音效時同時測試停車、暫停與跳時。
6. [StationTour.tsx](../src/StationTour.tsx) 共用 `Scene`，以 `sim.visit` 暫存站別、景點、光線和縮放。返回列車後維持暫停，讓駕駛有時間準備。新竹至左營的行車場景會在車站前後 2.4 公里內載入最近一站的 [District](../src/scene/district/index.ts)。地上建物、地下車站與 Blender 模型的銜接見[站外導覽開發指南](stations.md)。
7. [announcements.ts](../src/announcements.ts) 從 `TrainState.next` 和 `service.to` 決定報站內容。它與列車音效共用音訊時鐘，監看行程變更並向 `sim.caption` 提供字幕。語音檔預先產生，詳見[到站廣播開發指南](announcements.md)。

站外模式的 `Alignment.load(true)` 只取共用線形和高度檔，街廓與地表另按站下載。若在導覽中使用全線沿途的 `land()` 或街道索引，必須先補載 `use.bin` 和 `corridor.bin`。返回列車會建立含完整資料的場景。

### 3D 故障處理 · Scene recovery

- `World.passing` 依方向重用兩個列車物件。只有同向越行時，對向位置會是空的。細節層級與反射只遍歷當幀回傳的可見列車。回歸測試涵蓋 1563 次在苗栗遇到 0295 次的情境。
- [problems.ts](../src/scene/problems.ts) 的 `sceneFile` 保留檔名和 HTTP 狀態，讀取時限為 25 秒。切站或離開場景會取消請求。行車時可略過缺失的站外建物，站外導覽則需要該站資料。
- `Scene` 記錄啟動、載入及繪製階段。WebGL 能提供 [statusMessage](https://developer.mozilla.org/en-US/docs/Web/API/WebGLContextEvent/statusMessage) 時會保留訊息。[繪圖中斷事件](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event) 只表示連線失效，無法據此判斷是哪個應用程式造成。未知程式例外不會觸發調整 GPU 的建議。
- [SceneNotice.tsx](../src/SceneNotice.tsx) 讀取故障當下的快照。重試只重建 `Scene`，讓 `Simulator` 保留原車次與位置。只有使用者主動點選才會複製資訊，沒有自動上傳。瀏覽器不允許寫入剪貼簿時會選取文字供手動複製。
