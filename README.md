# 期貨與選擇權實務 期末簡報

兩份簡報，都是 2026 年秋季的模擬交易，沒有用到真的錢。

| 簡報 | 內容 | 頁數 |
| --- | --- | --- |
| [期貨與選擇權實務交易報告](https://anson1eechun.github.io/futures-options-slides/s/trading-report) | 我在股市大富翁手動買賣台指期和股票的紀錄、理由和檢討 | 32 |
| [AI 選股系統模擬交易報告](https://anson1eechun.github.io/futures-options-slides/s/stock-radar-report) | 自己寫的選股系統 [stock-radar](https://github.com/anson1eechun/stock-radar) 跑兩個模擬帳戶的結果，分成系統設定、AI 組、規則組 | 29 |

用左右方向鍵換頁。

## 在自己電腦上開

```sh
cd trading-slides
npm install
npm run dev
```

封面要顯示學號的話，在 `trading-slides/.env.local` 寫 `VITE_STUDENT_ID=學號`。這個檔案不會進 repo，部署時也會拿掉。

## 檔案

- `trading-slides/slides/`：兩份簡報的原始碼和圖片，用 [open-slide](https://www.npmjs.com/package/@open-slide/core) 製作
- `humanize/`：第一份的大綱和講稿，流程參考 [humanize-ppt](https://github.com/LearnPrompt/humanize-ppt)
- `humanize/stock-radar/`：第二份的大綱和講稿
- `*-講稿.txt`：兩份簡報的講稿，照頁碼排
- `humanize/plan.py`、`humanize/stock-radar/plan.py`：改完講稿後執行，會寫回簡報的備忘稿

畫圖用的 `charts.py` 需要原始行情和交易紀錄，那些資料沒有放進來。

## 重新部署

```sh
sh scripts/deploy-pages.sh
```

## 說明

新聞和行情截圖的權利屬於原網站，這裡只用來說明當時的交易理由。內容是課程作業，不是投資建議。
