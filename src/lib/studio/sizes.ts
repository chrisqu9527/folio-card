import type { FontId, Orientation, PlatformId, Rect, SceneId, TemplateId } from "./model.ts";

/** 各平台专属视觉调性、文字策略与默认推荐配置。 */
export interface PlatformProfile {
  id: PlatformId;
  name: string;
  short: string;
  scenes: SceneId[];
  /** 平台视觉调性，会同步注入到底图和封面生成提示词中。 */
  tone: string;
  /** 封面文字字数与写法建议。 */
  titleGuide: string;
  /** 排版构图原则与避坑说明。 */
  designRule: string;
  /** 一键套用该平台调性时的默认推荐组合。 */
  recommended: {
    template: TemplateId;
    paletteId: string;
    titleFont: FontId;
    libraryNos: string[];
  };
}

export interface SceneSpec {
  id: SceneId;
  platform: PlatformId;
  orientation: Orientation;
  name: string;
  short: string;
  sizeLabel: string;
  width: number;
  height: number;
  ratioLabel: string;
  /** 标题必须落在此安全区内（如公众号左侧 1:1 方图安全区）。 */
  safe?: Rect;
  /** 平台界面会遮挡的区域（时长角标、底部播放量或文案区）。 */
  obscured?: Rect;
  /** 遮挡区标签，用于预览画布标注。 */
  obscuredLabel?: string;
  note: string;
}

const WECHAT_W = 1800;
const WECHAT_H = 766;
const BILI_W = 1920;
const BILI_H = 1080;
const LAND_43_W = 1600;
const LAND_43_H = 1200;
const PORT_34_W = 1200;
const PORT_34_H = 1600;

export const platforms: Record<PlatformId, PlatformProfile> = {
  bili: {
    id: "bili",
    name: "B站",
    short: "B站",
    scenes: ["bili", "bili43", "bili34"],
    tone: "电影叙事感与强戏剧冲突，高对比光影、人物微表情或视觉隐喻突出，有故事悬念和点击欲",
    titleGuide: "主文案 4–8 字（最多 10 字，1–2 行），禁止复读视频原标题，用悬念、反差或结果与标题形成信息差；全图文字不超过 2 色",
    designRule: "手机双列主力看 4:3，16:9 需把核心主体与文字收拢在横向居中 75% 区域以防裁切；避开右下角时长与底部 18% 播放/弹幕区",
    recommended: {
      template: "fullbleed",
      paletteId: "night",
      titleFont: "huangyou",
      libraryNos: ["016", "031", "062", "076", "077", "014", "370", "058", "136", "086", "026", "029"],
    },
  },
  xhs: {
    id: "xhs",
    name: "小红书",
    short: "小红书",
    scenes: ["xhs"],
    tone: "高级杂志感、日杂手账或纸感干货卡片，干净有呼吸感、强获得感与情绪共鸣，拒绝油腻发光字和廉价粗黑描边",
    titleGuide: "主标题 6–12 字（允许 2–3 行，通过 2:1 字号差与单色荧光高亮词建立节奏），可配一行极简眉题或短标签",
    designRule: "3:4 竖屏信息流优先上文下图、杂志字图穿插或干货分点卡片，四周留足呼吸感，第一眼看清主题与质感",
    recommended: {
      template: "editorial",
      paletteId: "folio",
      titleFont: "serif",
      libraryNos: ["092", "086", "073", "090", "183", "010", "063", "131", "083", "070", "011", "117"],
    },
  },
  douyin: {
    id: "douyin",
    name: "抖音",
    short: "抖音",
    scenes: ["douyin34", "douyin43"],
    tone: "1 秒视觉爆点与强情绪冲击，主体更近更聚焦、色彩反差明快、人物表情与动作张力拉满",
    titleGuide: "主文案 5–9 字，短促有力、直给情绪反转或痛点结论，字号醒目确保快速滑屏时一秒读完",
    designRule: "支持 3:4 竖版与 4:3 横版；核心主体与大字锁定在中上视觉区，3:4 避让底部 20% 文案区，4:3 避让底部 15% 信息栏",
    recommended: {
      template: "series",
      paletteId: "cinnabar",
      titleFont: "huangyou",
      libraryNos: ["113", "049", "109", "119", "050", "016", "020", "062", "076", "118", "092", "056"],
    },
  },
  channels: {
    id: "channels",
    name: "视频号",
    short: "视频号",
    scenes: ["channels34", "channels43"],
    tone: "体面克制、稳重有质感，面向微信熟人转发与信息流，比抖音更沉稳高级、比 B 站更直白一眼看懂",
    titleGuide: "主标题 6–10 字，清晰大方、字号友好，适配微信信息流与转发小卡片阅读，不浮夸不喊口号",
    designRule: "支持 3:4 竖版与 4:3 横版；图文分离清晰、对比度高，避让底部 15% 卡片信息区",
    recommended: {
      template: "split",
      paletteId: "indigo",
      titleFont: "serif",
      libraryNos: ["058", "016", "070", "083", "011", "073", "031", "086", "136", "092", "072", "370"],
    },
  },
  wechat: {
    id: "wechat",
    name: "公众号",
    short: "公众号",
    scenes: ["wechat"],
    tone: "自然光杂志实拍、破次元柔光互动或系列化 3D 品牌横幅，克制高级，优先真实照片/产品实拍避免纯 AI 整图限流",
    titleGuide: "大号只写 1 个产品名或 2–4 字栏目词（如 Douyin CLI / 干货）；新号/中小号用左文右图排 12–19 字左对齐粗体标题 + 1 个关键词重点色",
    designRule: "2.35:1（900×383）头条封面同时要兼顾转发/次条的 1:1 方图裁切，建议文字与主体清晰分区或一图双排",
    recommended: {
      template: "split",
      paletteId: "folio",
      titleFont: "sans",
      libraryNos: ["058", "070", "083", "136", "011", "072", "086", "073", "022", "051", "092", "020"],
    },
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    short: "YouTube",
    scenes: ["youtube"],
    tone: "85 条实证高倍率爆款审美：纯黑压暗背景 + 贴脸特写 + 正红高亮数字，或 90% 纯白白板/红蓝地缘证据图，0.5 秒手机缩略图可读",
    titleGuide: "0–4 个英文词（高震撼画面可 0 字），用倒计时/反常识反差与原标题形成信息差，严禁超过 5 词",
    designRule: "16:9 横屏（1920×1080），右下角 22%×22% 严格留空避让时长角标，200px 手机缩略图下主文字与人脸一眼看清",
    recommended: {
      template: "fullbleed",
      paletteId: "night",
      titleFont: "sans",
      libraryNos: ["016", "062", "076", "031", "072", "083", "014", "077", "136", "113", "049", "020"],
    },
  },
};

