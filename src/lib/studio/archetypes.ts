/**
 * 基于 217 条百万播放真实封面逆向拆解沉淀的 5 大爆款构图原型。
 * 严格区分「给用户看的实证说明」与「给生图模型看的纯净视觉指令（modelPrompt）」，
 * 绝不向生图模型泄漏统计数字、频道名或截断符号。
 */
import type { FontId, Palette, TemplateId } from "./model.ts";

export type VideoArchetypeId = "closeup" | "spectacle" | "split50" | "evidence" | "typography";
export type WechatArchetypeId = "wx-editorial" | "wx-interact" | "wx-polaroid";
export type ArchetypeId = VideoArchetypeId | WechatArchetypeId;

export interface ViralArchetype {
  id: ArchetypeId;
  name: string;
  enName: string;
  share: string;
  outlier: string;
  bestFor: string;
  /** 建议主标题最大汉字数（用于界面字数红绿灯体检）。 */
  maxTitleChars: number;
  shotRule: string;
  textRule: string;
  gapRule: string;
  colorRule: string;
  safeRule: string;
  /** 纯净的生图视觉指令（不含任何统计数字、人名、年份样本说明）。 */
  modelPrompt: string;
  titlePosLabel: string;
  subjectPosLabel: string;
  /** 选中该原型时，代码排字画布自动联动的视觉预设（让出图与排字风格统一）。 */
  studioPreset: {
    template: TemplateId;
    palette: Palette;
    titleFont: FontId;
  };
  /** 真实参考案例文字拆解与原链接（不引用第三方版权截图，完全合规）。 */
  references: { label: string; views: string; note: string; url: string }[];
}

