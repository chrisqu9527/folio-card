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
 * 生成给 GPT Image / 即梦直接出完整封面的纯净生图指令：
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
    ? `画风质感：${cleanStyle}（仅借鉴笔触、色彩与材质氛围，不照搬原作构图与文字）。`
    : `画风质感：${cleanStyle}。`;

  const lines = [
    `核心主题（必须100%围绕此主题具象化最具冲击力的画面主体、道具与视觉隐喻，绝不画无关的空房间或通用办公桌）：${story}。`,
    arch ? `构图与设计语言：${arch.modelPrompt}。` : `平台视觉调性：${platform.tone}。`,
    styleLine,
    charLine,
    titleHint
      ? `海报级大字排版：在画面视觉留白区以电影海报或一线设计杂志水准排版醒目主标题「${titleHint}」，字号大气、笔画粗壮锐利、与画面光影色彩自然融合，高对比易读，无错别字、无多余杂乱小字。`
      : `画面文字：不加或仅在留白区放一句 4 到 6 字极简高对比短标题，避免长句和杂乱小字。`,
    `画幅比例：只生成一张 ${orientHint}（${sp.width}×${sp.height}）。`,
    `安全区要求：${arch ? arch.safeRule : platform.designRule}。`,
    ANTI_SLOP_RULE,
  ].filter(Boolean);

  return cleanPromptText(lines.join("\n"));
}
