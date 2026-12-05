import { archetypeById, type ArchetypeId } from "./archetypes.ts";
import { platformOf, scenes } from "./sizes.ts";
import type { SceneId, TemplateId } from "./model.ts";

export interface StyleOption {
  id: string;
  name: string;
  phrase: string;
  /** 基于 FOLIO 库与使用经验推断，非实验室实测。 */
  model: string;
  modelNote: string;
}

export const styleOptions: StyleOption[] = [
  {
    id: "minimal",
    name: "极简概念插画",
    phrase: "极简概念插画，扁平色块与细线条，克制的两到三种颜色，大量负空间，一个清楚的视觉隐喻",
    model: "GPT Image 2 / Nano Banana Pro",
    modelNote: "两者都稳；想要更干净的色块用 Nano Banana",
  },
  {
    id: "retro",
    name: "复古叙事插画",
    phrase: "复古叙事插画，纸张颗粒质感，柔和的旧色调，人物与场景有故事感，像老杂志的插图",
    model: "GPT Image 2",
    modelNote: "GPT 的轻微暖黄在这里反而合适",
  },
  {
    id: "naturalist",
    name: "自然博物图鉴",
    phrase: "自然博物图鉴风格，奶油色纸张，细腻的水彩与钢笔线描，主体完整清楚，像博物馆展板插图",
    model: "Nano Banana Pro",
    modelNote: "细节和线条更干净",
  },
  {
    id: "ink",
    name: "水墨留白",
    phrase: "中国水墨画，宣纸质感，淡墨晕染，大面积留白，意境清远，笔触克制",
    model: "即梦 / Midjourney",
    modelNote: "水墨氛围更好；Midjourney 可加 --style raw",
  },
  {
    id: "sketch",
    name: "手绘线描",
    phrase: "手绘线描小插画，黑色钢笔线条加少量单色点缀，白色或纸色背景，轻松友好",
    model: "GPT Image 2 / Nano Banana Pro",
    modelNote: "都可以；要纯白底更容易融合",
  },
  {
    id: "photo",
    name: "克制写实摄影",
    phrase: "克制的写实摄影，自然光，真实材质，低饱和，景深浅，像纪实杂志的配图",
    model: "Nano Banana Pro",
    modelNote: "GPT 写实图容易偏黄、带噪点",
  },
];

export interface Composition {
  ratio: string;
  layout: string;
}

export const NO_TEXT_RULE = "画面中不要出现任何文字、字母、数字、logo 或水印。";
export const ANTI_SLOP_RULE = "避免紫色渐变、塑料质感、过度锐化和过饱和的“AI 大片感”。";

/** 组装角色参考图一致性指令。 */
export function characterRefLine(hasCharRef?: boolean, characterNote?: string): string {
  const note = (characterNote ?? "").trim();
  if (!hasCharRef && !note) return "";
  if (hasCharRef && note) {
    return `角色参考：请严格以附带的角色参考图为准（${note}），保持人物五官、发型、服装配色与核心识别特征高度一致，仅根据故事情节演绎对应的表情、动作与光影。`;
  }
  if (hasCharRef) {
    return "角色参考：请严格以附带的角色参考图为准，保持人物五官、发型、服装配色与核心识别特征高度一致，仅根据故事情节演绎对应的表情、动作与光影。";
  }
  return `角色设定：${note}，保持人物辨识度清晰、表情与动作贴合故事氛围。`;
}

