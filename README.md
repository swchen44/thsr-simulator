# 台灣高鐵模擬器 · Taiwan High Speed Rail Simulator

**[▶ 立即遊玩 · Play online](https://swchen44.github.io/thsr-simulator/)**  ·  [開發文件 · Developer guide](docs/README.md)  ·  [資料來源與授權 · Sources and credits](DATA.md)

在瀏覽器裡跟著 700T 從南港到左營。從地圖或時刻表選一班車，選座看窗外風景，或接手駕駛並挑戰準點停車。介面支援繁體中文和英文。

Follow the Taiwan High Speed Rail across all 12 stations in both directions. Watch the network, pick a scheduled service, choose a passenger seat or take the controls of a 12-car 700T.

在 [GitHub Pages](https://swchen44.github.io/thsr-simulator/) 即開即玩，免安裝。線上版使用 **2026-12-18 的 190 班內建時刻表**。「現在」只同步台北時間。若要讀取當日班表與官方營運狀況，請執行[本機版](docs/README.md)。

The browser edition uses a saved service day. **Now** syncs the Taipei clock while keeping that timetable. The local Node server can also read the operator’s daily schedule, service notices and queue forecasts. All train positions are estimates.

![0803 次列車在苗栗與台中之間 · Timetable replay showing 0803 between Miaoli and Taichung](screenshots/network.jpg)

## 站外 3D · Explore all 12 stations

從地圖按 **站外 3D**，或在車上點選大樓圖示，看看最近的車站。每站有站前、鳥瞰、兩個地標和行人視角，共 60 個視角。試試[從台北站前廣場仰望站房](https://swchen44.github.io/thsr-simulator/?station=taipei&spot=4&light=day&lang=zh)，或看看[新竹站旁的六家車站](https://swchen44.github.io/thsr-simulator/?station=hsinchu&spot=2&lang=zh)。按 **Google 地圖** 另開當地衛星圖比對。回到車上時，點「繼續行駛」接續原來的行程。

Open **Station 3D** from the map or tap the building icon on the train. Drag to orbit, pinch or scroll to zoom, and use **←** and **→** to change stations. Choose the person icon to look around from street level. The sun button cycles through day, sunset and night. **R** resets the view and **F** hides the controls. Press **Esc** to return, then **Resume** to continue your trip.

| [台北車站 · Taipei Main Station](https://swchen44.github.io/thsr-simulator/?station=taipei&light=day) | [高鐵新竹站 · Hsinchu](https://swchen44.github.io/thsr-simulator/?station=hsinchu&light=night) |
| --- | --- |
| ![紅瓦屋頂和站前廣場 · Taipei station plaza](screenshots/taipei.jpg) | ![新竹站玻璃帷幕夜景 · Hsinchu at night](screenshots/hsinchu.jpg) |
| [苗栗客家圓樓 · Miaoli Hakka Round House](https://swchen44.github.io/thsr-simulator/?station=miaoli&spot=3&light=day) | [嘉義五分車 · Chiayi sugar railway](https://swchen44.github.io/thsr-simulator/?station=chiayi&spot=2&light=sunset) |
| ![客家圓樓與水岸 · View of the round house and waterfront](screenshots/hakka.jpg) | ![黃昏的五分車月台 · Sugar railway at sunset](screenshots/sugar.jpg) |

街廓依地圖重建，立面、樓高、植栽與燈光含估算。轉乘車站可從站外觀看。更多細節見[各站地標、參考來源與 Blender 建模流程](docs/stations.md)。

The buildings are approximate reconstructions. Connecting railways appear as scenery. Google Maps opens separately. The simulator includes no Google imagery or 3D data.

## iPhone 與 iPad · Mobile play

**請橫向遊玩。** 建議使用更新版 Safari，先選「自動」畫質。點選車次後選「搭乘」或「駕駛」。單指拖曳移動視角，雙指縮放。搭乘時點車廂座號換位，駕駛時點中間的段位切回惰行。行駛中轉直會暫停，轉回橫向後點「繼續行駛」。

在 3D 場景中行駛時，開啟 **設定 → 3D 畫質** 可查看目前的畫質和每秒繪圖幀數（FPS）。卡頓或機身發熱時可選「效能優先」。3D 需要 WebGL 2，無法載入時仍可使用地圖和儀表。

**Play in landscape on phones and tablets.** Drag to look around, pinch to zoom and tap the seat number to move. Rotating to portrait pauses your trip. Rotate back and tap **Resume**. In a moving 3D scene, **Settings → 3D quality** shows the active preset and FPS. Try **Performance** if needed.

同時跑 ComfyUI 或想減少耗電時，可選「省電 · 30 FPS」。[以省電模式開啟新竹站](https://swchen44.github.io/thsr-simulator/?station=hsinchu&quality=eco&lang=zh) 只會影響這次遊玩。**Eco** limits 3D drawing to 30 FPS and uses reduced detail. WebGL can still use the GPU. Append `&quality=eco` to a replay or station link to try it without changing your saved preference.

**3D 中斷時**，點畫面上方的錯誤名稱或「處理方式」查看原因與建議。開啟說明會暫停駕駛。「重試 3D」保留行程，「省電模式重試」也會儲存省電設定。重新載入整頁會重設行程。詳見[故障排查與重現步驟](docs/testing.md#3d-recovery)。

**If 3D stops**, tap the error or **Troubleshoot**. **Retry 3D** keeps your trip. **Retry in Eco** also saves Eco as your quality setting. Reloading the page resets the trip. Use **Copy details** to share diagnostics if the problem persists.

<details>
<summary>橫向畫面預覽 · Landscape previews</summary>

以下截圖使用 GitHub Pages 版本和瀏覽器模擬的觸控視窗。實際幀率會隨裝置和場景而變化。

These screenshots show the GitHub Pages build in emulated touch viewports. Performance varies by device and scene.

**手機駕駛 · Phone controls · 852 × 393**

![0803 次駛出隧道，畫面下方為速度表和駕駛控制 · Phone driving layout](screenshots/phone-landscape.jpg)

**平板路網 · Tablet map · 1180 × 760**

![列車清單和車次資訊分列路網兩側 · Tablet map with the train list and selected service](screenshots/tablet-landscape.jpg)

</details>

## 選一段旅程 · Try a replay

點選以下連結後按 **P** 或「繼續行駛」開始，按 **M** 切換音效。在末班車開走後也能遊玩。

Open a link and press **P** or tap **Resume**. Press **M** or tap the speaker to toggle sound. Replays work outside service hours.

| 重播 · Replay | 試試看 · What to try |
| --- | --- |
| [新竹到站廣播 · Hsinchu announcement](https://swchen44.github.io/thsr-simulator/?train=0803&at=06:58:10&mode=ride&view=window&quality=eco&lang=zh) | 開啟聲音，聽國語和英文報站及六家線轉乘提示。 Listen for the chime, the station name and the transfer to the Liujia Line. |
| [台中終點站 · Final stop at Taichung](https://swchen44.github.io/thsr-simulator/?train=1505&at=08:40:10&mode=drive&view=cab&quality=eco&lang=zh) | 駕駛 1505 次，聽終點站提醒。 Drive a service that terminates at Taichung. |
| [苗栗交會 · Miaoli pass](https://swchen44.github.io/thsr-simulator/?train=1505&at=08:23:09&mode=ride&view=exterior&light=day) | 看 0205 次超越 1505 次，按 **C** 切到月台。 Watch 0205 overtake 1505. Press **C** to watch from the platform. |
| [隧道進站 · Tunnel approach](https://swchen44.github.io/thsr-simulator/?train=0803&at=07:10:15&mode=drive&light=day) | 接手 0803 次，準備停靠苗栗。 Take over at speed. With Assist on, keep the current brake setting for the approach. |
| [台中月台 · Taichung platform](https://swchen44.github.io/thsr-simulator/?train=0803&at=07:31:51&mode=ride&view=trackside&seat=4-8A&light=sunset) | 在第 4 車旁聽關門提示音。 Listen to the door chime and watch the train depart beside car 4. |
| [商務車廂 · Business class](https://swchen44.github.io/thsr-simulator/?train=0108&at=08:14&mode=ride&view=cabin&seat=6-8A&light=auto) | 按 **C** 從 8A 看窗外，或按 **E** 選座。 Press **C** to look out from seat 8A, or **E** to move. |

| 月台與列車 · Platforms and trains | 車內視角 · On board |
| --- | --- |
| ![0205 overtaking 1505](screenshots/miaoli.jpg) | ![0803 approaching Miaoli through a tunnel](screenshots/driver.jpg) |
| ![台中站第四車 · Car 4 at Taichung](screenshots/platform.jpg) | ![商務車廂 · Car 6 aboard 0108](screenshots/interior.jpg) |

## 第一次搭車 · First trip

1. Open **時刻表 / Timetable**. In the saved schedule, try **0803** from Nangang at 06:15 for all 12 stops, or **0108** from Zuoying at 07:55 for a northbound express. Selecting a train outside its run starts a replay just before departure.
2. Choose **搭乘 / Ride** to follow the schedule. Press **E** for the seating plan. Try car 6, seat 8A for a business-class window view. Drag to look around, use the wheel to zoom and press **C** for other cameras. The trackside camera waits on the platform near a station.
3. Choose **駕駛 / Drive** to take over. At a stop, press **D**, wait for the doors to lock and tap **W** to apply power. Use **X** to coast and **S** to brake. The controls also work by touch. A train already in motion starts from its current simulated speed.
4. Use **進站 / Approach** to practice braking for the next stop. **輔助 / Assist** brakes and opens the doors automatically. With it off, stop within 8 m of the marker at intermediate stops. Press **D** to open the doors fully, then **D** again to close them. A negative distance means the marker is behind you. Arrivals within 30 seconds count as on time.
5. Click the train number to inspect or jump to a stop. Use the map clock to pick a time or return to **現在 / Now** or **即時 / Live**. Pausing, seeking, changing speed or driving starts a simulation on your own clock.

從「時刻表」選擇 0803 次南下各站停車，或 0108 次北上直達車。「搭乘」會自動行駛，按 **E** 可選車廂與座位。「駕駛」模式停站時先按 **D** 關門，等上鎖後再按 **W** 加速。按「進站」可直接練習下一站的進站煞車。開啟輔助會自動煞停並開門。關閉輔助後，請在中途停靠站的標記前後 8 公尺內停車，按 **D** 開門，等車門完全開啟後再按 **D** 關門。抵達時間相差 30 秒內即為準點。點選車次可跳至指定停靠站。

### 操作 · Controls

**到站廣播** 在搭乘及駕駛時依班表播報下一個停靠站。到「設定 → 到站廣播」可試聽、選擇國語、英文或雙語，也可只關閉廣播。快轉時會優先播站名。遊戲使用自製提示音與合成語音。

**Arrival announcements** follow scheduled stops in Ride and Drive. Open **Settings → Announcements** to preview the next stop, choose Mandarin, English or both, or disable speech independently. Fast forward may shorten the call. See the [audio guide](docs/announcements.md) for scripts and voice credits.

| Key | 繁體中文 | English |
| --- | --- | --- |
| `/` · `?` | 搜尋車次 · 操作說明 | Search on the map · How to play |
| `W` / `↑` · `S` / `↓` | 增加動力 · 減少動力或煞車 | Step up · Step down through B7–B1, N, P1–P5 |
| `X` · `Space` | 惰行 · 緊急煞車 | Coast · Emergency brake in Drive |
| `D` · `H` | 開關車門 · 鳴笛 | Toggle doors · Horn |
| `C` · `R` | 切換視角 · 重設視角 | Cycle cab, carriage, seat, exterior, trackside · Reset view |
| `E` | 搭乘時選座 | Choose a seat in Ride |
| `P` · `M` | 暫停或繼續 · 切換音效 | Pause or resume · Toggle sound |
| `G` · `F` | 路線小地圖 · 顯示或隱藏介面 | Route map · Toggle HUD |
| `Esc` | 關閉視窗或返回地圖 | Close dialog, restore HUD or return to map |

## 即時資料與限制 · Data and accuracy

**即時模式以台北時間同步，列車位置為依時刻表推算的模擬值。** 伺服器讀取台灣高鐵的當日班表、全線營運狀況與各站自由座排隊預估，沒有逐列 GPS 或誤點資訊。請以官方公告為準。軌道高度、月台、建築、700T 內外觀和駕駛特性為近似重建，音效由程式合成。本作品為獨立模擬器。

**Live uses Taipei time and timetable-based positions.** The local server retrieves THSRC's [daily station timetables](https://www.thsrc.com.tw/ArticleContent/9b2cc108-9a1a-49ca-9efb-947c622f0ed6?station=taipei), [network status](https://www.thsrc.com.tw/ArticleContent/3ec1c04f-d3de-45b1-becc-cba412d55123) and [hourly queue forecasts](https://www.thsrc.com.tw/JSON/StationCrowdForecast.json). These sources provide no individual train GPS or delay measurements. Positions, speeds, platform assignments and passing times are estimates. Service notices do not change the simulated movement. Use THSRC for travel decisions.

- Select **營運與資料 / Traffic & data** to check the timetable date and status freshness. Outside service hours the simulator opens a 09:42 replay. The bundled snapshot has 190 services on **2026-12-18**. The operating day rolls over at 03:00 Taipei time.
- The map uses both mapped running tracks, station loops and local features. The full route is about 350.1 km including track beyond the terminal stops. The simulated trip covers about 348.5 km between stop markers. At 1×, one simulated second takes one real second under normal rendering conditions.
- The 3D railway follows a smoothed track alignment with reconstructed levels, turnouts, platforms and tunnels. Terrain, mapped roads and building plots guide scenery generation. Individual structures, textures, cab controls and the train are artistic approximations. There is no surveyed digital twin, operational dispatching or certified train protection system.
- In **依照時間 / Match clock**, sunlight and shadows follow the date, location and Taipei time. The weather and sky textures are illustrative. You can also choose a fixed day, golden hour or night scene.
- Doors, motor tones, wheel noise, brake squeal, wind, tunnel reflections and passing trains use real-time Web Audio synthesis. Audio starts with a user gesture. Check **M** and the settings volume if silent.

## 本機執行 · Run locally

使用 Node.js 24 和 npm。在專案根目錄安裝相依套件、建置，再啟動本機伺服器。一般開發不需 Python 或 API 金鑰。

With Node.js 24 and npm installed, run the following from a terminal.

```sh
git clone https://github.com/swchen44/thsr-simulator.git
cd thsr-simulator
npm ci
npm run build
npm start
```

開啟 [本機模擬器](http://127.0.0.1:4173/)。若要修改程式，可改用 `npm run dev`，依終端機顯示的網址開啟。按 **Ctrl+C** 停止。

Open the [local simulator](http://127.0.0.1:4173/). For editing, use `npm run dev` after `npm ci` and follow the URL in the terminal. Use a browser with WebGL 2 and hardware acceleration for 3D. A map and driving HUD remain available if 3D fails.

## 參與開發 · Development

- [開發環境與常見修改 · Setup and first changes](docs/README.md)
- [程式架構、模擬時鐘與座標 · Architecture and simulation](docs/architecture.md)
- [12 站與地標、Blender 建模 · Stations and landmarks](docs/stations.md)
- [資料格式、API 與更新 · Data contracts and rebuilds](docs/data.md)
- [測試與除錯 · Testing and troubleshooting](docs/testing.md)
- [建置、發布與回復版本 · GitHub Pages deployment](docs/deployment.md)
- [資料來源與模型限制 · Sources and limitations](DATA.md) · [第三方授權 · Third-party notices](public/THIRD-PARTY.txt)

本專案為獨立作品，與台灣高鐵公司無隸屬關係。 This simulator is independent of Taiwan High Speed Rail Corporation.
