// 這套版型的固定文案（不是客戶資料）。物理治療專用版（meta.json 的 industries）：
// 只能用 neutral-copy.json 的通用字與 industryPhrases.physio（cape 物理治療產業規格第 1 節的群組稱呼）。
// 行動按鈕文字是功能文字（規格第 4 節），由 core 的 STRINGS.compliance.cta／platform.cta 提供。
export const COPY = {
  nav: { menu: '選單', services: '服務項目', team: '治療師', schedule: '治療時間', map: '交通方式', articles: '文章' },
  news: '最新消息',
  about: '機構介紹',
  services: { title: '服務項目', prev: '上一段', next: '下一段' },
  gallery: '環境與器材',
  process: '初次流程',
  team: { title: '治療師', specialty: '專長', education: '學歷' },
  blog: { title: '衛教文章', more: '看全部文章' },
  schedule: '治療時間',
  map: { title: '交通方式', parking: '停車', floor: '電梯與無障礙', open: '開啟地圖' },
  contact: '聯絡與預約',
  footer: { address: '地址', phone: '電話', hours: '治療時間', license: '開業執照字號' },
};

// 首屏連拍條：同一個訓練動作的三個階段（圖庫 hero-6、gallery-7、gallery-8）。第一張是客戶可換的 hero 圖。
export const BURST_FRAMES = ['/assets/template/frame-2.jpg', '/assets/template/frame-3.jpg'];
// 環境與器材：主圖是客戶可換的 gallery 圖，另外三張是器材（平衡球與平衡板、啞鈴架、肋木與彈力帶、滾筒）。
export const GALLERY_IMAGES = ['/assets/template/gallery-4.jpg', '/assets/template/gallery-6.jpg', '/assets/template/gallery-1.jpg'];
// 服務項目的範例照片（cape 物理治療規格第 5.1 節；依序對應物理治療所預設 6 項）。
export const SERVICE_IMAGES = [1, 2, 3, 4, 5, 6].map((n) => `/assets/template/service-${n}.jpg`);
// 治療師照片（圖庫 team：露臉的虛構人物；順序對範例人員：王怡安 team-5、陳柏宇 team-1、林佳穎 team-2、黃志明 team-4）
export const DOCTOR_IMAGES = [5, 1, 2, 4].map((n) => `/assets/template/team-${n}.jpg`);
