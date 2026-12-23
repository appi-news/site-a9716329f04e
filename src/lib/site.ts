import data from '../data/site.json';
import { CORE_VOCAB, type HoursDay, type HoursPeriod } from './vocab';

// 讀 src/data/site.json。程式不含任何客戶資料，版型與 core 都只透過這裡取值。

export interface SiteData {
  /** medical：醫療類產業（cape 依產業設定），頁尾自動加禁止轉錄聲明（src/middleware.ts） */
  platform: {
    siteUrl: string; gaId: string | null; gscToken: string | null; medical?: boolean; cta?: { phone: string; line: string; booking: string }; dock?: string[]; dockCta?: Record<string, string>;
    /** 平台加的說明（計畫 23 C4）：contact 放聯絡按鈕底下、footer 放頁尾；whenField 有寫時那個欄位有值才顯示 */
    notices?: PlatformNotice[];
    /** 頁尾字號的標籤與時間表的時段名（例：hours.am「早診」） */
    labels?: Record<string, string>;
    /** 時間表有／無的說法（例：營業、休息） */
    hoursValue?: { open: string; closed: string };
    /** 時間表的名稱（例：營業時間） */
    hoursTitle?: string;
  };
  fields: Record<string, string>;
  repeats: Record<string, Record<string, string>[]>;
  sections: Record<string, boolean>;
  images: Record<string, string>;
  /** 逐張換照片：範例圖檔名 → 圖庫路徑；astro.config.mjs 在建置完成時換檔 */
  photos?: Record<string, string>;
  author: { name: string; title: string; credentials: string[] };
}

export const site = data as unknown as SiteData;

/** dock：手機聯絡列有這一格時，ContactDock 也顯示這行（例：藥局傳處方箋 rx 的個資告知） */
/** privacy：文字後面接隱私權政策頁的連結（2026-12-21；例：藥局傳處方箋告知、表單的個資告知） */
export interface PlatformNotice { text: string; place: 'footer' | 'contact'; whenField?: string; dock?: string; privacy?: boolean }

/** 這個位置的平台說明，帶「現在要不要顯示」（whenField 沒值時隱藏，預覽填了值才出現）。 */
export function platformNotices(place: PlatformNotice['place']): (PlatformNotice & { shown: boolean })[] {
  return (site.platform.notices ?? []).filter((n) => n.place === place).map((n) => ({ ...n, shown: !n.whenField || field(n.whenField).trim() !== '' }));
}

/** 一個欄位放好幾個值時的第 index 段（分隔符照 CORE_VOCAB.fieldSeparators）；沒有那一段回空字串。 */
export function fieldPart(name: string, index: number): string {
  const sep = CORE_VOCAB.fieldSeparators[name];
  const value = field(name);
  return ((sep ? value.split(sep) : [value])[index] ?? '').trim();
}

/** 版型有沒有宣告這個欄位（cape 對版型宣告的欄位一律給值，沒填是空字串）。 */
export function hasField(name: string): boolean {
  return name in site.fields;
}

/** 單一文字欄位；沒有值回空字串。 */
export function field(name: string): string {
  return site.fields[name] ?? '';
}

/** 重複群組的資料；max 有給就只取前 max 筆。 */
export function repeat(name: string, max?: number): Record<string, string>[] {
  const items = site.repeats[name] ?? [];
  return max === undefined ? items : items.slice(0, max);
}

/** 區塊是否輸出：沒有被關掉，而且它需要的重複群組至少有一筆。 */
export function sectionOn(id: string, requires?: string): boolean {
  if (site.sections[id] === false) return false;
  return requires === undefined || repeat(requires).length > 0;
}

/** 圖片位置用哪張圖：site.json 有指定就用，否則用版型的範例圖。 */
export function image(slot: string, fallback: string): string {
  return site.images[slot] || fallback;
}

/** 重複群組每一項的圖片欄位名（合約的 repeatImages，例：service → service.image）。 */
export function repeatImageField(group: string): string {
  return `${group}.image`;
}

/** 重複群組第 index 項用哪張圖：有指定就用，否則依序號輪流用版型的範例圖。 */
export function repeatImage(item: Record<string, string>, field: string, index: number, fallbacks: readonly string[]): string {
  return item[field] || (fallbacks.length > 0 ? fallbacks[index % fallbacks.length]! : '');
}

