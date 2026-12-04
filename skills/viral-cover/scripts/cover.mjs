#!/usr/bin/env node
/**
 * FOLIO 爆款封面 Skill 命令行入口：
 * 直接复用 src/lib/studio/ 下的原型、尺寸与纯净提示词构建函数，保证 Skill 与网站 100% 同源。
 */
import { viralArchetypes } from "../../../src/lib/studio/archetypes.ts";
import { sceneList, scenes } from "../../../src/lib/studio/sizes.ts";
import { buildDirectCoverPrompt, buildBasePrompt } from "../../../src/lib/studio/prompt.ts";

const args = process.argv.slice(2);
function getFlag(name, fallback = "") {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
}
const hasFlag = (name) => args.includes(name);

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

if (baseOnly) {
  const res = buildBasePrompt({ scene, template: "fullbleed", style: "minimal", subject, hasCharRef, characterNote });
  console.log(res.prompt);
} else {
  const prompt = buildDirectCoverPrompt({ scene, archetype, stylePhrase: style, subject, title, hasCharRef, characterNote });
  console.log(prompt);
}
