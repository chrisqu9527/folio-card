import { fitText, wrapText } from "./wrap.ts";
import { fonts } from "./fonts.ts";
import { scenes } from "./sizes.ts";
import type { DrawOp, LayoutInput, LayoutResult, Measure, Rect, TextAlign } from "./model.ts";

/**
 * Pure layout: turns (scene, template, content, preset) into draw ops.
 * Units scale with the short edge so every template reads the same on every canvas.
 */

interface Ctx {
  W: number;
  H: number;
  u: number;
  m: number;
  /** 避开平台底部遮挡区后的文字安全下边界。 */
  safeBottom: number;
  input: LayoutInput;
  measure: Measure;
  ops: DrawOp[];
  titleBox: Rect;
  overflow: boolean;
}

type VAlign = "top" | "center" | "bottom";

const DARK_FADE = "#121413";
const DARK_TEXT = "#f5f2ea";

function titleFont(c: Ctx) {
  const f = fonts[c.input.preset.titleFont];
  return { family: f.family, weight: f.titleWeight };
}
function bodyFont(c: Ctx, strong = false) {
  const f = fonts[c.input.preset.bodyFont];
  return { family: f.family, weight: strong ? Math.max(f.bodyWeight, 700) : f.bodyWeight };
}

/** Main title, fitted to `box`. Records titleBox/overflow. Returns the block's rect. */
function title(
  c: Ctx,
  box: Rect,
  o: { max: number; min: number; maxLines: number; color: string; align?: TextAlign; valign?: VAlign; lineHeight?: number; highlight?: string },
): Rect {
  const { family, weight } = titleFont(c);
  const lh = o.lineHeight ?? 1.06;
  const text = c.input.content.title.trim() || "在这里写标题";
  const fit = fitText(text, box, { max: Math.round(o.max), min: Math.round(o.min), lineHeight: lh, maxLines: o.maxLines, balance: !text.includes("\n") }, c.measure, family, weight);
  const blockH = fit.lines.length * fit.size * lh;
  const valign = o.valign ?? "top";
  const y = valign === "top" ? box.y : valign === "bottom" ? box.y + box.h - blockH : box.y + (box.h - blockH) / 2;
  const align = o.align ?? "left";
  const widest = Math.max(...fit.lines.map((l) => c.measure(l, fit.size, family, weight)));
  const x = align === "left" ? box.x : align === "right" ? box.x + box.w : box.x + box.w / 2;
  const left = align === "left" ? box.x : align === "right" ? box.x + box.w - widest : box.x + (box.w - widest) / 2;

  if (o.highlight) {
    const i = fit.lines.length - 1;
    const lw = c.measure(fit.lines[i], fit.size, family, weight);
    const lx = align === "left" ? box.x : align === "right" ? box.x + box.w - lw : box.x + (box.w - lw) / 2;
    c.ops.push({
      kind: "rect",
      rect: { x: lx - fit.size * 0.06, y: y + i * fit.size * lh + fit.size * lh * 0.55, w: lw + fit.size * 0.12, h: fit.size * 0.42 },
      color: o.highlight,
      alpha: 0.38,
    });
  }
  c.ops.push({ kind: "text", role: "title", lines: fit.lines, x, y, lineHeight: fit.size * lh, size: fit.size, family, weight, color: o.color, align });
  c.titleBox = { x: left, y, w: widest, h: blockH };
  c.overflow = fit.overflow;
  return { x: left, y, w: widest, h: blockH };
}

/** Wrapped secondary text. Returns block height (0 if empty). */
function para(
  c: Ctx,
  role: "subtitle" | "author" | "point" | "tag",
  text: string,
  box: { x: number; y: number; w: number },
  o: { size: number; color: string; maxLines: number; strong?: boolean; alpha?: number; align?: TextAlign; letterSpacing?: number; lineHeight?: number },
): number {
  const t = text.trim();
  if (!t) return 0;
  const { family, weight } = bodyFont(c, o.strong);
  const lh = o.lineHeight ?? 1.5;
  let lines = wrapText(t, box.w, o.size, c.measure, family, weight);
  if (lines.length > o.maxLines) {
    lines = lines.slice(0, o.maxLines);
    lines[lines.length - 1] = [...lines[lines.length - 1]].slice(0, -1).join("") + "…";
  }
  const align = o.align ?? "left";
  const x = align === "left" ? box.x : align === "right" ? box.x + box.w : box.x + box.w / 2;
  c.ops.push({ kind: "text", role, lines, x, y: box.y, lineHeight: o.size * lh, size: o.size, family, weight, color: o.color, alpha: o.alpha, align, letterSpacing: o.letterSpacing });
  return lines.length * o.size * lh;
}

