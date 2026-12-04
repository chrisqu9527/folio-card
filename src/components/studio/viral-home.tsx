import { useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, Play, Sparkles, Wand2, ScanEye, LayoutGrid } from "lucide-react";
import { brand } from "@/lib/brand";
import { archetypeById, viralArchetypes, type ArchetypeId } from "@/lib/studio/archetypes";
import { guidedExamples, viralCases, type GuidedExample } from "@/lib/studio/cases";
import { useStudio } from "@/lib/studio/store";

/** 为 5 大爆款原型各匹配一张最具代表性的千万级/高倍率实证封面图。 */
const ARCHETYPE_HERO_THUMB: Record<ArchetypeId, string> = {
  closeup: "https://i.ytimg.com/vi/i30jVPqQeOM/hqdefault.jpg",
  spectacle: "https://i.ytimg.com/vi/d95J8yzvjbQ/hqdefault.jpg",
  evidence: "https://i.ytimg.com/vi/R_LlRX299fQ/hqdefault.jpg",
  split50: "https://i.ytimg.com/vi/oLWGs2WtMZY/hqdefault.jpg",
  typography: "https://i.ytimg.com/vi/1UufaK3pQMg/hqdefault.jpg",
};

/** 为 3 个一键试玩例子匹配对应的视觉参考封面图与尺寸标签。 */
const EXAMPLE_VISUAL: Record<string, { thumb: string; ratios: string[] }> = {
  "bili-history": {
    thumb: "https://i.ytimg.com/vi/QE3R2Mh2My0/hqdefault.jpg",
    ratios: ["16:9", "4:3", "3:4"],
  },
  "ai-closeup": {
    thumb: "https://i.ytimg.com/vi/Peih23WVK54/hqdefault.jpg",
    ratios: ["16:9", "4:3"],
  },
  "xhs-finance": {
    thumb: "https://i.ytimg.com/vi/xtqbRt94TTw/hqdefault.jpg",
    ratios: ["3:4"],
  },
};

/**
 * 现代时尚暗黑画廊风「爆款封面」产品首页（cover.chrisqulab.com/）
 * 视觉优先：真实百万播放大片墙 + 视觉化爆款原型 + 一键试玩卡片 + 沉浸式案例画廊。
 */
