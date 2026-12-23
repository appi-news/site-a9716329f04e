// 合約裡 core 元件要用到的字彙（cape 的 contract.json；tests/core-dental.test.mjs 比對兩邊一致）。
// 這個檔不讀 site.json，測試可以直接引入。

export const CORE_VOCAB = {
  /** 看診時間：一週 7 天的順序、三個時段的欄位、每格的值 */
  hoursDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
  hoursPeriods: ['hours.am', 'hours.pm', 'hours.eve'],
  hoursValues: ['open', 'closed'],
  /** 服務圖示（core/public/icons/service/<id>.svg；sprite 的 symbol id 是 iconPrefix＋id） */
  serviceIcons: ['checkup', 'cleaning', 'filling', 'root-canal', 'implant', 'ortho', 'kids', 'crown', 'whitening', 'prevention', 'consult', 'emergency'],
  iconPrefix: 'icon-',
  iconDir: 'icons/service',
  /** 對象（計畫 23：service.audience、product.audience）：值與預設值同合約 previewAttributeFields；AudienceLabel 用 */
  audienceValues: ['all', 'dog', 'cat', 'exotic', 'aquatic'],
  audienceFallback: 'all',
  /** 手機聯絡列的每一格（計畫 23 G；合約 dockSlots）：依序取第一個有值的來源；# 開頭是頁內錨點，一定有值 */
  /** 一個欄位放好幾個值時的分隔符（合約 fieldSeparators；FieldPart 用） */
  fieldSeparators: { 'pricing.columns': '／' } as Record<string, string>,
  dockSlots: {"phone": [{"from": "contact.phone", "cta": "phone"}], "booking": [{"from": "contact.bookingUrl", "cta": "booking"}, {"from": "contact.line", "cta": "line"}], "register": [{"from": "contact.bookingUrl", "cta": "booking"}, {"from": "contact.phone", "cta": "phone"}], "line": [{"from": "contact.line", "cta": "line"}], "inquiry": [{"from": "contact.line", "cta": "line"}, {"from": "contact.email", "cta": "email"}], "rx": [{"from": "contact.line", "cta": "line"}, {"from": "contact.bookingUrl", "cta": "booking"}, {"from": "contact.mapUrl", "cta": "map"}], "queue": [{"from": "contact.queueUrl", "cta": "queue"}], "schedule": [{"from": "contact.scheduleUrl", "cta": "schedule"}, {"from": "#schedule", "cta": "schedule"}], "member": [{"from": "contact.memberUrl", "cta": "member"}, {"from": "#process", "cta": "join"}], "emergency": [{"from": "emergency.phone", "cta": "emergency"}]},
  /** 客戶站的隱私權政策頁（合約 sitePrivacy）：路徑，帶入的欄位（第一個是機構名稱，其餘是聯絡窗口） */
  privacy: {"path": "/privacy/", "fields": ["org.name", "contact.address", "contact.phone", "contact.email"]},
} as const;

export type HoursDay = (typeof CORE_VOCAB.hoursDays)[number];
export type HoursPeriod = (typeof CORE_VOCAB.hoursPeriods)[number];
export type AudienceValue = (typeof CORE_VOCAB.audienceValues)[number];
