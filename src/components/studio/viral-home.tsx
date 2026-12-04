import { useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, Play, Sparkles, Wand2, ScanEye, LayoutGrid } from "lucide-react";
import { brand } from "@/lib/brand";
import { archetypeById, viralArchetypes, type ArchetypeId } from "@/lib/studio/archetypes";
import { guidedExamples, viralCases, type GuidedExample } from "@/lib/studio/cases";
import { useStudio } from "@/lib/studio/store";
import { ArchetypeDiagram } from "@/components/studio/archetype-diagram";

/**
 * 现代时尚暗黑画廊风「爆款封面」产品首页（cover.chrisqulab.com/）
 * 100% 原创矢量构图示意（0 外链依赖、国内秒开、0 第三方版权风险）+ 真实百万播放数据拆解与外链。
 */
export function ViralCoverHome() {
  const [platformFilter, setPlatformFilter] = useState<"all" | "B站" | "YouTube">("all");
  const [filter, setFilter] = useState<"all" | ArchetypeId>("all");
  const s = useStudio();

  const shownCases = viralCases.filter(
    (c) => (platformFilter === "all" || c.platform === platformFilter) && (filter === "all" || c.archetype === filter),
  );

  /** 一键带入试玩：完整覆写标题/副标题/栏目与原型预设，绝不残留默认旧文案，且默认不勾角色参考图。 */
  function tryExample(ex: GuidedExample) {
    const arch = archetypeById(ex.archetype);
    s.setScene(ex.scene);
    s.setArchetype(ex.archetype);
    s.setTemplate(arch.studioPreset.template);
    s.setPreset({ ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont });
    s.setStyleSource("library");
    s.setLibraryNo(ex.libraryNo);
    s.setSubject(ex.subject);
    s.setContent({ title: ex.coverTitle, subtitle: ex.coverSubtitle, tag: ex.coverTag, issue: "" });
    s.setHasCharRef(false);
    s.setCharacterNote("");
    s.setPromptTarget("direct");
    window.location.href = "/studio";
  }

  /** 从原型卡片或案例拆解卡直接带入对应原型与配色进入 /studio。 */
  function useArchetypeInStudio(archId: ArchetypeId) {
    const arch = archetypeById(archId);
    s.setArchetype(archId);
    s.setTemplate(arch.studioPreset.template);
    s.setPreset({ ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont });
    s.setPromptTarget("direct");
    window.location.href = "/studio";
  }

  return (
    <div className="vh">
      <header className="vh-nav">
        <a className="vh-brand" href="/">
          <img src={brand.mark} alt="" width={26} height={26} />
          <strong>FOLIO</strong>
          <span className="vh-brand-tag">COVER · {brand.version}</span>
        </a>
        <nav className="vh-links" aria-label="主导航">
          <a href="#archetypes">5 大原型</a>
          <a href="#examples">一键试玩</a>
          <a href="#gallery">百万爆款拆解</a>
          <a href="/atlas">583 画风库</a>
        </nav>
        <a className="vh-btn vh-btn-accent" href="/studio">
          开始做封面
          <ArrowRight />
        </a>
      </header>

      <main className="vh-main">
        {/* 第一屏：视觉大片不对称 Hero（原创构图示意，国内 0 代理秒开） */}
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
              专为 B站（16:9 / 4:3 / 3:4）、小红书、抖音、视频号、YouTube 与公众号设计。
              4 步向导一屏完成：写主题 → 选构图原型 → 拿纯净指令出图 → 200px 红绿灯体检并一键导出全尺寸。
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
                <span>百万播放实证样本</span>
              </div>
              <div>
                <strong>98.2%</strong>
                <span>右下角安全区避让</span>
              </div>
              <div>
                <strong>6 平台</strong>
                <span>一键代码重排全尺寸</span>
              </div>
            </div>
          </div>

          <div className="vh-hero-stage" aria-label="爆款封面构图骨架展示">
            <div className="vh-stage-main">
              <ArchetypeDiagram archetype="closeup" headline="只剩 24 个月" />
              <span className="vh-chip-dark">贴脸情绪特写 · 均 21.2x</span>
              <span className="vh-chip-red">98.2% 避让右下角</span>
            </div>
            <div className="vh-stage-sub-row">
              <div className="vh-stage-sub">
                <ArchetypeDiagram archetype="spectacle" headline="跌落谷底" showSafe={false} />
                <span className="vh-chip-dark">电影奇观 · 均 28.0x</span>
              </div>
              <div className="vh-stage-sub">
                <ArchetypeDiagram archetype="evidence" headline="才刚开始" showSafe={false} />
                <span className="vh-chip-dark">证据红线 · 均 19.5x</span>
              </div>
              <div className="vh-stage-sub">
                <ArchetypeDiagram archetype="split50" headline="2025 vs 2026" showSafe={false} />
                <span className="vh-chip-dark">50-50分屏 · 均 20.8x</span>
              </div>
            </div>
          </div>
        </section>

        {/* 极简 3 步视觉流程条 */}
        <section className="vh-flow" aria-label="使用流程">
          <div className="vh-flow-item">
            <LayoutGrid />
            <div>
              <strong>01 · 写主题，选 5 大实证原型</strong>
              <span>系统自动联动配色、字号与安全区</span>
            </div>
          </div>
          <div className="vh-flow-item">
            <Wand2 />
            <div>
              <strong>02 · 拿纯净指令出图，拖回一屏排字</strong>
              <span>每次只画一张最稳的图，零统计杂质</span>
            </div>
          </div>
          <div className="vh-flow-item">
            <ScanEye />
            <div>
              <strong>03 · 200px 红绿灯打分 + 全尺寸打包</strong>
              <span>设计一次，代码自动重排 16:9 / 4:3 / 3:4</span>
            </div>
          </div>
        </section>

        {/* 5 大实证爆款构图原型 */}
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
                  <ArchetypeDiagram archetype={a.id} />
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

        {/* 3 个一键试玩引导例子 */}
        <section id="examples" className="vh-sec">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">INTERACTIVE DEMOS</span>
              <h2>点一个例子，10 秒体验完整流程</h2>
            </div>
          </div>
          <div className="vh-demo-grid">
            {guidedExamples.map((ex) => (
              <article key={ex.id} className="vh-demo-card" onClick={() => tryExample(ex)}>
                <div className="vh-demo-media">
                  <ArchetypeDiagram archetype={ex.archetype} headline={ex.coverTitle} />
                  <div className="vh-demo-ratios">
                    {ex.ratios.map((r) => (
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
            ))}
          </div>
        </section>

        {/* 全平台百万播放爆款拆解墙（原创构图示意 + 原视频外链，零版权风险） */}
        <section id="gallery" className="vh-sec">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">1M+ VIRAL BREAKDOWN · B站 + YOUTUBE</span>
              <h2>百万 / 千万播放爆款构图拆解</h2>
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
                  {pf === "all"
                    ? `全平台（${viralCases.length}）`
                    : pf === "B站"
                      ? `B站千万爆款（${viralCases.filter((x) => x.platform === "B站").length}）`
                      : `YouTube 百万爆款（${viralCases.filter((x) => x.platform === "YouTube").length}）`}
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
                    <ArchetypeDiagram archetype={c.archetype} headline={c.diagramHeadline} />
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
                      <a href={c.videoUrl} target="_blank" rel="noreferrer" title={c.title}>
                        {c.channel} · 看原片 <ArrowUpRight />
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

        {/* 底部收口：清晰预留免费与专业版分层（移除“永久免费”） */}
        <section className="vh-cta-banner">
          <div>
            <h2>下一期，换一张 0.5 秒让人停下来的封面</h2>
            <p>基础原型、提示词复制、代码排字与单张导出免费开放；多尺寸全套打包与 Agent Skill 专业版即将上线。</p>
          </div>
          <div className="vh-hero-btns">
            <a className="vh-btn vh-btn-accent vh-btn-lg" href="/studio">
              <Sparkles />
              免费开始做图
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
