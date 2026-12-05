# 期末習題室

在此資料夾使用 Node.js 24 以上版本。無須安裝 npm 套件。

| 動作 | 指令 |
| --- | --- |
| 開發伺服器 | `npm run dev` |
| 正式建置 | `npm run build` |
| 計算與交接測試 | `npm test` |

開發伺服器僅監聽 `127.0.0.1:4173`。也可以用 Chrome 直接開啟建置後的 `dist/index.html`。網址開啟與檔案開啟各有自己的瀏覽器進度。

作答、參數、提示和核對結果會保存在目前的瀏覽器。用題目旁的「請家教接手」複製或下載當前進度，再把 Markdown 交給 ChatGPT 語音對話。正式建置只由網站原始碼產生，原始教材與作答不會寫進產物。

`src/questions.ts` 管理題庫與教材索引，`src/control.ts` 計算極點、誤差與答案核對，`src/progress.ts` 處理進度及 Markdown，`src/views.ts` 和 `src/charts.ts` 渲染介面。
