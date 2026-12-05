/**
 * 基于 217 条百万播放真实封面逆向拆解沉淀的 5 大爆款构图原型。
 * 严格区分「给用户看的实证说明」与「给生图模型看的纯净视觉指令（modelPrompt）」，
 * 绝不向生图模型泄漏统计数字、频道名或截断符号。
 */
import type { FontId, Palette, TemplateId } from "./model.ts";
import {
  biliArchetypes,
  douyinArchetypes,
  xhsArchetypes,
  ytArchetypes,
  type BiliArchetypeId,
  type DouyinArchetypeId,
  type XhsArchetypeId,
  type YtArchetypeId,
} from "./platform-archetypes.ts";

export { biliArchetypes, douyinArchetypes, xhsArchetypes, ytArchetypes };
export type { BiliArchetypeId, DouyinArchetypeId, XhsArchetypeId, YtArchetypeId };

export type VideoArchetypeId = "depth3d" | "closeup" | "spectacle" | "split50" | "evidence" | "typography";
export type WechatArchetypeId =
  | "wx-cinema"
  | "wx-editorial"
  | "wx-shadow"
  | "wx-compare"
  | "wx-mystery"
  | "wx-collage"
  | "wx-interact"
  | "wx-polaroid";
export type ArchetypeId =
  | VideoArchetypeId
  | WechatArchetypeId
  | XhsArchetypeId
  | DouyinArchetypeId
  | BiliArchetypeId
  | YtArchetypeId;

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
    id: "depth3d",
    name: "3D 景深 · 主体遮字大片",
    enName: "3D Depth Behind-Subject Typography",
    share: "爆款王牌",
    outlier: "IMAX 海报级",
    bestFor: "全平台通用 · AI科技、人物专访、商业深度、认知冲击、数码评测",
    maxTitleChars: 10,
    shotRule: "深邃电影感影棚暗调背景配一束戏剧逆光，人物半身或核心概念主体稳居画面正中，超巨型粗体标题横跨主体背后并被主体边缘自然遮挡 15%–25%，立出震撼 3D 空间层次",
    textRule: "2–6 字极简重磅大字（如「24个月」「彻底变天」），超大号横贯画面中后景；右下暗部可补极小 4–6 字点睛副词",
    gapRule: "人物/主体遮住背后巨字的真实空间穿插感，彻底告别廉价平面贴字，0.3 秒抓死眼球",
    colorRule: "纯黑/午夜蓝影棚底 + 极净拉丝纯白巨字 + 一束熔岩金/冷青逆光点亮主体轮廓",
    safeRule: "核心主体与巨字锁在画面中轴，右下角保留自然暗部避开平台时长与点赞角标",
    modelPrompt:
      "IMAX 电影海报与顶级设计杂志暗黑影棚大片，深邃午夜蓝黑背景配极具层次感的戏剧逆光与体积雾，以极强艺术感染力具象化主题核心视觉主体（细腻金属、玻璃或真实人物质感），画面构图灵动舒展、留出充足呼吸空间让标题与主体优雅呼应，彻底避免死板居中劈字或呆板对称",
    titlePosLabel: "标题：主体背后 3D 穿插巨字",
    subjectPosLabel: "主体：正中遮挡背后大字",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#090b10", ink: "#ffffff", accent: "#f59e0b" },
      titleFont: "sans",
    },
    references: [
      { label: "3D 主体遮字电影海报范式", views: "全平台高点击", note: "发光主体居前遮挡背后巨型白字，层次感与高级感拉满", url: "" },
    ],
  },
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
 * 基于真实跨垂类微信公众号 10 万+ 实证样本沉淀的公众号全垂类爆款流派矩阵（完全去名化，只保留通用视觉密码）。
 */