/** Height a paragraph would take, without drawing it. */
function paraHeight(c: Ctx, text: string, w: number, size: number, maxLines: number, lh = 1.5): number {
  const t = text.trim();
  if (!t) return 0;
  const { family, weight } = bodyFont(c);
  return Math.min(maxLines, wrapText(t, w, size, c.measure, family, weight).length) * size * lh;
}

/** Category label with a short accent rule beneath. Returns height used. */
function tag(c: Ctx, x: number, y: number, w: number, color: string, ruleColor: string, align: TextAlign = "left"): number {
  const size = c.u * 2.8;
  const h = para(c, "tag", c.input.content.tag, { x, y, w }, { size, color, maxLines: 1, strong: true, letterSpacing: size * 0.12, align });
  if (!h) return 0;
  const ruleW = c.u * 7;
  const rx = align === "left" ? x : align === "right" ? x + w - ruleW : x + (w - ruleW) / 2;
  c.ops.push({ kind: "line", x1: rx, y1: y + h + c.u * 1.2, x2: rx + ruleW, y2: y + h + c.u * 1.2, color: ruleColor, width: c.u * 0.5 });
  return h + c.u * 1.7;
}

/** Author and logo along the bottom of a column. Returns height used. */
function footer(c: Ctx, x: number, bottom: number, w: number, color: string): number {
  const { author, logo } = c.input.preset;
  if (!author.trim() && !logo) return 0;
  const size = c.u * 2.6;
  const logoS = c.u * 4.4;
  const h = Math.max(logo ? logoS : 0, size * 1.4);
  let tx = x;
  if (logo) {
    c.ops.push({ kind: "logo", rect: { x, y: bottom - (h + logoS) / 2, w: logoS, h: logoS } });
    tx += logoS + c.u * 1.6;
  }
  para(c, "author", author, { x: tx, y: bottom - (h + size * 1.4) / 2, w: w - (tx - x) }, { size, color, maxLines: 1, alpha: 0.78, lineHeight: 1.4 });
  return h;
}

/** Image if uploaded, otherwise a tinted panel with a ghost glyph so the layout still reads. */
function imageRegion(c: Ctx, rect: Rect, radius?: number) {
  if (c.input.hasImage) {
    c.ops.push({ kind: "image", rect, radius });
    return;
  }
  const { accent } = c.input.preset;
  c.ops.push({ kind: "rect", rect, color: accent, alpha: 0.14, radius });
  ghost(c, rect, accent, 0.22);
}

function ghost(c: Ctx, rect: Rect, color: string, alpha: number) {
  // 无底图时明确标注为底图示意区，避免巨大首字母水印让用户误以为是最终封面成品。
  const size = Math.max(c.u * 2.8, Math.min(rect.w * 0.075, rect.h * 0.11));
  const lineH = size * 1.45;
  const lines = ["底图示意区", "第 3 步放入照片或 AI 底图"];
  const totalH = lines.length * lineH;
  const { family, weight } = bodyFont(c, true);
  c.ops.push({
    kind: "text",
    role: "ghost",
    lines,
    x: rect.x + rect.w / 2,
    y: rect.y + (rect.h - totalH) / 2,
    lineHeight: lineH,
    size,
    family,
    weight,
    color,
    alpha: Math.min(0.72, alpha + 0.38),
    align: "center",
  });
}

function aiLabel(c: Ctx) {
  if (!c.input.preset.aiLabel) return;
  const size = c.u * 2.2;
  const text = "AI 生成";
  const { family, weight } = bodyFont(c, true);
  const pad = size * 0.6;
  const w = c.measure(text, size, family, weight) + pad * 2;
  const h = size * 1.7;
  const x = c.W - c.u * 3 - w;
  const y = c.u * 3;
  c.ops.push({ kind: "rect", rect: { x, y, w, h }, color: "#000000", alpha: 0.45, radius: h / 2 });
  c.ops.push({ kind: "text", role: "label", lines: [text], x: x + w / 2, y, lineHeight: h, size, family, weight, color: "#ffffff", align: "center" });
}

