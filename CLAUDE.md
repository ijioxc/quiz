# 刷題本（quiz）

- 網址：https://ijioxc.github.io/quiz/ ，由 `main` 部署。
- 原本放在資料庫 repo（ijioxc.github.io）的 `web/quiz/`，已拆成獨立 repo，歷史紀錄有保留。資料庫頂列的刷題本按鈕連到這裡。
- 改動從 `origin/main` 開分支再發 PR。

入口和版面都已完成，新增科目時不用重做，也不用重讀整個網站。

```
資料庫頂列的 .quizbtn（ijioxc.github.io 的 index.html）
  → index.html（portal.js、portal.css）：大一到大四的時間線，最新的考試是橘色
  → index.html#115-1-final：考試頁。各科主要入口、知識點連結圖（knowledge.js）、其他練習
  → play.html?exam=<id>：刷題／錯題本／觀念總覽三個分頁，由 engine.js 繪製
```

## 新增科目

照這三步，時間線和考試頁會自動出現：

1. 新增 `exams/<id>.js`
2. 在 `exams.json` 最前面加一筆，填 `semester`（如 `115-2`）、`exam`（`midterm`／`final`）和 `total`；獨立頁面用 `url` 代替 `id`。主要入口分成好幾章時，加 `chapters`（`label`、`url`），考試頁會列出每一章的按鈕
3. 執行 `node build-catalog.mjs` 更新 `catalog.js`（從電腦直接開檔案時用的科目列表備份）

- 題庫格式和聽力、附圖、計算大題的寫法，看 `README.md`，只讀這份就夠。
- 不要整份讀 `exams/*.js`（最大 125 KB）。要參考時只讀開頭幾十行。
- 新增科目不要改 `index.html`、`portal.js`、`play.html`、`engine.js`、`quiz.css`。
- 科目 id 定了就不要改。進度存在瀏覽器的 `quiz:<id>`，改了會歸零。

## 版面

- 首頁和考試頁：平面、冷色底，橘色只給「現在該看的地方」（最新的考試、下一個知識點），一個畫面不要出現第二種暖色用途。
- 題庫頁（`quiz.css`）和舊期末頁面（`final/theme.css`）用同一套顏色與字型，題卡一次一題。要改顏色時，`portal.css`、`quiz.css`、`final/theme.css` 一起改。
- 不要新增裝飾。要改樣式時才讀 `quiz.css`。

## 期末複習階梯

- 這是自動控制和應用電子學的主要學習頁，在 `exams.json` 裡要排在該科第一筆。新增題目時，把題號補進 `knowledge.js` 對應知識點的 `q`。
- `final/index.html` 不帶 `#` 時會轉到考試頁，帶 `#` 的舊題目網址照常打開。

- `final/ladder/` 為公開靜態頁（`index.html`、`style.css`、`app.js`），已移除密碼保護，直接開啟即可瀏覽。