/** 按模板和具体尺寸给出底图构图与留白方向，确保文字区与平台安全区不冲突。 */
export function composition(template: TemplateId, scene: SceneId): Composition {
  const spec = scenes[scene];
  const fullRatio =
    spec.orientation === "wide"
      ? `${spec.sizeLabel} 宽横图`
      : spec.orientation === "portrait"
        ? `${spec.sizeLabel} 竖图`
        : `${spec.sizeLabel} 横图`;
  const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);

  switch (template) {
    case "fullbleed":
      if (spec.orientation === "portrait") {
        return hasBottomBand
          ? {
              ratio: fullRatio,
              layout: "主体放在画面中下部（避开最底边 18% 遮挡区），顶部约 42% 保持干净留白或柔和纯色空间，用于放置主标题",
            }
          : {
              ratio: fullRatio,
              layout: "主体放在画面上半部分，下方约 45% 保持干净留白（纯色或极淡纹理），用于后期放标题",
            };
      }
      return {
        ratio: fullRatio,
        layout: hasBottomBand
          ? "主体放在画面右侧偏中上位置，左侧约 50% 保持干净留白用于放标题，底边约 18% 避免出现关键主体或人脸"
          : "主体放在画面右侧，左侧约 50% 保持干净留白（纯色或极淡纹理），用于后期放标题",
      };
    case "split":
      return {
        ratio: spec.orientation === "landscape" ? "1:1 方图" : "4:3 横图",
        layout: "主体居中，四周保留少量边距，背景简洁不杂乱",
      };
    case "notes":
      return {
        ratio: "1:1 方图",
        layout: "单个小插画，主体居中，纯白或纸色背景，没有背景场景，便于融合到卡片里",
      };
    case "series":
      return {
        ratio: spec.orientation === "portrait" ? "16:9 横图" : "1:1 方图",
        layout: "一个角色或主视觉，主体靠下居中，背景简洁，适合每期替换",
      };
    case "editorial":
    default:
      return {
        ratio: spec.orientation === "portrait" ? "4:3 横图" : "3:4 竖图",
        layout: "主体居中，像杂志内页的配图，背景简洁",
      };
  }
}

export interface BasePromptInput {
  scene: SceneId;
  template: TemplateId;
  style: string;
  subject: string;
  hasCharRef?: boolean;
  characterNote?: string;
}

export interface BasePrompt {
  prompt: string;
  model: string;
  modelNote: string;
  ratio: string;
}

export function buildBasePrompt({ scene, template, style, subject, hasCharRef, characterNote }: BasePromptInput): BasePrompt {
  const s = styleOptions.find((o) => o.id === style) ?? styleOptions[0];
  const c = composition(template, scene);
  const platform = platformOf(scene);
  const topic = subject.trim() || "【在这里写大概故事或画面内容，例如：一杯水里漂着几块冰】";
  const charLine = characterRefLine(hasCharRef, characterNote);
  const prompt = [
    `${s.phrase}。`,
    `平台调性（${platform.name}）：${platform.tone}。`,
    `故事与画面内容：${topic}。`,
    charLine,
    `构图：${c.layout}。`,
    `比例：${c.ratio}。`,
    NO_TEXT_RULE,
    ANTI_SLOP_RULE,
  ]
    .filter(Boolean)
    .join("\n");
  return { prompt, model: s.model, modelNote: s.modelNote, ratio: c.ratio };
}

