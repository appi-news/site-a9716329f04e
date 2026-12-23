// core 頁面上的固定文案（不是客戶資料）。
export const STRINGS = {
  articles: '文章',
  articlesEmpty: '目前還沒有文章。',
  notFoundTitle: '找不到這個頁面',
  notFoundBody: '網址可能有誤，或頁面已經移除。',
  backHome: '回首頁',
  published: '發布',
  updated: '更新',
  readingTime: (minutes: number) => `約 ${minutes} 分鐘`,
  tldr: '重點',
  faq: '常見問題',
  references: '參考資料',
  reviewer: '審閱',
  disclosure: '揭露',
  author: '作者',
  contact: { 'contact.phone': '電話', 'contact.line': 'LINE', 'contact.email': 'Email', 'contact.mapUrl': '地圖' } as Record<string, string>,
  address: '地址',
  // 手機底部的聯絡列（ContactDock）：key 是聯絡欄位，順序照 CONTACT_LINKS
  dock: { 'contact.phone': '打電話', 'contact.line': '加 LINE' } as Record<string, string>,
  dockLabel: '快速聯絡',
  // 急診子類型的第一格（動物醫院規格 §2；合約 industryCompliance.vet.dockCta.emergency）
  dockEmergency: '急診電話',
  // 牙醫產業規格：看診時間表（ScheduleTable）
  hours: {
    label: '看診時間',
    day: '星期',
    days: { mon: '週一', tue: '週二', wed: '週三', thu: '週四', fri: '週五', sat: '週六', sun: '週日' },
    periods: { 'hours.am': '上午', 'hours.pm': '下午', 'hours.eve': '晚上' },
    // 看得到的記號，與給螢幕閱讀器的文字
    openMark: '○', closedMark: '×', open: '看診', closed: '休診',
  },
  notices: '最新消息',
  steps: '初診流程',
  // 醫療類的合規文字（牙醫產業規格第 4 節）：必須和合約的 compliance 相同（cape 的規則字典）
  compliance: {
    noReprint: '本網站內容禁止網路服務業者轉錄供人點閱。',
    cta: { phone: '電話預約', line: 'LINE 預約', booking: '線上預約' },
    // 通用聯絡列其他格的按鈕字（cape 規則字典 compliance.dockCta；site.json 的 platform.dockCta 優先）
    dockCta: { email: 'Email 詢問', queue: '看診進度', schedule: '門診時間', member: '會員專區', join: '入會方式', map: '地圖', emergency: '急診電話' },
  },
  // 客戶站的隱私權政策頁（2026-12-21；合約 sitePrivacy.text，cape 的 src/lib/rules/site-privacy.ts）：{org} 換成機構名稱
  privacy: {"title": "隱私權政策", "link": "隱私權政策", "intro": "{org}（以下稱「我們」）依個人資料保護法第 8 條，說明透過本網站與我們聯絡時，個人資料的蒐集、處理與利用方式。", "sections": [{"heading": "蒐集目的", "paragraphs": ["您透過本網站列出的電話、LINE、Email 或其他聯絡方式與我們聯絡時，我們用您提供的資料回覆詢問、安排預約，以及提供您要求的服務。"]}, {"heading": "蒐集的個人資料類別", "paragraphs": ["本網站沒有線上表單，也沒有會員帳號。我們蒐集的是您聯絡時提供的資料："], "items": ["識別類：姓名、電話、Email、LINE 帳號名稱等聯絡方式。", "您聯絡時主動提供的內容，例如文字、照片或文件。"]}, {"heading": "利用期間、地區、對象及方式", "paragraphs": [], "items": ["期間：蒐集目的存續期間，以及依法令規定或執行業務必須保存的期間。", "地區：中華民國境內，以及我們使用的通訊服務（例如 Email、LINE）的主機所在地。", "對象：我們，以及依法令有權要求提供的機關。", "方式：以電子或紙本方式蒐集、處理與利用，只用於上述目的。"]}, {"heading": "網站流量統計", "paragraphs": ["本網站使用 Google Analytics 統計瀏覽次數與使用情形。Google Analytics 會在您的瀏覽器設定 Cookie，並收到您的 IP 位址、瀏覽的頁面與裝置資訊，由 Google 依其隱私權政策處理。您可以在瀏覽器的設定中封鎖或刪除 Cookie。"], "when": "gaId"}, {"heading": "主機與外部連結", "paragraphs": ["本網站的主機服務由 Cloudflare 提供，連線時的 IP 位址等技術資料由 Cloudflare 依其隱私權政策處理。", "本網站連到的其他網站（例如地圖、LINE、線上預約或購物網站）適用該網站的隱私權政策。"]}, {"heading": "您的權利", "paragraphs": ["依個人資料保護法第 3 條，您可以向我們請求查詢或閱覽、製給複本、補充或更正、停止蒐集處理或利用，以及刪除您的個人資料。依法令必須保存的資料，在保存期間內無法刪除。"]}, {"heading": "不提供個人資料的影響", "paragraphs": ["您可以自由選擇是否提供個人資料；不提供時，我們可能無法回覆您的詢問或提供您要求的服務。"]}, {"heading": "政策修改", "paragraphs": ["本政策修改時，會公告在本頁。"]}], "contactHeading": "聯絡窗口", "contactIntro": "行使上述權利或對本政策有疑問，請與我們聯絡：", "contactLabels": {"contact.address": "地址", "contact.phone": "電話", "contact.email": "Email"}} as { title: string; link: string; intro: string; sections: { heading: string; paragraphs: string[]; items?: string[]; when?: 'gaId' }[]; contactHeading: string; contactIntro: string; contactLabels: Record<string, string> },
};

export const DATE_LOCALE = 'zh-TW';
export const formatDate = (date: Date) => date.toLocaleDateString(DATE_LOCALE, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
