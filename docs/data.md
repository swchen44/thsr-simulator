# 資料規格與更新 · Data contracts

[開發指南](README.md) · [架構與單位](architecture.md) · [原始來源、精度和授權](../DATA.md)

The website on GitHub Pages uses the checked-in schedule and map assets. Only a Node-backed build queries THSRC. The same schedule schema is used for downloaded and saved data. There is no dependency on a hosted proxy or user API key.

## 本機 API · Local endpoints

先用 `npm run dev` 或建置後用 `npm start`。以後者為例，可在瀏覽器開啟下列網址。只有 `GET` 會交給 [server/api.mjs](../server/api.mjs)。回應為 JSON，時間戳皆為 Unix 毫秒。

| 路徑 | 成功回應 | 伺服器快取 | 瀏覽器重讀 |
| --- | --- | --- | --- |
| [/api/schedule](http://127.0.0.1:4173/api/schedule) | `date`、`services`，格式見下方 | 15 分鐘 | 5 分鐘 |
| [/api/status](http://127.0.0.1:4173/api/status) | `normal` 布林值、`summary` 公告文字、`checkedAt` 查詢時間 | 60 秒 | 60 秒 |
| [/api/crowds](http://127.0.0.1:4173/api/crowds) | `at` 來源更新時間、`hours` 小時對應的排隊等級陣列 | 5 分鐘 | 5 分鐘 |

[feeds.mjs](../server/feeds.mjs) 固定上游網址與站碼，每次請求逾時 15 秒。相同端點的並行請求共用一次讀取。驗證失敗或上游無資料時，該端點回傳 HTTP 503 與 `{"error":"THSRC unavailable"}`，伺服器暫停重試 30 秒。清晨可能收到空的排隊預估，其他端點仍可用。

- 班表只在日期符合目前營運日且可解析時採用。無可用回應時保留既有班表。重播或駕駛途中換日，按「現在」或「即時」才套用新的班表。
- 營運公告超過 3 分鐘即不顯示為最新狀態。公告本身不會改變列車速度、位置或開行班次。
- `hours[8]` 代表台北時間 08 時，每站依序存北上、南下兩個值。索引為 `2 × 站號 + 方向碼`，北上 0、南下 1。這裡的方向碼與 `Service.dir` 不同。0 表示無預估，1 至 5 代表由低至高。只有跟隨台北時間且更新時間差小於兩小時的資料才會顯示。

## 班表 · Schedule

[src/data/schedule.json](../src/data/schedule.json) 的資料結構如下。例子只保留 0803 次前三站以說明格式。

```json
{
  "date": "2026-12-18",
  "services": [
    { "id": "0803", "stops": [[0, 375, 375], [1, 383, 386], [2, 393, 394]] }
  ]
}
```

`stops` 每筆依序是站號、到站分鐘、離站分鐘。0 是南港，11 是左營。範例中的 `[1, 383, 386]` 代表台北 06:23 到、06:26 開。跨午夜的 00:15 記為 1455 分鐘。[services()](../src/rail.ts) 轉為秒數並補上里程，儲存檔請保留分鐘制及字串車次。

[assemble()](../server/timetable.mjs) 將 12 站回應依車次、序號組合，檢查日期、區間銜接、方向、到發順序與終點。要測試轉換，先用 [feeds.test.mjs](../tests/feeds.test.mjs) 的合成資料。若手邊有依 `codes` 順序排列的 12 站原始 JSON 陣列，`node tools/timetable.mjs scratch/stations.json` 也能離線重建班表。

### 更新內建班表

先確認班表檔沒有待保留的修改。下列第一個指令會**改寫內建班表**，只在準備更換範例營運日時使用。

```sh
npm run data:today
git diff --stat -- src/data/schedule.json
npm test
npm run build:pages
```

核對車次數量、日期與首末班車。重新驗證 [README](../README.md) 的重播網址，特別是苗栗越行和台中關門時間，班次或停靠時間可能因日期而異。更新文件、情境連結及相關測試後，依[發布指南](deployment.md)重新部署。平常啟動本機版可以直接取當日班表，不需改寫檔案。

## 地理資料 · Geography

一般開發直接使用已提交的成品。要重建時，建議使用新的工作目錄，避免沿用其他日期的 `scratch/` 快取。準備 Python 3.12 虛擬環境，安裝 [tools/requirements.txt](../tools/requirements.txt)，把 [Geofabrik 台灣 PBF](https://download.geofabrik.de/asia/taiwan.html) 放到 `scratch/taiwan.osm.pbf`。指令與來源版本見 [Geographic rebuild](../DATA.md#geographic-rebuild)。

| 順序與產生器 | 主要輸出與讀取方式 |
| --- | --- |
| 1. [elevation.py](../tools/elevation.py) | 下載 Terrarium 高度磚，快取於 `scratch/dem/` |
| 2. [track.py](../tools/track.py) | `track.json` 含車站、方向別路徑與速限。`levels.json` 是每 50 m 的高度，單位 cm。`centre.bin` 為小端序 Int32，每筆為東距、高度、北距，單位 cm，起始里程 -600 m。`height.bin` 是 300 m 間距的 UInt8 地形，高度還原為 `(值 / 4)²` 公尺 |
| 3. [geography.py](../tools/geography.py) | 讀取 PBF，輸出地形著色需要的陸地、水域與土地使用遮罩 |
| 4. [relief.py](../tools/relief.py) | `taiwan.webp` 地形底圖與 `use.bin` 土地使用類別，縱橫取樣間距均為 40 m |
| 5. [map_detail.py](../tools/map_detail.py) | `detail.bin` 區域向量資料、`places.json` 地名及後續工具需要的水域快取 |
| 6. [corridor.py](../tools/corridor.py) | `corridor.bin` 每 200 m 分區。前段為 Int32 區塊數及索引，後段為 Int16 特徵記錄 |
| 7. [local_map.py](../tools/local_map.py) | `local.bin` 近距離地圖及 `loops.json` 停站側線，更新 PBF 時檢查引用的 OSM way ID |
| 8. [districts.py](../tools/districts.py) | `districts/*.json` 各站的建物、街道、軌道、水域與廣場。更換 PBF 後請同步更新 `scratch/districts.jsonl` 快取 |
| 9. [district_cover.py](../tools/district_cover.py) | `cover/*.bin` 每站 256 × 256 格土地覆蓋與植被指數。下載、快取、編碼與來源見[站區地表](stations.md) |

路線 JSON 在 [src/data/](../src/data/)，網頁載入的二進位檔在 [public/terrain/](../public/terrain/)。更動格式時同步修改 [cartography.ts](../src/cartography.ts)、[alignment.ts](../src/scene/alignment.ts) 及其測試。用 `node --test tests/geography.test.mjs tests/cartography.test.mjs tests/traffic.test.mjs` 檢查兩個方向和全日交會。地圖重建會受上游版本影響，請在提交中記錄資料日期與差異。

請保留 [OpenStreetMap 署名](https://www.openstreetmap.org/copyright)、ODbL 說明和材質來源。新增第三方素材時修改 [tools/notices.mjs](../tools/notices.mjs)，建置後確認 [THIRD-PARTY.txt](../public/THIRD-PARTY.txt) 同步更新。