/** 清洗标点：去掉双句号、未闭合截断括号与省略号，确保喂给生图模型的指令绝对纯净。 */
export function cleanPromptText(text: string): string {
  return text
    .replace(/[（(][^）)\n]*$/gm, "")
    .replace(/[（(]([^）)\n]*)(?=[。\n])/g, "")
    .replace(/[。\.]{2,}/g, "。")
    .replace(/…+/g, "")
    .replace(/[，,]\s*。/g, "。")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export interface DirectCoverPromptInput {
  scene: SceneId;
  archetype?: ArchetypeId;
  stylePhrase: string;
  styleCredit?: string;
  subject: string;
  title: string;
  hasCharRef?: boolean;
  characterNote?: string;
}

/**
 * 艺术总监级自由构图与图文共生引擎（全平台通用）：
 * 彻底抛弃死板的“左侧 55% / 遮挡 20%”机械百分比，按字数自适应最优雅的图文关系：
 * - 0 字：纯粹电影叙事大片；
 * - 2–4 字极短词：可玩主体与背后巨字的自然轻度穿插，仍保证字形完整可读；
 * - 5 字以上词组/短句：自动切入黄金三分不对称海报构图，主体与完整大字分置呼应、互不遮挡，且严禁在书本/屏幕等道具上重复印字。
 */
function buildArtDirectorTypography(archetype: ArchetypeId | undefined, titleHint: string): string {
  const compactLen = [...titleHint.replace(/\s+/g, "")].length;

  if (archetype === "wx-cinema" || archetype === "xhs-ccd") {
    return titleHint
      ? `电影片名级极简排版：在画面最自然的暗部或柔光呼吸空间排入「${titleHint}」，字形克制精致、融入胶片氛围，与视觉主体互不遮挡，道具表面绝不重复印字。`
      : `零文字纯粹大片：画面中严禁出现任何中文、英文、数字、Logo或水印，100%依靠胶片氛围、光影与视觉主角抓停信息流。`;
  }

  if (archetype === "xhs-memo") {
    return titleHint
      ? `小红书备忘录划重点排版：在米白手账纸上以极具干货信任感的粗黑体排布「${titleHint}」，将最核心的 2–4 个关键词下方涂抹鲜亮荧光柠檬黄马克笔高光笔触，排版清爽有呼吸感，绝不杂乱、无错别字。`
      : `小红书极简备忘录排版：在米白笔记纸上留出干净书写空间，配极简荧光黄重点标记与手绘线条小图标。`;
  }

  if (archetype === "xhs-3grid") {
    return titleHint
      ? `三格电影台词竖拼排版：三张等宽电影剧照紧密竖排，仅在画面中格或底格下方优雅排入一句白色电影字幕感短台词「${titleHint}」，克制深情，绝不在画面顶部堆花哨大字。`
      : `三格电影剧照竖拼：三张等宽横幅剧照竖向拼合，保持统一胶片色调与故事连贯性，零杂乱贴字。`;
  }

  if (archetype === "dy-blackboard") {
    return titleHint
      ? `黑板粉笔手绘干货排版：在深墨绿黑板中上部以整洁有力的白色粉笔粗体写出「${titleHint}」，旁边配极简粉笔逻辑箭头与明黄/荧光橙圈画重点符号，底部 22% 保持干净留空避开平台文案，零错别字。`
      : `黑板粉笔干货图解：在深墨绿黑板上用白色与明黄色粉笔手绘极简逻辑框架图，底部留空干净。`;
  }

  if (!titleHint) {
    return `画面文字：不加或仅在干净呼吸空间放一句 3 到 5 字极简高对比短词，与主体互不遮挡，严禁杂乱小字。`;
  }

  if (archetype === "wx-mystery") {
    return `悬念视觉排版：将谜底物体做成高饱和撞色剪影并呈现清晰纯白问号「?」，在画面最干净的呼吸留白区自然排入「${titleHint}」，文字与主体互不遮挡、零错字。`;
  }

  if (archetype === "wx-compare" || archetype === "dy-contrast" || archetype === "yt-split") {
    return `强对比视觉排版：双世界画面形成清晰反差，在画面最干净的视觉落点以高对比粗黑体排入「${titleHint}」，核心词加大突出，整体构图舒展不拥挤、文字绝不被主体劈开或遮挡。`;
  }

  if (archetype === "wx-collage" || archetype === "bili-archive") {
    return `《经济学人》编辑杂志排版：在宣纸或胶片档案的干净留白区优雅排版「${titleHint}」，讲究主次大小节奏与纸纹融合感，可配极小朱砂红印章或几何红线点缀，文字完整清晰、绝不与主体互相遮挡。`;
  }

  // 3D 景深 / 暗黑影棚 / 破次元互动 / 抖音口播3D / B站科技3D / YouTube IMAX 3D：
  // 仅当文字极短（≤4字或单个短英文词）时才做“主体轻度遮挡背后巨字”；
  // 5字以上词组自动切换为“黄金三分不对称光影大片”，彻底杜绝主体把中文词组活生生劈成两半！
  if (
    archetype === "depth3d" ||
    archetype === "wx-shadow" ||
    archetype === "wx-interact" ||
    archetype === "dy-portrait3d" ||
    archetype === "bili-tech3d" ||
    archetype === "yt-depth3d"
  ) {
    const isUltraShort = compactLen <= 4 || /^[A-Za-z0-9._-]{2,8}$/.test(titleHint);
    if (isUltraShort) {
      return `电影海报 3D 景深排版：将极简主标题「${titleHint}」排成极具视觉张力的巨型立体字置于核心主体后方，允许主体边缘非常克制地轻触文字一角制造前后空间纵深，但必须保证每个字 100% 完整一眼可读；严禁在道具表面重复印制文字。`;
    }
    return `顶级电影与设计杂志不对称构图：采用极具呼吸感的黄金三分构图——核心视觉主体优雅置于画面一侧（配戏剧轮廓光与丰富材质细节），主标题「${titleHint}」作为一个完整、有层次感的视觉整体排在另一侧深邃干净的光影空间中（核心爆点词放大加粗，其余词精致错落分行，只用 1 抹来自画面高光的点睛色），主体与文字隔空呼应、绝不互相遮挡、绝不把文字劈开；画面里的书本/屏幕等道具表面保持极简无字或纯几何肌理，严禁重复印制标题文字，全图标题只出现一次。`;
  }

  return `艺术总监级海报排版：由构图美感自然决定文字与主体的最佳呼应位置（黄金三分或对角平衡，绝不死板套格子），在干净光影留白区完整排版主标题「${titleHint}」；讲究主次大小反差与色彩共生（极净白/深碳黑为主，仅 1 个关键词用画面点睛色高亮），文字融入画面光影质感、完整易读、绝不被主体遮挡或劈开；道具表面严禁重复印制标题文字，无错别字和杂乱小字。`;
}

/**
 * 生成给 AI 一步直出 2K 完整设计感封面的纯净艺术总监级指令（全平台通用）：
 * - 每次只专注生成当前单一尺寸（多尺寸统一由代码重排导出，避免模型一张图画多格失败）；
 * - 绝不含给人看的统计数字、Outlier 倍率、频道人名或双句号。
 */
export function buildDirectCoverPrompt({
  scene,
  archetype,
  stylePhrase,
  styleCredit,
  subject,
  title,
  hasCharRef,
  characterNote,
}: DirectCoverPromptInput): string {
  const sp = scenes[scene];
  const platform = platformOf(scene);
  const arch = archetype ? archetypeById(archetype) : null;
  const story = subject.trim().replace(/[。\.]+$/, "") || "画面核心主题与人物冲突";
  const titleHint = title.trim();
  const charLine = characterRefLine(hasCharRef, characterNote);

  const orientHint =
    sp.orientation === "portrait"
      ? `${sp.sizeLabel} 竖屏画幅（高大于宽），严格纵向构图`
      : sp.orientation === "wide"
        ? `${sp.sizeLabel} 超宽横屏画幅（宽大于高），严格横向构图`
        : `${sp.sizeLabel} 横屏画幅（宽大于高），严格横向构图，不要画成竖图`;

  const cleanStyle = stylePhrase.trim().replace(/[。\.]+$/, "");
  const styleLine = styleCredit
    ? `画风与物理质感：${cleanStyle}（仅借鉴笔触、色彩与材质氛围，不照搬原作构图与文字），电影级单点主光、真实胶片/编辑印刷质感，彻底去 AI 塑料磨皮感。`
    : `画风与物理质感：${cleanStyle}，电影级光影层次、真实材质肌理（如 Kodak 胶片颗粒或 ARRI 影棚布光），彻底拒绝廉价 AI 塑料感。`;

  const lines = [
    `画面视觉内容（仅供构思画面物体、人物与场景隐喻，严禁把这段描述里的任何文字直接抄写到图片中）：${story}。`,
    arch ? `构图与视觉语法：${arch.modelPrompt}。` : `平台视觉调性：${platform.tone}。`,
    styleLine,
    charLine,
    buildArtDirectorTypography(archetype, titleHint),
    titleHint
      ? `【唯一文字白名单铁锁】：整张图片从头到尾只允许出现「${titleHint}」这 ${[...titleHint.replace(/\s+/g, "")].length} 个字，必须逐字精确清晰零错别字；严禁自行添加任何副标题、诗句、解释小字或装饰英文，严禁抄录上方“画面视觉内容”里的其他字，道具（书本/屏幕/纸张）表面也保持纯净无字。`
      : `【零文字铁锁】：整张图片中严禁出现任何中文、英文、数字、副标题或水印，纯靠画面视觉讲故事。`,
    `画幅比例：只生成一张 ${orientHint}（${sp.width}×${sp.height}）。`,
    `视觉留边：核心主体与文字距离画幅四边保留舒适呼吸边距，绝不贴边裁切，整体构图舒展大气。`,
    ANTI_SLOP_RULE,
  ].filter(Boolean);

  return cleanPromptText(lines.join("\n"));
}