export const platformList: PlatformProfile[] = [
  platforms.bili,
  platforms.xhs,
  platforms.douyin,
  platforms.channels,
  platforms.youtube,
  platforms.wechat,
];

export const scenes: Record<SceneId, SceneSpec> = {
  wechat: {
    id: "wechat",
    platform: "wechat",
    orientation: "wide",
    name: "公众号头条封面",
    short: "公众号",
    sizeLabel: "2.35:1",
    width: WECHAT_W,
    height: WECHAT_H,
    ratioLabel: "2.35:1 · 另出 1:1 方图",
    safe: { x: 0, y: 0, w: WECHAT_H, h: WECHAT_H },
    note: "转发和次条会显示 1:1 方图。标题固定放在左侧方形安全区，导出时一并裁出方图。",
  },
  xhs: {
    id: "xhs",
    platform: "xhs",
    orientation: "portrait",
    name: "小红书封面",
    short: "小红书",
    sizeLabel: "3:4",
    width: 1242,
    height: 1656,
    ratioLabel: "3:4 竖版",
    note: "信息流里封面偏小，标题要分级清晰、四周留足呼吸感，避免廉价描边。",
  },
  bili: {
    id: "bili",
    platform: "bili",
    orientation: "landscape",
    name: "B站横版封面（16:9）",
    short: "B站16:9",
    sizeLabel: "16:9",
    width: BILI_W,
    height: BILI_H,
    ratioLabel: "16:9 横版",
    obscured: {
      x: Math.round(BILI_W * 0.78),
      y: Math.round(BILI_H * 0.86),
      w: Math.round(BILI_W * 0.22),
      h: Math.round(BILI_H * 0.14),
    },
    obscuredLabel: "时长遮挡",
    note: "播放页与 PC 端主力尺寸；右下角会被时长角标遮住，标题和核心主体避开这里。",
  },
  bili43: {
    id: "bili43",
    platform: "bili",
    orientation: "landscape",
    name: "B站手机双列封面（4:3）",
    short: "B站4:3",
    sizeLabel: "4:3",
    width: LAND_43_W,
    height: LAND_43_H,
    ratioLabel: "4:3 双列主力",
    obscured: {
      x: 0,
      y: Math.round(LAND_43_H * 0.82),
      w: LAND_43_W,
      h: Math.round(LAND_43_H * 0.18),
    },
    obscuredLabel: "播放量/时长区",
    note: "B站手机端双列推荐流主力尺寸。底部 18% 会叠加播放量、弹幕与时长条，文字与人脸抬高到中上安全区。",
  },
  bili34: {
    id: "bili34",
    platform: "bili",
    orientation: "portrait",
    name: "B站竖版封面（3:4）",
    short: "B站3:4",
    sizeLabel: "3:4",
    width: PORT_34_W,
    height: PORT_34_H,
    ratioLabel: "3:4 竖版",
    obscured: {
      x: 0,
      y: Math.round(PORT_34_H * 0.82),
      w: PORT_34_W,
      h: Math.round(PORT_34_H * 0.18),
    },
    obscuredLabel: "底部信息遮挡",
    note: "适配 B站手机竖屏推荐流。底部 18% 为信息与互动遮挡区，标题自动避开底部。",
  },
  douyin34: {
    id: "douyin34",
    platform: "douyin",
    orientation: "portrait",
    name: "抖音竖版封面（3:4）",
    short: "抖音3:4",
    sizeLabel: "3:4",
    width: PORT_34_W,
    height: PORT_34_H,
    ratioLabel: "3:4 竖版",
    obscured: {
      x: 0,
      y: Math.round(PORT_34_H * 0.8),
      w: PORT_34_W,
      h: Math.round(PORT_34_H * 0.2),
    },
    obscuredLabel: "抖音底部文案区",
    note: "抖音竖屏与图文主力尺寸。底部 20% 易被标题文案与标签遮挡，视觉中心和大字保持在中上区域。",
  },
  douyin43: {
    id: "douyin43",
    platform: "douyin",
    orientation: "landscape",
    name: "抖音横版封面（4:3）",
    short: "抖音4:3",
    sizeLabel: "4:3",
    width: LAND_43_W,
    height: LAND_43_H,
    ratioLabel: "4:3 横版",
    obscured: {
      x: 0,
      y: Math.round(LAND_43_H * 0.85),
      w: LAND_43_W,
      h: Math.round(LAND_43_H * 0.15),
    },
    obscuredLabel: "底部信息栏",
    note: "抖音中长视频与精选推荐流横版尺寸。主体和短句大字靠中上，避开底边 15% 信息条。",
  },
  channels34: {
    id: "channels34",
    platform: "channels",
    orientation: "portrait",
    name: "视频号竖版封面（3:4）",
    short: "视频号3:4",
    sizeLabel: "3:4",
    width: PORT_34_W,
    height: PORT_34_H,
    ratioLabel: "3:4 竖版",
    obscured: {
      x: 0,
      y: Math.round(PORT_34_H * 0.85),
      w: PORT_34_W,
      h: Math.round(PORT_34_H * 0.15),
    },
    obscuredLabel: "底部信息区",
    note: "视频号竖屏信息流主力尺寸。风格稳重体面、字号大方，避开底部 15% 账号信息区。",
  },
  channels43: {
    id: "channels43",
    platform: "channels",
    orientation: "landscape",
    name: "视频号横版封面（4:3）",
    short: "视频号4:3",
    sizeLabel: "4:3",
    width: LAND_43_W,
    height: LAND_43_H,
    ratioLabel: "4:3 横版",
    obscured: {
      x: 0,
      y: Math.round(LAND_43_H * 0.85),
      w: LAND_43_W,
      h: Math.round(LAND_43_H * 0.15),
    },
    obscuredLabel: "底部信息区",
    note: "视频号横屏与微信转发卡片主力尺寸。构图克制清晰，文字完整留在底边 15% 安全区之上。",
  },
  youtube: {
    id: "youtube",
    platform: "youtube",
    orientation: "landscape",
    name: "YouTube 封面（16:9）",
    short: "YouTube",
    sizeLabel: "16:9",
    width: BILI_W,
    height: BILI_H,
    ratioLabel: "16:9 横版",
    obscured: {
      x: Math.round(BILI_W * 0.78),
      y: Math.round(BILI_H * 0.78),
      w: Math.round(BILI_W * 0.22),
      h: Math.round(BILI_H * 0.22),
    },
    obscuredLabel: "时长角标（22%安全区）",
    note: "实证 92.9% 高倍率爆款严格避让右下角 22%×22% 区域；200px 手机缩略图 0.5 秒一眼看懂。",
  },
};

export const sceneList: SceneSpec[] = Object.values(scenes);

/** 根据当前尺寸获取所属平台档案。 */
export function platformOf(scene: SceneId): PlatformProfile {
  return platforms[scenes[scene].platform];
}
