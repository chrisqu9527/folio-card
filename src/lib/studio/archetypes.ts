/**
 * 基于 217 条播放量 ≥ 100 万的真实爆款封面（中位播放 3.17M，最高 443.2M，
 * 右下角安全区避让率 98.2%）逆向拆解沉淀的 5 大爆款构图原型与硬性视觉参数。
 */

export type ArchetypeId = "closeup" | "spectacle" | "split50" | "evidence" | "typography";

export interface ViralArchetype {
  id: ArchetypeId;
  name: string;
  enName: string;
  share: string;
  outlier: string;
  bestFor: string;
  shotRule: string;
  textRule: string;
  gapRule: string;
  colorRule: string;
  safeRule: string;
  blueprint: string;
  /** 对应到 Cover Studio 排字模式的推荐模板。 */
  studioTemplate: "editorial" | "split" | "fullbleed" | "notes" | "series";
  /** 卡片主视觉真实百万播放案例图。 */
  sampleThumb: string;
  /** 直观短标签：标题放哪。 */
  titlePosLabel: string;
  /** 直观短标签：主体构图位置。 */
  subjectPosLabel: string;
  /** 2 张真实百万播放参考缩略图。 */
  examples: { thumb: string; views: string; note: string }[];
}

export const viralArchetypes: ViralArchetype[] = [
  {
    id: "closeup",
    name: "贴脸情绪特写",
    enName: "Tight Face Close-Up × Crisis Hook",
    share: "41.9%",
    outlier: "均 21.2x · 峰 179.8x",
    bestFor: "人物传记、AI与科技、商业财经、时政",
    shotRule: "人物近景/贴脸特写占画面 40%–55%（单人居左/右，或 DOAC 式左右双人对称夹击正中红块）",
    textRule: "0–4 英文词或 4–8 汉字（1–3 行）；单人放对侧中上/左中，双人锁正中轴；高权威/强表情可 0 字",
    gapRule: "悬念倒计时（如 2027 / 24个月 / 已经开始）或纯情绪凝视，绝不重复原标题",
    colorRule: "背景强制压暗至深黑/深蓝（平均亮度 <70），面部暖光提亮；仅用 1 个正红（#C1121F）或明黄（#FFD166）高亮核心词/数字",
    safeRule: "右下角 22%×22% 区域只留深色衣领或纯黑背景（百万爆款避让率 98.2%），严禁放文字或关键道具",
    blueprint:
      "特写高辨识度人物（焦虑/震惊/凝重直视镜头）占一侧 45%（或左右双人对称夹击正中），背景深度虚化压暗至纯黑或深海蓝，另一侧或正中放置极粗无衬线白字，仅对年份/核心痛点词加正红色块高亮。",
    studioTemplate: "fullbleed",
    sampleThumb: "https://i.ytimg.com/vi/Peih23WVK54/hqdefault.jpg",
    titlePosLabel: "标题：左中 / 正中红块",
    subjectPosLabel: "主体：右侧贴脸 45%",
    examples: [
      { thumb: "https://i.ytimg.com/vi/i30jVPqQeOM/hqdefault.jpg", views: "1078万 · 89.6x", note: "双人严肃特写 · 0字压迫感" },
      { thumb: "https://i.ytimg.com/vi/iaeBnYLNXgQ/hqdefault.jpg", views: "910万 · 64.3x", note: "右人物55% + 左下白块3词" },
    ],
  },
  {
    id: "spectacle",
    name: "电影奇观大片",
    enName: "Cinematic Spectacle × Zero/Minimal Text",
    share: "28.1%",
    outlier: "均 28.0x · 峰 4.43亿",
    bestFor: "历史人文（第一王牌）、科学科普、纪录片",
    shotRule: "单一宏大奇观或极端微距主体占画面 75%–95%，善用微小人物（如 Veritasium 小红衣人）作比例尺放大震撼感",
    textRule: "0–3 个词或 0–6 汉字（零文字占比最高，14.3% 破千万大片全靠 0 字画面），最多 1 行置顶或正底居中极简短语",
    gapRule: "无字沉浸（把悬念全交给标题，封面只制造“这画面太稀缺/太震撼”的视觉停顿）或反常识 3 词禁令",
    colorRule: "电影级自然高对比冷暖光影，或 Veritasium 式极简纯黑/黑板留白配单个发光隐喻，拒绝廉价高饱和滤镜",
    safeRule: "无文字或文字置顶/正底居中，右下角天然为环境暗部/地面",
    blueprint:
      "广角对称史诗奇观或极致微距画面，放入微小人类身影形成强烈尺度对比，采用电影级冷暖自然光影（或极简黑底发光隐喻），全图不加文字或仅在顶部留白处放 2–3 词克制大字。",
    studioTemplate: "fullbleed",
    sampleThumb: "https://i.ytimg.com/vi/QE3R2Mh2My0/hqdefault.jpg",
    titlePosLabel: "标题：0字 或 顶部居中",
    subjectPosLabel: "主体：全幅奇观 85%",
    examples: [
      { thumb: "https://i.ytimg.com/vi/d95J8yzvjbQ/hqdefault.jpg", views: "4.43亿 · 250.5x", note: "冷青对称大片 + 底部3词" },
      { thumb: "https://i.ytimg.com/vi/mSUQ-0iRctM/hqdefault.jpg", views: "1500万 · 38.2x", note: "0字真实历史震撼瞬间" },
    ],
  },
  {
    id: "evidence",
    name: "证据图表地图",
    enName: "Evidence Chart, Whiteboard & Map",
    share: "16.1%",
    outlier: "均 19.5x · 峰 173.0x",
    bestFor: "商业财经（第一王牌）、地缘时政、历史科普",
    shotRule: "核心证据物（暴跌红线、红蓝地缘地图、白板手绘隐喻、多格天体/历史图鉴）占画面 65%–90%",
    textRule: "0–6 词聚焦硬核数字/年份；左上角放 2–4 词定性短句（如 才刚开始 / 没人能离开），图表/箭头占中右视觉中心",
    gapRule: "用一根刺眼红线或粗白箭头指向核心痛点，把复杂宏观/历史逻辑压缩成 1 秒图形",
    colorRule: "两条高转化路线：① 90% 纯白/浅蓝极简底 + 单根血红坠落/冲顶曲线（在暗黑信息流自带 2 倍穿透力）；② 纯红/深蓝高饱和地图 + 粗白箭头",
    safeRule: "图表终点与红字年份控制在画面中右偏上，右下角留白或仅放无信息底边",
    blueprint:
      "极简 90% 纯白/奶油纸白板或高对比红蓝地缘地图，中央画一条极粗的绯红折线或粗白箭头直指痛点区域，左上角配极简黑字短句，全图不超过 3 种主色。",
    studioTemplate: "notes",
    sampleThumb: "https://i.ytimg.com/vi/R_LlRX299fQ/hqdefault.jpg",
    titlePosLabel: "标题：左上 2–4 词",
    subjectPosLabel: "主体：中右红线/地图 75%",
    examples: [
      { thumb: "https://i.ytimg.com/vi/xtqbRt94TTw/hqdefault.jpg", views: "160万 · 9.9x", note: "纯白白板 + 红字拐点曲线" },
      { thumb: "https://i.ytimg.com/vi/NyNhiw32etc/hqdefault.jpg", views: "390万 · 33.9x", note: "纯白多格图鉴 · 逐个解锁感" },
    ],
  },
  {
    id: "split50",
    name: "50-50 对比分屏",
    enName: "50-50 Split Contrast & Face-Off",
    share: "8.3%",
    outlier: "均 20.8x · 峰 101.5x",
    bestFor: "科技评测、古今对比、工具红黑榜、罪案反差",
    shotRule: "画面严格按 50-50（垂直或斜向）一分为二，左右主体各占 40%–45%，形成体积/材质/年代或阵营极端反差",
    textRule: "0–5 词或 2 组短标签（如 2025 vs 2026 / FAKE MUSCLE?）；主标锁正顶居中，对比标签放左右中腰线",
    gapRule: "反差直给（用肉眼可见的极端对比把抽象结论 1 秒可视化，文字只点睛或抛问号）",
    colorRule: "强制冷暖撞色（左暖橙/金黄 vs 右冷蓝/暗黑），或左破败暗调 vs 右高光精装，确保 200px 缩略图分界清晰",
    safeRule: "右侧对比数字/标签上移至垂直居中偏下位置，底边留出至少 22% 高度避开时长角标",
    blueprint:
      "清晰 50-50 分屏构图，左侧暖色调呈现旧状态/低成本/A阵营，右侧冷色调呈现新状态/高成本/B阵营，中间用白色/绯红箭头或细线强化对峙，顶部或中腰留白放极简对比数字。",
    studioTemplate: "split",
    sampleThumb: "https://i.ytimg.com/vi/oLWGs2WtMZY/hqdefault.jpg",
    titlePosLabel: "标题：顶部 / 中腰标签",
    subjectPosLabel: "主体：左暖 45% vs 右冷 45%",
    examples: [
      { thumb: "https://i.ytimg.com/vi/tufNXRHmuls/hqdefault.jpg", views: "305万 · 38.6x", note: "红箭头直指视觉悖论" },
      { thumb: "https://i.ytimg.com/vi/Vrtbxvefnjs/hqdefault.jpg", views: "1140万 · 43.1x", note: "左地图 + 右神秘人物分屏" },
    ],
  },
  {
    id: "typography",
    name: "极简大字报",
    enName: "Minimalist Bold Typography × Hook",
    share: "5.5%",
    outlier: "中位 10.3M · 峰 93.9x",
    bestFor: "AI热梗、科学科普、小红书干货、反常识观点",
    shotRule: "超大粗体文字（或正中高赞神评黑框截图）占画面 35%–55%，搭配单一极简图标、微距物件或反差场景占剩余 45%–65%",
    textRule: "2–5 英文词或 4–8 中文大字（1–3 行），字号大到在 200px 手机小图 0.3 秒读完；左文右图或正中居中",
    gapRule: "强悬念/强利益/社会认同反差（如 10年内消灭人类？ / 古筝计划启动 / 真实高赞神评截图）",
    colorRule: "纯黑或深暗背景压暗 80%+（对比度标准差 >75），用纯白 + 1 个正红/明黄/荧光绿高亮词拉满明度差",
    safeRule: "文字严格锁在左侧、顶部或正中央，右下角完全留黑或留给无信息背景",
    blueprint:
      "深黑或压暗实拍背景，左侧或正中央排版超大无衬线粗体白字（仅 1 个核心词用正红或明黄高亮，或正中放一条高赞神评黑框），另一侧配单一极简高反差物件或反差场景。",
    studioTemplate: "editorial",
    sampleThumb: "https://i.ytimg.com/vi/1UufaK3pQMg/hqdefault.jpg",
    titlePosLabel: "标题：左侧 / 正中大字 45%",
    subjectPosLabel: "主体：单一高反差物件 55%",
    examples: [
      { thumb: "https://i.ytimg.com/vi/NIk_0AW5hFU/hqdefault.jpg", views: "1790万 · 极简标杆", note: "纯黑底 + 两条发光箭头 + 2词" },
      { thumb: "https://i.ytimg.com/vi/ujkD4SxPKOI/hqdefault.jpg", views: "2460万 · 极简红眼", note: "居中几何红眼 + 顶部3词" },
    ],
  },
];

export function archetypeById(id: ArchetypeId): ViralArchetype {
  return viralArchetypes.find((a) => a.id === id) ?? viralArchetypes[0];
}
