# 站外導覽開發指南 · Stations and landmarks

[回開發指南](README.md) · [開啟台北車站](https://swchen44.github.io/thsr-simulator/?station=taipei&lang=zh) · [資料來源與授權](../DATA.md)

本機執行 `npm run dev`，在網址加上 `?station=miaoli&spot=3&light=sunset&lang=zh` 就能直接檢查客家圓樓。瀏覽器版已包含必要的資料檔和模型。調整視角、程式生成的站房或介面只需 Node.js。若電腦同時執行 ComfyUI，可以在網址加上 `&quality=eco`，詳見[繪圖設定](architecture.md)。

Run the dev server and append `?station=hsinchu&spot=2&light=day&lang=en` to inspect Liujia Station. Each of the 12 high-speed rail stations has five camera presets. The tour shows an exterior reconstruction. Connecting railways are scenery and have no simulated service.

## 站別與實景參考 · Reference index

`spot=0` 是站前，`spot=1` 是鳥瞰，`spot=2` 與 `spot=3` 是下表兩個景點。`spot=4` 是行人視角，從接近人眼高度的固定位置環顧四周，縮放只改變鏡頭視野。最後一欄是建築和街景的參考網頁，照片僅供對照。

切站時會沿用鳥瞰或行人視角。若原本在看特定地標，切換後會顯示下一站的站前。「Google 地圖」透過 [Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) 另開衛星圖。站前和鳥瞰以車站為中心，景點使用目標點，行人視角使用相機位置並請求街景圖層。旋轉和縮放不會改動地圖座標。部分廣場沒有合適的全景照片，玩家可以在地圖中選取附近道路查看街景。

| 編號 | 站名 · URL slug | `spot=2` | `spot=3` | 外觀參考 |
| --- | --- | --- | --- | --- |
| 0 | [南港](https://swchen44.github.io/thsr-simulator/?station=nangang&lang=zh) `nangang` | 南港雙塔 | 南興公園 | [車站與商場](https://market.ltn.com.tw/article/8505) · [南興公園](https://ppfcc.org/park/p0058/) |
| 1 | [台北](https://swchen44.github.io/thsr-simulator/?station=taipei&lang=zh) `taipei` | 新光摩天大樓 | 京站 | [臺北車站](https://www.railway.gov.tw/tra-tip-web/tip/tip005/tip511/detail/0999020200159) · [新光大樓](https://time.udn.com/udntime/story/122835/7899563) |
| 2 | [板橋](https://swchen44.github.io/thsr-simulator/?station=banqiao&lang=zh) `banqiao` | 市民廣場 | 板信雙子星 | [站前與街區](https://54aming.com/articles/75c82a) |
| 3 | [桃園](https://swchen44.github.io/thsr-simulator/?station=taoyuan&lang=zh) `taoyuan` | 機捷 A18 | [華泰名品城](https://swchen44.github.io/thsr-simulator/?station=taoyuan&spot=3&lang=zh) | [高鐵桃園站](https://commons.wikimedia.org/wiki/File:THSR-Taoyuan.JPG) · [周邊](https://travel.tycg.gov.tw/zh-tw/Travel/Attraction/479) · [第一廣場噴水池](https://www.openstreetmap.org/node/5770012141) · [園區實景](https://www.gloriaoutlets.com/chi/) |
| 4 | [新竹](https://swchen44.github.io/thsr-simulator/?station=hsinchu&lang=zh) `hsinchu` | 六家車站 | 暐順經貿大樓 | [站房曲面](https://www.krisyaoartech.com/data/catalog/file/240402_web-TC.pdf#page=18) · [暐順經貿大樓](https://www.gfc.com.tw/announcement/142) |
| 5 | [苗栗](https://swchen44.github.io/thsr-simulator/?station=miaoli&lang=zh) `miaoli` | 豐富車站 | 客家圓樓 | [高鐵苗栗站](https://tecoie.teco.com.tw/en/project/40) · [圓樓與水岸](https://romantichakka.com/attraction/articles?a=956) |
| 6 | [台中](https://swchen44.github.io/thsr-simulator/?station=taichung&lang=zh) `taichung` | 新烏日車站 | 捷運綠線 | [站房工程](https://www.continental-engineering.com/zh/projects/taiwan-high-speed-rail-contract-250/) · [台中觀光旅遊網](https://travel.taichung.gov.tw/zh-tw/attractions/intro/946) |
| 7 | [彰化](https://swchen44.github.io/thsr-simulator/?station=changhua&lang=zh) `changhua` | 花園廣場 | 馥御花園酒店 | [彰化旅遊資訊網](https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=2f5ab5e1-ec95-4059-aac7-0bcd960a1f58&id=396) · [酒店](https://www.floramos.com.tw/tw/about-us.html) |
| 8 | [雲林](https://swchen44.github.io/thsr-simulator/?station=yunlin&lang=zh) `yunlin` | 曲線廊柱 | 站前綠廊 | [建築師雜誌](https://www.twarchitect.org.tw/works/%E9%AB%98%E9%90%B5%E9%9B%B2%E6%9E%97%E7%AB%99/) · [鋼構](https://www.galtw.org.tw/product/2/8) |
| 9 | [嘉義](https://swchen44.github.io/thsr-simulator/?station=chiayi&lang=zh) `chiayi` | 五分車 | 轉乘空橋 | [台糖蒜頭糖廠](https://www.taisugar.com.tw/chinese/Attractions_detail.aspx?n=10048&p=77&s=89) · [站前](https://estate.ltn.com.tw/article/14425) |
| 10 | [台南](https://swchen44.github.io/thsr-simulator/?station=tainan&lang=zh) `tainan` | 沙崙車站 | 三井購物中心 | [沙崙車站](https://watakawa.hatenablog.com/entry/2025/05/30/190000) · [商場](https://www.nownews.com/news/5685833) |
| 11 | [左營](https://swchen44.github.io/thsr-simulator/?station=zuoying&lang=zh) `zuoying` | 新左營車站 | 彩虹市集 | [高鐵站房](https://zh.wikivoyage.org/zh-mo/File:HSR_Zuoying_Station.JPG) · [台鐵與周邊](https://www.eng.ceci.com.tw/kaohsiung-railway) |

### 模擬精度 · Accuracy

- 以台灣高鐵線形、OpenStreetMap 道路及建物輪廓定位。車站、地標輪廓、材質、招牌、柱距和高度依公開外觀及可取得的標記重建。缺少樓層資料時依用途與面積估算。植栽、旅客和靜態車輛以程式配置。
- 南港至桃園的高鐵月台位於地下，地面建築透過站外導覽檢視。新竹至左營接近車站時載入同一組站區物件。駕駛或搭乘時進入導覽會暫停旅程，回車上後手動繼續。
- 覆蓋分類、植被指數、地圖和參考照片的時間不同。未收錄的小巷、施工進度、店家、臨時動線與現況可能有差異。跨線橋淨高、鐵路位置及建築退縮均有視覺與行車淨空調整。一般建物的立面由程式生成。
- The map button opens an external satellite view. No Google imagery, tiles, street photos or 3D meshes are bundled. The station scene is approximate and unsuitable for navigation or construction measurements.

## 修改流程 · Editing a station

[![左營站行人視角，站名在樓梯平台上方 · Zuoying from street level](../screenshots/zuoying.jpg)](https://swchen44.github.io/thsr-simulator/?station=zuoying&spot=4&light=day&lang=zh)

1. 先開 [stationViews.ts](../src/stationViews.ts)。`eye` 是相機位置，`aim` 是目標點，兩者依序為 `[x, y, z]`。改景點位置時，連同 `aim` 一起更新。站名支援英文代號與繁體中文，時間可用 `day`、`sunset`、`night`。
2. 依上表編號尋找建築函式。北部 0–3 在 [north.ts](../src/scene/district/north.ts)，中部 4–7 在 [central.ts](../src/scene/district/central.ts)，南部 8–11 在 [south.ts](../src/scene/district/south.ts)。[details.ts](../src/scene/district/details.ts) 負責廣場、候車棚、空橋、植栽、燈光及行人。桃園的[第一廣場](../src/scene/district/outlets.ts) 以噴水池為原點，從 A18 連通階梯向外看。店面以商品類別示意。
3. [Site 與 Block](../src/scene/district/kit.ts) 以公尺為單位。`site.frame(x,z,角度)` 的正面朝局部 +Z，正角使正面向 +X 轉。`box` 的 Y 是中心，`block` 的 Y 是底面。每站共用 1024 × 1024 的招牌材質圖集，最多 16 種文字組合。公用材質和幾何批次在 [kit.ts](../src/scene/kit.ts)。
4. 站別原點位於月台中心下方或上方的廣場基準面。面向里程增加方向，+X 在右，+Y 朝上，+Z 指向里程減少方向。相同原點由 [Alignment.frame](../src/scene/alignment.ts) 和 [axes](../tools/districts.py) 從南下軌中心右移 2.25 公尺算出。Blender 內部座標為 `(x, -z, y)`，匯出時轉成 Y 向上。
5. 若手工建築替換了一般建物，在 [districts.py](../tools/districts.py) 的 `custom` 加入對應 OSM way ID，更新區域資料，避免兩個模型重疊。新增 GLB 時同步更新 [models](../src/scene/district/index.ts) 與四個資產的產生流程。
6. 從站前、鳥瞰、兩個景點與行人視角各檢查一次。尤其留意斜柱遮住站名、站外車道穿過月台、植栽伸進水面、兩個地板重疊閃爍，以及鏡頭位於停車場內。

```ts
// Add a temporary 12 m wide entrance on the positive-X side of a site.
const entrance = site.frame(65, -24, 90)
entrance.block(0, 0, 0, 12, 8, 6, 0xb3ced4, site.glass)
entrance.doors(0, 3.1, 3)
entrance.sign(0, 5, 3.3, 7, 1.6, '轉乘入口', 'Transfers', '#314653')
```

[StationTour.tsx](../src/StationTour.tsx) 負責選站、切換光線和縮放。[Simulator.explore](../src/sim.ts) 保留原行程，將導覽狀態放在 `visit`。[World](../src/scene/world.ts) 僅在相機、尺寸、材質或光線變更時重畫靜態導覽。切站時 [District](../src/scene/district/index.ts) 取消過期請求並釋放上一站幾何、圖集、地表和外部材質。回到地圖或轉直向時卸載 3D 場景。請避免把 12 站合併為首屏就要下載的大檔。

## Blender 建模 · Rebuilding the GLBs

[landmarks.py](../tools/landmarks.py) 產生台北車站紅瓦屋頂與天窗、新竹站雙曲屋頂、苗栗客家圓樓，以及台南站屋頂和斜向天窗。執行時會覆寫指定的 [GLB](../public/models/)。加上 `--blend` 也會寫入 `scratch/blender/`。要手動雕修時，先把工作副本另存新檔，以免下次執行時被覆寫。

**不需要安裝 Blender MCP。** 如果只想查看模型，在 Blender 的「檔案 → 開啟」選取工作檔，例如 `scratch/blender/hsinchu.blend`。Layout 工作區已對準模型，預設使用實體檢視。若畫面位置跑掉，把游標移到 3D 視窗按 **Home**，即可[重新顯示所有物件](https://docs.blender.org/manual/en/5.3/editors/3dview/navigate/navigation.html#frame-all)。工作檔只包含該站的特殊造型，其他建物、招牌、道路、樹木和月台在瀏覽器組合。

在專案根目錄執行下列 PowerShell 指令。已用 Blender 5.3 驗證。其他安裝位置請替換可執行檔路徑。

```powershell
$blender = 'C:/Program Files/Blender Foundation/Blender 5.3/blender.exe'
& $blender --background --factory-startup --disable-autoexec --threads 2 --python-exit-code 1 --python tools/landmarks.py -- --blend
```

macOS 或 Linux 若已有 `blender` 在 PATH，以下範例只重建新竹。

```sh
blender --background --factory-startup --disable-autoexec --threads 2 --python-exit-code 1 --python tools/landmarks.py -- --station hsinchu --blend
```

單站參數可用 `taipei`、`hsinchu`、`miaoli` 或 `tainan`。修改造型時保留模型相對於車站原點的位置。在開發伺服器重新整理對應的 `?station=...`，檢查模型與站房的接縫。Git 保存生成程式與 GLB，下載儲存庫後可用上述指令產生自己的工作檔。

The generator uses Blender's Python API in a separate background process. It exports meshes with normals and simple materials. No Blender MCP server, open editor, Cycles render or ComfyUI workflow is required. Browser playback uses WebGL 2. Keep the generator in sync with any manual edits to make the exported models reproducible.

## 地圖與地表 · Geographic rebuild

一般開發可跳過本節。若要重建，先照 [地圖流程](data.md) 準備 Python 3.12、`scratch/taiwan.osm.pbf`、`src/data/track.json` 和 `public/terrain/centre.bin`。在專案根目錄、已啟用的虛擬環境執行。

```sh
python -m pip install -r tools/requirements.txt
python tools/districts.py
python tools/district_cover.py
```

[向量建置器](../tools/districts.py) 讀取 OSM 並建立 `scratch/districts.jsonl`。更換 PBF 或更新擷取規則時，先移走舊的 JSONL 再執行。每站的 [districts](../public/terrain/districts/) 約涵蓋 1.6 × 1.6 公里。檔名採英文小寫站名。每列是數字陣列，表頭後為 `x0,z0,x1,z1,…`，座標除以 2 即為公尺。

| 圖層 | 表頭與單位 | 類別 |
| --- | --- | --- |
| `buildings` | 用途、高度的十分之一公尺數、外觀種子 | 0 一般、1 商辦、2 廠房、3 商店、4 立體停車場、5 出入口 |
| `roads` | 全寬（絕對值乘 0.5 公尺）、抬升公尺 | 負值標記徒步街、步道與自行車道，避免生成汽車和車道線 |
| `rails` | 類別、抬升公尺 | 0 台鐵、1 捷運、2 糖鐵 |
| `areas` | 類別 | 1 綠地、2 水面、3 停車場、4 運動場、5 廣場 |

The first number in a road record is signed. A negative number identifies a pedestrian street, footway or cycleway. Use half the absolute value for the width in metres. Keep the sign when rebuilding so that the renderer omits vehicle traffic and road markings on wide paths.

[地表建置器](../tools/district_cover.py) 讀取 Impact Observatory、Microsoft 與 Esri 的 [2025 土地覆蓋分類](https://registry.opendata.aws/io-lulc/)，並擷取兩個日期的 [Copernicus Sentinel-2 L2A](https://registry.opendata.aws/sentinel-2-l2a-cogs/) 紅光與近紅外線小區塊。程式會快取 `scratch/51Q_2025.tif`、`scratch/51R_2025.tif` 和 `scratch/s2/` 下的各站資料。站名順序或位置改變時，請先移走對應的視窗快取再產生。網路需要允許 HTTP Range 讀取。

The [cover files](../public/terrain/cover/) have 256 rows of 256 bytes. X runs fastest. The first sample is at `x = -1275 m, z = -1275 m`. Spacing is 10 m. The low nibble is the nearest land-cover class. The high nibble is a 0–15 vegetation score from a weighted mean and peak of two dates of NDVI. The renderer colours surfaces and scatters vegetation. See [cover.ts](../src/scene/district/cover.ts) and [licensing](../DATA.md). Contains modified Copernicus Sentinel data 2025.

## 驗收 · Regression checks

```sh
npm run check
node --test tests/districts.test.mjs
npm test
npm run build:pages
```

[車站測試](../tests/districts.test.mjs) 讀取實際 JSON、地表和 GLB，以 Three.js 在 CPU 上檢查座標、鏡位、雙向軌道和物件釋放。每站一般建物資料低於 200,000 bytes，單一 GLB 低於 1,200,000 bytes。完整細節的單站街區含 GLB 控制在 56 個網格、230,000 個三角形以下。軌道、遠山、列車、陰影和實際繪圖呼叫另計。

Use [browser checks](testing.md) after every visual change. A ray through the camera centre cannot detect every partially hidden sign, misplaced vehicle or texture issue. Verify landscape touch controls and compare the entrance and overhead views against the reference links.
