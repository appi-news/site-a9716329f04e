import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// 正式網址只有一個來源：src/data/site.json（平台管理）。
const site = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf8'));

// 客戶逐張換的照片（site.json 的 photos：範例圖檔名 → 圖庫路徑）：建置完成後，用挑的圖蓋掉同一路徑的範例圖。
// 版型程式與 CSS 都不用改。檔名與路徑不合格式、圖庫沒有那張時照原樣（平台的 k24 已經檢查過）。
const FILE = /^[a-z0-9][a-z0-9-]*\.jpg$/;
const PICK = /^\/assets\/gallery\/([a-z0-9][a-z0-9-]*\.jpg)$/;
const swapPhotos = {
  name: 'site-photos',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      for (const [file, path] of Object.entries(site.photos ?? {})) {
        const pick = PICK.exec(path)?.[1];
        const from = pick && new URL(`assets/gallery/${pick}`, dir);
        const to = new URL(`assets/template/${file}`, dir);
        if (FILE.test(file) && from && existsSync(from) && existsSync(to)) copyFileSync(from, to);
        else logger.warn(`photos：${file} 沒有換成 ${path}`);
      }
    },
  },
};

export default defineConfig({
  site: site.platform.siteUrl,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap(), swapPhotos],
});
