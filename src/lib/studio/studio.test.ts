import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { wrapText, fitText } from "./wrap.ts";
import { layoutCover } from "./layout.ts";
import { buildBasePrompt, buildDirectCoverPrompt } from "./prompt.ts";
import { auditCover } from "./audit.ts";
import { sceneList, scenes } from "./sizes.ts";
import { defaultPreset } from "./defaults.ts";
import type { LayoutInput, Measure, Rect, SceneId, TemplateId } from "./model.ts";

/** Stub: every CJK char is 1em wide, ASCII is 0.5em. Mirrors real fonts closely enough. */
const measure: Measure = (text, size) => {
  let w = 0;
  for (const ch of text) w += ch.charCodeAt(0) < 128 ? size * 0.5 : size;
  return w;
};

describe("wrapText", () => {
  it("breaks Chinese text by width", () => {
    assert.deepEqual(wrapText("一二三四五六", 300, 100, measure, "f", 400), ["一二三", "四五六"]);
  });

  it("keeps English words whole", () => {
    const lines = wrapText("AI is not magic", 400, 100, measure, "f", 400);
    assert.ok(lines.every((l) => !/^\S+$/.test(l) || ["AI", "is", "not", "magic"].some((w) => l.includes(w))));
    assert.ok(lines.join(" ").replace(/\s+/g, " ").includes("magic"));
  });

  it("never starts a line with closing punctuation", () => {
    const lines = wrapText("一二三，四五", 300, 100, measure, "f", 400);
    assert.ok(lines.every((l) => !/^[，。、！？]/.test(l)), JSON.stringify(lines));
  });

  it("respects explicit line breaks", () => {
    assert.deepEqual(wrapText("上句\n下句", 1000, 100, measure, "f", 400), ["上句", "下句"]);
  });
});

describe("fitText", () => {
  it("shrinks until text fits the box", () => {
    const r = fitText("这是一个相当长的标题需要缩小字号才能放下", { w: 600, h: 300 }, { max: 200, min: 40, lineHeight: 1.2, maxLines: 4 }, measure, "f", 400);
    assert.equal(r.overflow, false);
    assert.ok(r.lines.length * r.size * 1.2 <= 300 + 0.01);
    assert.ok(r.lines.every((l) => measure(l, r.size, "f", 400) <= 600 + 0.01));
  });

  it("truncates with an ellipsis when even min size overflows", () => {
    const r = fitText("长".repeat(200), { w: 200, h: 100 }, { max: 60, min: 40, lineHeight: 1.2, maxLines: 2 }, measure, "f", 400);
    assert.equal(r.overflow, true);
    assert.ok(r.lines.length <= 2);
    assert.ok(r.lines.at(-1)!.endsWith("…"));
  });

  it("balances lines instead of leaving a short orphan", () => {
    // 10 chars, room for 8 per line: unbalanced = 8 + 2, balanced = 5 + 5.
    const r = fitText("为什么冰会浮在水面上", { w: 800, h: 1000 }, { max: 100, min: 100, lineHeight: 1.2, maxLines: 3, balance: true }, measure, "f", 400);
    assert.deepEqual(r.lines, ["为什么冰会", "浮在水面上"]);
  });
});

const templates: TemplateId[] = ["editorial", "split", "fullbleed", "notes", "series"];
const sceneIds: SceneId[] = sceneList.map((s) => s.id);

function input(scene: SceneId, template: TemplateId, title = "为什么冰会浮在水面上"): LayoutInput {
  return {
    scene,
    template,
    content: { title, subtitle: "水结冰后体积变大；密度变小；所以浮起来", tag: "科学小课堂", issue: "07" },
    preset: defaultPreset,
    hasImage: true,
    imageTone: "light",
  };
}

const inside = (a: Rect, b: Rect) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.w <= b.x + b.w + 0.5 && a.y + a.h <= b.y + b.h + 0.5;
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

