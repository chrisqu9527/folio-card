import { cssFont } from "./fonts.ts";
import type { DrawOp, LayoutResult, Measure, Rect, Tone } from "./model.ts";

/** Browser-only: canvas drawing for Cover Studio. The same code renders preview and export. */

export interface BaseTransform {
  /** 1 = cover-fit; >1 zooms in. */
  scale: number;
  /** -1..1: which edge of the overflow is shown. */
  offsetX: number;
  offsetY: number;
}

export interface RenderAssets {
  base?: CanvasImageSource & { width: number; height: number };
  logo?: CanvasImageSource & { width: number; height: number };
  transform: BaseTransform;
}

let measureCtx: CanvasRenderingContext2D | null = null;
const measureCache = new Map<string, number>();

export const canvasMeasure: Measure = (text, size, family, weight) => {
  const font = cssFont(size, family, weight);
  const key = `${font}|${text}`;
  const hit = measureCache.get(key);
  if (hit !== undefined) return hit;
  measureCtx ??= document.createElement("canvas").getContext("2d");
  if (!measureCtx) return text.length * size;
  measureCtx.font = font;
  const w = measureCtx.measureText(text).width;
  if (measureCache.size > 5000) measureCache.clear();
  measureCache.set(key, w);
  return w;
};

/** Fonts finish loading asynchronously; stale widths must be dropped afterwards. */
export function clearMeasureCache() {
  measureCache.clear();
}

let noise: HTMLCanvasElement | null = null;
function paperNoise(): HTMLCanvasElement {
  if (noise) return noise;
  noise = document.createElement("canvas");
  noise.width = noise.height = 220;
  const ctx = noise.getContext("2d")!;
  const img = ctx.createImageData(220, 220);
  // Deterministic speckle so preview and export match.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = rand();
    const dark = v < 0.5;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = dark ? 40 : 255;
    img.data[i + 3] = Math.floor(rand() * 26);
  }
  ctx.putImageData(img, 0, 0);
  return noise;
}

function rgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function pathRect(ctx: CanvasRenderingContext2D, r: Rect, radius?: number) {
  ctx.beginPath();
  if (radius) ctx.roundRect(r.x, r.y, r.w, r.h, radius);
  else ctx.rect(r.x, r.y, r.w, r.h);
}

function drawCover(ctx: CanvasRenderingContext2D, img: RenderAssets["base"], r: Rect, t: BaseTransform, radius?: number) {
  if (!img) return;
  const s = Math.max(r.w / img.width, r.h / img.height) * Math.max(1, t.scale);
  const dw = img.width * s;
  const dh = img.height * s;
  const ox = dw - r.w;
  const oy = dh - r.h;
  const dx = r.x - (ox * (t.offsetX + 1)) / 2;
  const dy = r.y - (oy * (t.offsetY + 1)) / 2;
  ctx.save();
  pathRect(ctx, r, radius);
  ctx.clip();
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function drawOp(ctx: CanvasRenderingContext2D, op: DrawOp, assets: RenderAssets) {
  ctx.save();
  switch (op.kind) {
    case "rect":
      ctx.globalAlpha = op.alpha ?? 1;
      ctx.fillStyle = op.color;
      pathRect(ctx, op.rect, op.radius);
      ctx.fill();
      break;
    case "paper": {
      ctx.fillStyle = op.color;
      ctx.fillRect(op.rect.x, op.rect.y, op.rect.w, op.rect.h);
      const pattern = ctx.createPattern(paperNoise(), "repeat");
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(op.rect.x, op.rect.y, op.rect.w, op.rect.h);
      }
      break;
    }
    case "grid": {
      ctx.globalAlpha = op.alpha;
      ctx.strokeStyle = op.color;
      ctx.lineWidth = Math.max(1, op.step / 40);
      ctx.beginPath();
      for (let x = op.rect.x + op.step; x < op.rect.x + op.rect.w; x += op.step) {
        ctx.moveTo(x, op.rect.y);
        ctx.lineTo(x, op.rect.y + op.rect.h);
      }
      for (let y = op.rect.y + op.step; y < op.rect.y + op.rect.h; y += op.step) {
        ctx.moveTo(op.rect.x, y);
        ctx.lineTo(op.rect.x + op.rect.w, y);
      }
      ctx.stroke();
      break;
    }
    case "image":
      drawCover(ctx, assets.base, op.rect, assets.transform, op.radius);
      break;
    case "fade": {
      const { x, y, w, h } = op.rect;
      const [x0, y0, x1, y1] =
        op.from === "left" ? [x, 0, x + w, 0] : op.from === "right" ? [x + w, 0, x, 0] : op.from === "top" ? [0, y, 0, y + h] : [0, y + h, 0, y];
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, rgba(op.color, 0.96));
      g.addColorStop(0.5, rgba(op.color, 0.86));
      g.addColorStop(1, rgba(op.color, 0));
      ctx.fillStyle = g;
      ctx.fillRect(x, y, w, h);
      break;
    }
    case "text": {
      ctx.globalAlpha = op.alpha ?? 1;
      ctx.fillStyle = op.color;
      ctx.font = cssFont(op.size, op.family, op.weight);
      ctx.textAlign = op.align;
      ctx.textBaseline = "middle";
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${op.letterSpacing ?? 0}px`;
      op.lines.forEach((line, i) => ctx.fillText(line, op.x, op.y + i * op.lineHeight + op.lineHeight / 2));
      break;
    }
    case "line":
      ctx.globalAlpha = op.alpha ?? 1;
      ctx.strokeStyle = op.color;
      ctx.lineWidth = op.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(op.x1, op.y1);
      ctx.lineTo(op.x2, op.y2);
      ctx.stroke();
      break;
    case "logo": {
      const img = assets.logo;
      if (!img) break;
      const s = Math.min(op.rect.w / img.width, op.rect.h / img.height);
      const w = img.width * s;
      const h = img.height * s;
      ctx.drawImage(img, op.rect.x + (op.rect.w - w) / 2, op.rect.y + (op.rect.h - h) / 2, w, h);
      break;
    }
  }
  ctx.restore();
}

export function renderCover(canvas: HTMLCanvasElement, layout: LayoutResult, assets: RenderAssets) {
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, layout.width, layout.height);
  for (const op of layout.ops) drawOp(ctx, op, assets);
}

/** Average luminance of an image, used to pick a light or dark fade. */
export function imageTone(img: CanvasImageSource): Tone {
  const c = document.createElement("canvas");
  c.width = c.height = 24;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, 24, 24);
  const d = ctx.getImageData(0, 0, 24, 24).data;
  let sum = 0;
  for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
  return sum / (d.length / 4) / 255 > 0.55 ? "light" : "dark";
}

/** Most frequent mid-saturation color, as a palette hint. */
export function dominantColor(img: CanvasImageSource): string {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, 32, 32);
  const d = ctx.getImageData(0, 0, 32, 32).data;
  const bins = new Map<number, { n: number; r: number; g: number; b: number }>();
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = [d[i], d[i + 1], d[i + 2]];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max - min < 28 || max < 40 || min > 225) continue;
    const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const bin = bins.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    bin.n++;
    bin.r += r;
    bin.g += g;
    bin.b += b;
    bins.set(key, bin);
  }
  const best = [...bins.values()].sort((a, b) => b.n - a.n)[0];
  if (!best) return "#8a7a5c";
  const hex = (v: number) => Math.round(v / best.n).toString(16).padStart(2, "0");
  return `#${hex(best.r)}${hex(best.g)}${hex(best.b)}`;
}
