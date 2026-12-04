import JSZip from "jszip";
import { fonts, cssFont } from "./fonts.ts";
import { layoutCover } from "./layout.ts";
import { canvasMeasure, clearMeasureCache, renderCover, type BaseTransform, type RenderAssets } from "./render.ts";
import { platformOf, scenes } from "./sizes.ts";
import type { LayoutInput, LayoutResult, Preset } from "./model.ts";

/** Load every font slice the cover will use. Canvas silently falls back otherwise. */
export async function ensureFonts(preset: Preset, texts: string[]): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return;
  const sample = texts.join("") + "NO.0123456789AI生成…①②③";
  const specs = [
    { f: fonts[preset.titleFont], w: fonts[preset.titleFont].titleWeight },
    { f: fonts[preset.bodyFont], w: fonts[preset.bodyFont].bodyWeight },
    { f: fonts[preset.bodyFont], w: Math.max(fonts[preset.bodyFont].bodyWeight, 700) },
    { f: fonts.huangyou, w: fonts.huangyou.titleWeight },
  ];
  await Promise.all(specs.map(({ f, w }) => document.fonts.load(cssFont(48, f.family, w), sample).catch(() => [])));
  clearMeasureCache();
}

export function layoutWithCanvas(input: LayoutInput): LayoutResult {
  return layoutCover(input, canvasMeasure);
}

export function drawToNewCanvas(input: LayoutInput, assets: RenderAssets): { canvas: HTMLCanvasElement; layout: LayoutResult } {
  const layout = layoutWithCanvas(input);
  const canvas = document.createElement("canvas");
  renderCover(canvas, layout, assets);
  return { canvas, layout };
}

function crop(src: HTMLCanvasElement, r: { x: number; y: number; w: number; h: number }): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = r.w;
  c.height = r.h;
  c.getContext("2d")!.drawImage(src, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
  return c;
}

function toBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("导出失败"))), "image/png"));
}

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function safeName(title: string) {
  return (title.trim() || "封面").replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 40);
}

/** One cover: a PNG, plus the 1:1 square for WeChat. */
export async function exportFiles(input: LayoutInput, assets: RenderAssets): Promise<{ name: string; blob: Blob }[]> {
  await ensureFonts(input.preset, Object.values(input.content));
  const { canvas } = drawToNewCanvas(input, assets);
  const spec = scenes[input.scene];
  // spec.short 里有「16:9」这类冒号，Windows 文件名不允许，换成 x。
  const base = `${safeName(input.content.title)}-${spec.short.replace(/:/g, "x")}`;
  const files = [{ name: `${base}-${spec.width}x${spec.height}.png`, blob: await toBlob(canvas) }];
  if (spec.safe) files.push({ name: `${base}-方图-${spec.safe.w}x${spec.safe.h}.png`, blob: await toBlob(crop(canvas, spec.safe)) });
  return files;
}

export async function exportCover(input: LayoutInput, assets: RenderAssets) {
  const files = await exportFiles(input, assets);
  for (const f of files) download(f.blob, f.name);
}

/** 一套设计与底图，代码自动重排出当前平台的全部标准尺寸（如 B站 16:9 + 4:3 + 3:4）打包 ZIP。 */
/**
 * 代码重排导出本平台全部尺寸。每个尺寸用自己的缩放与位置（transformFor），
 * 没单独调过的尺寸沿用默认居中裁切。
 */
export async function exportPlatformBundle(input: LayoutInput, assets: RenderAssets, transformFor?: (sceneId: string) => BaseTransform) {
  const platform = platformOf(input.scene);
  await ensureFonts(input.preset, Object.values(input.content));
  const zip = new JSZip();
  for (const sceneId of platform.scenes) {
    const sizeAssets = transformFor ? { ...assets, transform: transformFor(sceneId) } : assets;
    const files = await exportFiles({ ...input, scene: sceneId }, sizeAssets);
    for (const f of files) zip.file(f.name, f.blob);
  }
  const blob = await zip.generateAsync({ type: "blob" });
  download(blob, `${safeName(input.content.title)}-${platform.name}全尺寸套图.zip`);
}

/** Same template and preset, one cover per title line, zipped. */
export async function exportBatch(input: LayoutInput, assets: RenderAssets, titles: string[], onProgress?: (done: number) => void) {
  await ensureFonts(input.preset, [...titles, ...Object.values(input.content)]);
  const zip = new JSZip();
  let i = 0;
  for (const title of titles) {
    const files = await exportFiles({ ...input, content: { ...input.content, title } }, assets);
    const prefix = String(++i).padStart(2, "0");
    for (const f of files) zip.file(`${prefix}-${f.name}`, f.blob);
    onProgress?.(i);
  }
  const blob = await zip.generateAsync({ type: "blob" });
  download(blob, `FOLIO封面-${scenes[input.scene].short.replace(/:/g, "x")}-${titles.length}张.zip`);
}
