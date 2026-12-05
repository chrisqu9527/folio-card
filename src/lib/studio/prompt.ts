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
 * 艺术总监级图文共生排版引擎（全平台通用）：
 * 根治“文字生硬贴在图表面像狗皮膏药”的通病，按构图流派注入：
 * 景深穿插（主体遮字）、光影材质寄生、暴烈字重大小反差、画面取色+10%尖叫撞色、非对称呼吸留白。
 */
function buildArtDirectorTypography(archetype: ArchetypeId | undefined, titleHint: string): string {
  // 电影级 0 字大片：用户未手写封面字时强制纯净无字电影感；若用户明确填了字，则按极简电影片名处理
  if (archetype === "wx-cinema") {
    return titleHint
      ? `电影片名级极简排版：在画面暗部负空间以高级电影海报克制美学排入「${titleHint}」，极净暖白细衬线或精致粗无衬线，字面融入电影微弱胶片颗粒与暗部呼吸感，绝不破坏画面沉浸意境，无多余副标和杂乱小字。`
      : `零文字纯粹大片：画面中严禁出现任何中文、英文、数字、Logo或水印，100%依靠电影级单焦点构图、光影与视觉隐喻传递情绪与故事感。`;
  }

  if (!titleHint) {
    return `画面文字：不加或仅在干净负空间放一句 3 到 5 字电影海报级高对比短词，字面融入画面光影，严禁长句、严禁廉价发光描边和杂乱小字。`;
  }

  if (archetype === "depth3d" || archetype === "wx-shadow" || archetype === "wx-interact") {
    return `艺术总监 3D 景深穿插排版（核心要求）：将「${titleHint}」排成横贯画面中后景的超巨型极粗立体主标题，置于人物或核心主体的正后方，让人物头肩或主体边缘自然遮挡文字局部 15%–25%，形成真实强烈的前后 3D 空间层次与轮廓逆光晕染；字面融入画面光影与材质反射，极高对比、零错别字，绝不把字死板浮贴在画面最前面。`;
  }

  if (archetype === "wx-compare") {
    return `艺术总监强对比视觉排版：以极高冲击力的现代杂志粗黑体在画面高对比区排版「${titleHint}」，核心关键词放大并用高饱和警示红或琥珀金点亮，配合精致锐利的视觉箭头引导视线，字面干净利落、无错别字、缩到手机小图 0.2 秒可读。`;
  }

  if (archetype === "wx-mystery") {
    return `悬念贴纸视觉排版：在中央高饱和荧光剪影贴纸上呈现巨大精致的纯白问号「?」，并在画面干净留白处以高辨识度粗体排版悬念短词「${titleHint}」，整体干净克制、无杂乱贴纸和错别字。`;
  }

  if (archetype === "wx-collage") {
    return `《经济学人》编辑出版级排版：在画面留白区以极具人文厚度的精排宋体或现代黑体排版「${titleHint}」，制造主次大小反差，可辅以极小一抹朱砂红印章或精致细线点缀，字面自然融入纸纹肌理，无错别字、无廉价特效。`;
  }

  return `艺术总监级图文共生排版：在画面 ≥35% 的干净视觉负空间排版主标题「${titleHint}」，严格执行四大高级法则——① 主次反差（核心爆点词字号放大、笔画粗壮锐利）；② 色彩共生（极净纯白/奶油白/深碳黑为主，仅对最关键的 1 个词使用从画面提取的高饱和撞色点睛）；③ 光影寄生（字面自然融入画面环境光影、微弱纸纹或景深层次，绝非生硬浮贴的廉价贴字）；④ 零错别字、无廉价立体浮雕与杂乱小字。`;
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
    `核心主题（必须100%围绕此主题具象化最具冲击力的单焦点视觉隐喻、真实物件或人物情绪，绝不画无关的空房间或通用办公桌）：${story}。`,
    arch ? `构图与视觉语法：${arch.modelPrompt}。` : `平台视觉调性：${platform.tone}。`,
    styleLine,
    charLine,
    buildArtDirectorTypography(archetype, titleHint),
    `画幅比例：只生成一张 ${orientHint}（${sp.width}×${sp.height}）。`,
    `安全区要求：${arch ? arch.safeRule : platform.designRule}。`,
    ANTI_SLOP_RULE,
  ].filter(Boolean);

  return cleanPromptText(lines.join("\n"));
}
