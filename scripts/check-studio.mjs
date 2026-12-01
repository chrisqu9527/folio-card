#!/usr/bin/env node
/**
 * Cover Studio acceptance check.
 * Usage: node scripts/check-studio.mjs [baseUrl] [outDir] [testImage]
 * Renders every scene × template (with and without a base image), saves screenshots,
 * and verifies exported PNG dimensions (including the WeChat 1:1 square).
 */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:8080/";
const out = process.argv[3] ?? "screenshots/studio";
const testImage = process.argv[4];
mkdirSync(out, { recursive: true });

const scenes = [
  { id: 0, key: "wechat", sizes: ["1800x766", "766x766"] },
  { id: 1, key: "xhs", sizes: ["1242x1656"] },
  { id: 2, key: "bili", sizes: ["1920x1080"] },
];
const templates = ["editorial", "split", "fullbleed", "notes", "series"];

function pngSize(buf) {
  return `${buf.readUInt32BE(16)}x${buf.readUInt32BE(20)}`;
}

const results = [];
const fail = (msg) => results.push({ ok: false, msg });
const pass = (msg) => results.push({ ok: true, msg });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto(new URL("studio", base).href, { waitUntil: "networkidle", timeout: 90000 });
await page.evaluate(() => localStorage.removeItem("folio-studio"));
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(1500);

async function shoot(name) {
  await page.waitForTimeout(700);
  await page.locator(".studio-canvas-wrap").screenshot({ path: join(out, `${name}.png`) });
}

for (const withImage of [false, true]) {
  if (withImage) {
    if (!testImage) break;
    await page.locator(".studio-drop input[type=file]").setInputFiles(testImage);
    await page.waitForTimeout(800);
  }
  for (const s of scenes) {
    await page.locator(".studio-seg button").nth(s.id).click();
    for (const [ti, t] of templates.entries()) {
      await page.locator(".studio-templates button").nth(ti).click();
      await shoot(`${s.key}-${t}${withImage ? "-img" : ""}`);
      const warn = await page.locator(".studio-messages .is-warn").count();
      if (warn) fail(`${s.key}/${t}${withImage ? "/img" : ""}: overflow or error message shown`);
    }
  }
}

// Export checks (template: editorial, each scene)
await page.locator(".studio-templates button").nth(0).click();
for (const s of scenes) {
  await page.locator(".studio-seg button").nth(s.id).click();
  await page.waitForTimeout(500);
  const downloads = [];
  const onDl = (d) => downloads.push(d);
  page.on("download", onDl);
  await page.locator(".studio-primary").click();
  const deadline = Date.now() + 20000;
  while (downloads.length < s.sizes.length && Date.now() < deadline) await page.waitForTimeout(200);
  page.off("download", onDl);
  const got = [];
  for (const d of downloads) {
    const p = join(out, `export-${s.key}-${d.suggestedFilename()}`);
    await d.saveAs(p);
    got.push(pngSize(readFileSync(p)));
  }
  const expected = s.sizes.join(",");
  if (got.sort().join(",") === [...s.sizes].sort().join(",")) pass(`export ${s.key}: ${expected}`);
  else fail(`export ${s.key}: expected ${expected}, got ${got.join(",") || "nothing"}`);
}

// Font check: the title must render with the chosen web font, not a fallback.
const fontOk = await page.evaluate(() => document.fonts.check('900 48px "Noto Serif SC"', "为什么冰会浮在水面上"));
if (fontOk) pass("title font loaded");
else fail("title font NOT loaded");

// Batch export
await page.locator(".studio-panel textarea").last().fill("第一期：冰为什么会浮\n第二期：盐为什么会化冰\n第三期：雪花为什么是六角形");
const batchDl = page.waitForEvent("download", { timeout: 40000 });
await page.locator(".studio-panel section").last().locator("button").click();
const zip = await batchDl;
const zipPath = join(out, zip.suggestedFilename());
await zip.saveAs(zipPath);
const zipBuf = readFileSync(zipPath);
if (zipBuf.readUInt32LE(0) === 0x04034b50) pass(`batch zip: ${zip.suggestedFilename()} (${zipBuf.length} bytes)`);
else fail("batch zip invalid");

const appErrors = errors.filter((e) => !/grok\.com|favicon|__grok/.test(e));
if (appErrors.length) fail(`page errors: ${appErrors.slice(0, 3).join(" | ")}`);
else pass("no page errors");

await browser.close();
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.msg}`);
process.exit(results.some((r) => !r.ok) ? 1 : 0);
