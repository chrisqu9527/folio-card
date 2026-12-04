import type { ArchetypeId } from "./archetypes.ts";
import type { SceneId } from "./model.ts";

/**
 * 首页「百万播放实证案例拆解」数据（纯原创构图示意 + 真实数据外链，
 * 0 外部图床依赖、国内秒开、0 第三方版权风险）。
 */
export interface ViralCase {
  id: string;
  platform: "B站" | "YouTube";
  category: string;
  archetype: ArchetypeId;
  title: string;
  channel: string;
  viewsLabel: string;
  outlierLabel: string;
  videoUrl: string;
  textTag: string;
  whyItClicks: string;
  /** 示意图中显示的精炼示范短文案。 */
  diagramHeadline: string;
}

/** 首页「一键试玩引导例子」配置：带入工坊时完整覆写栏目/副标题，默认不勾角色图，标题严格遵守原型字数红线。 */
export interface GuidedExample {
  id: string;
  badge: string;
  ratios: string[];
  title: string;
  desc: string;
  scene: SceneId;
  archetype: ArchetypeId;
  libraryNo: string;
  subject: string;
  coverTitle: string;
  coverSubtitle: string;
  coverTag: string;
}

export const guidedExamples: GuidedExample[] = [
  {
    id: "bili-history",
    badge: "B站 · 历史人文",
    ratios: ["16:9", "4:3", "3:4"],
    title: "岳阳楼记：跌落谷底的千古绝唱",
    desc: "选「电影奇观大片」，一次排版后可用代码直接导出 B站 16:9 / 4:3 / 3:4 全套尺寸。",
    scene: "bili",
    archetype: "spectacle",
    libraryNo: "370",
    subject: "风雨欲来的宋代孤楼矗立在翻涌洞庭湖畔，画面中仅有一个极小的青衫书生背影，衬托苍茫天地与沉郁心境",
    coverTitle: "跌落谷底",
    coverSubtitle: "",
    coverTag: "历史人文",
  },
  {
    id: "ai-closeup",
    badge: "B站 / YouTube · AI 深度",
    ratios: ["16:9", "4:3"],
    title: "普通人用 AI 的 24 个月窗口期",
    desc: "选「贴脸情绪特写」，深暗背景 + 正红高亮数字，0.5 秒抓住手机小图注意力。",
    scene: "bili43",
    archetype: "closeup",
    libraryNo: "243",
    subject: "深黑压暗背景中，戴黑框眼镜的主讲人近景特写神情凝重直视镜头，面部暖光提亮，一侧隐约浮现发光代码与红色警示光",
    coverTitle: "只剩 24 个月",
    coverSubtitle: "",
    coverTag: "AI 观察",
  },
  {
    id: "xhs-finance",
    badge: "小红书 · 商业干货",
    ratios: ["3:4"],
    title: "为什么你的努力正在贬值？",
    desc: "选「证据图表地图」，90% 暖白留白配单根血红下坠曲线，在暗色信息流自带穿透力。",
    scene: "xhs",
    archetype: "evidence",
    libraryNo: "324",
    subject: "干净的暖白纸面质感，一条极粗的绯红色折线先缓升后断崖式下坠，一个小人物站在拐点边缘抬头观察",
    coverTitle: "努力正在贬值",
    coverSubtitle: "只靠堆时长没护城河；把经验做成可复用资产；用工具放大单人杠杆",
    coverTag: "商业思维",
  },
];

