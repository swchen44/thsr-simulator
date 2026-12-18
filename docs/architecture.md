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
2. [Ride.tsx](../src/Ride.tsx) 進入行程後才載入 3D。[alignment.ts](../src/scene/alignment.ts) 將 TWD97 TM2 座標轉入場景，X 為東距減 250000，Y 為高度，Z 為 2650000 減北距，單位皆為公尺。`Alignment.frame` 從南下線移至雙軌中心，再由 `routeLane` 選股道。
3. [world.ts](../src/scene/world.ts) 依攝影機位置載入 200 公尺區塊。軌道與月台在 [infrastructure.ts](../src/scene/infrastructure.ts) 和 [stations.ts](../src/scene/stations.ts)，地形與街景在 [landscape.ts](../src/scene/landscape.ts) 和 [streets.ts](../src/scene/streets.ts)。`World.dispose()` 清除事件、觀察器、材質、幾何和渲染資源。新增渲染目標也要在切換品質與離開場景時釋放。
4. [seating.ts](../src/seating.ts) 共用實體車號、行進方向、座位、車窗與月台門位。變更首尾車時同時檢查北上及南下的 `carIndex`、`cabinPlan` 和 `platformDoor`。
5. [audio.ts](../src/audio.ts) 由 `audioFrame` 取速度、牽引、通過列車與隧道狀態。`soundCues` 比較相鄰狀態發出一次性事件。瀏覽器以 [AudioWorklet](../public/audio/processor.js) 執行 [RailSound](../public/audio/rail.js)，不支援時使用相同合成器的主執行緒回呼。新增音效時同時測試停車、暫停與跳時。
