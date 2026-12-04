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

export interface DirectCoverPromptInput {
  scene: SceneId;
  archetype?: ArchetypeId;
  stylePhrase: string;
  styleCredit?: string;
  subject: string;
  title: string;
  hasCharRef?: boolean;
  characterNote?: string;
  /** 为 true 时，如果当前平台有多个尺寸（如 B站 16:9/4:3/3:4），一次输出全部尺寸的套图指令。 */
  allPlatformSizes?: boolean;
}

/** 生成给 GPT / 即梦 直接出完整带字封面的设计总监指令（融合 85 样本实证爆款原型硬参数）。 */
export function buildDirectCoverPrompt({
  scene,
  archetype,
  stylePhrase,
  styleCredit,
  subject,
  title,
  hasCharRef,
  characterNote,
  allPlatformSizes = false,
}: DirectCoverPromptInput): string {
  const platform = platformOf(scene);
  const arch = archetype ? archetypeById(archetype) : null;
  const targetScenes = allPlatformSizes ? platform.scenes.map((id) => scenes[id]) : [scenes[scene]];
  const story = subject.trim() || "【在这里写大概故事或本期核心冲突】";
  const titleHint = title.trim();
  const charLine = characterRefLine(hasCharRef, characterNote);

  const sizeLines = targetScenes.map((sp, i) => {
    const prefix = targetScenes.length > 1 ? `${i + 1}. ` : "";
    const orientHint =
      sp.orientation === "portrait"
        ? "竖屏画幅（高>宽），严格纵向构图"
        : sp.orientation === "wide"
          ? "超宽横屏画幅（宽>高），严格横向构图"
          : "横屏画幅（宽>高），严格横向构图，严禁受参考图影响画成竖图";
    return `${prefix}${sp.name}（${sp.sizeLabel}，${sp.width}×${sp.height}，${orientHint}）：${sp.note}`;
  });

  const archetypeBlock = arch
    ? [
        `【实证爆款构图原型：${arch.name}（${arch.enName}｜217条百万播放样本占比 ${arch.share}，${arch.outlier}）】`,
        `- 景别与主体占比：${arch.shotRule}`,
        `- 色彩与布光硬指标：${arch.colorRule}`,
        `- 构图骨架：${arch.blueprint}`,
        `- 安全区硬指标：${arch.safeRule}`,
      ].join("\n")
    : "";

  return [
    `请作为「${platform.name}」资深视觉总监与爆款封面设计师，围绕下面的故事独立构思创意并直接生成封面图。`,
    archetypeBlock,
    `【平台调性】${platform.tone}。`,
    `【画风皮肤】${stylePhrase}${styleCredit ? `（风格参考：${styleCredit}，仅借鉴笔触材质与氛围，必须严格服从上面的爆款构图原型与画幅方向）` : ""}。`,
    `【大概故事】${story}。`,
    charLine ? `【${charLine.split("：")[0]}】${charLine.split("：").slice(1).join("：")}` : "",
    titleHint
      ? `【第一步 · 创意与文案策划】先基于这个故事构思最具点击欲的画面瞬间（明确人物微表情、动作、关键道具与色彩反差）；封面文字参考「${titleHint}」，并严格按${platform.name}与原型规则优化字数与断行：${arch ? `${arch.textRule}；信息差策略：${arch.gapRule}` : platform.titleGuide}。`
      : `【第一步 · 创意与文案策划】先基于这个故事提炼核心冲突，想出 3 个不同切入点的短文案（严禁写成流水账长标题，必须符合：${arch ? `${arch.textRule}；信息差策略：${arch.gapRule}` : platform.titleGuide}），再选出在 200px 手机缩略图里 0.5 秒最抓人的一版执行。`,
    `【第二步 · 平台安全区】${platform.designRule}。`,
    `【输出尺寸】\n${sizeLines.join("\n")}`,
    `【出图要求】直接按选定的最佳创意出图；中文汉字清晰准确无错别字，全图文字不超过 2 种颜色，确保缩到 200px 手机小图依然 0.5 秒读懂；${ANTI_SLOP_RULE}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
