# 這個網站的修改規則

這個 repo 是由建站平台建立並管理的網站。你（AI 助手）可以幫站主修改網站，但請遵守下面的規則；違反規則的 PR 會被平台的檢查擋下，無法合併。

## 怎麼改

- 一律開新分支、發 PR，不要直接推送到 `main`。
- PR 通過平台的檢查後才合併；合併後網站會自動重新部署。
- 一次 PR 只做一件事，並在說明裡用白話寫出改了什麼。

## 可以改

- `src/data/site.json` 裡的文字、區塊開關與圖片（平台欄位除外）；圖片只能用 `public/assets/gallery/` 裡現有的檔案。
- `src/pages/`、`src/components/`、`src/layouts/`、`src/styles/` 裡的版面與樣式。
- 網站上所有文字不得小於 18px（1.125rem）。

## 不可以改

下列路徑由平台管理，請不要新增、修改或刪除：

- `.github/**`
- `AGENTS.md`
- `CLAUDE.md`
- `astro.config.*`
- `package.json`
- `pnpm-lock.yaml`
- `package-lock.json`
- `src/content.config.*`
- `src/content/articles/**`
- `public/images/**`
- `public/assets/**`
- `scripts/contract-check.*`
- `src/components/seo/**`

`src/data/site.json` 裡的下列欄位由平台管理，請不要修改：

- `platform.siteUrl`
- `platform.gaId`
- `platform.gscToken`
- `platform.medical`
- `platform.cta`
- `platform.dock`
- `platform.dockCta`
- `platform.notices`
- `platform.labels`
- `platform.hoursValue`
- `platform.hoursTitle`

## 文章

`src/content/articles/` 裡的文章由平台的寫作服務發佈與更新（題目由平台營運挑選），請不要手動修改；要調整文章的方向，請站主到平台設定。
