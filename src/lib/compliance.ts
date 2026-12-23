import { platformNotices } from './site';
import { STRINGS } from './strings';
import { CORE_VOCAB } from './vocab';

// 醫療類產業的禁止轉錄聲明（牙醫產業規格第 4 節；醫療機構網際網路資訊管理辦法第 4 條），
// 以及平台加的頁尾說明（計畫 23 C4 的 platform.notices 裡 place: 'footer' 的；設計文件 §7.3「core 共用元件補強」）。
// 由 src/middleware.ts 在每一頁輸出時加進頁尾，版型不用放、也拿不掉。

const ATTR = 'data-compliance="no-reprint"';
export const NO_REPRINT_HTML = `<p class="compliance-notice" ${ATTR}>${STRINGS.compliance.noReprint}</p>`;
const NOTICES_ATTR = 'data-notice="footer"';
const PRIVACY_ATTR = 'data-privacy-link';
/** 頁尾的隱私權政策連結（2026-12-21：每個客戶站都有平台產生的 /privacy/，所有產業都放） */
export const PRIVACY_LINK_HTML = `<p class="compliance-notice privacy-link" ${PRIVACY_ATTR}><a href="${CORE_VOCAB.privacy.path}">${STRINGS.privacy.link}</a></p>`;
/** 平台說明後面接的隱私權政策連結（說明標了 privacy 時） */
export const NOTICE_LINK_HTML = `<a class="notice-link" href="${CORE_VOCAB.privacy.path}">${STRINGS.privacy.link}</a>`;

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 放在最後一個 </footer> 前；沒有 footer 時放在手機聯絡列前，再沒有就放在 </body> 前。 */
function insertAtFooter(html: string, snippet: string): string {
  const at = (needle: string) => html.lastIndexOf(needle);
  const index = [at('</footer>'), html.indexOf('<nav class="contact-dock"'), at('</body>')].find((i) => i >= 0);
  return index === undefined ? html : `${html.slice(0, index)}${snippet}${html.slice(index)}`;
}

/** 禁止轉錄聲明；已經有就不重複加。 */
export function withNoReprint(html: string): string {
  return html.includes(ATTR) ? html : insertAtFooter(html, NO_REPRINT_HTML);
}

/** 頁尾的平台說明（whenField 沒值的隱藏、標 data-show-if，預覽填了值才出現）；沒有說明或已經有就不加。 */
export function footerNoticesHtml(): string {
  const notices = platformNotices('footer');
  if (notices.length === 0) return '';
  // 和禁止轉錄聲明同一個 class：版型替頁尾聲明寫的樣式（顏色、寬度）也套到這裡
  return notices.map((n) => `<p class="compliance-notice platform-notice" ${NOTICES_ATTR}${n.whenField ? ` data-show-if="${escape(n.whenField)}"` : ''}${n.shown ? '' : ' hidden'}>${escape(n.text)}${n.privacy ? ` ${NOTICE_LINK_HTML}` : ''}</p>`).join('');
}

export function withFooterNotices(html: string): string {
  const snippet = footerNoticesHtml();
  return snippet === '' || html.includes(NOTICES_ATTR) ? html : insertAtFooter(html, snippet);
}

/** 頁尾的隱私權政策連結；已經有就不重複加。 */
export function withPrivacyLink(html: string): string {
  return html.includes(PRIVACY_ATTR) ? html : insertAtFooter(html, PRIVACY_LINK_HTML);
}
