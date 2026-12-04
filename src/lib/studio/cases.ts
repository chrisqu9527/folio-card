import type { ArchetypeId } from "./archetypes.ts";
import type { SceneId } from "./model.ts";

/** 首页「真实百万播放爆款案例展厅」数据结构（均来自 217 条 ≥100万播放实证库）。 */
export interface ViralCase {
  id: string;
  platform: "YouTube" | "B站";
  category: string;
  archetype: ArchetypeId;
  title: string;
  channel: string;
  viewsLabel: string;
  outlierLabel: string;
  thumbUrl: string;
  videoUrl: string;
  textTag: string;
  whyItClicks: string;
}

/** 首页「3 步上手 · 一键试玩引导案例」配置，点击直接带入 /studio。 */
export interface GuidedExample {
  id: string;
  badge: string;
  title: string;
  desc: string;
  scene: SceneId;
  archetype: ArchetypeId;
  libraryNo: string;
  subject: string;
  coverTitle: string;
  hasCharRef: boolean;
  characterNote: string;
  allPlatformSizes: boolean;
}

export const guidedExamples: GuidedExample[] = [
  {
    id: "bili-history",
    badge: "B站三尺寸 · 历史人文",
    title: "《岳阳楼记》背后的千古失意",
    desc: "演示如何用「电影奇观大片 + 黄海东方海报」一次生成 B站 16:9 / 4:3 / 3:4 三尺寸封面。",
    scene: "bili",
    archetype: "spectacle",
    libraryNo: "370",
    subject: "范仲淹被贬邓州后，独自站在风雨欲来的孤楼之上，远望翻涌的洞庭湖水，用微小人物衬托苍茫天地与沉郁心境。",
    coverTitle: "他写下最燃名篇时正跌入谷底",
    hasCharRef: true,
    characterNote: "穿青灰色宋代文官常服的中年书生背影/侧影，神情克制坚定",
    allPlatformSizes: true,
  },
  {
    id: "ai-closeup",
    badge: "YouTube / B站 · AI 深度",
    title: "普通人用 AI 的 24 个月窗口期",
    desc: "演示如何用「贴脸情绪特写 + 正红高亮数字」制造 0.5 秒危机代入感与角色一致性。",
    scene: "youtube",
    archetype: "closeup",
    libraryNo: "243",
    subject: "深黑背景中，一位戴眼镜的主讲人神情凝重直视镜头，右侧隐约浮现发光的代码与倒计时红光，营造紧迫的行业转折氛围。",
    coverTitle: "只剩 24 个月",
    hasCharRef: true,
    characterNote: "戴黑框眼镜的沉稳中年主讲人，面部暖光提亮，神情专注略带警示感",
    allPlatformSizes: false,
  },
  {
    id: "xhs-finance",
    badge: "小红书 3:4 · 商业干货",
    title: "为什么你的努力正在加速贬值？",
    desc: "演示如何用「证据图表地图」的 90% 留白红线法，在暗黑信息流里打出 2 倍视觉穿透力。",
    scene: "xhs",
    archetype: "evidence",
    libraryNo: "324",
    subject: "干净的奶油色纸面质感，一条极粗的绯红色折线先缓升后断崖式下坠，一个小人站在拐点边缘手举放大镜观察。",
    coverTitle: "你的努力正在贬值",
    hasCharRef: false,
    characterNote: "",
    allPlatformSizes: false,
  },
];