function frame(c: Ctx, inset: number, color: string) {
  const { W, H } = c;
  const lw = Math.max(1, c.u * 0.18);
  const a = 0.35;
  c.ops.push(
    { kind: "line", x1: inset, y1: inset, x2: W - inset, y2: inset, color, width: lw, alpha: a },
    { kind: "line", x1: inset, y1: H - inset, x2: W - inset, y2: H - inset, color, width: lw, alpha: a },
    { kind: "line", x1: inset, y1: inset, x2: inset, y2: H - inset, color, width: lw, alpha: a },
    { kind: "line", x1: W - inset, y1: inset, x2: W - inset, y2: H - inset, color, width: lw, alpha: a },
  );
}

/** Standard text stack: tag on top, title + subtitle anchored to `valign`, footer at bottom. */
function textStack(
  c: Ctx,
  col: Rect,
  o: { titleMax: number; titleMin: number; maxLines: number; ink: string; accent: string; valign: VAlign; subSize?: number; highlight?: string },
) {
  const tagH = tag(c, col.x, col.y, col.w, o.ink, o.accent);
  const footH = footer(c, col.x, col.y + col.h, col.w, o.ink);
  const subSize = o.subSize ?? c.u * 3.3;
  const subH = paraHeight(c, c.input.content.subtitle, col.w, subSize, 2);
  const gap = c.u * 2.6;
  const top = col.y + (tagH ? tagH + c.u * 3.5 : 0);
  const bottom = col.y + col.h - (footH ? footH + c.u * 3 : 0) - (subH ? subH + gap : 0);
  const t = title(c, { x: col.x, y: top, w: col.w, h: Math.max(bottom - top, o.titleMin * 1.3) }, {
    max: o.titleMax,
    min: o.titleMin,
    maxLines: o.maxLines,
    color: o.ink,
    valign: o.valign,
    highlight: o.highlight,
  });
  para(c, "subtitle", c.input.content.subtitle, { x: col.x, y: t.y + t.h + gap, w: col.w }, { size: subSize, color: o.ink, maxLines: 2, alpha: 0.72 });
}

// ── Templates ────────────────────────────────────────────────────────────────

function editorial(c: Ctx) {
  const { W, H, u, m, safeBottom, input } = c;
  const { paper, ink, accent } = input.preset;
  const spec = scenes[input.scene];
  c.ops.push({ kind: "paper", rect: { x: 0, y: 0, w: W, h: H }, color: paper });
  frame(c, u * 2.4, ink);
  if (spec.orientation === "wide") {
    const s = scenes.wechat.safe!;
    textStack(c, { x: m, y: m, w: s.w - 2 * m, h: H - 2 * m }, { titleMax: u * 18, titleMin: u * 5.5, maxLines: 4, ink, accent, valign: "bottom" });
    c.ops.push({ kind: "line", x1: s.w, y1: m, x2: s.w, y2: H - m, color: ink, width: Math.max(1, u * 0.18), alpha: 0.35 });
    const zone = { x: s.w + u * 4, y: m, w: W - s.w - m - u * 4, h: H - 2 * m };
    if (input.hasImage) imageRegion(c, zone);
    else ghost(c, zone, accent, 0.16);
  } else if (spec.orientation === "portrait") {
    const imgTop = H * 0.62;
    const textBottom = input.hasImage ? Math.min(imgTop - u * 5, safeBottom) : safeBottom;
    const textH = Math.max(textBottom - m, u * 28);
    textStack(c, { x: m, y: m, w: W - 2 * m, h: textH }, { titleMax: u * 21, titleMin: u * 6.5, maxLines: 4, ink, accent, valign: input.hasImage ? "bottom" : "center" });
    if (input.hasImage) imageRegion(c, { x: m, y: imgTop, w: W - 2 * m, h: H - imgTop - m });
  } else {
    const colW = W * 0.58 - m;
    textStack(c, { x: m, y: m, w: colW, h: safeBottom - m }, { titleMax: u * 22, titleMin: u * 6, maxLines: 3, ink, accent, valign: "bottom" });
    const zone = { x: W * 0.6, y: m, w: W * 0.4 - m, h: H - 2 * m };
    if (input.hasImage) imageRegion(c, zone);
    else ghost(c, zone, accent, 0.16);
  }
}

