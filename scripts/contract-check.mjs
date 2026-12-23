import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

// 輸出合約檢查：檢查建好的站（dist）是否仍符合與平台的約定。
// 部署 workflow 與 PR 檢查都跑這支；這個檔受保護，不可經 PR 修改。

// privacy/index.html：平台自動產生的隱私權政策頁（2026-12-21）
const REQUIRED_FILES = ['index.html', '404.html', 'rss.xml', 'sitemap-index.xml', 'articles/index.html', 'privacy/index.html'];
const ARTICLE_PAGE = /^articles\/[^/]+\/index\.html$/;
const LD_FIELDS = ['headline', 'datePublished', 'author', 'publisher'];

function htmlFiles(dir, base = dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...htmlFiles(full, base));
    else if (name.endsWith('.html')) out.push(relative(base, full).split('\\').join('/'));
  }
  return out;
}

const pageUrl = (siteUrl, file) => new URL(`/${file.replace(/index\.html$/, '')}`, siteUrl).href;

/** 回傳問題清單；空陣列代表通過。 */
export function checkDist(dist, { siteUrl }) {
  const problems = [];
  for (const file of REQUIRED_FILES) if (!existsSync(join(dist, file))) problems.push(`缺少 ${file}`);
  for (const file of htmlFiles(dist)) {
    const html = readFileSync(join(dist, file), 'utf8');
    if (/<form[\s>]/i.test(html)) problems.push(`${file}：不可以有 <form>`);
    if (file === '404.html') continue;
    const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
    if (canonical !== pageUrl(siteUrl, file)) problems.push(`${file}：canonical 應為 ${pageUrl(siteUrl, file)}，實際是 ${canonical ?? '（沒有）'}`);
    if (ARTICLE_PAGE.test(file)) {
      const raw = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1];
      let ld = null;
      try { ld = raw ? JSON.parse(raw) : null; } catch { ld = null; }
      if (!ld || ld['@type'] !== 'Article') problems.push(`${file}：缺少 JSON-LD Article`);
      else for (const key of LD_FIELDS) if (!ld[key]) problems.push(`${file}：JSON-LD 缺少 ${key}`);
    }
  }
  return problems;
}

// 用法：node scripts/contract-check.mjs <dist>
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const dist = process.argv[2] ?? 'dist';
  const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'));
  const problems = checkDist(dist, { siteUrl: site.platform.siteUrl });
  for (const p of problems) console.error(p);
  if (problems.length > 0) process.exit(1);
  console.log('contract check passed');
}
