# 刷題本（quiz）

- 網址：https://ijioxc.github.io/quiz/ ，由 `main` 部署。
- 原本放在資料庫 repo（ijioxc.github.io）的 `web/quiz/`，已拆成獨立 repo，歷史紀錄有保留。資料庫頂列的刷題本按鈕連到這裡。
- 改動從 `origin/main` 開分支再發 PR。

入口和版面都已完成，新增科目時不用重做，也不用重讀整個網站。

```
資料庫頂列的 .quizbtn（ijioxc.github.io 的 index.html）
  → index.html：依 exams.json 按學期、考試、科目列出所有入口，顯示題數和進度
  → play.html?exam=<id>：刷題／錯題本／觀念總覽三個分頁，由 engine.js 繪製
```

## 新增科目

照這三步，首頁卡片會自動出現：

1. 新增 `exams/<id>.js`
2. 在 `exams.json` 最前面加一筆，填 `semester`（如 `115-2`）、`exam`（`midterm`／`final`）和 `total`；獨立頁面用 `url` 代替 `id`
3. 執行 `node build-catalog.mjs` 更新 `catalog.js`（從電腦直接開檔案時用的科目列表備份）

- 題庫格式和聽力、附圖、計算大題的寫法，看 `README.md`，只讀這份就夠。
- 不要整份讀 `exams/*.js`（最大 125 KB）。要參考時只讀開頭幾十行。
- 新增科目不要改 `index.html`、`play.html`、`engine.js`、`quiz.css`。
- 科目 id 定了就不要改。進度存在瀏覽器的 `quiz:<id>`，改了會歸零。

## 版面

- 維持現有樣式：方格底、題卡一次一題、藍色重點色。方格只是 `quiz.css` 裡的 CSS 背景，沒有圖檔，保留。
- 不要新增裝飾。要改樣式時才讀 `quiz.css`。

## 期末複習階梯（加密）

- `final/ladder/` 只給本人用，內容加密在 `content.js`，輸入密碼才會解開。repo 是公開的，明文、題目截圖和密碼都不要 commit，也不要寫進 PR 或 commit 訊息。
- 更新內容：`LADDER_PASSWORD='…' node final/ladder/encrypt.mjs <repo 外的明文資料夾>`，不要手改 `content.js`。
- 換密碼加 `--new-salt`。舊 commit 仍可用舊密碼解開。
