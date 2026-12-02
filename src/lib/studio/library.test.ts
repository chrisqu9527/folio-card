import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { inferModel, buildLibraryPrompt, hasTextInstructions, fillSlots, type LibraryEntry } from "./library.ts";

const entry = (over: Partial<LibraryEntry>): LibraryEntry => ({
  no: "011",
  title: "自然开窗海报",
  style: "自然文化编辑海报",
  excerpt: "书法大字、自然色块、真实风景窗口，再叠一件立体实物。纸本感和空间感同时成立。",
  tags: ["海报", "东方", "极简"],
  slots: [],
  prompt: "",
  creator: { handle: "MrLarus" },
  ...over,
});

describe("inferModel", () => {
  it("trusts the author's label", () => {
    const r = inferModel(entry({ model: "Nano Banana Pro（作者标注）" }));
    assert.equal(r.label, "Nano Banana");
    assert.equal(r.source, "author");
  });

  it("maps GPT image variants", () => {
    assert.equal(inferModel(entry({ model: "GPT Images 2.5 · 9:16" })).label, "GPT Image");
    assert.equal(inferModel(entry({ model: "gpt-image2（作者标注）" })).label, "GPT Image");
  });

  it("detects Midjourney from prompt parameters when unlabeled", () => {
    const r = inferModel(entry({ model: "未标注", prompt: "a quiet harbor at dawn --ar 16:9 --v 7 --stylize 250" }));
    assert.equal(r.label, "Midjourney");
    assert.equal(r.source, "inferred");
  });

  it("does not treat a collection name as a model", () => {
    const r = inferModel(entry({ model: "手绘风格图鉴", prompt: "手绘线条，暖白纸张，少量红色强调" }));
    assert.notEqual(r.source, "author");
  });

  it("falls back to unknown with a safe suggestion", () => {
    const r = inferModel(entry({ model: undefined, prompt: "安静的山林" }));
    assert.equal(r.source, "unknown");
    assert.ok(r.label.length > 0);
  });
});

describe("hasTextInstructions", () => {
  it("flags prompts that ask for typography", () => {
    assert.equal(hasTextInstructions("画面上方放置巨大的中文手写书法标题"), true);
    assert.equal(hasTextInstructions("a bold headline in serif typography"), true);
    assert.equal(hasTextInstructions("一只猫坐在窗台上，午后阳光"), false);
  });
});

describe("buildLibraryPrompt", () => {
  const slotted = entry({
    slots: ["主题", "中文主标题", "画幅比例", "主色调"],
    prompt: "【主题】：填写，例如风迹\n【中文主标题】：填写 2–4 个字\n【画幅比例】：默认 9:16\n【主色调】：填写低饱和自然色\n\n生成一张关于【主题】的海报，标题写【中文主标题】，主色【主色调】。",
  });

  it("distill mode uses the style, drops text-related phrases, forbids text", () => {
    const p = buildLibraryPrompt({ entry: slotted, mode: "distill", scene: "wechat", template: "fullbleed", subject: "山涧里的石钵" });
    assert.match(p.prompt, /自然文化编辑海报/);
    assert.match(p.prompt, /山涧里的石钵/);
    assert.match(p.prompt, /不要出现任何文字/);
    assert.match(p.prompt, /左侧/);
    assert.doesNotMatch(p.prompt, /书法大字/);
    assert.match(p.prompt, /#011/);
  });

  it("original mode fills the subject slot, empties text slots, sets ratio", () => {
    const p = buildLibraryPrompt({ entry: slotted, mode: "original", scene: "xhs", template: "split", subject: "山涧里的石钵" });
    assert.match(p.prompt, /【主题】：山涧里的石钵/);
    assert.match(p.prompt, /生成一张关于山涧里的石钵的海报/);
    assert.doesNotMatch(p.prompt, /填写 2–4 个字/);
    assert.match(p.prompt, /【中文主标题】：（留空，不放文字）/);
    assert.match(p.prompt, /【画幅比例】：4:3/);
    assert.match(p.prompt, /不要出现任何文字/);
    assert.equal(p.textWarning, true);
  });

});

describe("fillSlots formats seen in the library", () => {
  it("header without colon: 【人物】填写…", () => {
    const out = fillSlots("【人物】填写武侠人物名称\n【题签文字】填写四字\n画一位【人物】。", ["人物", "题签文字"], "李白", "1:1");
    assert.match(out, /^【人物】：李白$/m);
    assert.match(out, /画一位李白。/);
    assert.match(out, /【题签文字】：（留空，不放文字）/);
    assert.doesNotMatch(out, /填写/);
  });

  it("token at line start used inline: 【角色】将其…", () => {
    assert.equal(fillSlots("【角色】将其转译为海报", ["角色"], "孙悟空", "1:1"), "孙悟空将其转译为海报");
    assert.equal(fillSlots("【主体】，重新转译", ["主体"], "猫", "1:1"), "猫，重新转译");
  });

  it("slot names containing a colon", () => {
    assert.equal(fillSlots("画【主体：一只Q版角色】", ["主体：一只Q版角色"], "熊猫", "1:1"), "画熊猫");
  });
});

describe("buildLibraryPrompt edge", () => {
  it("original mode appends the cover constraints even without slots", () => {
    const p = buildLibraryPrompt({ entry: entry({ prompt: "Soft watercolor of a lighthouse." }), mode: "original", scene: "bili", template: "split", subject: "灯塔" });
    assert.match(p.prompt, /Soft watercolor of a lighthouse\./);
    assert.match(p.prompt, /画面内容：灯塔/);
    assert.match(p.prompt, /比例：1:1/);
  });
});
