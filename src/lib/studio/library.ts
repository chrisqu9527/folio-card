import { ANTI_SLOP_RULE, NO_TEXT_RULE, characterRefLine, cleanPromptText, composition } from "./prompt.ts";
import { platformOf } from "./sizes.ts";
import type { SceneId, TemplateId } from "./model.ts";

/**
 * Bridges the FOLIO prompt library into Cover Studio: model inference and
 * turning a library entry into a text-free base-image prompt.
 * Pure functions over a minimal entry shape so they run in Node tests.
 */

export interface LibraryEntry {
  no: string;
  title: string;
  style: string;
  excerpt: string;
  tags: string[];
  slots: string[];
  prompt: string;
  model?: string;
  creator: { handle: string };
}

export interface ModelGuess {
  label: string;
  source: "author" | "inferred" | "unknown";
  basis: string;
}

const MODEL_RULES: { label: string; re: RegExp }[] = [
  { label: "Midjourney", re: /midjourney|niji/i },
  { label: "Nano Banana", re: /nano\s*-?banana|gemini/i },
  { label: "GPT Image", re: /gpt|image\s*-?2|chatgpt|dall-?e/i },
  { label: "即梦", re: /即梦|seedream|jimeng|dreamina/i },
  { label: "Flux", re: /flux/i },
  { label: "Grok Imagine", re: /grok/i },
  { label: "Recraft", re: /recraft/i },
  { label: "混元", re: /hyimage|混元/i },
  { label: "Firefly", re: /firefly/i },
];

const MJ_PARAMS = /(^|\s)--(ar|v|niji|sref|cref|stylize|style|chaos|weird|q)\b/i;

export function inferModel(e: Pick<LibraryEntry, "model" | "prompt">): ModelGuess {
  const label = (e.model ?? "").trim();
  const unlabeled = !label || /未标|未注明|未明确|原帖未|手绘风格图鉴/.test(label);
  if (!unlabeled) {
    const hits = MODEL_RULES.filter((r) => r.re.test(label)).map((r) => r.label);
    if (hits.length) return { label: [...new Set(hits)].slice(0, 2).join(" / "), source: "author", basis: `作者标注：${label}` };
  }
  if (MJ_PARAMS.test(e.prompt)) return { label: "Midjourney", source: "inferred", basis: "提示词里带 Midjourney 参数" };
  const trimmed = e.prompt.trim();
  if (trimmed.startsWith("{") || /"\s*:\s*[{["]/.test(trimmed.slice(0, 400))) {
    return { label: "Nano Banana / GPT Image", source: "inferred", basis: "JSON 结构的提示词，常见于这两个模型" };
  }
  if (/[\u4e00-\u9fff]/.test(trimmed) && hasTextInstructions(trimmed)) {
    return { label: "GPT Image", source: "inferred", basis: "中文长提示词且含文字排版，GPT Image 最常见" };
  }
  return { label: "GPT Image / Nano Banana", source: "unknown", basis: "原帖未标注模型，这两个通用性最好" };
}

const TEXTY = /标题|文字|文案|标语|题签|字体|书法|排版|大字|小字|口号|日期|署名|诗句|诗词原句|typograph|headline|title|text|lettering|caption|slogan/i;

export function hasTextInstructions(text: string): boolean {
  return TEXTY.test(text);
}

const TEXT_SLOT = /标题|文字|文案|标语|题签|诗|字|日期|机构|名称|口号|text|title|name|subtext|headline/i;
const RATIO_SLOT = /画幅|比例|ratio/i;
const COLOR_SLOT = /色调|配色|颜色|主色|点缀色|底色|colou?r/i;
const SUBJECT_SLOT = /主题|主体|subject|theme|核心|人物|角色|场景|对象|元素|物|动作|行为/i;