/** 錨點連結：首頁是 #x，其他頁是 /#x。 */
export function navHref(anchor: string, isHome: boolean): string {
  return isHome ? `#${anchor}` : `/#${anchor}`;
}

/** 站內路徑 → 正式網址。 */
export function absoluteUrl(path: string): string {
  return new URL(path, site.platform.siteUrl).href;
}

const HTTPS = 'https:';

/** 只接受 https 網址；其他（含 javascript:、http:）回空字串。 */
export function httpsHref(value: string): string {
  try {
    const url = new URL(value.trim());
    return url.protocol === HTTPS ? url.href : '';
  } catch {
    return '';
  }
}

/** 聯絡方式 → 連結；值不合規回空字串（按鈕就不顯示）。 */
export type ContactKind = 'tel' | 'https' | 'mailto' | 'line';
export const CONTACT_LINKS: { name: string; kind: ContactKind }[] = [
  { name: 'contact.phone', kind: 'tel' },
  { name: 'contact.line', kind: 'line' },
  { name: 'contact.email', kind: 'mailto' },
  { name: 'contact.mapUrl', kind: 'https' },
];

/** 線上預約網址（牙醫產業規格第 2 節）：ContactDock、ContactButtons 加上 booking 時才用。 */
export const BOOKING_LINK: { name: string; kind: ContactKind } = { name: 'contact.bookingUrl', kind: 'https' };

/** 看診進度網址（西醫、中醫規格第 1 節 contact；合約 dockSlots.queue）：ContactButtons 在版型宣告了這個欄位時才輸出。 */
export const QUEUE_LINK: { name: string; kind: ContactKind } = { name: 'contact.queueUrl', kind: 'https' };

const LINE_ID = /^@?[A-Za-z0-9._-]+$/;
const LINE_OFFICIAL_URL = 'https://line.me/R/ti/p/';
const LINE_PERSONAL_URL = 'https://line.me/ti/p/~';

/** LINE：可以填加好友網址，或 LINE ID（@ 開頭是官方帳號）。 */
export function lineHref(value: string): string {
  if (!LINE_ID.test(value)) return httpsHref(value);
  return value.startsWith('@') ? `${LINE_OFFICIAL_URL}${encodeURIComponent(value)}` : `${LINE_PERSONAL_URL}${value}`;
}

export function contactHref(kind: ContactKind, value: string): string {
  const v = value.trim();
  if (v === '') return '';
  if (kind === 'https') return httpsHref(v);
  if (kind === 'line') return lineHref(v);
  if (kind === 'mailto') return /^[^\s@<>"']+@[^\s@<>"']+$/.test(v) ? `mailto:${v}` : '';
  // 電話：分機（# 之後）不放進連結
  const digits = v.split('#')[0]!.replace(/[^\d+]/g, '');
  return digits === '' ? '' : `tel:${digits}`;
}

// ── 牙醫產業規格的群組（計畫 20 C2） ─────────────────────────────

export type OpenValue = 'open' | 'closed';
const isOpen = (v: string | undefined): OpenValue => (v === 'open' ? 'open' : 'closed');

/** 看診時間：固定 7 天，依 CORE_VOCAB.hoursDays 的順序；資料不足補休診，值不合規當休診（與 preview.js 相同）。 */
export function hoursItems(): { day: HoursDay; dayValue: string; periods: Record<HoursPeriod, OpenValue> }[] {
  const items = repeat('hours', CORE_VOCAB.hoursDays.length);
  return CORE_VOCAB.hoursDays.map((day, i) => {
    const item = items[i] ?? {};
    const value = item['hours.day'] ?? '';
    return {
      day,
      dayValue: (CORE_VOCAB.hoursDays as readonly string[]).includes(value) ? value : '',
      periods: Object.fromEntries(CORE_VOCAB.hoursPeriods.map((p) => [p, isOpen(item[p])])) as Record<HoursPeriod, OpenValue>,
    };
  });
}

/** 服務圖示的 <use href>：值在圖示清單內就用它，否則用版型給的預設圖示。 */
export function serviceIconHref(value: string | undefined, fallback: string): string {
  const id = value && (CORE_VOCAB.serviceIcons as readonly string[]).includes(value) ? value : fallback;
  return `#${CORE_VOCAB.iconPrefix}${id}`;
}
