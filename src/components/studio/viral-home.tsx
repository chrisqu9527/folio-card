import { useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, Play, Sparkles } from "lucide-react";
import { brand } from "@/lib/brand";
import { archetypeById, viralArchetypes, type ArchetypeId } from "@/lib/studio/archetypes";
import { guidedExamples, viralCases, type GuidedExample } from "@/lib/studio/cases";
import { useStudio } from "@/lib/studio/store";

/**
 * 爆款封面产品首页（cover.chrisqulab.com/）
 * 集「3步使用引导 + 一键试玩案例 + 217条百万播放真实爆款案例展厅」于一体。
 */
export function ViralCoverHome() {
  const [filter, setFilter] = useState<"all" | ArchetypeId>("all");
  const s = useStudio();

  const shownCases = filter === "all" ? viralCases : viralCases.filter((c) => c.archetype === filter);

  /** 一键把引导例子的平台、原型、故事、标题和角色设定写入 store 并跳进 /studio。 */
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

  /** 从真实爆款案例卡片直接带入对应原型进入 /studio。 */
  function useArchetypeInStudio(archId: ArchetypeId) {
    s.setWorkspace("prompt");
    s.setArchetype(archId);
    s.setTemplate(archetypeById(archId).studioTemplate);
    s.setPromptTarget("direct");
    window.location.href = "/studio";
  }

  return (
    <div className="vhome">
      <header className="vhome-nav">
        <a className="vhome-brand" href="/">
          <img src={brand.mark} alt="" width={28} height={28} />
          <strong>FOLIO 爆款封面</strong>
        </a>
        <nav className="vhome-links" aria-label="主导航">
          <a href="#guide">怎么用</a>
          <a href="#examples">试玩例子</a>
          <a href="#cases">百万爆款案例</a>
          <a href="/atlas">583条画风库</a>
        </nav>
        <a className="studio-btn studio-primary vhome-cta" href="/studio">
          立即做封面
          <ArrowRight />
        </a>
      </header>

      <main className="vhome-main">
        {/* Hero：3 秒讲清价值 + 实证硬数据 */}
        <section className="vhome-hero">
          <div className="vhome-eyebrow">基于 217 条 ≥100 万播放真实爆款逆向拆解</div>
          <h1>不靠玄学猜，用百万播放实证做出 0.5 秒让人想点的封面</h1>
          <p className="vhome-lead">
            专为 <strong>B站（16:9 / 4:3 / 3:4）</strong>、<strong>小红书（3:4）</strong>、<strong>抖音 / 视频号（3:4 &amp; 4:3）</strong>、
            <strong>YouTube（16:9）</strong> 与 <strong>公众号（2.35:1）</strong> 打造。先挑实证爆款构图原型，写几句大概故事并附上角色参考图，一键拿到可直接给
            GPT / 即梦出图的导演指令，或把无字底图拖进来代码精准排字 + 200px 手机小图体检。
          </p>
          <div className="vhome-actions">
            <a className="studio-btn studio-primary vhome-btn-lg" href="/studio">
              <Sparkles />
              打开封面工坊，开始做图
            </a>
            <a className="studio-btn vhome-btn-lg" href="#examples">
              <Play />
              先点一个现成例子试玩
            </a>
          </div>
          <div className="vhome-stats" aria-label="实证数据亮点">
            <div>
              <strong>217+</strong>
              <span>严格 ≥100万播放样本</span>
            </div>
            <div>
              <strong>3.17M</strong>
              <span>样本库中位播放量</span>
            </div>
            <div>
              <strong>98.2%</strong>
              <span>右下角安全区避让率</span>
            </div>
            <div>
              <strong>6 大平台</strong>
              <span>自动适配 10 种标准尺寸</span>
            </div>
          </div>
        </section>

        {/* 3 步极速上手引导 */}
        <section id="guide" className="vhome-section">
          <div className="vhome-sec-head">
            <h2>3 步上手：怎么用它做出高点击封面？</h2>
            <p>哪怕完全不懂设计或提示词，按这 3 步 2 分钟就能出图。</p>
          </div>
          <div className="vhome-steps">
            <article className="vhome-step">
              <span className="vhome-step-no">STEP 01</span>
              <h3>选平台与 5 大实证原型</h3>
              <p>
                不用在几百个画风里迷路。历史人文优先选<strong>「电影奇观大片」</strong>，人物/AI 选<strong>「贴脸情绪特写」</strong>，商业财经选
                <strong>「证据图表地图」</strong>——系统自动锁死景别占比、背景亮度与防遮挡安全区。
              </p>
            </article>
            <article className="vhome-step">
              <span className="vhome-step-no">STEP 02</span>
              <h3>填大概故事 + 角色参考图</h3>
              <p>
                用大白话写清楚这一期的核心冲突，如果有固定 IP 角色就勾选<strong>「我有角色参考图」</strong>。系统自动生成导演构思型指令，让 GPT 先想 3
                个不复读原标题的短文案再出图。
              </p>
            </article>
            <article className="vhome-step">
              <span className="vhome-step-no">STEP 03</span>
              <h3>GPT 直出，或拖回工坊排字</h3>
              <p>
                选<strong>「GPT 直接出封面」</strong>可一次生成 B站 16:9 / 4:3 / 3:4 全套尺寸；如果担心 AI 写字出错，选<strong>「只画无字底图」</strong>
                ，画完 Ctrl+V 粘回工坊用代码排字，并在 <strong>200px 手机模拟器</strong>里 0.5 秒验收。
              </p>
            </article>
          </div>
        </section>

        {/* 3 个一键试玩引导例子 */}
        <section id="examples" className="vhome-section">
          <div className="vhome-sec-head">
            <h2>先试一把：3 个真实场景「一键填入」引导例子</h2>
            <p>点任意卡片，直接带着完整参数进入封面工坊，看看它是怎么把故事变成爆款指令的。</p>
          </div>
          <div className="vhome-examples">
            {guidedExamples.map((ex) => (
              <article key={ex.id} className="vhome-example-card">
                <span className="vhome-badge">{ex.badge}</span>
                <h3>{ex.title}</h3>
                <p>{ex.desc}</p>
                <div className="vhome-example-meta">
                  <span>原型：{archetypeById(ex.archetype).name}</span>
                  <span>画风：FOLIO #{ex.libraryNo}</span>
                  {ex.hasCharRef && <span>含角色参考锁定</span>}
                </div>
                <button className="studio-btn studio-primary" onClick={() => tryExample(ex)}>
                  一键带入工坊试玩
                  <ArrowRight />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* 真实百万播放爆款案例展厅 */}
        <section id="cases" className="vhome-section">
          <div className="vhome-sec-head">
            <div>
              <h2>真实百万播放爆款封面案例展厅</h2>
              <p>全部来自 217 条播放量 ≥100 万的真实长视频。点击任意案例，可直接用它的爆款构图原型制作你自己的封面。</p>
            </div>
          </div>

          <div className="vhome-filters" role="tablist" aria-label="按爆款原型筛选案例">
            <button role="tab" aria-selected={filter === "all"} className={filter === "all" ? "is-on" : ""} onClick={() => setFilter("all")}>
              全部精选（{viralCases.length}）
            </button>
            {viralArchetypes.map((a) => (
              <button key={a.id} role="tab" aria-selected={filter === a.id} className={filter === a.id ? "is-on" : ""} onClick={() => setFilter(a.id)}>
                {a.name}
              </button>
            ))}
          </div>

          <div className="vhome-cases">
            {shownCases.map((c) => {
              const arch = archetypeById(c.archetype);
              return (
                <article key={c.id} className="vhome-case-card">
                  <div className="vhome-case-thumb">
                    <img src={c.thumbUrl} alt={c.title} loading="lazy" decoding="async" />
                    <span className="vhome-case-views">{c.viewsLabel}</span>
                    <span className="vhome-case-outlier">{c.outlierLabel}</span>
                  </div>
                  <div className="vhome-case-body">
                    <div className="vhome-case-tags">
                      <strong>{arch.name}</strong>
                      <span>{c.category}</span>
                      <span>{c.textTag}</span>
                    </div>
                    <h3 title={c.title}>{c.title}</h3>
                    <p className="vhome-case-why">
                      <strong>为什么让人想点：</strong>
                      {c.whyItClicks}
                    </p>
                    <div className="vhome-case-foot">
                      <a href={c.videoUrl} target="_blank" rel="noreferrer" className="vhome-source-link">
                        {c.channel} <ArrowUpRight />
                      </a>
                      <button className="studio-btn" onClick={() => useArchetypeInStudio(c.archetype)}>
                        用这个原型做封面
                        <ArrowRight />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 底部行动号召 */}
        <section className="vhome-footer-cta">
          <div>
            <h2>准备好做你这一期的爆款封面了吗？</h2>
            <p>所有构图骨架、平台安全区和 200px 手机体检都已经配好，直接写故事就能出图。</p>
          </div>
          <div className="vhome-actions">
            <a className="studio-btn studio-primary vhome-btn-lg" href="/studio">
              <Sparkles />
              立即进入封面工坊
            </a>
            <a className="studio-btn vhome-btn-lg" href="/atlas">
              <Layers />
              浏览 583 条 FOLIO 画风库
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