export const viralArchetypes: ViralArchetype[] = [
  {
    id: "closeup",
    name: "贴脸情绪特写",
    enName: "Tight Face Close-Up",
    share: "41.9%",
    outlier: "均 21.2x",
    bestFor: "人物深读、AI与科技、商业财经、时政",
    maxTitleChars: 8,
    shotRule: "人物近景或贴脸特写占画面 45%（居左或居右），表情凝重、震惊或直视镜头",
    textRule: "4–8 个汉字（1–2 行），放人物对侧中上或正中，仅对 1 个核心词用正红或明黄高亮",
    gapRule: "用悬念倒计时或情绪冲突与原标题形成信息差，不复读长标题",
    colorRule: "背景深黑或深海蓝压暗，面部暖光提亮，右下角留深色衣领或暗部",
    safeRule: "右下角 22% 区域严禁放文字或关键道具",
    modelPrompt:
      "电影级特写构图，人物近景面孔占画面一侧约45%，神情专注凝重直视镜头，面部有清晰的暖色主光与真实皮肤质感，背景深度虚化并压暗为深黑或深海蓝色，另一侧留出干净的暗色负空间，右下角保持深色暗部留白",
    titlePosLabel: "标题：左中 / 对侧中上",
    subjectPosLabel: "主体：贴脸特写 45%",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#12151a", ink: "#f5f5f7", accent: "#e63946" },
      titleFont: "huangyou",
    },
    references: [
      { label: "CNN AI 访谈", views: "1078万 · 89.6x", note: "双人凝重特写，0字压迫感", url: "https://www.youtube.com/watch?v=i30jVPqQeOM" },
      { label: "罗翔：为何读书", views: "B站 2366万", note: "高信任感人物近景配极简短问", url: "https://www.bilibili.com/video/BV1BK411L7DJ" },
    ],
  },
  {
    id: "spectacle",
    name: "电影奇观大片",
    enName: "Cinematic Spectacle",
    share: "28.1%",
    outlier: "均 28.0x",
    bestFor: "历史人文、科学科普、纪录片",
    maxTitleChars: 6,
    shotRule: "单一宏大场景或极端微距占画面 80%–95%，用微小人物作比例尺放大震撼感",
    textRule: "0–6 个汉字（可 0 字纯视觉冲击），最多 1 行置顶或居中偏上，不与主体争焦点",
    gapRule: "用稀缺奇观停住手指，把解释与悬念交给视频标题",
    colorRule: "电影级自然冷暖高对比光影，克制高级，拒绝廉价高饱和滤镜",
    safeRule: "画面底部与右下角保持自然环境暗部，无关键信息",
    modelPrompt:
      "广角对称电影级史诗奇观画面，宏大主体占画面85%以上，画面中放入一个极小的人物剪影形成强烈尺度对比，采用克制的电影冷暖自然光影与真实空气透视，顶部或一侧保留干净的天空或暗部留白空间，右下角保持自然暗部",
    titlePosLabel: "标题：0字 或 顶部极简",
    subjectPosLabel: "主体：全幅奇观 85%",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#141618", ink: "#f6f3eb", accent: "#d9b66b" },
      titleFont: "serif",
    },
    references: [
      { label: "The Thinking Game", views: "4.43亿 · 250.5x", note: "冷青对称大片配极简 3 词", url: "https://www.youtube.com/watch?v=d95J8yzvjbQ" },
      { label: "黑神话：悟空实机", views: "B站 6591万", note: "0字纯东方史诗奇观构图", url: "https://www.bilibili.com/video/BV1x54y1e7zf" },
    ],
  },
  {
    id: "evidence",
    name: "证据图表地图",
    enName: "Evidence & Whiteboard",
    share: "16.1%",
    outlier: "均 19.5x",
    bestFor: "商业财经、地缘历史、硬核科普、小红书干货",
    maxTitleChars: 8,
    shotRule: "核心视觉证据（红线拐点曲线、红蓝地缘地图、手绘白板隐喻）占画面 70%–85%",
    textRule: "4–8 个汉字聚焦核心拐点或数字，放左上角，图表与箭头占中右视觉中心",
    gapRule: "用一根刺眼红线或粗箭头把复杂逻辑压缩成 1 秒图形",
    colorRule: "90% 纯白/暖纸白板底配黑线简笔与单根正红曲线，在暗黑信息流穿透力翻倍",
    safeRule: "图表终点控制在画面中右偏上，右下角留白",
    modelPrompt:
      "极简暖白纸面与手绘编辑插画风格，90%干净浅色留白背景，画面中右侧绘制极清晰的黑色简笔视觉隐喻与一条醒目的绯红色折线或粗箭头指向核心拐点，左上角留出充足空白，全图不超过三种主色，简洁锐利",
    titlePosLabel: "标题：左上角 4–8 字",
    subjectPosLabel: "主体：中右红线/地图 75%",
    studioPreset: {
      template: "notes",
      palette: { paper: "#f6f3eb", ink: "#1b1d1f", accent: "#c1121f" },
      titleFont: "sans",
    },
    references: [
      { label: "Bloomberg 日元危机", views: "140万 · 53.5x", note: "90% 浅底配血红坠落隐喻", url: "https://www.youtube.com/watch?v=R_LlRX299fQ" },
      { label: "Casual Finance 白板", views: "160万 · 9.9x", note: "纯白手绘白板在财经区辨识度极高", url: "https://www.youtube.com/watch?v=xtqbRt94TTw" },
    ],
  },
  {
    id: "split50",
    name: "50-50 对比分屏",
    enName: "50-50 Split Contrast",
    share: "8.3%",
    outlier: "均 20.8x",
    bestFor: "科技评测、古今对比、工具红黑榜、反差叙事",
    maxTitleChars: 8,
    shotRule: "画面严格按 50-50 左右一分为二，两侧主体各占 45%，形成年代/材质/强弱极端反差",
    textRule: "4–8 个汉字或 2 组短标签放顶部居中或中腰线，绝不贴右下角",
    gapRule: "用肉眼可见的左右极端反差一秒可视化结论",
    colorRule: "强制左暖橙金黄 vs 右冷蓝暗黑撞色，确保 200px 缩略图分界线依然清晰",
    safeRule: "右侧标签抬高至垂直居中偏上，底部留出 22% 安全区",
    modelPrompt:
      "清晰的50比50左右垂直分屏对比构图，左侧采用温暖橙黄色调呈现旧状态或对比甲方，右侧采用冷蓝暗色调呈现新状态或对比乙方，两侧主体大小相当形成强烈的视觉反差，中间分界利落清晰，顶部留出简洁空间，底部保持干净",
    titlePosLabel: "标题：顶部居中 / 中腰",
    subjectPosLabel: "主体：左暖 45% vs 右冷 45%",
    studioPreset: {
      template: "split",
      palette: { paper: "#14161a", ink: "#f4f5f7", accent: "#ff8c42" },
      titleFont: "huangyou",
    },
    references: [
      { label: "人类为何比动物弱", views: "110万 · 101.5x", note: "左弱右强 50-50 卡通反差", url: "https://www.youtube.com/watch?v=oLWGs2WtMZY" },
      { label: "何同学 80年代麦金塔", views: "B站 1641万", note: "跨年代复古物件强烈材质对比", url: "https://www.bilibili.com/video/BV1cy4y1k7A2" },
    ],
  },
  {
    id: "typography",
    name: "极简大字报",
    enName: "Bold Typography Hook",
    share: "5.5%",
    outlier: "中位 10.3M",
    bestFor: "AI热梗、小红书干货、反常识观点、科技科普",
    maxTitleChars: 10,
    shotRule: "超大粗体文字占画面 40%–50%，搭配单一极简高反差物件或场景占 50%–60%",
    textRule: "4–10 个中文大字（1–3 行），字号大到 200px 手机小图 0.3 秒读完",
    gapRule: "强悬念、强利益或黑色幽默反差直击痛点",
    colorRule: "纯黑或深暗底压暗 80% 以上，纯白大字加 1 个正红或明黄高亮词",
    safeRule: "大字锁在左侧或正中偏上，右下角完全留暗",
    modelPrompt:
      "极简高对比杂志海报底图，纯黑或深暗压暗背景，画面一侧放置单个极具辨识度与质感的核心物件或发光几何隐喻，另一侧保留50%以上极度干净的纯暗色负空间用于排版超大粗体标题，光影锐利克制",
    titlePosLabel: "标题：左侧大字 45%",
    subjectPosLabel: "主体：单一高反差物件 55%",
    studioPreset: {
      template: "editorial",
      palette: { paper: "#0f1115", ink: "#ffffff", accent: "#ccff00" },
      titleFont: "sans",
    },
    references: [
      { label: "BBC AI2027 警示", views: "1170万 · 93.9x", note: "左侧 55% 超大提问白字配红条", url: "https://www.youtube.com/watch?v=1UufaK3pQMg" },
      { label: "Veritasium 超光速", views: "1790万", note: "纯黑底双发光箭头配 2 词极简钩子", url: "https://www.youtube.com/watch?v=NIk_0AW5hFU" },
    ],
  },
];