export const viralCases: ViralCase[] = [
  {
    id: "BV1x54y1e7zf",
    platform: "B站",
    category: "东方奇观",
    archetype: "spectacle",
    title: "游戏科学新作《黑神话：悟空》13分钟实机演示",
    channel: "黑神话",
    viewsLabel: "6591万播放",
    outlierLabel: "B站镇站",
    videoUrl: "https://www.bilibili.com/video/BV1x54y1e7zf",
    textTag: "0字 · 东方史诗奇观",
    whyItClicks: "零文字纯东方奇观电影构图，在 B站双列小图里靠光影与尺度感拉满史诗期待。",
    diagramHeadline: "0字纯画面",
  },
  {
    id: "BV1BK411L7DJ",
    platform: "B站",
    category: "社科人文",
    archetype: "closeup",
    title: "【罗翔】我们为什么要读书？",
    channel: "罗翔说刑法",
    viewsLabel: "2366万播放",
    outlierLabel: "知识顶流",
    videoUrl: "https://www.bilibili.com/video/BV1BK411L7DJ",
    textTag: "人物近景 · 情绪共鸣",
    whyItClicks: "强信任感讲者近景特写配简洁提问，在手机信息流里一眼识别人物 IP 与思想深度。",
    diagramHeadline: "为什么要读书",
  },
  {
    id: "BV1cy4y1k7A2",
    platform: "B站",
    category: "科技复古",
    archetype: "split50",
    title: "【何同学】80年代的电脑能做什么？苹果麦金塔深度体验",
    channel: "老师好我叫何同学",
    viewsLabel: "1641万播放",
    outlierLabel: "跨年代对比",
    videoUrl: "https://www.bilibili.com/video/BV1cy4y1k7A2",
    textTag: "年代物件 · 强对比",
    whyItClicks: "复古经典机器实物特写配现代视角，利用跨时空材质反差瞬间抓停科技与泛大众观众。",
    diagramHeadline: "1984 vs 2026",
  },
  {
    id: "BV1zp4y1U7Z5",
    platform: "B站",
    category: "人物故事",
    archetype: "typography",
    title: "一个人，造出让40亿人震碎的夜晚！",
    channel: "狂阿弥_",
    viewsLabel: "1796万播放",
    outlierLabel: "叙事爆款",
    videoUrl: "https://www.bilibili.com/video/BV1zp4y1U7Z5",
    textTag: "大字钩子 · 强反差",
    whyItClicks: "极具戏剧张力的历史人物定格配醒目短文案，一眼激发“到底发生了什么”的好奇心。",
    diagramHeadline: "40亿人震碎",
  },
  {
    id: "d95J8yzvjbQ",
    platform: "YouTube",
    category: "AI与科技",
    archetype: "spectacle",
    title: "The Thinking Game | Full documentary",
    channel: "Google DeepMind",
    viewsLabel: "4.43亿播放",
    outlierLabel: "250.5x",
    videoUrl: "https://www.youtube.com/watch?v=d95J8yzvjbQ",
    textTag: "3词 · 对称大片",
    whyItClicks: "冷青对称构图 + 孤独背影面对发光巨墙，零废话拉满纪录片大片逼格。",
    diagramHeadline: "THINKING GAME",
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
    videoUrl: "https://www.youtube.com/watch?v=i30jVPqQeOM",
    textTag: "0字 · 双人严肃特写",
    whyItClicks: "零文字却靠两位凝重人脸 + 红框制造“重大危机正在播报”的压迫感。",
    diagramHeadline: "0字情绪压迫",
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
    videoUrl: "https://www.youtube.com/watch?v=R_LlRX299fQ",
    textTag: "2词 · 浅底红箭隐喻",
    whyItClicks: "90% 浅蓝白留白 + 血红坠落曲线，在暗黑信息流里自带 2 倍视觉穿透力。",
    diagramHeadline: "YEN SHOCK",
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
    videoUrl: "https://www.youtube.com/watch?v=oLWGs2WtMZY",
    textTag: "2词 · 50-50 对比",
    whyItClicks: "左吃力人类 vs 右轻松猛兽的 50-50 强反差 + “假肌肉？”神钩子（101.5x）。",
    diagramHeadline: "FAKE MUSCLE?",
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
    videoUrl: "https://www.youtube.com/watch?v=1UufaK3pQMg",
    textTag: "左侧大字 · 权威红条",
    whyItClicks: "左侧超大纯白提问字占 55% + 红条背书，0.3 秒直击群体恐惧。",
    diagramHeadline: "AI 2027?",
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
    videoUrl: "https://www.youtube.com/watch?v=xtqbRt94TTw",
    textTag: "白板手绘 · 红字拐点",
    whyItClicks: "纯白白板简笔画在花哨财经区辨识度无敌，红字“才刚开始”精准刺痛预期。",
    diagramHeadline: "才刚开始",
  },
];
