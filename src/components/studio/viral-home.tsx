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
    s.setPromptTarget("base");
    window.location.href = "/studio";
  }

  /** 从原型卡片或案例拆解卡直接带入对应原型与配色进入 /studio。 */
  function useArchetypeInStudio(archId: ArchetypeId) {
    const arch = archetypeById(archId);
    s.setArchetype(archId);
    s.setTemplate(arch.studioPreset.template);
    s.setPreset({ ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont });
    s.setPromptTarget("base");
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
          <a href="#truth">为什么没流量</a>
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

        {/* 小白痛点共鸣与数据真相区：封面决定点击率生死线 */}
        <section id="truth" className="vh-section vh-truth" aria-label="为什么封面决定点击率">
          <div className="vh-truth-head">
            <span className="vh-truth-kicker">
              <span className="vh-dot vh-dot-red" />
              残酷的流量真相 · 别让 10 小时心血死在最后 5 分钟
            </span>
            <h2>
              你花 10 小时写稿剪片，发出去只有 <em>200 播放</em>——
              <br />
              不是内容不行，是根本没人点开
            </h2>
            <p>
              在 B站、抖音、小红书和 YouTube 的信息流里，算法第一关不看你剪得多用心，只看<strong>曝光点击率（CTR）</strong>。
              封面缩在手机里只有拇指大，观众划过只给 <strong>0.5 秒</strong>；点都不点，后面的干货和情绪全等于零。
            </p>
          </div>

          <div className="vh-truth-stats">
            <article className="vh-stat-card is-danger">
              <strong>0.5 秒</strong>
              <h3>手机双列里的生死窗口</h3>
              <p>缩到 200px 宽时，第一眼看不清主体或情绪，手指就已经划走，算法立刻停止推流。</p>
            </article>
            <article className="vh-stat-card is-accent">
              <strong>22.6×</strong>
              <h3>爆款骨架 vs 日常均播</h3>
              <p>217 条百万播放实测：跑出爆款构图的视频，平均播放量是同账号日常均播的 22.6 倍（奇观类达 28.0×）。</p>
            </article>
            <article className="vh-stat-card">
              <strong>≤ 6 字</strong>
              <h3>67% 百万爆款的字数红线</h3>
              <p>把 15 字长标题整句糊在封面上，是新手死得最快的方式——在手机小图里根本看不清。</p>
            </article>
          </div>

          <div className="vh-compare-grid">
            <article className="vh-compare-card is-bad">
              <div className="vh-compare-top">
                <span className="vh-badge-bad">× 新手随手截帧</span>
                <span className="vh-compare-meta">常见结局：200 播放 · CTR &lt; 2%</span>
              </div>
              <div className="vh-compare-visual">
                <svg viewBox="0 0 320 180" className="arch-svg" role="img" aria-label="随手截帧导致封面翻车示意图">
                  <rect width="320" height="180" fill="#2b2f36" />
                  <rect x="14" y="14" width="292" height="152" fill="#3a3f47" opacity="0.65" />
                  {/* 杂乱低对比背景块 */}
                  <rect x="26" y="24" width="90" height="58" rx="4" fill="#4b525d" />
                  <rect x="128" y="20" width="76" height="44" rx="4" fill="#525965" />
                  <rect x="218" y="34" width="74" height="62" rx="4" fill="#474e59" />
                  {/* 太小的人物剪影 */}
                  <circle cx="158" cy="108" r="14" fill="#636b78" />
                  <path d="M138 158 C142 132, 174 132, 178 158 Z" fill="#58606d" />
                  {/* 堆满画面的密密麻麻长标题（低对比 + 被右下角挡住） */}
                  <text x="20" y="54" fill="#d0d4dc" fontSize="11" fontWeight="600">
                    深度解析为什么很多人努力了很久
                  </text>
                  <text x="20" y="72" fill="#c7ccd6" fontSize="11" fontWeight="600">
                    却依然没有拿到想要的结果的底层
                  </text>
                  <text x="20" y="156" fill="#d8dce3" fontSize="13" fontWeight="700">
                    干货满满建议收藏慢慢看！！
                  </text>
                  {/* 平台右下角时长角标直接压死文字 */}
                  <rect x="242" y="140" width="66" height="28" rx="5" fill="#ff2e43" />
                  <text x="275" y="158" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
                    08:42 挡死
                  </text>
                </svg>
              </div>
              <ul className="vh-compare-list">
                <li>把整句 15 字标题塞进封面，200px 手机小图直接糊成马赛克</li>
                <li>人物太小、背景杂乱灰蒙蒙，0.5 秒抓不住视线</li>
                <li>关键大字被右下角时长标、进度条或微信 1:1 裁切直接挡死</li>
              </ul>
            </article>

            <article className="vh-compare-card is-good">
              <div className="vh-compare-top">
                <span className="vh-badge-good">✓ 套用 FOLIO 爆款骨架</span>
                <span className="vh-compare-meta">百万验证：高点击率 · 一眼看懂</span>
              </div>
              <div className="vh-compare-visual">
                <ArchetypeDiagram archetype="closeup" headline="只剩 24 个月" />
              </div>
              <ul className="vh-compare-list">
                <li>人物贴脸占 45% + 背景压暗，拇指大也能 0.5 秒抓住眼球</li>
                <li>只放 4 个高对比大字，和标题形成「信息差钩子」逼人点开</li>
                <li>98.2% 避开平台遮挡与裁切线，一套设计自动出全尺寸</li>
              </ul>
            </article>
          </div>

          <div className="vh-truth-cta">
            <div>
              <strong>不用学 PS，也不用靠运气赌流量</strong>
              <span>发片前花 3 分钟套用百万爆款骨架，先过 200px 红绿灯体检再发布。</span>
            </div>
            <div className="vh-truth-cta-btns">
              <a className="vh-btn vh-btn-accent vh-btn-lg" href="/studio">
                测测我的下条封面
                <ArrowRight />
              </a>
              <a className="vh-btn vh-btn-ghost" href="#examples">
                先点爆款例子试玩
              </a>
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
