# 到站廣播 · Arrival announcements

[開發指南](README.md) · [音效測試](testing.md) · [廣播稿](../src/data/announcements.json) · [播放器](../src/announcements.ts)

開啟[新竹進站](https://swchen44.github.io/thsr-simulator/?train=0803&at=06:58:10&mode=ride&view=window&quality=eco&lang=zh)，按「繼續行駛」即可聽到新竹站名和六家線轉乘提示。換成[開往台中的 1505 次](https://swchen44.github.io/thsr-simulator/?train=1505&at=08:40:10&mode=drive&view=cab&quality=eco&lang=zh)，台中會使用終點站提醒。設定內可以在暫停時試聽。按「開音效試聽」會一併打開主音量。

The game ships with the [rendered MP3 files](../public/audio/pa/). The usual npm workflow needs no speech model, API key or GPU for audio. Preview a call in **Settings → Announcements**. The choice of Mandarin, English, both or off is saved in `thsr.announcements` and is independent of the interface language.

## 選站與時間

- [Simulator](../src/sim.ts) 提供 `current`。播報目標取自 `current.next.i`，直達車通過的車站不會觸發。若目標等於 `service.to`，則播 `terminal`。其餘各站使用廣播稿中的 `transfer`。站名與下一句分開，台北和板橋共用一段轉乘提示。
- 搭乘模式採表定抵達時間減目前時間。駕駛模式用剩餘距離和車速估算，加上以每秒平方 0.7 公尺減速所需的額外時間，最多採用等減速度煞停的時間。這個估算只影響播報，列車制動仍由駕駛系統控制。
- 一般速度在預計抵達前約 110 秒開始。10 倍速會提前留出 18 秒實際播放時間，30 和 60 倍速以 7 秒為目標。最早在站間預定行車時間經過四成後報站。音訊維持原速，時間不足時先省略第二句，再縮為第一種語言的站名。連一句都播不完時略過該次廣播。
- 同一段行程只播一次。車次、日期、下一停靠站、抵達時間和 `journeyRevision` 共同識別行程。換視角或接手駕駛會保留進度，跳時重播則可重聽。地圖與站外導覽不會自動播報。

## 播放與中斷

1. [audio.ts](../src/audio.ts) 在使用者操作後啟動音訊。[announcements.ts](../src/announcements.ts) 訂閱模擬器事件，只預載下一停靠站所選語言的語音和提示音。檔案路徑相對於 `document.baseURI`，以支援 GitHub Pages 子目錄。
2. Web Audio 以同一時鐘排程各句。暫停時保留時間偏移，繼續時只排入未播完的部分。瀏覽器沒有 Web Audio 時改用原生媒體元素播放廣播。若語音檔無法讀取，仍會顯示該句字幕。車輛合成音效需要 Web Audio。
3. [rail.js](../public/audio/rail.js) 在播報期間將行車背景音的振幅平滑降至 28%，保留鳴笛及車門音效。主音量同時控制列車和語音。字幕跟隨廣播語言，隱藏操作介面時也隱藏字幕。
4. 靜音、換車、進入站外、隱藏分頁或轉直向會停止播放。載入請求會取消，解碼完成時再次確認請求是否仍有效。關閉設定會結束試聽，試聽不會消耗下一次自動報站。

## 修改語音

1. 同步修改 [announcements.json](../src/data/announcements.json) 的中英文字幕和 [announcements.py](../tools/announcements.py) 的讀音。檔名取自鍵名及語言，例如 `hsinchu-zh.mp3`。站名鍵為 [track.json](../src/data/track.json) 的英文站名小寫。
2. `NAMES` 保留每個站名的讀音，`PHRASES` 放轉乘及終點句。中文採 Kokoro v1.1 的注音、韻母代碼和聲調數字，英文句子內的台灣地名也可使用中文讀音。程式會檢查鍵名，仍需回聽確認字音和字幕一致。
3. 產生語音需要 Python 3.12、[uv](https://github.com/astral-sh/uv) 及含 `libmp3lame` 的 FFmpeg。以下 PowerShell 指令在專案根目錄執行，把約 340 MB 的[模型及聲音檔](https://huggingface.co/onnx-community/Kokoro-82M-v1.1-zh-ONNX/tree/6cc0f0d2ebe369a68b0df87c2b65c1af8c0ac3e3) 留在 Git 忽略的目錄。下載一次即可。

```powershell
$model = 'scratch/kokoro'
$revision = '6cc0f0d2ebe369a68b0df87c2b65c1af8c0ac3e3'
$base = "https://huggingface.co/onnx-community/Kokoro-82M-v1.1-zh-ONNX/resolve/$revision"
$files = 'tokenizer.json', 'onnx/model.onnx', 'voices/zf_008.bin', 'voices/zf_036.bin', 'voices/af_sol.bin'
foreach ($file in $files) {
  curl.exe --create-dirs --fail --location --retry 3 --output "$model/$file" "$base/$file"
  if ($LASTEXITCODE) { throw "Download failed for $file" }
}
uv run --python 3.12 tools/announcements.py $model --only hsinchu liujia --out scratch/preview
```

先回聽 `scratch/preview` 的四個片段，確認後將需要更新的檔案複製到 `public/audio/pa/`。省略 `--out` 會直接寫入正式目錄。省略 `--only` 會重製三音提示鈴及所有語音。模型重跑時可能產生些微差異，單站修改只需提交相關檔案。

語音採 [Kokoro-82M v1.1 zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) 和 ONNX Runtime 的 CPU 執行器。國語平均混合 `zf_008` 和 `zf_036`，英文採 `af_sol`。輸出是 24 kHz 單聲道、64 kbps MP3。提示音由 `bell()` 合成。遊戲使用原創廣播稿和合成聲音，無台灣高鐵實車錄音。

## 轉乘資料與驗證

轉乘提示為模擬情境選例，沒有即時班次。修訂時查閱台灣高鐵[轉乘服務總覽](https://www.thsrc.com.tw/ArticleContent/99e64de4-a5eb-4081-ad3c-c3596b4f307f)及各站交通資訊。

| 停靠站 | 參考資料 |
| --- | --- |
| 台北、板橋、桃園 | [台北站](https://www.thsrc.com.tw/ArticleContent/977abb69-413a-4ccf-a109-0272c24fd490)、[板橋站](https://www.thsrc.com.tw/ArticleContent/e6e26e66-7dc1-458f-b2f3-71ce65fdc95f)、[桃園站與機場捷運](https://www.thsrc.com.tw/ArticleContent/fbd828d8-b1da-4b06-a3bd-680cdca4d2cd) |
| 新竹、苗栗、台中 | [六家線](https://www.thsrc.com.tw/ArticleContent/a7a04c89-900b-4798-95a3-c01c455622f4)、[豐富站](https://www.thsrc.com.tw/ArticleContent/e8fc2123-2aaf-46ff-ad79-51d4002a1ef3)、[新烏日站](https://www.thsrc.com.tw/ArticleContent/3301e395-46b8-47aa-aa37-139e15708779)、[台中捷運](https://www.tmrt.com.tw/metro-life/station-information?id=6b0c61b9-4b22-4332-8483-db4a0828cedc) |
| 彰化、雲林、嘉義、台南 | [往員林](https://www.thsrc.com.tw/ArticleContent/38b8c40b-aef0-4d66-b257-da96ec51620e)、[往斗六](https://www.thsrc.com.tw/ArticleContent/5f4c7bb0-c676-4e39-8d3c-f12fc188ee5f)、[往嘉義市區](https://www.thsrc.com.tw/ArticleContent/60831846-f0e4-47f6-9b5b-46323ebdcef7)、[沙崙線](https://www.thsrc.com.tw/ArticleContent/9c5ac6ca-ec89-48f8-aab0-41b738cb1814) |

執行 `node --test tests/announcements.test.mjs tests/audio.test.mjs`，再用頁首兩個重播連結回聽。檢查國語、英文、關閉、試聽、倍率切換、暫停續播和中途跳站。發布前用 [Pages 驗證流程](deployment.md) 比對每個 MP3 檔的內容及 MIME 類型。