export function ViralCoverHome() {
  const [platformFilter, setPlatformFilter] = useState<"all" | "B站" | "YouTube">("all");
  const [filter, setFilter] = useState<"all" | ArchetypeId>("all");
  const s = useStudio();

  const shownCases = viralCases.filter(
    (c) => (platformFilter === "all" || c.platform === platformFilter) && (filter === "all" || c.archetype === filter),
  );

  function tryExample(ex: GuidedExample) {
    s.setWorkspace("prompt");
    s.setScene(ex.scene);
    s.setArchetype(ex.archetype);
    s.setTemplate(archetypeById(ex.archetype).studioTemplate);
    s.setStyleSource("library");
    s.setLibraryNo(ex.libraryNo);
    s.setSubject(ex.subject);
    s.setContent({ title: ex.coverTitle });
    s.setHasCharRef(ex.hasCharRef);
    s.setCharacterNote(ex.characterNote);
    s.setPromptTarget("direct");
    s.setAllPlatformSizes(ex.allPlatformSizes);
    window.location.href = "/studio";
  }

  function useArchetypeInStudio(archId: ArchetypeId) {
    s.setWorkspace("prompt");
    s.setArchetype(archId);
    s.setTemplate(archetypeById(archId).studioTemplate);
    s.setPromptTarget("direct");
    window.location.href = "/studio";
  }

  return (
    <div className="vh">
      {/* 顶部悬浮磨砂导航 */}
      <header className="vh-nav">
        <a className="vh-brand" href="/">
          <img src={brand.mark} alt="" width={26} height={26} />
          <strong>FOLIO</strong>
          <span className="vh-brand-tag">COVER · {brand.version}</span>
        </a>
        <nav className="vh-links" aria-label="主导航">
          <a href="#archetypes">5 大原型</a>
          <a href="#examples">一键试玩</a>
          <a href="#gallery">百万爆款墙</a>
          <a href="/atlas">583 画风库</a>
        </nav>
        <a className="vh-btn vh-btn-accent" href="/studio">
          开始做封面
          <ArrowRight />
        </a>
      </header>

      <main className="vh-main">
        {/* 第一屏：视觉大片不对称 Hero */}
        <section className="vh-hero">
          <div className="vh-hero-copy">
            <div className="vh-pill">
              <span className="vh-dot" />
              217 条 ≥100万播放真实爆款逆向拆解
            </div>
            <h1>
              做出 <em>0.5 秒</em>
              <br />
              让人想点的爆款封面
            </h1>
            <p className="vh-sub">
              适配 B站（16:9 / 4:3 / 3:4）、小红书、抖音、视频号、YouTube 与公众号。
              选实证构图原型，丢进故事和角色图，直接出图或代码排字。
            </p>
            <div className="vh-hero-btns">
              <a className="vh-btn vh-btn-accent vh-btn-lg" href="/studio">
                <Sparkles />
                打开封面工坊
              </a>
              <a className="vh-btn vh-btn-ghost vh-btn-lg" href="#examples">
                <Play />
                点个例子试玩
              </a>
            </div>
            <div className="vh-metrics">
              <div>
                <strong>217+</strong>
                <span>百万播放样本</span>
              </div>
              <div>
                <strong>98.2%</strong>
                <span>安全区避让</span>
              </div>
              <div>
                <strong>6 平台</strong>
                <span>10 种标准尺寸</span>
              </div>
            </div>
          </div>

          {/* 右侧：真实千万播放爆款封面视觉舞台 */}
          <div className="vh-hero-stage" aria-label="真实百万播放封面视觉展示">
            <div className="vh-stage-main">
              <img src="https://i.ytimg.com/vi/d95J8yzvjbQ/hqdefault.jpg" alt="4.43亿播放爆款封面" />
              <span className="vh-chip-dark">4.43 亿播放</span>
              <span className="vh-chip-red">250.5x Outlier</span>
              <span className="vh-safe-frame" title="98.2% 百万爆款严格避让右下角 22% 时长区">
                12:34
              </span>
            </div>
            <div className="vh-stage-sub-row">
              <div className="vh-stage-sub">
                <img src="/viral-cases/BV1x54y1e7zf.jpg" alt="6591万播放 B站东方奇观封面" />
                <span className="vh-chip-dark">B站 6591万 · 0字奇观</span>
              </div>
              <div className="vh-stage-sub">
                <img src="/viral-cases/BV1BK411L7DJ.jpg" alt="2366万播放 B站人物特写封面" />
                <span className="vh-chip-dark">B站 2366万 · 人物IP</span>
              </div>
              <div className="vh-stage-sub">
                <img src="https://i.ytimg.com/vi/NIk_0AW5hFU/hqdefault.jpg" alt="1790万播放极简黑底隐喻" />
                <span className="vh-chip-dark">YT 1790万 · 极简黑底</span>
              </div>
            </div>
          </div>
        </section>

        {/* 极简 3 步视觉流程条 */}
        <section className="vh-flow" aria-label="3步使用流程">
          <div className="vh-flow-item">
            <LayoutGrid />
            <div>
              <strong>01 · 选平台与爆款原型</strong>
              <span>自动锁死景别、亮度与安全区</span>
            </div>
          </div>
          <div className="vh-flow-item">
            <Wand2 />
            <div>
              <strong>02 · 丢大概故事 + 角色图</strong>
              <span>生成导演构思指令，拒绝固定模板</span>
            </div>
          </div>
          <div className="vh-flow-item">
            <ScanEye />
            <div>
              <strong>03 · 直出或排字 + 200px 体检</strong>
              <span>0.5 秒验证手机小图清晰度</span>
            </div>
          </div>
        </section>

        {/* 5 大实证爆款构图原型（视觉卡片，点击直达工坊） */}
        <section id="archetypes" className="vh-sec">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">DATA-BACKED ARCHETYPES</span>
              <h2>5 大百万播放构图原型</h2>
            </div>
            <a className="vh-link-more" href="/studio">
              进入工坊自由组合 <ArrowRight />
            </a>
          </div>
          <div className="vh-arch-grid">
            {viralArchetypes.map((a) => (
              <button key={a.id} className="vh-arch-card" onClick={() => useArchetypeInStudio(a.id)}>
                <div className="vh-arch-media">
                  <img src={ARCHETYPE_HERO_THUMB[a.id]} alt={a.name} loading="lazy" decoding="async" />
                  <span className="vh-arch-stat">{a.outlier}</span>
                </div>
                <div className="vh-arch-info">
                  <div className="vh-arch-title">
                    <strong>{a.name}</strong>
                    <span>{a.share}</span>
                  </div>
                  <p>{a.bestFor}</p>
                  <span className="vh-arch-go">
                    套用此原型 <ArrowRight />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3 个视觉化「一键试玩」引导卡片 */}
        <section id="examples" className="vh-sec">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">INTERACTIVE DEMOS</span>
              <h2>点一个例子，10 秒体验完整流程</h2>
            </div>
          </div>
          <div className="vh-demo-grid">
            {guidedExamples.map((ex) => {
              const vis = EXAMPLE_VISUAL[ex.id];
              return (
                <article key={ex.id} className="vh-demo-card" onClick={() => tryExample(ex)}>
                  <div className="vh-demo-media">
                    <img src={vis.thumb} alt={ex.title} loading="lazy" decoding="async" />
                    <div className="vh-demo-ratios">
                      {vis.ratios.map((r) => (
                        <span key={r}>{r}</span>
                      ))}
                    </div>
                  </div>
                  <div className="vh-demo-body">
                    <span className="vh-demo-badge">{ex.badge}</span>
                    <h3>{ex.title}</h3>
                    <p>{ex.desc}</p>
                    <span className="vh-btn vh-btn-accent vh-demo-cta">
                      一键带入工坊试玩 <ArrowRight />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 沉浸式百万爆款案例墙 */}
        <section id="gallery" className="vh-sec">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">1M+ VIRAL GALLERY · B站 + YOUTUBE</span>
              <h2>真实百万 / 千万播放爆款墙</h2>
            </div>
            <div className="vh-tabs" role="tablist" aria-label="按平台筛选爆款">
              {(["all", "B站", "YouTube"] as const).map((pf) => (
                <button
                  key={pf}
                  role="tab"
                  aria-selected={platformFilter === pf}
                  className={platformFilter === pf ? "is-on" : ""}
                  onClick={() => setPlatformFilter(pf)}
                >
                  {pf === "all" ? `全平台（${viralCases.length}）` : pf === "B站" ? `B站千万爆款（${viralCases.filter((x) => x.platform === "B站").length}）` : `YouTube 百万爆款（${viralCases.filter((x) => x.platform === "YouTube").length}）`}
                </button>
              ))}
            </div>
          </div>

          <div className="vh-tabs" role="tablist" aria-label="按原型筛选爆款">
            <button role="tab" aria-selected={filter === "all"} className={filter === "all" ? "is-on" : ""} onClick={() => setFilter("all")}>
              全部原型
            </button>
            {viralArchetypes.map((a) => (
              <button key={a.id} role="tab" aria-selected={filter === a.id} className={filter === a.id ? "is-on" : ""} onClick={() => setFilter(a.id)}>
                {a.name}
              </button>
            ))}
          </div>

          <div className="vh-gallery">
            {shownCases.map((c) => {
              const arch = archetypeById(c.archetype);
              return (
                <article key={c.id} className="vh-case">
                  <div className="vh-case-media">
                    <img src={c.thumbUrl} alt={c.title} loading="lazy" decoding="async" />
                    <span className="vh-chip-dark">
                      {c.platform} · {c.viewsLabel}
                    </span>
                    <span className="vh-chip-red">{c.outlierLabel}</span>
                  </div>
                  <div className="vh-case-content">
                    <div className="vh-case-meta">
                      <strong>{arch.name}</strong>
                      <span>{c.textTag}</span>
                    </div>
                    <p className="vh-case-why">{c.whyItClicks}</p>
                    <div className="vh-case-actions">
                      <a href={c.videoUrl} target="_blank" rel="noreferrer">
                        {c.channel} <ArrowUpRight />
                      </a>
                      <button className="vh-btn vh-btn-ghost vh-btn-sm" onClick={() => useArchetypeInStudio(c.archetype)}>
                        用此原型 <ArrowRight />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 底部时尚收口 */}
        <section className="vh-cta-banner">
          <div>
            <h2>下一期，换一张 0.5 秒让人停下来的封面</h2>
            <p>支持 B站三尺寸、小红书、抖音、视频号、YouTube 与公众号，永久免费使用。</p>
          </div>
          <div className="vh-hero-btns">
            <a className="vh-btn vh-btn-accent vh-btn-lg" href="/studio">
              <Sparkles />
              立即开始做图
            </a>
            <a className="vh-btn vh-btn-ghost vh-btn-lg" href="/atlas">
              <Layers />
              浏览 583 画风库
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
