/**
 * 基于 85 张真实高播封面（YouTube 5 大赛道 Outlier 75 张 + B站高播热门 10 张）
 * 逆向拆解沉淀的 5 大爆款封面构图原型与硬性视觉参数。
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
}

export const viralArchetypes: ViralArchetype[] = [
  {
    id: "closeup",
    name: "贴脸情绪特写",
    enName: "Tight Face Close-Up × Crisis Hook",
    share: "32.9%（28/85）",
    outlier: "均 15.3x · 峰值 89.6x",
    bestFor: "AI、商业财经、时政、人物深度解读",
    shotRule: "人物近景/贴脸特写占画面 40%–55%（单人居左/右，或双人对称分居左右夹击中间文字）",
    textRule: "0–4 英文词或 4–8 汉字（1–3 行）；单人放对侧中上/左中，双人锁正中轴；高权威/强表情可 0 字",
    gapRule: "悬念倒计时（如 2027 / 24个月 / 已经开始）或纯情绪凝视，绝不重复原标题",
    colorRule: "背景强制压暗至深黑/深蓝（平均亮度 <70），面部暖光提亮；仅用 1 个正红（#C1121F）或明黄（#FFD166）高亮核心词/数字",
    safeRule: "右下角 22%×22% 区域只留深色衣领或纯黑背景，严禁放文字或关键道具",
    blueprint:
      "特写高辨识度人物（焦虑/震惊/凝重直视镜头）占一侧 45%，背景深度虚化压暗至纯黑或深海蓝，另一侧或正中放置极粗无衬线白字，仅对年份/核心痛点词加正红色块高亮。",
    studioTemplate: "fullbleed",
  },
  {
    id: "spectacle",
    name: "电影奇观大片",
    enName: "Cinematic Spectacle × Zero/Minimal Text",
    share: "23.5%（20/85）",
    outlier: "均 23.4x · 峰值 153.8x",
    bestFor: "历史人文（第一王牌）、科技奇观、纪录片",
    shotRule: "单一宏大奇观或极端微距主体占画面 75%–95%，善用微小人物/手指作比例尺放大震撼感",
    textRule: "0–3 个词或 0–6 汉字（零文字占比最高），最多 1 行置顶居中或正底居中极简短语，不与奇观争焦点",
    gapRule: "无字沉浸（把悬念全交给标题，封面只制造“这画面太稀缺/太震撼”的视觉停顿）或反常识 3 词禁令",
    colorRule: "电影级自然高对比冷暖光影（冷灰天配黑烟、纯黑底配微距、暖金逆光配冷蓝），拒绝廉价网感高饱和滤镜",
    safeRule: "无文字或文字置顶居中，右下角天然为环境暗部/地面",
    blueprint:
      "广角对称史诗奇观或极致微距画面，放入微小人类身影形成强烈尺度对比，采用电影级冷暖自然光影，全图不加文字或仅在顶部留白处放 2–3 词克制大字。",
    studioTemplate: "fullbleed",
  },
  {
    id: "split50",
    name: "50-50 对比分屏",
    enName: "50-50 Split Contrast & Face-Off",
    share: "17.6%（15/85）",
    outlier: "均 7.5x · 峰值 38.6x",
    bestFor: "时政阵营、科技评测、古今对比、工具红黑榜",
    shotRule: "画面严格按 50-50（垂直或斜向）一分为二，左右主体各占 40%–45%，形成体积/材质/年代或阵营极端反差",
    textRule: "2–5 词或 2 组短标签（如 2025 vs 2026 / 1877 → 2026）；主标锁正顶居中，对比标签放左右中腰线",
    gapRule: "反差直给（用肉眼可见的极端对比把抽象结论 1 秒可视化，文字只点睛或抛问号）",
    colorRule: "强制冷暖撞色（左暖橙/金黄 vs 右冷蓝/暗黑），或左破败暗调 vs 右高光精装，确保 200px 缩略图分界清晰",
    safeRule: "右侧对比数字/标签上移至垂直居中偏下位置，底边留出至少 22% 高度避开时长角标",
    blueprint:
      "清晰 50-50 分屏构图，左侧暖色调呈现旧状态/低成本/A阵营，右侧冷色调呈现新状态/高成本/B阵营，中间用白色/绯红箭头或细线强化对峙，顶部或中腰留白放极简对比数字。",
    studioTemplate: "split",
  },
  {
    id: "evidence",
    name: "证据图表地图",
    enName: "Evidence Chart, Whiteboard & Map",
    share: "12.9%（11/85）",
    outlier: "均 7.9x · 峰值 14.5x",
    bestFor: "商业财经（第一王牌）、地缘历史、硬核科普",
    shotRule: "核心证据物（暴跌红线、红蓝对峙地图、白板简笔画隐喻、历史年份拼贴）占画面 65%–90%",
    textRule: "0–6 词聚焦硬核数字/年份；左上角放 2–4 词定性短句（如 才刚开始 / 没人能离开），图表/箭头占中右视觉中心",
    gapRule: "用一根刺眼红线或粗白箭头指向核心痛点，把复杂宏观/历史逻辑压缩成 1 秒图形",
    colorRule: "两条高转化路线：① 90% 纯白/奶油纸白板 + 黑线简笔画 + 正红曲线；② 纯红/深蓝高饱和地图 + 粗白箭头",
    safeRule: "图表终点与红字年份控制在画面中右偏上，右下角留白或仅放无信息底边",
    blueprint:
      "极简纯白/奶油纸白板或高对比红蓝地缘地图，中央画一条极粗的绯红折线或粗白箭头直指痛点区域，左上角配极简黑字短句，全图不超过 3 种主色。",
    studioTemplate: "notes",
  },
  {
    id: "typography",
    name: "极简大字报",
    enName: "Minimalist Bold Typography × Hook",
    share: "12.9%（11/85）",
    outlier: "均 19.3x · 峰值 119.3x",
    bestFor: "科技热梗、财经观点、小红书干货、反常识选题",
    shotRule: "超大粗体文字占画面 35%–50%，搭配单一极简图标、微距物件或反差场景占剩余 50%–65%",
    textRule: "2–5 英文词或 4–8 中文大字（1–3 行），字号大到在 200px 手机小图 0.3 秒读完；左文右图或正中居中",
    gapRule: "强悬念/强利益/黑色幽默反差（如 免费 / 古筝计划启动 / 反物理直觉数字）",
    colorRule: "纯黑或深暗背景压暗 80%+（对比度标准差 >75），用纯白 + 1 个正红/明黄/荧光绿高亮词拉满明度差",
    safeRule: "文字严格锁在左侧、顶部或正中央，右下角完全留黑或留给无信息背景",
    blueprint:
      "深黑或压暗实拍背景，左侧或正中央排版超大无衬线粗体白字（仅 1 个核心词用正红或明黄高亮），另一侧配单一极简高反差物件或反差场景。",
    studioTemplate: "editorial",
  },
];

export function archetypeById(id: ArchetypeId): ViralArchetype {
  return viralArchetypes.find((a) => a.id === id) ?? viralArchetypes[0];
}