function split(c: Ctx) {
  const { W, H, u, m, safeBottom, input } = c;
  const { paper, ink, accent } = input.preset;
  const spec = scenes[input.scene];
  const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
  c.ops.push({ kind: "paper", rect: { x: 0, y: 0, w: W, h: H }, color: paper });
  if (spec.orientation === "wide") {
    const s = scenes.wechat.safe!;
    imageRegion(c, { x: s.w, y: 0, w: W - s.w, h: H });
    textStack(c, { x: m, y: m, w: s.w - 2 * m, h: H - 2 * m }, { titleMax: u * 18, titleMin: u * 5.5, maxLines: 4, ink, accent, valign: "center" });
  } else if (spec.orientation === "portrait") {
    const ih = H * (hasBottomBand ? 0.46 : 0.56);
    imageRegion(c, { x: 0, y: 0, w: W, h: ih });
    const ty = ih + u * 4.5;
    textStack(c, { x: m, y: ty, w: W - 2 * m, h: Math.max(safeBottom - ty, u * 24) }, { titleMax: u * 18, titleMin: u * 5.5, maxLines: 3, ink, accent, valign: "top" });
  } else {
    const tw = W * 0.5;
    imageRegion(c, { x: tw, y: 0, w: W - tw, h: H });
    textStack(c, { x: m, y: m, w: tw - 2 * m, h: safeBottom - m }, { titleMax: u * 20, titleMin: u * 6, maxLines: 4, ink, accent, valign: "center" });
  }
}

function fullbleed(c: Ctx) {
  const { W, H, u, m, safeBottom, input } = c;
  const { paper, accent } = input.preset;
  const spec = scenes[input.scene];
  const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
  const dark = input.hasImage && input.imageTone === "dark";
  const fadeColor = dark ? DARK_FADE : paper;
  const ink = dark ? DARK_TEXT : input.preset.ink;
  const full = { x: 0, y: 0, w: W, h: H };
  if (input.hasImage) c.ops.push({ kind: "image", rect: full });
  else {
    c.ops.push({ kind: "paper", rect: full, color: paper });
    c.ops.push({ kind: "rect", rect: full, color: accent, alpha: 0.12 });
  }
  if (spec.orientation === "portrait") {
    if (hasBottomBand) {
      // B站/抖音/视频号 3:4 底部有遮挡区，采用「上文下图」渐变把标题锁定在顶部安全区。
      c.ops.push({ kind: "fade", rect: { x: 0, y: 0, w: W, h: H * 0.56 }, color: fadeColor, from: "top" });
      if (!input.hasImage) ghost(c, { x: 0, y: H * 0.48, w: W, h: H * 0.42 }, accent, 0.2);
      textStack(c, { x: m, y: m, w: W - 2 * m, h: H * 0.46 - m }, { titleMax: u * 21, titleMin: u * 6, maxLines: 3, ink, accent, valign: "top" });
    } else {
      c.ops.push({ kind: "fade", rect: { x: 0, y: H * 0.42, w: W, h: H * 0.58 }, color: fadeColor, from: "bottom" });
      if (!input.hasImage) ghost(c, { x: 0, y: 0, w: W, h: H * 0.5 }, accent, 0.2);
      textStack(c, { x: m, y: H * 0.56, w: W - 2 * m, h: H * 0.44 - m }, { titleMax: u * 21, titleMin: u * 6, maxLines: 3, ink, accent, valign: "bottom" });
    }
  } else {
    const fadeW = spec.orientation === "wide" ? W * 0.6 : W * 0.66;
    c.ops.push({ kind: "fade", rect: { x: 0, y: 0, w: fadeW, h: H }, color: fadeColor, from: "left" });
    if (!input.hasImage) ghost(c, { x: W * 0.55, y: 0, w: W * 0.45, h: H }, accent, 0.2);
    const colW = spec.orientation === "wide" ? scenes.wechat.safe!.w - 2 * m : W * 0.56 - m;
    textStack(c, { x: m, y: m, w: colW, h: safeBottom - m }, { titleMax: u * 23, titleMin: u * 6, maxLines: 3, ink, accent, valign: "bottom" });
  }
}

