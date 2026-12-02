import { readFileSync } from "node:fs";
import { inferModel, buildLibraryPrompt } from "../src/lib/studio/library.ts";

/** Usage: node scripts/audit-library-models.ts — model inference coverage over the FOLIO library. */
const db = JSON.parse(readFileSync(new URL("../src/data/prompts.json", import.meta.url), "utf8"));
const images = db.prompts.filter((p: { medium: string; category: string }) => p.medium === "image" && p.category !== "code");

const bySource: Record<string, number> = {};
const byLabel: Record<string, number> = {};
let leftover = 0;
let warned = 0;
const leftoverSamples: string[] = [];
for (const e of images) {
  const g = inferModel(e);
  bySource[g.source] = (bySource[g.source] ?? 0) + 1;
  byLabel[g.label] = (byLabel[g.label] ?? 0) + 1;
  const p = buildLibraryPrompt({ entry: e, mode: "original", scene: "wechat", template: "split", subject: "测试主题" });
  if (p.textWarning) warned++;
  const unfilled = e.slots.filter((s: string) => p.prompt.includes(`【${s}】`) && !new RegExp(`【${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}】：`).test(p.prompt));
  if (unfilled.length) {
    leftover++;
    if (leftoverSamples.length < 5) leftoverSamples.push(`${e.no}: ${unfilled.join(",")}`);
  }
}
console.log("image entries:", images.length);
console.log("by source:", bySource);
console.log("by model:", Object.entries(byLabel).sort((a, b) => b[1] - a[1]));
console.log("original prompts with text instructions (warned):", warned);
console.log("entries with unfilled inline slots:", leftover, leftoverSamples);