export const wechatArchetypes: ViralArchetype[] = [
  {
    id: "wx-cinema",
    name: "电影级 0 字隐喻大片",
    enName: "WeChat Editorial Cinema (Zero-Text)",
    share: "10w+ 占比 62.5%",
    outlier: "高级感天花板",
    bestFor: "商业特稿、深度人物、情感关系、宏观财经、科技观察",
    maxTitleChars: 6,
    shotRule: "画面 100% 满幅电影级单焦点叙事大片或概念隐喻摄影，绝不在图上复读长标题，靠一秒击穿情绪的氛围感抢点击",
    textRule: "推荐留空（0 字纯大片），或仅在极暗负空间压 2–4 字电影片名级极简意象词",
    gapRule: "公众号下方自带完整大标题，封面零废话反而最像《人物》《经济学人》顶级特稿，读者信任感拉满",
    colorRule: "电影级 ARRI 影棚暗调（深海蓝黑 / 焦糖暖暗 / 胶片冷灰）配单一束戏剧高光点亮视觉主角",
    safeRule: "核心人物或概念主体严格锁在画面正中 1:1 安全区内，转发微信好友与朋友圈绝不断头",
    modelPrompt:
      "电影级 2.35:1 宽银幕概念摄影与视觉隐喻大片，ARRI Alexa 电影镜头与自然光影层次，画面中央以极强叙事张力具象化主题的核心隐喻场景或单焦点主角，背景大片克制深邃留白，绝无廉价塑料感，堪比《连线》《人物》杂志年度封面大片",
    titlePosLabel: "标题：0 字纯大片（最推荐）",
    subjectPosLabel: "主体：正中 1:1 电影焦点",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#0d1117", ink: "#f8fafc", accent: "#eab308" },
      titleFont: "serif",
    },
    references: [
      { label: "科技与商业深度特稿 10万+ 实证", views: "62.5% 爆款采用", note: "零正文标题，靠极强氛围实拍或概念隐喻瞬间停住手指", url: "" },
    ],
  },
  {
    id: "wx-editorial",
    name: "左文右图杂志实拍",
    enName: "WeChat Editorial Split",
    share: "新号主力",
    outlier: "多篇 10万+ 验证",
    bestFor: "公众号新号/中小号、深度干货、AI与职场观察（防 AI 限流）",
    maxTitleChars: 16,
    shotRule: "右侧 45%（刚好 1:1 正方形）放真实杂志级主视觉摄影或概念静物特写，左侧 55% 自然延展为极干净的高级杂志留白排版区",
    textRule: "8–16 字分 2–3 行左对齐粗体无衬线，核心爆点词放大并用 1 个与右侧主体呼应的高级撞色点亮",
    gapRule: "大号可不写字，新号/中小号靠左侧杂志排版 + 重点色在推荐流抢点击率，同时右侧 1:1 裁切零裁字",
    colorRule: "高明度编辑杂志风或深藏青高级留白，严格 1 个深基础色 + 1 个画面取色点睛色",
    safeRule: "头条发 2.35:1 图文并茂，次条/转发裁右侧 1:1 完整保留实拍主体、文字零侵入",
    modelPrompt:
      "顶级编辑杂志摄影与电影级视觉隐喻构图，画面右侧45%为100%紧扣主题核心意象的极具质感与戏剧光影的真实主体特写（绝不画无关的办公桌或空房间），左侧55%自然延展为与主体同色系的干净高级留白背景用于杂志级主次反差大字排版，构图克制、光影通透",
    titlePosLabel: "标题：左侧 55% 杂志左对齐",
    subjectPosLabel: "主体：右侧 45%（1:1 区）",
    studioPreset: {
      template: "split",
      palette: { paper: "#f8f7f4", ink: "#182b49", accent: "#a45a2a" },
      titleFont: "sans",
    },
    references: [
      { label: "杂志实拍左文右图范例", views: "多篇 10万+ 验证", note: "左侧纯白留白排重点色标题，右侧 1:1 自然光实拍主体", url: "" },
    ],
  },
  {
    id: "wx-shadow",
    name: "暗黑影棚 · 背后巨字景深",
    enName: "WeChat Studio Depth Typography",
    share: "数码/AI 爆款",
    outlier: "3D 遮挡高级感",
    bestFor: "AI 工具评测、数码硬件、重磅新品拆解、硬核技术深度",
    maxTitleChars: 12,
    shotRule: "深黑或午夜蓝影棚背景 + 一束轮廓逆光，居中放置 1 个高质感硬件/概念装置特写，背后压着巨型标题文字并被主体边缘自然遮挡 15%–25%",
    textRule: "仅放 1 个核心产品词或 4–8 字极简重磅短词，超大极粗字体置于主体后方形成杂志 3D 景深",
    gapRule: "主体压住巨字的 3D 空间穿插感一眼拉满专业度，在微信白底信息流里形成极强黑金/霓虹视觉跳脱",
    colorRule: "纯黑/深蓝影棚底 + 极净白或微透明金属质感巨字 + 1 抹冷青/熔岩金边缘轮廓光",
    safeRule: "主体与巨字整体居中锁在 1:1 中心区，2.35:1 与 1:1 转发同样炸裂",
    modelPrompt:
      "顶级科技与商业杂志暗黑影棚大片，深邃午夜蓝黑背景配合锐利轮廓逆光与电影体积光，极具质感地呈现紧扣主题的核心概念装置或人物微距特写（书本/硬件表面保持极简纯净无字），画面构图灵动大气、留出舒展的光影呼吸空间与主标题优雅呼应，绝不死板遮挡文字",
    titlePosLabel: "标题：主体背后 3D 穿插巨字",
    subjectPosLabel: "主体：居中影棚特写遮挡文字",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#090b10", ink: "#ffffff", accent: "#38bdf8" },
      titleFont: "sans",
    },
    references: [
      { label: "数码测评 10万+ 实证", views: "实测 10万+", note: "纯黑轮廓光底 + 居中硬件特写压住背后空心/实心巨字", url: "" },
    ],
  },
  {
    id: "wx-compare",
    name: "A vs B 强对比冲突图",
    enName: "WeChat Visual Contrast",
    share: "高点击收割",
    outlier: "0.2 秒看懂冲突",
    bestFor: "健康医疗科普、理财避坑、商业复盘、认知反转、工具横评",
    maxTitleChars: 10,
    shotRule: "画面左右清晰分屏对比（左侧正常/旧状态 vs 右侧异常/新突破），中间用醒目高饱和箭头或发光分割线制造强烈视觉冲突",
    textRule: "2–8 字反差短词（如「健康 → 病变」「普通人 → 超级个体」），字号极大、高对比色突出右侧爆点",
    gapRule: "人脑对“对比”毫无抵抗力，一眼看懂反差结果，天然逼着读者点进去看“到底怎么回事”",
    colorRule: "干净浅灰或深炭底，左冷静中性色 vs 右高饱和警示红/琥珀金/荧光绿强烈对冲",
    safeRule: "左右核心对比主体紧靠中轴线，确保 1:1 转发方图同时框进两边的冲突瞬间",
    modelPrompt:
      "高冲击力科普与商业杂志双面对比大片，画面左右清晰呈现同一主题的两种极端视觉状态反差（左正常/传统冷静色调 vs 右惊人变化/高饱和焦点色调），中间以精致醒目的设计感箭头或光束分割强化因果冲突，构图极度干净清晰、材质真实细腻",
    titlePosLabel: "标题：反差爆点短词",
    subjectPosLabel: "主体：左右强反差对照",
    studioPreset: {
      template: "split",
      palette: { paper: "#f3f4f6", ink: "#111827", accent: "#ef4444" },
      titleFont: "huangyou",
    },
    references: [
      { label: "健康科普 10万+ 实证", views: "实测 10万+", note: "左正常 vs 右病变 + 粗红箭头 + 2字巨号警示词", url: "" },
    ],
  },
  {
    id: "wx-mystery",
    name: "实景悬念问号贴纸（?）",
    enName: "WeChat Mystery Silhouette",
    share: "好奇心必杀",
    outlier: "高点击悬念钩",
    bestFor: "生活干货、母婴美食、辟谣揭秘、省钱攻略、意想不到的真相",
    maxTitleChars: 8,
    shotRule: "极具生活代入感的真实高清实拍场景中，把“关键答案物体”抠成高饱和荧光色块剪影贴纸，并打上巨大醒目的白色问号「?」",
    textRule: "仅在剪影上放巨大「?」或 3–6 字高悬念短词（如「竟然是它？」「别再买错」），把好奇心拉满",
    gapRule: "真实日常场景建立信任，突然被遮住的“答案剪影 + ?”制造最强信息缺口，点击率极高",
    colorRule: "高明度真实生活自然光背景 + 高饱和宝蓝/荧光紫/正红剪影贴纸 + 极净白问号",
    safeRule: "带问号的剪影答案主体严格位于画面正中 1:1 区域内，手机小图一眼看见问号",
    modelPrompt:
      "真实高清生活纪实摄影结合波普贴纸悬念设计，画面为极具代入感的自然光实景特写，将画面正中央代表文章谜底的核心物体替换为高饱和宝蓝或亮橙色磨砂剪影贴纸并配以清晰精致的巨大纯白问号图标，制造极强视觉好奇心与点击悬念，其余场景真实自然",
    titlePosLabel: "标题：巨大 ? / 悬念短词",
    subjectPosLabel: "主体：实景中荧光剪影谜底",
    studioPreset: {
      template: "fullbleed",
      palette: { paper: "#f8fafc", ink: "#0f172a", accent: "#6366f1" },
      titleFont: "sans",
    },
    references: [
      { label: "生活母婴 10万+ 实证", views: "实测 10万+", note: "真实场景中把谜底物体做成高饱和剪影 + 巨大问号 ?", url: "" },
    ],
  },
  {
    id: "wx-collage",
    name: "复古编辑拼贴 / 档案纪实风",
    enName: "WeChat Editorial Collage",
    share: "人文收藏主力",
    outlier: "《经济学人》质感",
    bestFor: "历史人物、读书拆书、深度社会观察、思想随笔、文化专栏",
    maxTitleChars: 12,
    shotRule: "做旧暖纸纹或《经济学人》杂志混合媒介拼贴风：黑白历史胶片人物/文物与高饱和朱砂红、金箔几何元素碰撞，自带收藏级人文厚度",
    textRule: "4–10 字极具文学张力的宋体/黑体主标，搭配极小朱砂红印章或期刊号细节",
    gapRule: "在千篇一律的科技蓝和塑料感封面里一眼脱颖而出，天然自带“这篇有深度、值得转发收藏”的文化光环",
    colorRule: "暖米纸底 / 炭黑胶片 + 1 抹高饱和朱砂红或复古钴蓝拼贴色块点睛",
    safeRule: "核心拼贴人物与大字居中偏右布局，2.35:1 舒展大气、1:1 同样像精致书封",
    modelPrompt:
      "《经济学人》与《纽约客》杂志级混合媒介编辑拼贴艺术，细腻复古宣纸或印刷网点肌理，将紧扣主题的历史/文化黑白胶片主体与现代极简几何色块、一抹高饱和朱砂红或暗金点缀巧妙拼贴重组，构图极具艺术张力与文化高级感，留出精致杂志标题空间",
    titlePosLabel: "标题：杂志宋体/衬线主标",
    subjectPosLabel: "主体：复古胶片×几何拼贴",
    studioPreset: {
      template: "editorial",
      palette: { paper: "#f3ede2", ink: "#1c1917", accent: "#b91c1c" },
      titleFont: "serif",
    },
    references: [
      { label: "人文思想专栏高收藏范例", views: "高转发收藏率", note: "纸纹肌理 + 黑白胶片局部朱砂红拼贴，文化质感极强", url: "" },
    ],
  },
  {
    id: "wx-interact",
    name: "破次元互动杂志风",
    enName: "WeChat IP Interaction",
    share: "个人IP主力",
    outlier: "高辨识审美",
    bestFor: "强个人IP号、会露脸创作者、AI工具实测、设计审美头条",
    maxTitleChars: 12,
    shotRule: "高明度柔光工作室底，真人或专属 IP 形象居中偏右出镜，并与画面里的概念实物/插画道具产生真实物理互动",
    textRule: "只写 1 个极简产品/模型名或核心词，绝不写长句情绪口号；文字放人物后方做杂志遮挡景深",
    gapRule: "把抽象卖点做成一眼看懂的实物隐喻，靠高级审美与真人出镜拉高信任感",
    colorRule: "浅薄荷绿、奶油白或浅紫白清新柔光为主，大字用同色系垂直渐变融入背景",
    safeRule: "主体集中在正中，2.35:1 用单行大字，1:1 转发/合集居中不切头切字",
    modelPrompt:
      "高辨识度现代编辑杂志大片构图，高明度清透柔光工作室背景，画面中右侧呈现100%紧扣主题的真人或概念主体与立体道具产生破次元物理互动，主体背后自然遮挡精致的同色系杂志大字，光影层次饱满富有纵深感",
    titlePosLabel: "标题：背后景深产品短词",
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
    shotRule: "高饱和纯色拍立得相框配中央 3D 图标/概念雕塑，或青蓝科技渐变横幅配精致品牌栏目标签",
    textRule: "仅放 2–4 字极简栏目词（干货 / 实测 / AI）或单个英文工具名，白色粗斜体压底，绝不堆长句",
    gapRule: "靠高度统一的系列化边框和 3D 符号建立账号肌肉记忆，老读者刷订阅号一眼认出",
    colorRule: "高饱和橙/钴蓝/正红相框或冷调青蓝科技渐变，干净明亮、商业效率感强",
    safeRule: "1:1 拍立得构图天然 100% 适配转发和次条，零裁切风险",
    modelPrompt:
      "现代品牌视觉海报与高端3D概念艺术构图，画面中央呈现100%紧扣主题核心隐喻的单个高质感3D雕塑、科技装置或概念符号主体（材质细腻、光影锐利），周围环绕高级纯色或柔和渐变光影空间与精致视觉边框，聚焦度极强",
    titlePosLabel: "标题：2–4 字栏目词 / 工具名",
    subjectPosLabel: "主体：居中 3D 图标/雕塑",
    studioPreset: {
      template: "series",
      palette: { paper: "#f6f8fc", ink: "#0f2942", accent: "#2563eb" },
      titleFont: "huangyou",
    },
    references: [
      { label: "拍立得与 3D 品牌横幅范例", views: "日更效率号主力", note: "青蓝科技渐变+3D符号+单产品词 / 1:1纯色拍立得栏目框", url: "" },
    ],
  },
];

export const allArchetypes: ViralArchetype[] = [
  ...wechatArchetypes,
  ...xhsArchetypes,
  ...douyinArchetypes,
  ...biliArchetypes,
  ...ytArchetypes,
  ...viralArchetypes,
];

/** 按平台返回完全独立的专属爆款流派库，绝不把不同平台的封面套路混在一起。 */
export function archetypesForPlatform(platformId: string): ViralArchetype[] {
  switch (platformId) {
    case "wechat":
      return wechatArchetypes;
    case "xhs":
      return xhsArchetypes;
    case "douyin":
    case "channels":
      return douyinArchetypes;
    case "bili":
      return biliArchetypes;
    case "youtube":
      return ytArchetypes;
    default:
      return biliArchetypes;
  }
}

export function archetypeById(id: ArchetypeId): ViralArchetype {
  return allArchetypes.find((a) => a.id === id) ?? biliArchetypes[0];
}
