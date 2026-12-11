// 內訓課程資料（不公開頁面：/course-vyztvbu4p1/）
// 影片放 Cloudflare Stream（填 stream）或 YouTube 不公開（填 yt）；都留空會顯示「影片準備中」。
// checklist 留空會顯示「文字版檢核表整理中」。

// 封面（公開但不被搜尋）：/course-vyztvbu4p1/
// 課程本體（Cloudflare Access 只放行名單內 email）：/course-vyztvbu4p1/learn/
export const COVER_URL = '/course-vyztvbu4p1/';
export const COURSE_BASE = '/course-vyztvbu4p1/learn';

// Cloudflare Stream 播放網域（Stream 後台的 customer-xxxx.cloudflarestream.com），填好後影片用 stream 欄位的影片 ID
export const STREAM_HOST = '';

export interface CourseVideo {
  label: string; // 主片／答案片
  code: string; // 影片編號，例如 00、32、N1
  stream?: string; // Cloudflare Stream 影片 ID（建議：不能下載、只能在本站播）
  yt?: string; // 或 YouTube 不公開影片 ID
}

export interface ChecklistItem {
  title: string;
  detail?: string;
}

export interface Lesson {
  n: number;
  theme: number;
  title: string;
  goal: string;
  videos: CourseVideo[];
  checklistTitle?: string;
  checklist?: ChecklistItem[];
  practice: string;
  criteria: string;
}

export interface Theme {
  n: number;
  ep: string;
  name: string;
}

export const THEMES: Theme[] = [
  { n: 1, ep: 'EP.00', name: '建立信任' },
  { n: 2, ep: 'EP.01', name: '找對受眾' },
  { n: 3, ep: 'EP.02', name: '先有客戶' },
  { n: 4, ep: 'EP.03', name: '從升級到合作' },
  { n: 5, ep: 'EP.04', name: '說清楚合作' },
  { n: 6, ep: 'EP.05', name: '把流量接到成交' },
  { n: 7, ep: '實作', name: '實作課' },
];