describe("layoutCover", () => {
  for (const scene of sceneIds) {
    for (const template of templates) {
      it(`${template} @ ${scene}: canvas size, title present, inside canvas`, () => {
        const r = layoutCover(input(scene, template), measure);
        assert.equal(r.width, scenes[scene].width);
        assert.equal(r.height, scenes[scene].height);
        const title = r.ops.find((o) => o.kind === "text" && o.role === "title");
        assert.ok(title, "title op missing");
        assert.ok(inside(r.titleBox, { x: 0, y: 0, w: r.width, h: r.height }), JSON.stringify(r.titleBox));
        assert.equal(r.overflow, false);
      });
    }
  }

  for (const template of templates) {
    it(`${template} @ wechat: title stays inside the square safe zone`, () => {
      const r = layoutCover(input("wechat", template), measure);
      assert.ok(inside(r.titleBox, scenes.wechat.safe!), JSON.stringify(r.titleBox));
    });

    for (const scene of sceneIds.filter((id) => !!scenes[id].obscured)) {
      it(`${template} @ ${scene}: title avoids obscured platform UI`, () => {
        const r = layoutCover(input(scene, template), measure);
        assert.ok(!overlaps(r.titleBox, scenes[scene].obscured!), JSON.stringify({ titleBox: r.titleBox, obscured: scenes[scene].obscured }));
      });
    }
  }

  it("long titles shrink instead of overflowing", () => {
    const r = layoutCover(input("xhs", "editorial", "普通人如何用三个月时间从零开始搭建自己的一人公司内容工作流"), measure);
    assert.equal(r.overflow, false);
  });

  it("adds an AI label only when enabled", () => {
    const off = layoutCover(input("xhs", "editorial"), measure);
    assert.ok(!off.ops.some((o) => o.kind === "text" && o.role === "label"));
    const on = layoutCover({ ...input("xhs", "editorial"), preset: { ...defaultPreset, aiLabel: true } }, measure);
    assert.ok(on.ops.some((o) => o.kind === "text" && o.role === "label"));
  });

  it("draws no image op when no image is uploaded", () => {
    const r = layoutCover({ ...input("wechat", "split"), hasImage: false }, measure);
    assert.ok(!r.ops.some((o) => o.kind === "image"));
  });
});

describe("buildBasePrompt", () => {
  for (const template of templates) {
    it(`${template}: forbids text and states a ratio`, () => {
      const p = buildBasePrompt({ scene: "wechat", template, style: "minimal", subject: "一杯水里漂着冰块" });
      assert.match(p.prompt, /不要出现任何文字/);
      assert.match(p.prompt, /比例/);
      assert.match(p.prompt, /一杯水里漂着冰块/);
      assert.ok(p.model.length > 0);
    });
  }

  it("full-bleed prompt asks for empty space on the title side", () => {
    const p = buildBasePrompt({ scene: "wechat", template: "fullbleed", style: "ink", subject: "山间小屋" });
    assert.match(p.prompt, /左侧/);
    assert.match(p.prompt, /留白/);
  });

  it("includes character reference lock and platform tone when enabled", () => {
    const p = buildBasePrompt({
      scene: "bili43",
      template: "fullbleed",
      style: "retro",
      subject: "书生夜雨独行",
      hasCharRef: true,
      characterNote: "青衫折扇",
    });
    assert.match(p.prompt, /角色参考/);
    assert.match(p.prompt, /青衫折扇/);
    assert.match(p.prompt, /B站/);
    assert.match(p.prompt, /4:3/);
  });
});

describe("buildDirectCoverPrompt", () => {
  it("generates clean single-size prompt without stats noise or double punctuation", () => {
    const text = buildDirectCoverPrompt({
      scene: "bili43",
      archetype: "spectacle",
      stylePhrase: "电影级东方水墨海报。。",
      subject: "风雨欲来的洞庭湖孤楼与极小青衫背影…",
      title: "跌落谷底",
      hasCharRef: true,
    });
    assert.match(text, /4:3/);
    assert.match(text, /只生成一张/);
    assert.match(text, /角色参考/);
    assert.doesNotMatch(text, /217|Outlier|Veritasium|。。|…/);
  });

  it("supports Douyin 3:4 and WeChat Channels 4:3 single-size prompts", () => {
    const dy = buildDirectCoverPrompt({ scene: "douyin34", archetype: "closeup", stylePhrase: "高对比写实", subject: "普通人做副业踩坑", title: "别再踩坑" });
    assert.match(dy, /3:4/);
    const ch = buildDirectCoverPrompt({ scene: "channels43", archetype: "evidence", stylePhrase: "暖白纸感插画", subject: "中年人的第二曲线", title: "破局点" });
    assert.match(ch, /4:3/);
  });
});

describe("auditCover", () => {
  it("flags overlong title as fail and keeps safe short title green", () => {
    const shortInput = input("bili43", "fullbleed", "跌落谷底");
    const shortRes = auditCover(shortInput, layoutCover(shortInput, measure), "spectacle");
    assert.equal(shortRes.items.find((i) => i.id === "chars")?.status, "pass");
    assert.equal(shortRes.items.find((i) => i.id === "safe")?.status, "pass");

    const longInput = input("bili43", "fullbleed", "范仲淹被贬邓州后写下千古名篇岳阳楼记背后的心酸故事");
    const longRes = auditCover(longInput, layoutCover(longInput, measure), "spectacle");
    assert.equal(longRes.items.find((i) => i.id === "chars")?.status, "fail");
  });
});