function notes(c: Ctx) {
  const { W, H, u, m, safeBottom, input } = c;
  const { paper, ink, accent } = input.preset;
  const spec = scenes[input.scene];
  const full = { x: 0, y: 0, w: W, h: H };
  c.ops.push({ kind: "paper", rect: full, color: paper });
  c.ops.push({ kind: "grid", rect: full, step: u * 4.5, color: ink, alpha: 0.06 });

  const points = input.content.subtitle
    .split(/\r?\n|；|;/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);
  const marks = ["①", "②", "③"];
  const pointsHeight = (w: number, size: number) =>
    points.reduce((sum, p) => sum + paraHeight(c, p, w - size * 1.5, size, 2) + size * 0.9, 0) - (points.length ? size * 0.9 : 0);
  /** Points stacked and vertically centered in `box`. */
  const drawPoints = (box: Rect, size: number) => {
    const total = pointsHeight(box.w, size);
    let y = box.y + Math.max(0, (box.h - total) / 2);
    points.forEach((p, i) => {
      const { family, weight } = bodyFont(c, true);
      c.ops.push({ kind: "text", role: "point", lines: [marks[i]], x: box.x, y, lineHeight: size * 1.5, size, family, weight, color: accent, align: "left" });
      const h = para(c, "point", p, { x: box.x + size * 1.5, y, w: box.w - size * 1.5 }, { size, color: ink, maxLines: 2 });
      y += h + size * 0.9;
    });
  };
  const titleOpts = (max: number, min: number, maxLines: number, valign: VAlign = "center") => ({ max, min, maxLines, color: ink, valign, highlight: accent });

  if (spec.orientation === "wide") {
    const s = scenes.wechat.safe!;
    const col = { x: m, y: m, w: s.w - 2 * m, h: H - 2 * m };
    const tagH = tag(c, col.x, col.y, col.w, ink, accent);
    const footH = footer(c, col.x, col.y + col.h, col.w, ink);
    const top = col.y + (tagH ? tagH + u * 3.5 : 0);
    title(c, { x: col.x, y: top, w: col.w, h: col.y + col.h - top - (footH ? footH + u * 3 : 0) }, titleOpts(u * 13, u * 5, 4));
    c.ops.push({ kind: "line", x1: s.w, y1: m, x2: s.w, y2: H - m, color: ink, width: Math.max(1, u * 0.18), alpha: 0.25 });
    const img = H * 0.56;
    const px = s.w + u * 6;
    const pw = W - px - m - (input.hasImage ? img + u * 5 : 0);
    drawPoints({ x: px, y: m, w: pw, h: H - 2 * m }, u * 4.6);
    if (input.hasImage) imageRegion(c, { x: W - m - img, y: (H - img) / 2, w: img, h: img }, u * 2);
  } else if (spec.orientation === "portrait") {
    const tagH = tag(c, m, m, W - 2 * m, ink, accent);
    const t = title(c, { x: m, y: m + (tagH ? tagH + u * 3.5 : 0), w: W - 2 * m, h: H * 0.3 }, titleOpts(u * 13, u * 5, 3, "top"));
    const img = W * 0.32;
    const py = t.y + t.h + u * 5;
    const bottom = safeBottom - (input.hasImage ? img + u * 3.5 : u * 5);
    drawPoints({ x: m, y: py, w: W - 2 * m, h: Math.max(bottom - py, u * 10) }, u * 4.2);
    if (input.hasImage) imageRegion(c, { x: W - m - img, y: safeBottom - img, w: img, h: img }, u * 2);
    footer(c, m, safeBottom, W - 2 * m - (input.hasImage ? img + u * 3 : 0), ink);
  } else {
    const colW = W * 0.5 - m;
    const tagH = tag(c, m, m, colW, ink, accent);
    const footH = footer(c, m, safeBottom, colW, ink);
    const top = m + (tagH ? tagH + u * 3.5 : 0);
    title(c, { x: m, y: top, w: colW, h: safeBottom - top - (footH ? footH + u * 3 : 0) }, titleOpts(u * 13, u * 5, 4));
    const px = W * 0.55;
    const img = H * 0.32;
    if (input.hasImage) imageRegion(c, { x: px, y: m, w: img, h: img }, u * 2);
    const py = input.hasImage ? m + img + u * 3.5 : m;
    drawPoints({ x: px, y: py, w: W - px - m, h: Math.min(H * 0.84, safeBottom) - py }, u * 4.5);
  }
}