export const LESSONS: Lesson[] = [
  {
    n: 1, theme: 1,
    title: '網路銷售是一場獲取信任的過程',
    goal: '講完這課，你能說出信任為什麼比產品重要。',
    videos: [{ label: '主片', code: '00' }, { label: '答案片', code: '01' }],
    checklistTitle: '破冰開口三階',
    checklist: [
      { title: '第一階｜破冰搭話：用生活痛點代替自我介紹', detail: '一開口不背經歷、不講產品成分，只講對方每天正卡住的那一個生活小煩躁，讓他覺得「這個人懂我」，願意停下來跟你搭話。' },
      { title: '第二階｜無壓力分享：用低門檻單一體驗跨出第一步', detail: '對方主動來問時，先不丟型錄或制度表，只針對他眼前最困擾的那一個小問題，讓他用最低門檻親自體驗單一解法。' },
      { title: '第三階｜私域熟識：先追蹤體感，信任厚實了再自然延伸', detail: '接進私域後，先關心他用得順不順手、問題有沒有改善；在對方親口說滿意之前，不推大單、不談合作。' },
    ],
    practice: '寫出 3 句破冰開口，不准提產品名，只能講對方的生活煩躁。',
    criteria: '練習寫完並打勾。',
  },
  {
    n: 2, theme: 1,
    title: '我不是這行的專家怎麼辦？',
    goal: '沒頭銜也能建立信任。',
    videos: [{ label: '主片', code: '31' }, { label: '答案片', code: '32' }],
    checklistTitle: '非專家三步＋AI 順稿',
    practice: '用自己的踩坑經驗寫一段 60 秒口播，丟給 AI 順成白話短句，對照前後版本。',
    criteria: '口播裡有一個具體的錯、一個學到的教訓。',
  },
  {
    n: 3, theme: 1,
    title: '長得不好看、講話沒邏輯，怎麼做內容？',
    goal: '顏值口才焦慮的解法。',
    videos: [{ label: '主片', code: '35' }, { label: '答案片（與第 2 課共用）', code: '32' }],
    checklistTitle: '前後對比拍法要點',
    practice: '拍一組前後對比：同一光線、同一角度、同一件衣服，加時間戳記。',
    criteria: '不修圖過度、不只拍手背特寫。',
  },
  {
    n: 4, theme: 2,
    title: '你到底在對誰說話？',
    goal: '開拍前先定錨方向。',
    videos: [{ label: '主片', code: '02' }, { label: '答案片', code: '04' }],
    checklistTitle: '四題檢核單',
    practice: '填四題，各寫一句話：受眾是誰、痛點是什麼、解法是什麼、非你不可的理由是什麼。',
    criteria: '別人看完四題，能說出你在對誰說話。',
  },
  {
    n: 5, theme: 2,
    title: '要做專賣店，不做柑仔店',
    goal: '只鎖定一個痛點做深。',
    videos: [{ label: '主片', code: '16' }, { label: '答案片', code: '17' }, { label: '答案片', code: '18' }],
    checklistTitle: '專賣店四理由、TA 畫面寫法',
    practice: '寫一段 TA 畫面，詳細到像在跟閨密聊天。',
    criteria: '不認識你產品的人看完，能說出這個人是誰。',
  },
  {
    n: 6, theme: 2,
    title: '怎麼找利基市場？',
    goal: '找到你站得穩的那一小塊交集。',
    videos: [{ label: '主片', code: '33' }, { label: '答案片', code: '34' }],
    checklistTitle: '三圈交集圖',
    practice: '畫三圈圖，交集處寫出一句話。',
    criteria: '交集處只有一句話。',
  },
  {
    n: 7, theme: 2,
    title: '怎麼知道這個痛點真的有人願意付錢？',
    goal: '痛點要問市場，不能自己猜。',
    videos: [{ label: '主片', code: '19' }, { label: '答案片', code: '20' }],
    checklistTitle: '痛點驗證三問',
    practice: '問三個真人：發生場景、替代方案、過去付費紀錄。',
    criteria: '至少一個人說得出具體付費紀錄。',
  },
  {
    n: 8, theme: 2,
    title: '我跟他寫一樣的 TA，會搶不到客人嗎？',
    goal: '不撞題的差異化。',
    videos: [{ label: '主片', code: '27' }, { label: '答案片', code: '28' }],
    checklistTitle: '差異化兩招',
    practice: '找一個寫一樣 TA 的帳號，寫出三個不一樣的地方。',
    criteria: '至少一個是只有你能講的踩坑經驗。',
  },
  {
    n: 9, theme: 3,
    title: '先找客戶，還是先找夥伴？',
    goal: '順序做對，夥伴從客戶裡長出來。',
    videos: [{ label: '主片', code: '05' }, { label: '答案片', code: '06' }],
    checklistTitle: '先客戶後夥伴三步',
    practice: '挑一個最小成交入門品，寫出第 3 天和第 7 天各要問的一句話。',
    criteria: '第 3、7 天的訊息裡沒有型錄、沒有制度表。',
  },
  {
    n: 10, theme: 3,
    title: '最小成交怎麼挑？',
    goal: '挑對最小成交（MVP），試錯損失最少。',
    videos: [{ label: '主片', code: '29' }, { label: '答案片', code: '30' }],
    checklistTitle: '最小成交（MVP）兩原則',
    practice: '列出三個候選入門品，各寫一句：誰在花錢、誰問過你。',
    criteria: '選出來的是最多人問的那一款，不是最便宜的。',
  },
  {
    n: 11, theme: 4,
    title: '小單只能應急，升級大套裝才能完成改變',
    goal: '對準大問題與夢想做向上銷售。',
    videos: [{ label: '主片', code: '07' }, { label: '答案片', code: '08' }],
    checklistTitle: '向上升級兩步',
    practice: '寫出一個客戶的大問題和夢想，再寫一句：完整的改變需要什麼。',
    criteria: '升級理由是對方的大問題，不是你的業績目標。',
  },
  {
    n: 12, theme: 4,
    title: '有更大的轉變，才會問怎麼開始',
    goal: '對方主動問之後，怎麼接才不自賣自誇。',
    videos: [{ label: '主片', code: '09' }, { label: '答案片', code: '10' }],
    checklistTitle: '合作開口三轉換',
    practice: '把一句業績話改寫成可複製的步驟。',
    criteria: '對方聽完知道第一步要做什麼。',
  },
  {
    n: 13, theme: 5,
    title: '自媒體是擴音器，不是煙霧彈',
    goal: '從一開始就坦蕩溝通。',
    videos: [{ label: '主片', code: '11' }, { label: '答案片', code: '12' }],
    checklistTitle: '坦蕩溝通兩步',
    practice: '寫出三條合作規則，開口前就要講清楚。',
    criteria: '三條裡沒有一句是等對方問了才講的。',
  },
  {
    n: 14, theme: 6,
    title: '流量高，不等於成交',
    goal: '用流程篩出精準流量。',
    videos: [{ label: '主片', code: '13' }, { label: '答案片', code: '15' }],
    checklistTitle: '0-6 商業流程圖',
    practice: '畫出自己的 0-6 流程，第 5 步寫出試用品、第 6 步寫出誰幫你出貨。',
    criteria: '第 5 步的試用品有名字、有門檻。',
  },
  {
    n: 15, theme: 6,
    title: '拍了片發了文，到底有沒有用要怎麼看？',
    goal: '用數字判斷，不是靠體力拼量。',
    videos: [{ label: '主片', code: '21' }, { label: '答案片', code: '22' }],
    checklistTitle: '短影音四個關鍵數字表',
    practice: '拿最近一支片填四個數字，寫出下一步先改哪裡。',
    criteria: '四個數字都有來源。',
  },
  {
    n: 16, theme: 6,
    title: '一天只有 24 小時，兼差怎麼做量大？',
    goal: '靠精準切角加 AI 放大，不拼體力。',
    videos: [{ label: '主片', code: '23' }, { label: '答案片', code: '24' }],
    checklistTitle: '兼差時間放大三步',
    practice: '排一週時間表：通勤 5 分鐘挑一題、下班 20 分鐘講透母稿。',
    criteria: '每天不超過 30 分鐘，且有固定關鍵字。',
  },
  {
    n: 17, theme: 6,
    title: '下廣告是大絕招，但不是萬靈丹',
    goal: '廣告是加速器，不是萬靈丹。',
    videos: [{ label: '主片', code: '25' }, { label: '答案片', code: '26' }],
    checklistTitle: '下廣告三原則',
    practice: '挑一支自然流量最好的片，寫出預算、幾天、私域承接的第一句話。',
    criteria: '預算只壓一支。',
  },
  {
    n: 18, theme: 6,
    title: '你是要造船，還是要渡河？',
    goal: '借現成的東西，把力氣花在溝通與信任。',
    videos: [{ label: '主片', code: '37' }, { label: '答案片', code: '38' }],
    checklistTitle: '借船渡河三步',
    practice: '列出要借的三樣東西，各寫一個名字。',
    criteria: '至少一樣是本週就能借到的。',
  },
  {
    n: 19, theme: 7,
    title: '一份母稿，五種平台：AI 改寫實作',
    goal: '看懂同一份母稿在五個平台長什麼樣、語氣差在哪。',
    videos: [{ label: '實作片', code: 'N1' }],
    practice: '拿第 16 課的母稿，現場改寫成五種版本。',
    criteria: '五種版本的核心事實是同一句，語氣和開頭各不相同。',
  },
  {
    n: 20, theme: 7,
    title: '前後對比怎麼拍：讓改變自己說話',
    goal: '拍出可信的前後對比。',
    videos: [{ label: '實作片', code: 'N2' }],
    practice: '拍一組自己的前後對比，課上互相檢查。',
    criteria: '別人看得出差別，且找不出修圖痕跡。',
  },
];

// 解鎖規則：第 1 課開放；之後做完上一課才開；實作課（19、20）要做完第 3 課和第 14 課。
export const UNLOCK: Record<number, number[]> = Object.fromEntries(
  LESSONS.map((l) => [l.n, l.theme === 7 ? [3, 14] : l.n === 1 ? [] : [l.n - 1]]),
);

export const lessonUrl = (n: number) => `${COURSE_BASE}/${n}/`;
