# 優質職缺蒐尋器

使用 Vite、React 與 Tailwind CSS 建立的繁體中文求職條件比對介面。內建 5 筆台灣職缺示範資料，支援求職條件與權重設定、自動評分、分數細節、新增／編輯／刪除、搜尋、排序與快速篩選。

## 本機開發

需要 Node.js 20.19+ 或 22.12+。在專案資料夾執行：

```bash
npm install
npm run dev
```

正式建置可執行 `npm run build`，預覽建置結果可執行 `npm run preview`。

## GitHub Pages

此專案已設定部署路徑與 GitHub Actions 工作流程。將變更推送至 `main` 後，Actions 會自動建置並發佈。

網站網址：<https://pandalordotl.github.io/codex_vibecoding_website/>

第一次發佈時，請在 GitHub 專案的 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。之後每次推送至 `main` 都會自動更新網站。