function slotValue(slot: string, subject: string, ratio: string): string {
  if (TEXT_SLOT.test(slot)) return "（留空，不放文字）";
  if (RATIO_SLOT.test(slot)) return ratio;
  if (SUBJECT_SLOT.test(slot)) return subject;
  if (COLOR_SLOT.test(slot)) return "沿用原作配色";
  return "与画面内容相关，自由发挥";
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Fill 【slot】 placeholders. Instruction lines ("【x】：…", "【x】填写…", "【x】：默认…") are rewritten
 * as "【x】：value"; every other occurrence of the token is replaced inline.
 */
export function fillSlots(prompt: string, slots: string[], subject: string, ratio: string): string {
  let out = prompt;
  for (const slot of slots) {
    const value = slotValue(slot, subject, ratio);
    const token = escapeRe(slot);
    const header = new RegExp(`^(\\s*)【${token}】\\s*(?:[:：].*|(?:填写|填入|输入|替换|例如|默认|可选|e\\.g\\.).*)$`, "gm");
    out = out.replace(header, `$1【${slot}】：${value}`);
    out = out.replace(new RegExp(`【${token}】(?![:：])`, "g"), value);
  }
  return out;
}

/** Keep only the visual part of an editorial description. */
function visualOnly(text: string): string {
  return text
    .split(/[。；;！!\n]/)
    .map((s) => s.trim())
    .filter((s) => s && !TEXTY.test(s))
    .join("，");
}

export interface LibraryPromptInput {
  entry: LibraryEntry;
  mode: "distill" | "original";
  scene: SceneId;
  template: TemplateId;
  subject: string;
  hasCharRef?: boolean;
  characterNote?: string;
}

export interface LibraryPrompt {
  prompt: string;
  model: ModelGuess;
  ratio: string;
  /** Original prompt asks for typography that the cover will add in code. */
  textWarning: boolean;
}

export function buildLibraryPrompt({ entry, mode, scene, template, subject, hasCharRef, characterNote }: LibraryPromptInput): LibraryPrompt {
  const c = composition(template, scene);
  const platform = platformOf(scene);
  const topic = subject.trim() || "【在这里写大概故事或画面内容】";
  const ratioShort = c.ratio.split(" ")[0];
  const model = inferModel(entry);
  const credit = `FOLIO #${entry.no}「${entry.title}」@${entry.creator.handle}`;
  const charLine = characterRefLine(hasCharRef, characterNote);
  const refNote = "如果一起上传了这条画风的参考图：只借鉴画风、笔触和配色，不要照搬构图，也不要照搬画面里的文字。";

  if (mode === "distill") {
    const style = visualOnly(entry.style) || entry.style;
    const detail = visualOnly(entry.excerpt);
    const prompt = cleanPromptText(
      [
        `画风：${style}${detail ? `。${detail}` : ""}（参考 ${credit}）。`,
        `平台调性（${platform.name}）：${platform.tone}。`,
        `画面内容：${topic}。`,
        charLine,
        `构图：${c.layout}。`,
        `比例：${c.ratio}。`,
        NO_TEXT_RULE,
        ANTI_SLOP_RULE,
        refNote,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    return { prompt, model, ratio: c.ratio, textWarning: false };
  }

  const filled = fillSlots(entry.prompt.trim(), entry.slots, topic, ratioShort);
  const textWarning = hasTextInstructions(filled);
  const prompt = [
    filled,
    "",
    `——封面底图要求（FOLIO 封面工坊追加，优先级高于上文）——`,
    `平台调性（${platform.name}）：${platform.tone}。`,
    `画面内容：${topic}。`,
    charLine,
    `构图：${c.layout}。`,
    `比例：${c.ratio}。`,
    `${NO_TEXT_RULE}${textWarning ? "上文中关于标题、文字、排版的要求全部忽略，文字会在后期另外排版。" : ""}`,
    `原提示词来源：${credit}。`,
  ]
    .filter(Boolean)
    .join("\n");
  return { prompt, model, ratio: c.ratio, textWarning };
}
