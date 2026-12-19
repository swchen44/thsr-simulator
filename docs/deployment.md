# 建置、發布與回復 · Deployment

[開發指南](README.md) · [測試流程](testing.md) · [線上遊玩](https://swchen44.github.io/thsr-simulator/)

This project publishes a static Vite build from the root of `gh-pages`. Source, tests and developer documentation live on `main`. Updating `main` alone leaves the published site unchanged. For the daily feeds, run the Node server described below.

| 版本 | 指令 | 產物 | 資料行為 |
| --- | --- | --- | --- |
| GitHub Pages | `npm run build:pages` | `dist-pages/` | 內建班表。可以同步台北時間，不發送後端請求 |
| 本機 Node | `npm run build` | `dist/` | 同源 `/api/` 取得班表、公告及排隊預估，失敗時保留可用班表 |

[Vite 設定](../vite.config.mjs) 使用 `base: './'`，以便網站在 `/thsr-simulator/` 子路徑載入。新增材質、音訊和地圖檔案時保留相對路徑。[main.tsx](../src/main.tsx) 把 `pages` 模式傳入模擬器。兩種建置都會更新 [THIRD-PARTY.txt](../public/THIRD-PARTY.txt)。

## 1. 建置及預覽 · Build and preview

從已測試、準備發布的 `main` 版本開始。下列指令在原始碼根目錄執行，保留第一個終端機給預覽伺服器。

```sh
git status --short --branch
git rev-parse --short HEAD
npm ci
npm test
npm run build:pages
npm run preview:pages -- --host 127.0.0.1 --port 4183 --strictPort
```

在第二個終端機執行 `npm run verify:pages`，然後用瀏覽器開啟 [本機預覽](http://127.0.0.1:4183/)，依[測試指南](testing.md)檢查地圖、搭乘、駕駛及音訊。確認 `git status --short` 沒有未提交的來源變更。記下來源提交的短雜湊值，便於日後追查線上版本。

## 2. 準備獨立工作目錄 · Prepare the publishing worktree

`scratch/pages-checkout` 是 Git 連結到 `gh-pages` 的獨立工作目錄。每份新 clone 只需建立一次。先查看 `git worktree list` 和 `git branch --list gh-pages`。

若目前只有遠端 `origin/gh-pages`，使用下列指令。

```sh
git fetch origin
git worktree add --track -b gh-pages scratch/pages-checkout origin/gh-pages
```

若已有本機 `gh-pages` 但沒有對應的工作目錄，改用 `git worktree add scratch/pages-checkout gh-pages`。若該工作目錄已在 `git worktree list` 中，直接進行下一步。

## 3. 更新線上版 · Publish

先確認工作目錄中沒有要保留的變更。**Vite 會清空指定輸出目錄的舊網站檔案**，請讓這個工作目錄專供靜態成品使用。若分支名稱有誤、拉取失敗或發現手動修改，先停下檢查。

```sh
git -C scratch/pages-checkout status --short --branch
git -C scratch/pages-checkout pull --ff-only origin gh-pages
npm run build:pages -- --outDir scratch/pages-checkout
git -C scratch/pages-checkout -c core.autocrlf=false add --all
git -C scratch/pages-checkout diff --cached --stat
```

檢查 `index.html`、`.nojekyll`、`assets/`、`audio/`、`surfaces/`、`models/` 和 `terrain/`，其中包含 `terrain/districts/` 和 `terrain/cover/` 各 12 份。舊雜湊檔名被新檔案取代屬正常現象。若沒有差異，無須發布。將下方的 `SOURCE_SHA` 換成第 1 步記錄的來源版本後提交。

```sh
git -C scratch/pages-checkout commit -m "Publish simulator from SOURCE_SHA"
git -C scratch/pages-checkout push origin gh-pages
```

本專案的 [Pages 設定](https://github.com/swchen44/thsr-simulator/settings/pages) 使用 **Deploy from a branch → gh-pages → /(root)**。首次設定自己的 fork 時，先推送該分支，再到 **Settings → Pages** 選擇發布來源。若變更網站網址，同步更新 README、文件及 [重播連結測試](../tests/sim.test.mjs)。可參考 [GitHub 的發布來源說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 4. 驗證與回復 · Verify and roll back

在 [Actions](https://github.com/swchen44/thsr-simulator/actions) 查看最新的 Pages 部署。也可使用已登入的 GitHub CLI 讀取 [Pages 狀態](https://docs.github.com/en/rest/pages/pages)。確認最新部署的提交與 `gh-pages` 相同。

```sh
git -C scratch/pages-checkout rev-parse HEAD
gh api repos/swchen44/thsr-simulator/pages
gh api repos/swchen44/thsr-simulator/pages/builds/latest
npm run verify:pages -- https://swchen44.github.io/thsr-simulator/
```

比對工具讀取第 1 步的 `dist-pages/`。等部署完成後再執行，使用建立該次網站的同一份建置。最後開啟[線上首頁](https://swchen44.github.io/thsr-simulator/)及 README 的重播連結，確認子路徑下也能載入 3D 和音效。

若最新發布有問題且前一版可用，先檢查最近兩次提交，確認要撤銷的版本就在 `HEAD`，再以新提交還原，不用改寫遠端歷史。

```sh
git -C scratch/pages-checkout pull --ff-only origin gh-pages
git -C scratch/pages-checkout log -2 --oneline
git -C scratch/pages-checkout revert --no-edit HEAD
git -C scratch/pages-checkout push origin gh-pages
```

等重新部署完成，使用已回復版本對應的來源重新建置 `dist-pages/` 後再驗證。將修正提交到 `main` 並重新執行發布流程。

## 自行執行 Node 版 · Run with daily feeds

```sh
npm ci
npm run build
npm start
```

[server/start.mjs](../server/start.mjs) 預設監聽 [127.0.0.1:4173](http://127.0.0.1:4173/)，接受環境變數 `HOST` 和 `PORT`。例如在 PowerShell 以 `$env:PORT = '4174'` 改埠，再執行 `npm start`。伺服器讀取 `dist/` 與 [server/](../server/) 內的模組，需能連線至台灣高鐵網站才可取得新資料。可開啟 [/api/schedule](http://127.0.0.1:4173/api/schedule) 檢查營運日。各端點的更新頻率及失敗行為見[資料規格](data.md)。