/**
 * 基于 21 篇头部微信公众号实战封面样本沉淀的 3 大公众号专属实证流派（完全去名化，只保留通用版式规律）。
 */
export const wechatArchetypes: ViralArchetype[] = [
  {
    id: "wx-editorial",
    name: "左文右图杂志实拍",
    enName: "WeChat Editorial Split",
    share: "新号主力",
    outlier: "3篇10万+实证",
    bestFor: "公众号新号/中小号、深度干货、AI与职场观察（防 AI 限流）",
    maxTitleChars: 19,
    shotRule: "右侧 42%（刚好 1:1 正方形）放真实摄影照片或产品实拍，左侧 58% 向左延展纯白/浅灰干净留白排版区",
    textRule: "12–19 个字分 2–3 行左对齐粗体无衬线，各行同字号，用 1 个和右侧画面呼应的重点色高亮关键词；顶部放极小账号名",
    gapRule: "大号可不写字，新号/中小号必须靠清晰标题+重点色在推荐流抢点击率，同时右侧 1:1 裁切零裁字",
    colorRule: "高明度自然光实拍风，严格 1 个深基础色（如深藏青）+ 1 个画面取色重点色（如暖棕/砖橙/钴蓝）",
    safeRule: "头条发 900×383 图文并茂，次条/合集裁右侧 1:1 完整保留实拍主体、文字零侵入",
    modelPrompt:
      "高级编辑杂志摄影与电影级视觉隐喻构图，画面右侧45%为100%紧扣主题核心意象的极具质感与戏剧光影的真实主体特写（绝不画无关的办公桌或空房间），左侧55%自然延展为与主体同色系的干净高级留白背景用于杂志级大字排版，构图克制、光影通透、高级编辑美学",
    titlePosLabel: "标题：左侧 58% 左对齐",
    subjectPosLabel: "主体：右侧 42%（1:1 区）",
    studioPreset: {
      template: "split",
      palette: { paper: "#f8f7f4", ink: "#182b49", accent: "#a45a2a" },
      titleFont: "sans",
    },
    references: [
      { label: "杂志实拍左文右图范例", views: "多篇 10万+ 验证", note: "左侧纯白留白排3行深蓝暖棕标题，右侧1:1自然光实拍主体", url: "" },
    ],
  },
  {
    id: "wx-interact",
    name: "破次元互动杂志风",
    enName: "WeChat IP Interaction",
    share: "个人IP主力",
    outlier: "高辨识审美",
    bestFor: "强个人IP号、AI工具实测、设计审美与评测头条",
    maxTitleChars: 12,
    shotRule: "高明度柔光工作室底，真人或专属 IP 形象居中偏右出镜，并与画面里的概念实物/插画道具产生真实物理互动",
    textRule: "只写 1 个极简产品/模型名或核心词（如 Douyin CLI / 角色设定模板），绝不写长句情绪口号；文字放人物后方做杂志遮挡景深",
    gapRule: "把抽象卖点做成一眼看懂的实物隐喻（拍立得墙、对比滑块、终端玻璃屏），靠高级审美拉高信任感",
    colorRule: "浅薄荷绿、奶油白或浅紫白清新柔光为主，大字用同色系垂直渐变融入背景",
    safeRule: "主体集中在正中，2.35:1 用单行大字，1:1 转发/合集重排为双行居中不切头切字",
    modelPrompt:
      "高辨识度现代编辑杂志大片构图，画面中右侧呈现100%紧扣主题的核心概念装置、真实场景或人物破次元动态互动，光影层次饱满富有纵深感，背景干净通透并与主体色彩形成高级对比，顶部或一侧留出精致的杂志级主标题排版空间",
    titlePosLabel: "标题：顶部居中产品短词",
    subjectPosLabel: "主体：居中偏右破次元互动",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#eef6f2", ink: "#24473b", accent: "#4e8c72" },
      titleFont: "sans",
    },
    references: [
      { label: "柔光破次元互动范例", views: "高辨识个人IP", note: "浅薄荷柔光+人物与概念实物互动+背后渐变产品名", url: "" },
    ],
  },
  {
    id: "wx-polaroid",
    name: "拍立得栏目框 / 3D 品牌风",
    enName: "WeChat Polaroid & 3D Brand",
    share: "日更效率主力",
    outlier: "系列化强识别",
    bestFor: "日更干货号、职场效率、工具合集、矩阵次条批量出图",
    maxTitleChars: 6,
    shotRule: "高饱和纯色拍立得相框配中央 3D 图标/Q版吉祥物，或青蓝科技渐变横幅配左上角品牌双拼角标",
    textRule: "仅放 2–4 字极简栏目词（干货 / 实测 / AI / CLI）或单个英文工具名，白色粗斜体压底，绝不堆长句",
    gapRule: "靠高度统一的系列化边框和 3D 符号建立账号肌肉记忆，老读者刷订阅号一眼认出",
    colorRule: "高饱和橙/钴蓝/正红相框或冷调青蓝科技渐变，干净明亮、商业效率感强",
    safeRule: "1:1 拍立得构图天然 100% 适配转发和次条，零裁切风险",
    modelPrompt:
      "现代品牌视觉海报与高端3D概念艺术构图，画面中央呈现100%紧扣主题核心隐喻的单个高质感3D雕塑、科技装置或概念符号主体（材质细腻、光影锐利），周围环绕高级纯色或柔和渐变光影空间与精致视觉边框，聚焦度极强",
    titlePosLabel: "标题：2–4 字栏目词 / 工具名",
    subjectPosLabel: "主体：居中 3D 图标/吉祥物",
    studioPreset: {
      template: "series",
      palette: { paper: "#f6f8fc", ink: "#0f2942", accent: "#2563eb" },
      titleFont: "huangyou",
    },
    references: [
      { label: "拍立得与 3D 品牌横幅范例", views: "日更效率号主力", note: "青蓝科技渐变+3D吉祥物+单产品词 / 1:1纯色拍立得2字栏目框", url: "" },
    ],
  },
];

export const allArchetypes: ViralArchetype[] = [...viralArchetypes, ...wechatArchetypes];

export function archetypeById(id: ArchetypeId): ViralArchetype {
  return allArchetypes.find((a) => a.id === id) ?? viralArchetypes[0];
}
