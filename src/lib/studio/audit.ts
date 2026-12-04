import { archetypeById, type ArchetypeId } from "./archetypes.ts";
import { scenes } from "./sizes.ts";
import type { LayoutInput, LayoutResult, Rect } from "./model.ts";

export type CheckStatus = "pass" | "warn" | "fail";

export interface AuditItem {
  id: "chars" | "safe" | "contrast" | "visual";
  label: string;
  status: CheckStatus;
  detail: string;
}

export interface CoverAudit {
  score: number;
  items: AuditItem[];
}

function overlaps(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function luminance(hex: string): number {
  const m = hex.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return 0.5;
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrastRatio(hexA: string, hexB: string): number {
  const a = luminance(hexA);
  const b = luminance(hexB);
  const hi = Math.max(a, b);
  const lo = Math.min(a, b);
  return (hi + 0.05) / (lo + 0.05);
}

function contrastFromLuminance(lumA: number, lumB: number): number {
  const hi = Math.max(lumA, lumB);
  const lo = Math.min(lumA, lumB);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * 200px 手机端实时红绿灯打分体检：
 * 检查标题字数、平台安全区遮挡、标题框下方真实像素对比度、底图完成度 4 项硬指标。
 * 当传入 `measuredBgLuminance`（由画布直接采样标题框下方像素）时，优先用真实像素算对比度。
 */
export function auditCover(
  input: LayoutInput,
  layout: LayoutResult,
  archetypeId: ArchetypeId,
  measuredBgLuminance?: number,
): CoverAudit {
  const spec = scenes[input.scene];
  const arch = archetypeById(archetypeId);
  const cleanTitle = input.content.title.replace(/\s+/g, "");
  const charCount = [...cleanTitle].length;
  const maxAllowed = input.scene === "xhs" ? Math.max(arch.maxTitleChars, 12) : arch.maxTitleChars;

  // 1. 字数检查
  const charsItem: AuditItem =
    charCount === 0
      ? { id: "chars", label: "标题字数", status: "pass", detail: "0 字纯画面模式（奇观/强情绪适用）" }
      : charCount <= maxAllowed
        ? { id: "chars", label: "标题字数", status: "pass", detail: `${charCount} 字，符合「${arch.name}」≤${maxAllowed} 字红线` }
        : charCount <= maxAllowed + 4
          ? { id: "chars", label: "标题字数", status: "warn", detail: `${charCount} 字偏长，建议压到 ${maxAllowed} 字内，200px 小图更抓眼` }
          : { id: "chars", label: "标题字数", status: "fail", detail: `${charCount} 字严重超标（红线 ≤${maxAllowed} 字），缩到手机小图会挤成一团，很难一眼看清` };

  // 2. 安全区避让检查
  let safeItem: AuditItem = { id: "safe", label: "安全区避让", status: "pass", detail: "标题未触碰平台角标或裁切边界" };
  if (layout.overflow) {
    safeItem = { id: "safe", label: "安全区避让", status: "fail", detail: "标题过长已在最小字号下截断，请精简文字" };
  } else if (spec.obscured && overlaps(layout.titleBox, spec.obscured)) {
    safeItem = { id: "safe", label: "安全区避让", status: "fail", detail: `标题落入「${spec.obscuredLabel ?? "平台遮挡区"}」，会被界面挡住` };
  } else if (spec.safe) {
    const insideSafe =
      layout.titleBox.x >= spec.safe.x - 1 &&
      layout.titleBox.y >= spec.safe.y - 1 &&
      layout.titleBox.x + layout.titleBox.w <= spec.safe.x + spec.safe.w + 1 &&
      layout.titleBox.y + layout.titleBox.h <= spec.safe.y + spec.safe.h + 1;
    if (!insideSafe) {
      safeItem = { id: "safe", label: "安全区避让", status: "fail", detail: "标题超出左侧 1:1 转发方图安全区" };
    }
  }

  // 3. 对比度检查（有画布真实采样时用标题框下方真实背景像素算，否则退回预设色）
  const effectiveBg = input.template === "fullbleed" && input.hasImage && input.imageTone === "dark" ? "#121413" : input.preset.paper;
  const effectiveFg =
    input.template === "fullbleed" && input.hasImage && input.imageTone === "dark"
      ? "#f5f2ea"
      : input.template === "series" && spec.orientation !== "portrait"
        ? input.preset.paper
        : input.preset.ink;
  const realBg = input.template === "series" && spec.orientation !== "portrait" ? input.preset.accent : effectiveBg;
  const cr =
    typeof measuredBgLuminance === "number"
      ? contrastFromLuminance(luminance(effectiveFg), measuredBgLuminance)
      : contrastRatio(effectiveFg, realBg);
  const sampleNote =
    typeof measuredBgLuminance === "number" ? "（实测标题下方像素）" : input.hasImage ? "（按预设配色估算，未测实际画面）" : "";
  const contrastItem: AuditItem =
    cr >= 4.5
      ? { id: "contrast", label: "色彩对比度", status: "pass", detail: `对比度 ${cr.toFixed(1)}:1${sampleNote}，手机小图清晰锐利` }
      : cr >= 3
        ? { id: "contrast", label: "色彩对比度", status: "warn", detail: `对比度 ${cr.toFixed(1)}:1${sampleNote}偏弱，建议加深底色或换浅色字` }
        : { id: "contrast", label: "色彩对比度", status: "fail", detail: `对比度仅 ${cr.toFixed(1)}:1${sampleNote}，手机 0.5 秒滑过根本看不清字，建议加暗遮罩或换浅色字` };

  // 4. 底图与视觉主体检查
  const visualItem: AuditItem = input.hasImage
    ? { id: "visual", label: "画面主视觉", status: "pass", detail: "已载入底图，请结合 200px 缩略图确认人物/主体清晰度" }
    : { id: "visual", label: "画面主视觉", status: "warn", detail: "尚未放底图（当前为占位预览），粘贴或生成底图后效果最佳" };

  const items = [charsItem, safeItem, contrastItem, visualItem];
  const score = items.reduce((sum, it) => sum + (it.status === "pass" ? 25 : it.status === "warn" ? 15 : 0), 0);
  return { score, items };
}
