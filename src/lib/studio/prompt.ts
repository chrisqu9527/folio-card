import type { SceneId, TemplateId } from "./model.ts";

export interface StyleOption {
  id: string;
  name: string;
  phrase: string;
  /** Inferred from the FOLIO library and user reports, not lab-tested. */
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

interface Composition {
  ratio: string;
  layout: string;
}

export const NO_TEXT_RULE = "画面中不要出现任何文字、字母、数字、logo 或水印。";
export const ANTI_SLOP_RULE = "避免紫色渐变、塑料质感、过度锐化和过饱和的“AI 大片感”。";

/** Where the base image sits in each template/scene, so the prompt asks for the right framing. */
export function composition(template: TemplateId, scene: SceneId): Composition {
  const full = { wechat: "2.35:1 宽横图", xhs: "3:4 竖图", bili: "16:9 横图" }[scene];
  switch (template) {
    case "fullbleed":
      return scene === "xhs"
        ? { ratio: full, layout: "主体放在画面上半部分，下方约45%保持干净留白（纯色或极淡纹理），用于后期放标题" }
        : { ratio: full, layout: "主体放在画面右侧，左侧约50%保持干净留白（纯色或极淡纹理），用于后期放标题" };
    case "split":
      return {
        ratio: { wechat: "4:3 横图", xhs: "4:3 横图", bili: "1:1 方图" }[scene],
        layout: "主体居中，四周保留少量边距，背景简洁不杂乱",
      };
    case "notes":
      return { ratio: "1:1 方图", layout: "单个小插画，主体居中，纯白或纸色背景，没有背景场景，便于融合到卡片里" };
    case "series":
      return {
        ratio: scene === "xhs" ? "16:9 横图" : "1:1 方图",
        layout: "一个角色或主视觉，主体靠下居中，背景简洁，适合每期替换",
      };
    case "editorial":
    default:
      return { ratio: scene === "xhs" ? "4:3 横图" : "3:4 竖图", layout: "主体居中，像杂志内页的配图，背景简洁" };
  }
}

export interface BasePromptInput {
  scene: SceneId;
  template: TemplateId;
  style: string;
  subject: string;
}

export interface BasePrompt {
  prompt: string;
  model: string;
  modelNote: string;
  ratio: string;
}

export function buildBasePrompt({ scene, template, style, subject }: BasePromptInput): BasePrompt {
  const s = styleOptions.find((o) => o.id === style) ?? styleOptions[0];
  const c = composition(template, scene);
  const topic = subject.trim() || "【在这里写画面主题，例如：一杯水里漂着几块冰】";
  const prompt = [
    `${s.phrase}。`,
    `画面内容：${topic}。`,
    `构图：${c.layout}。`,
    `比例：${c.ratio}。`,
    NO_TEXT_RULE,
    ANTI_SLOP_RULE,
  ].join("\n");
  return { prompt, model: s.model, modelNote: s.modelNote, ratio: c.ratio };
}
