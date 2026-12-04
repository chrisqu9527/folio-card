#!/usr/bin/env node
/**
 * FOLIO 爆款封面 Skill 命令行入口：
 * 直接复用 src/lib/studio/ 下的原型、尺寸、排版、红绿灯体检与纯净提示词逻辑，
 * 保证 Skill 与网站 100% 同源。
 */
import { archetypeById, viralArchetypes } from "../../../src/lib/studio/archetypes.ts";
import { auditCover } from "../../../src/lib/studio/audit.ts";
import { defaultPreset } from "../../../src/lib/studio/defaults.ts";
import { layoutCover } from "../../../src/lib/studio/layout.ts";
import { platformOf, sceneList, scenes } from "../../../src/lib/studio/sizes.ts";
import { buildDirectCoverPrompt, buildBasePrompt } from "../../../src/lib/studio/prompt.ts";

const args = process.argv.slice(2);
function getFlag(name, fallback = "") {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
}
const hasFlag = (name) => args.includes(name);

/** Node 端字体宽度近似测量（与单元测试一致：中文 1em，ASCII 0.5em）。 */
const nodeMeasure = (text, size) => {
  let w = 0;
  for (const ch of text) w += ch.charCodeAt(0) < 128 ? size * 0.5 : size;
  return w;
};

if (hasFlag("--list") || args.length === 0) {
  console.log("=== 5 大爆款构图原型 ===");
  for (const a of viralArchetypes) {
    console.log(`- ${a.id.padEnd(11)} | ${a.name}（建议 ≤${a.maxTitleChars} 字）| ${a.titlePosLabel} | 适合：${a.bestFor}`);
  }
  console.log("\n=== 10 种平台尺寸（--scene） ===");
  for (const sc of sceneList) {
    console.log(`- ${sc.id.padEnd(11)} | ${sc.name} (${sc.width}x${sc.height})`);
  }
  process.exit(0);
}

const scene = getFlag("--scene", "bili");
if (!scenes[scene]) {
  console.error(`未知尺寸：${scene}，请用 --list 查看支持列表。`);
  process.exit(1);
}

const archetype = getFlag("--archetype", "closeup");
const subject = getFlag("--subject", "");
const title = getFlag("--title", "");
const style = getFlag("--style", "克制的电影感自然光影");
const hasCharRef = hasFlag("--char-ref");
const characterNote = getFlag("--char-note", "");
const baseOnly = hasFlag("--base-only");

if (hasFlag("--audit")) {
  const arch = archetypeById(archetype);
  const platform = platformOf(scene);
  const targetScenes = hasFlag("--all-sizes") ? platform.scenes : [scene];
  // 命令行读不到真实画面：只有明确说明已有底图（--has-image / --image-tone）时才算放了图，
  // 对比度也只能按预设配色估算，体检结果里会注明。
  const imageToneFlag = getFlag("--image-tone", "");
  const hasImage = hasFlag("--has-image") || imageToneFlag === "dark" || imageToneFlag === "light";
  const imageTone = imageToneFlag === "light" ? "light" : "dark";
  if (!hasImage) console.log("（未声明底图：按无底图体检。已有底图请加 --has-image，并用 --image-tone dark|light 说明底图明暗）");
  const preset = { ...defaultPreset, ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont };
  for (const sid of targetScenes) {
    const input = {
      scene: sid,
      template: arch.studioPreset.template,
      content: { title, subtitle: "", tag: "", issue: "" },
      preset,
      hasImage,
      imageTone,
    };
    const layout = layoutCover(input, nodeMeasure);
    const res = auditCover(input, layout, arch.id);
    console.log(`\n[${scenes[sid].name} · ${scenes[sid].sizeLabel}] 总分：${res.score}/100`);
    for (const it of res.items) {
      const icon = it.status === "pass" ? "🟢" : it.status === "warn" ? "🟡" : "🔴";
      console.log(`  ${icon} ${it.label}：${it.detail}`);
    }
  }
  process.exit(0);
}

if (baseOnly) {
  const res = buildBasePrompt({ scene, template: "fullbleed", style: "minimal", subject, hasCharRef, characterNote });
  console.log(res.prompt);
} else {
  const prompt = buildDirectCoverPrompt({ scene, archetype, stylePhrase: style, subject, title, hasCharRef, characterNote });
  console.log(prompt);
}
