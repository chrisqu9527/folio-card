import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildCoverTextAsk, guessDomain, suggestCoverTexts, suggestPlans } from "./suggest.ts";
import { archetypeById } from "./archetypes.ts";

const len = (s: string) => [...s.replace(/\s+/g, "")].length;

describe("guessDomain", () => {
  it("guesses common beginner domains from the title", () => {
    assert.equal(guessDomain("范仲淹被贬后写下《岳阳楼记》"), "history");
    assert.equal(guessDomain("普通人用 AI 的 24 个月窗口期"), "tech");
    assert.equal(guessDomain("为什么你的工资正在加速贬值"), "finance");
    assert.equal(guessDomain("黑洞里面到底有什么"), "science");
  });
  it("returns null when nothing matches", () => {
    assert.equal(guessDomain("周末去爬山"), null);
    assert.equal(guessDomain(""), null);
  });
});

describe("suggestCoverTexts", () => {
  it("keeps the number hook and stays near the archetype limit", () => {
    const texts = suggestCoverTexts("普通人用 AI 的 24 个月窗口期，错过就晚了", "closeup");
    assert.ok(texts.length >= 2, `got ${JSON.stringify(texts)}`);
    assert.ok(texts.some((t) => t.includes("24")), `got ${JSON.stringify(texts)}`);
    const max = archetypeById("closeup").maxTitleChars;
    for (const t of texts) assert.ok(len(t) <= max + 2, `${t} too long`);
  });
  it("keeps a book title as a hook", () => {
    const texts = suggestCoverTexts("范仲淹被贬后写下《岳阳楼记》", "spectacle");
    assert.ok(texts.includes("《岳阳楼记》"), `got ${JSON.stringify(texts)}`);
  });
  it("drops tags, emoji and filler words", () => {
    const texts = suggestCoverTexts("【干货】深度解析为什么房价还会跌！！建议收藏", "evidence");
    for (const t of texts) {
      assert.ok(!t.includes("干货") && !t.includes("收藏") && !t.includes("深度解析"), `got ${t}`);
    }
  });
  it("builds an A vs B text for comparison titles", () => {
    assert.ok(suggestCoverTexts("iPhone 17 和华为 Mate 80 对比评测", "split50").includes("iPhone vs 华为"));
    assert.ok(suggestCoverTexts("美国为什么突然对日本加征关税", "split50").includes("美国 vs 日本"));
  });
  it("does not glue random words into A vs B", () => {
    const texts = suggestCoverTexts("范仲淹被贬后写下《岳阳楼记》", "split50");
    assert.ok(texts.every((t) => !t.includes("vs")), `got ${JSON.stringify(texts)}`);
  });
  it("never cuts a sentence in half: a dangling fragment is dropped", () => {
    const texts = suggestCoverTexts("为什么你的努力正在加速贬值？", "closeup");
    assert.ok(!texts.includes("为什么你"), `got ${JSON.stringify(texts)}`);
    assert.ok(texts.includes("加速贬值"), `got ${JSON.stringify(texts)}`);
  });
  it("returns nothing for an empty title", () => {
    assert.deepEqual(suggestCoverTexts("", "closeup"), []);
  });
  it("never returns duplicates or substrings of each other", () => {
    const texts = suggestCoverTexts("只剩 24 个月，只剩 24 个月", "closeup");
    for (let i = 0; i < texts.length; i++)
      for (let j = 0; j < texts.length; j++) if (i !== j) assert.ok(!texts[i].includes(texts[j]));
  });
});

describe("suggestPlans", () => {
  it("gives 3 plans with cover texts", () => {
    const plans = suggestPlans({ title: "范仲淹被贬后写下《岳阳楼记》", domain: "history", scene: "bili", onCamera: false });
    assert.equal(plans.length, 3);
    assert.equal(plans[0].archetype, "bili-epic");
    assert.ok(plans.every((p) => p.coverTexts.length > 0));
  });
  it("puts the face close-up first for people who show their face", () => {
    const plans = suggestPlans({ title: "黑洞里面到底有什么", domain: "science", scene: "bili", onCamera: true });
    assert.equal(plans[0].archetype, "bili-doc");
    assert.equal(plans[0].needsFace, true);
  });
  it("routes each platform to its own exclusive archetype set", () => {
    const xhs = suggestPlans({ title: "普通人用 AI 的 24 个月窗口期", domain: "tech", scene: "xhs", onCamera: false });
    const dy = suggestPlans({ title: "普通人用 AI 的 24 个月窗口期", domain: "tech", scene: "douyin34", onCamera: false });
    const bili = suggestPlans({ title: "普通人用 AI 的 24 个月窗口期", domain: "tech", scene: "bili", onCamera: false });
    const yt = suggestPlans({ title: "普通人用 AI 的 24 个月窗口期", domain: "tech", scene: "youtube", onCamera: false });
    const wx = suggestPlans({ title: "普通人用 AI 的 24 个月窗口期", domain: "tech", scene: "wechat", onCamera: false });
    assert.ok(xhs.every((p) => p.archetype.startsWith("xhs-")));
    assert.ok(dy.every((p) => p.archetype.startsWith("dy-")));
    assert.ok(bili.every((p) => p.archetype.startsWith("bili-")));
    assert.ok(yt.every((p) => p.archetype.startsWith("yt-")));
    assert.ok(wx.every((p) => p.archetype.startsWith("wx-")));
  });
  it("moves the face close-up back for people who don't show their face", () => {
    const plans = suggestPlans({ title: "美国大选结果", domain: "politics", scene: "bili", onCamera: false });
    assert.notEqual(plans[0].archetype, "closeup");
  });
  it("marks domains without sample data as generic", () => {
    const plans = suggestPlans({ title: "这部电影太好哭了", domain: "entertainment", scene: "xhs", onCamera: null });
    assert.ok(plans.every((p) => p.generic));
  });
  it("routes WeChat Official Account to domain-matched WeChat archetypes", () => {
    const offCam = suggestPlans({ title: "抖音开放官方 CLI 了，普通人不用写代码也能一键管号", domain: "tech", scene: "wechat", onCamera: false });
    assert.equal(offCam.length, 3);
    assert.equal(offCam[0].archetype, "wx-shadow");
    assert.equal(offCam[1].archetype, "wx-editorial");
    assert.equal(offCam[2].archetype, "wx-cinema");
    assert.ok(offCam[0].coverTexts.some((t) => t.includes("CLI")));
    assert.ok(offCam[1].coverTexts.length > 0);
    const historyPlans = suggestPlans({ title: "苏轼被贬黄州后的人生转折", domain: "history", scene: "wechat", onCamera: false });
    assert.equal(historyPlans[0].archetype, "wx-collage");
    const onCam = suggestPlans({ title: "实测 Midjourney Niji V8 依旧插画天花板", domain: "tech", scene: "wechat", onCamera: true });
    assert.equal(onCam[0].archetype, "wx-interact");
    assert.equal(onCam[0].needsFace, true);
    assert.ok(onCam[0].coverTexts.some((t) => t.includes("Midjourney")));
  });
});

describe("buildCoverTextAsk", () => {
  it("asks for 10 short texts within the archetype limit and bans hype words", () => {
    const ask = buildCoverTextAsk("普通人用 AI 的 24 个月窗口期", "closeup", "B站", "科技数码 / AI");
    assert.ok(ask.includes("10 条"));
    assert.ok(ask.includes(`不超过 ${archetypeById("closeup").maxTitleChars} 个字`));
    assert.ok(ask.includes("震惊"));
  });
});