export const viralCases: ViralCase[] = [
  {
    id: "d95J8yzvjbQ",
    platform: "YouTube",
    category: "AI与科技",
    archetype: "spectacle",
    title: "The Thinking Game | Full documentary",
    channel: "Google DeepMind",
    viewsLabel: "4.43亿播放",
    outlierLabel: "250.5x",
    thumbUrl: "https://i.ytimg.com/vi/d95J8yzvjbQ/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=d95J8yzvjbQ",
    textTag: "3词 · 底部居中",
    whyItClicks: "电影节桂冠 + 冷青对称构图 + 孤独背影，零废话拉满纪录片大片逼格。",
  },
  {
    id: "JW5s9Md4U2U",
    platform: "YouTube",
    category: "人物传记",
    archetype: "spectacle",
    title: "The Rise and Reckoning of Jensen Huang",
    channel: "Bloomberg Originals",
    viewsLabel: "660万播放",
    outlierLabel: "258.0x",
    thumbUrl: "https://i.ytimg.com/vi/JW5s9Md4U2U/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=JW5s9Md4U2U",
    textTag: "3词 · 极简克制",
    whyItClicks: "彭博高端电影质感双人对谈全景 + 极简 3 词张力，258x 超级黑马。",
  },
  {
    id: "mSUQ-0iRctM",
    platform: "YouTube",
    category: "历史人文",
    archetype: "spectacle",
    title: "Uncensored Footage of the Atomic Bomb's Devastation",
    channel: "War Stories",
    viewsLabel: "1500万播放",
    outlierLabel: "38.2x",
    thumbUrl: "https://i.ytimg.com/vi/mSUQ-0iRctM/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=mSUQ-0iRctM",
    textTag: "0字 · 纯画面冲击",
    whyItClicks: "零文字真实历史纪实瞬间，靠纯粹情绪共情在 200px 小图里直接停住手指。",
  },
  {
    id: "QE3R2Mh2My0",
    platform: "YouTube",
    category: "历史人文",
    archetype: "spectacle",
    title: "Ancient Structures We Can't Explain (Documentary)",
    channel: "Astraway",
    viewsLabel: "1042万播放",
    outlierLabel: "28.6x",
    thumbUrl: "https://i.ytimg.com/vi/QE3R2Mh2My0/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=QE3R2Mh2My0",
    textTag: "2词 · 顶部居中",
    whyItClicks: "巨型石爪与蚂蚁般旅人的极端尺度反差，一眼制造“这怎么造出来的”悬念。",
  },
  {
    id: "NXSI4cCm3BM",
    platform: "YouTube",
    category: "地缘时政",
    archetype: "closeup",
    title: "Singapore prime minister warns of turbulence",
    channel: "Financial Times",
    viewsLabel: "360万播放",
    outlierLabel: "179.8x",
    thumbUrl: "https://i.ytimg.com/vi/NXSI4cCm3BM/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=NXSI4cCm3BM",
    textTag: "3词 · 权威背书",
    whyItClicks: "重量级人物近景直视镜头 + FT 极简权威红标，179.8x 超高点击倍率。",
  },
  {
    id: "i30jVPqQeOM",
    platform: "YouTube",
    category: "AI与科技",
    archetype: "closeup",
    title: "Ex-Anthropic insider tells CNN how AI could kill us",
    channel: "CNN",
    viewsLabel: "1078万播放",
    outlierLabel: "89.6x",
    thumbUrl: "https://i.ytimg.com/vi/i30jVPqQeOM/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=i30jVPqQeOM",
    textTag: "0字 · 双人严肃特写",
    whyItClicks: "零文字却靠两位凝重人脸 + CNN 红框制造“重大危机正在播报”的压迫感。",
  },
  {
    id: "iaeBnYLNXgQ",
    platform: "YouTube",
    category: "历史人文",
    archetype: "closeup",
    title: "1918-1939: What Really Started World War 2?",
    channel: "The World History Channel",
    viewsLabel: "910万播放",
    outlierLabel: "64.3x",
    thumbUrl: "https://i.ytimg.com/vi/iaeBnYLNXgQ/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=iaeBnYLNXgQ",
    textTag: "3词 · 左下白块黑字",
    whyItClicks: "高辨识度历史人物近景占右侧 55% + 左下极简白块 3 词，64.3x 倍率。",
  },
  {
    id: "Peih23WVK54",
    platform: "YouTube",
    category: "人物传记",
    archetype: "closeup",
    title: "Dark Web King: From Bedroom Student to Billionaire",
    channel: "Inqalaab International",
    viewsLabel: "360万播放",
    outlierLabel: "59.6x",
    thumbUrl: "https://i.ytimg.com/vi/Peih23WVK54/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Peih23WVK54",
    textTag: "3词 · 左侧血红大字",
    whyItClicks: "右侧暗黑阴郁贴脸特写 + 左侧血红 KING 巨字，人物传记最稳的史诗配方。",
  },
  {
    id: "R_LlRX299fQ",
    platform: "YouTube",
    category: "商业财经",
    archetype: "evidence",
    title: "Why Japan's Economy Is at a Tipping Point",
    channel: "Bloomberg Originals",
    viewsLabel: "140万播放",
    outlierLabel: "53.5x",
    thumbUrl: "https://i.ytimg.com/vi/R_LlRX299fQ/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=R_LlRX299fQ",
    textTag: "2词 · 浅底红箭隐喻",
    whyItClicks: "90% 浅蓝白留白 + 血红日元符号坠落，在暗黑信息流里自带 2 倍视觉穿透力。",
  },
  {
    id: "xtqbRt94TTw",
    platform: "YouTube",
    category: "商业财经",
    archetype: "evidence",
    title: "To Save the Economy... We're About to Break It",
    channel: "Casual Finance",
    viewsLabel: "160万播放",
    outlierLabel: "9.9x",
    thumbUrl: "https://i.ytimg.com/vi/xtqbRt94TTw/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=xtqbRt94TTw",
    textTag: "白板手绘 · 红字拐点",
    whyItClicks: "纯白白板简笔画在花哨财经区辨识度无敌，红字“才刚开始”精准刺痛预期。",
  },
  {
    id: "NyNhiw32etc",
    platform: "YouTube",
    category: "科学科普",
    archetype: "evidence",
    title: "The Scariest Places In The Universe Explained",
    channel: "SciMind",
    viewsLabel: "390万播放",
    outlierLabel: "33.9x",
    thumbUrl: "https://i.ytimg.com/vi/NyNhiw32etc/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=NyNhiw32etc",
    textTag: "纯白多格图鉴",
    whyItClicks: "纯白底 12 颗天体网格图鉴，天然激发观众“点进去逐个解锁”的超值感。",
  },
  {
    id: "oLWGs2WtMZY",
    platform: "YouTube",
    category: "科学科普",
    archetype: "split50",
    title: "Why Are Humans So Much Weaker Than Other Animals?",
    channel: "Donno",
    viewsLabel: "110万播放",
    outlierLabel: "101.5x",
    thumbUrl: "https://i.ytimg.com/vi/oLWGs2WtMZY/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=oLWGs2WtMZY",
    textTag: "2词 · 50-50 卡通对比",
    whyItClicks: "左吃力人类 vs 右轻松猛兽的 50-50 漫画反差 + “假肌肉？”神钩子（101.5x）。",
  },
  {
    id: "tufNXRHmuls",
    platform: "YouTube",
    category: "科技评测",
    archetype: "split50",
    title: "He Left SpaceX to Change How Homes Are Built",
    channel: "The Hustle",
    viewsLabel: "305万播放",
    outlierLabel: "38.6x",
    thumbUrl: "https://i.ytimg.com/vi/tufNXRHmuls/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=tufNXRHmuls",
    textTag: "3词 · 红箭视觉悖论",
    whyItClicks: "红箭头直指看似木头的材料写着 NOT REAL WOOD，用视觉悖论拉满揭秘欲。",
  },
  {
    id: "1UufaK3pQMg",
    platform: "YouTube",
    category: "AI与科技",
    archetype: "typography",
    title: "AI2027: Is this how AI might destroy humanity?",
    channel: "BBC World Service",
    viewsLabel: "1170万播放",
    outlierLabel: "93.9x",
    thumbUrl: "https://i.ytimg.com/vi/1UufaK3pQMg/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=1UufaK3pQMg",
    textTag: "左侧大字 · 权威红条",
    whyItClicks: "左侧超大纯白提问字占 55% + BBC 红条权威背书，0.3 秒直击群体恐惧。",
  },
  {
    id: "NIk_0AW5hFU",
    platform: "YouTube",
    category: "科学科普",
    archetype: "typography",
    title: "There Is Something Faster Than Light",
    channel: "Veritasium",
    viewsLabel: "1790万播放",
    outlierLabel: "极简标杆",
    thumbUrl: "https://i.ytimg.com/vi/NIk_0AW5hFU/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=NIk_0AW5hFU",
    textTag: "2词 · 纯黑发光隐喻",
    whyItClicks: "纯黑底色 + 一红一蓝两条发光波浪箭头 + 两词戏谑 see ya!，200px 小图无敌。",
  },
];