function series(c: Ctx) {
  const { W, H, u, m, safeBottom, input } = c;
  const { paper, ink, accent } = input.preset;
  const spec = scenes[input.scene];
  const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
  const issue = input.content.issue.trim();
  const display = fonts.huangyou;
  const issueBlock = (x: number, y: number, size: number, color: string, align: TextAlign = "left") => {
    if (!issue) return 0;
    const label = u * 2.4;
    c.ops.push({ kind: "text", role: "issue", lines: ["NO."], x, y, lineHeight: label * 1.3, size: label, family: display.family, weight: display.titleWeight, color, alpha: 0.8, align, letterSpacing: label * 0.2 });
    c.ops.push({ kind: "text", role: "issue", lines: [issue], x, y: y + label * 1.3, lineHeight: size, size, family: display.family, weight: display.titleWeight, color, align });
    return label * 1.3 + size;
  };
  c.ops.push({ kind: "paper", rect: { x: 0, y: 0, w: W, h: H }, color: paper });

  if (spec.orientation === "portrait") {
    const bandH = H * (hasBottomBand ? 0.2 : 0.24);
    const imgH = H * (hasBottomBand ? 0.34 : 0.44);
    c.ops.push({ kind: "rect", rect: { x: 0, y: 0, w: W, h: bandH }, color: accent });
    tag(c, m, m, W * 0.6, paper, paper);
    issueBlock(W - m, m * 0.8, u * 12, paper, "right");
    imageRegion(c, { x: 0, y: bandH, w: W, h: imgH });
    const ty = bandH + imgH + u * 4.5;
    const footH = footer(c, m, safeBottom, W - 2 * m, ink);
    title(c, { x: m, y: ty, w: W - 2 * m, h: Math.max(safeBottom - ty - (footH ? footH + u * 2 : 0), u * 18) }, { max: u * 22, min: u * 6, maxLines: 3, color: ink, valign: "center" });
  } else {
    const bandW = spec.orientation === "wide" ? scenes.wechat.safe!.w : W * 0.52;
    c.ops.push({ kind: "rect", rect: { x: 0, y: 0, w: bandW, h: H }, color: accent });
    imageRegion(c, { x: bandW, y: 0, w: W - bandW, h: H });
    const col = { x: m, y: m, w: bandW - 2 * m, h: safeBottom - m };
    const tagH = tag(c, col.x, col.y, col.w, paper, paper);
    const issueH = issueBlock(col.x, col.y + (tagH ? tagH + u * 2.5 : 0), u * (spec.orientation === "wide" ? 22 : 24), paper);
    const top = col.y + (tagH ? tagH + u * 2.5 : 0) + (issueH ? issueH + u * 3 : 0);
    const footH = footer(c, col.x, col.y + col.h, col.w, paper);
    title(c, { x: col.x, y: top, w: col.w, h: Math.max(col.y + col.h - top - (footH ? footH + u * 2.5 : 0), u * 18) }, { max: u * 23, min: u * 5.5, maxLines: 3, color: paper, valign: "bottom", lineHeight: 1.05 });
  }
}

const templateFns = { editorial, split, fullbleed, notes, series } as const;

export function layoutCover(input: LayoutInput, measure: Measure): LayoutResult {
  const spec = scenes[input.scene];
  const W = spec.width;
  const H = spec.height;
  const u = Math.min(W, H) / 100;
  const m = u * 7;
  // 若存在通栏底部遮挡区，将文字安全下边界自动抬高至遮挡区上方。
  const safeBottom = spec.obscured && spec.obscured.x === 0 ? Math.min(H - m, spec.obscured.y - u * 2.5) : H - m;
  const c: Ctx = { W, H, u, m, safeBottom, input, measure, ops: [], titleBox: { x: 0, y: 0, w: 0, h: 0 }, overflow: false };
  templateFns[input.template](c);
  aiLabel(c);
  return { width: W, height: H, ops: c.ops, overflow: c.overflow, titleBox: c.titleBox };
}
