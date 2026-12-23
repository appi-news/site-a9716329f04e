import { defineMiddleware } from 'astro:middleware';
import { withFooterNotices, withNoReprint, withPrivacyLink } from './lib/compliance';
import { site } from './lib/site';

// 每一頁輸出時的共同處理（靜態建置時在建置階段執行），都放在頁尾（lib/compliance.ts）：
// 醫療類產業（site.json 的 platform.medical）加禁止轉錄聲明；platform.notices 有頁尾說明時加上（不分產業）；
// 隱私權政策頁的連結每個站都加（2026-12-21，平台自動產生 /privacy/）。
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response;
  const medical = site.platform.medical === true;
  const notices = (site.platform.notices ?? []).some((n) => n.place === 'footer');
  let html = await response.text();
  if (medical) html = withNoReprint(html);
  if (notices) html = withFooterNotices(html);
  html = withPrivacyLink(html);
  return new Response(html, response);
});
