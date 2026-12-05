import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Layers, Play, Sparkles, Wand2, ScanEye, LayoutGrid, SlidersHorizontal } from "lucide-react";
import { brand } from "@/lib/brand";
import { archetypeById, viralArchetypes, type ArchetypeId } from "@/lib/studio/archetypes";
import { guidedExamples, viralCases, type GuidedExample } from "@/lib/studio/cases";
import { platformList } from "@/lib/studio/sizes";
import { guessDomain, suggestPlans } from "@/lib/studio/suggest";
import type { SceneId } from "@/lib/studio/model";
import { useStudio } from "@/lib/studio/store";
import { ArchetypeDiagram } from "@/components/studio/archetype-diagram";

/**
 * 现代时尚暗黑画廊风「爆款封面」产品首页（cover.chrisqulab.com/）
 * 100% 原创矢量构图示意（0 外链依赖、国内秒开、0 第三方版权风险）+ 真实百万播放数据拆解与外链。
 */
/** 首页展示用的真实 2K 高清封面成品卡（100% 原创无版权、本地 WebP 秒开 + 对应平台真实爆款排字覆层）。 */
type CoverOverlayStyle =
  | "cinema"
  | "wechat-split"
  | "bili-tech"
  | "bili-science"
  | "bili-politics"
  | "bili-doc"
  | "bili-classic"
  | "xhs"
  | "douyin";

function ShowcaseCover({
  src,
  alt,
  headline,
  subline,
  variant = "cinema",
  compact = false,
}: {
  src: string;
  alt: string;
  headline: string;
  subline?: string;
  variant?: CoverOverlayStyle;
  compact?: boolean;
}) {
  return (
    <div className={`vh-real-cover is-${variant} ${compact ? "is-compact" : ""}`}>
      <img src={src} alt={alt} loading="eager" decoding="async" />
      <div className="vh-real-ov" aria-hidden="true">
        {variant === "wechat-split" && (
          <div className="vh-ov-wx">
            {subline && <small>{subline}</small>}
            <strong>{headline}</strong>
          </div>
        )}
        {variant === "bili-tech" && (
          <div className="vh-ov-tech">
            <span>能跑</span>
            <span>AI</span>
          </div>
        )}
        {variant === "bili-science" && (
          <div className="vh-ov-sci">
            <strong>{headline}</strong>
            {subline && <em>{subline}</em>}
          </div>
        )}
        {variant === "bili-doc" && (
          <div className="vh-ov-doc">
            <strong>{headline}</strong>
            {subline && <em>{subline}</em>}
          </div>
        )}
        {variant === "bili-classic" && (
          <div className="vh-ov-classic">
            <strong>{headline}</strong>
          </div>
        )}
        {variant === "bili-politics" && (
          <div className="vh-ov-pol">
            {subline && <small>{subline}</small>}
            <strong>{headline}</strong>
          </div>
        )}
        {variant === "xhs" && (
          <div className="vh-ov-xhs">
            {subline && <small>{subline}</small>}
            <strong>{headline}</strong>
          </div>
        )}
        {variant === "douyin" && (
          <div className="vh-ov-dy">
            <strong>{headline}</strong>
            {subline && <em>{subline}</em>}
          </div>
        )}
        {variant === "cinema" && (
          <div className="vh-ov-cinema">
            <strong>{headline}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

const ARCHETYPE_REAL_COVER: Record<string, { src: string; headline: string; subline?: string; variant: CoverOverlayStyle }> = {
  depth3d: { src: "/showcase/before-after-pro.webp", headline: "", variant: "cinema" },
  closeup: { src: "/showcase/bili-doc.webp", headline: "治好了我的\n精神内耗", subline: "人物纪实", variant: "bili-doc" },
  spectacle: { src: "/showcase/bili-yueyanglou.webp", headline: "跌落谷底", variant: "cinema" },
  evidence: { src: "/showcase/bili-science.webp", headline: "管子里的水", subline: "为啥螺旋下流？", variant: "bili-science" },
  split50: { src: "/showcase/bili-politics.webp", headline: "全球变局", subline: "国际观察", variant: "bili-politics" },
  typography: { src: "/showcase/bili-tech.webp", headline: "能跑 AI", variant: "bili-tech" },
};

const EXAMPLE_REAL_COVER: Record<string, { src: string; variant: CoverOverlayStyle; subline?: string }> = {
  "bili-history": { src: "/showcase/bili-yueyanglou.webp", variant: "cinema" },
  "ai-closeup": { src: "/showcase/xhs-ai-24m.webp", variant: "xhs", subline: "AI 观察" },
  "xhs-finance": { src: "/showcase/douyin-effort.webp", variant: "douyin", subline: "商业思维" },
};

const REAL_SHOWCASE_WALL: {
  id: string;
  platform: string;
  domain: string;
  archetype: ArchetypeId;
  scene: "wechat" | "bili" | "xhs" | "douyin34";
  src: string;
  variant: CoverOverlayStyle;
  headline: string;
  subline?: string;
  why: string;
}[] = [
  {
    id: "sc-wechat-cli",
    platform: "公众号 2.35:1",
    domain: "左文右图杂志实拍",
    archetype: "wx-editorial",
    scene: "wechat",
    src: "/showcase/wechat-cli.webp",
    variant: "wechat-split",
    headline: "抖音开放官方 CLI，\n一行命令接管运营",
    subline: "AI 实战 · 深度测评",
    why: "左侧 58% 纯白留白排重点色标题，右侧 42% 实拍电脑与咖啡完美落入 1:1 次条安全区。",
  },
  {
    id: "sc-bili-yueyang",
    platform: "B站 16:9",
    domain: "历史人文 · 电影奇观",
    archetype: "spectacle",
    scene: "bili",
    src: "/showcase/bili-yueyanglou.webp",
    variant: "cinema",
    headline: "跌落谷底",
    why: "巨浪孤楼占 85% + 极小红衣背影比例尺，顶部暗云排 4 字大标，右下角自然暗部避让时长。",
  },
  {
    id: "sc-bili-tech",
    platform: "B站 16:9",
    domain: "数码科技 · 居中硬件",
    archetype: "typography",
    scene: "bili",
    src: "/showcase/bili-tech.webp",
    variant: "bili-tech",
    headline: "能跑 AI",
    why: "纯黑影棚居中 80 年代复古电脑 + 左右对称巨型大字，0.5 秒极强年代反差感。",
  },
  {
    id: "sc-bili-sci",
    platform: "B站 16:9",
    domain: "硬核科普 · 微距奇观",
    archetype: "evidence",
    scene: "bili",
    src: "/showcase/bili-science.webp",
    variant: "bili-science",
    headline: "管子里的水",
    subline: "为啥螺旋下流？",
    why: "右侧发光圆框放大物理奇观，左侧纯暗区放白黄撞色直问，科普区点击率极稳。",
  },
  {
    id: "sc-bili-doc",
    platform: "B站 16:9",
    domain: "纪实人物 · 故事张力",
    archetype: "closeup",
    scene: "bili",
    src: "/showcase/bili-doc.webp",
    variant: "bili-doc",
    headline: "回村三天\n治好了我的\n精神内耗",
    why: "低饱和老屋背景配右侧真诚人物半身像，左侧明黄黑边故事标题代入感拉满。",
  },
  {
    id: "sc-bili-classic",
    platform: "B站 16:9",
    domain: "名著影视 · 竖排书脊",
    archetype: "spectacle",
    scene: "bili",
    src: "/showcase/bili-classic.webp",
    variant: "bili-classic",
    headline: "红楼深读",
    why: "最左侧 18% 纯黑垂直书脊排白色竖排片名，右侧 82% 柔光电影静帧绝不遮脸。",
  },
  {
    id: "sc-bili-pol",
    platform: "B站 16:9",
    domain: "时政商业 · 档案月刊",
    archetype: "split50",
    scene: "bili",
    src: "/showcase/bili-politics.webp",
    variant: "bili-politics",
    headline: "全球新变局",
    subline: "深度观察 · 月刊",
    why: "红黑压迫底 + 几何红线 + 黑白历史档案照，一眼建立专业深度观察频道气质。",
  },
  {
    id: "sc-xhs-ai",
    platform: "小红书 3:4",
    domain: "AI 干货 · 杂志静物",
    archetype: "typography",
    scene: "xhs",
    src: "/showcase/xhs-ai-24m.webp",
    variant: "xhs",
    headline: "普通人用 AI\n只剩 24 个月",
    subline: "AI 观察 · 必看",
    why: "上方 45% 米白纸感留白排清晰大字，下方玻璃沙漏直观隐喻时间窗口，高明度极吸睛。",
  },
  {
    id: "sc-dy-effort",
    platform: "抖音 3:4",
    domain: "商业认知 · 暗黑隐喻",
    archetype: "typography",
    scene: "douyin34",
    src: "/showcase/douyin-effort.webp",
    variant: "douyin",
    headline: "你的努力\n正在加速贬值",
    subline: "别用战术勤奋掩盖方向懒惰",
    why: "深海蓝黑压暗底 + 碎裂金色齿轮时钟，中上部排高对比大字，底部 20% 纯黑避让文案区。",
  },
];

const MARQUEE_POSTERS: {
  id: string;
  src: string;
  tag: string;
  title: string;
  scene: SceneId;
  archetype: ArchetypeId;
}[] = [
  { id: "m-wx-cinema", src: "/showcase/wechat-cinema.webp", tag: "公众号 · 0字电影大片", title: "10w+ 占比 62.5%", scene: "wechat", archetype: "wx-cinema" },
  { id: "m-wx-shadow", src: "/showcase/wechat-shadow.webp", tag: "公众号 · 背后巨字景深", title: "3D 主体遮字高级感", scene: "wechat", archetype: "wx-shadow" },
  { id: "m-wx-compare", src: "/showcase/wechat-compare.webp", tag: "公众号 · A vs B 强对比", title: "0.2 秒看懂冲突反差", scene: "wechat", archetype: "wx-compare" },
  { id: "m-wx-mystery", src: "/showcase/wechat-mystery.webp", tag: "公众号 · 实景问号悬念", title: "剪影贴纸信息差必杀", scene: "wechat", archetype: "wx-mystery" },
  { id: "m-wx-collage", src: "/showcase/wechat-collage.webp", tag: "公众号 · 复古编辑拼贴", title: "《经济学人》收藏质感", scene: "wechat", archetype: "wx-collage" },
  { id: "m-bili-yue", src: "/showcase/bili-yueyanglou.webp", tag: "B站 16:9 · 电影奇观", title: "巨物反差 · 史诗张力", scene: "bili", archetype: "spectacle" },
  { id: "m-xhs-ai", src: "/showcase/xhs-ai-24m.webp", tag: "小红书 3:4 · 杂志静物", title: "高明度留白抓眼球", scene: "xhs", archetype: "typography" },
  { id: "m-dy-eff", src: "/showcase/douyin-effort.webp", tag: "抖音 3:4 · 暗黑隐喻", title: "深暗高对比 3 秒停滑", scene: "douyin34", archetype: "typography" },
];

const HERO_QUICK_TITLES = [
  { label: "AI 深度", scene: "wechat" as SceneId, title: "为什么 AI 越强，人类大脑这 25 瓦算力越值钱？" },
  { label: "历史人文", scene: "bili" as SceneId, title: "范仲淹写下岳阳楼记那一年，到底经历了什么？" },
  { label: "小红书干货", scene: "xhs" as SceneId, title: "普通人用 AI 的 24 个月窗口期，现在入场怎么赢？" },
];

export function ViralCoverHome() {
  const [platformFilter, setPlatformFilter] = useState<"video" | "YouTube" | "B站" | "公众号" | "小红书">("video");
  const [filter, setFilter] = useState<"all" | ArchetypeId>("all");
  // 首屏魔力输入框与 Before/After 滑动对比状态（默认停在 36%，一眼先露出震撼的 2K 沙漏大片勾手拖动）
  const [heroScene, setHeroScene] = useState<SceneId>("wechat");
  const [heroTitle, setHeroTitle] = useState("");
  const [comparePct, setComparePct] = useState(36);
  const s = useStudio();

  /** 首页魔力输入框一键起飞：直接写入平台、标题与首推流派，空降 /studio?step=2 挑流派出图。 */
  function launchFromHero(e?: FormEvent) {
    e?.preventDefault();
    const trimmed = heroTitle.trim();
    s.setScene(heroScene);
    s.setSubject("");
    s.setHasCharRef(false);
    s.setCharacterNote("");
    if (trimmed) {
      s.setVideoTitle(trimmed);
      const domain = guessDomain(trimmed) ?? "general";
      const top = suggestPlans({ title: trimmed, domain, scene: heroScene, onCamera: null })[0];
      if (top) {
        const arch = archetypeById(top.archetype);
        s.setArchetype(top.archetype);
        s.setTemplate(arch.studioPreset.template);
        s.setPreset({ ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont });
        if (top.archetype.startsWith("wx-")) s.setStyleSource("archetype");
        s.setContent({ title: top.archetype === "wx-cinema" ? "" : (top.coverTexts[0] ?? trimmed.slice(0, 12)) });
      }
      window.location.href = "/studio?step=2";
    } else {
      window.location.href = "/studio";
    }
  }

  const isVideoTab = platformFilter === "video" || platformFilter === "YouTube" || platformFilter === "B站";
  const shownCases = viralCases.filter((c) => {
    const matchPlatform =
      platformFilter === "video"
        ? c.platform === "YouTube" || c.platform === "B站"
        : c.platform === platformFilter;
    const matchArchetype = !isVideoTab || filter === "all" || c.archetype === filter;
    return matchPlatform && matchArchetype;
  });

  const galleryAspectClass =
    platformFilter === "公众号"
      ? "vh-gallery vh-gallery-wide"
      : platformFilter === "小红书"
        ? "vh-gallery vh-gallery-portrait"
        : "vh-gallery";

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

  /** 从原型卡片或案例拆解卡直接带入对应原型、尺寸与配色进入 /studio。 */
  function applyArchetypeInStudio(archId: ArchetypeId, sceneOverride?: SceneId) {
    const arch = archetypeById(archId);
    if (sceneOverride) s.setScene(sceneOverride);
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
          <a href="#cases">全平台爆款拆解</a>
          <a href="#truth">为什么没流量</a>
          <a href="#examples">一键试玩</a>
          <a href="#gallery">实测成品</a>
          <a href="#archetypes">5 大原型</a>
          <a href="/atlas">583 画风库</a>
        </nav>
        <a className="vh-btn vh-btn-accent" href="/studio">
          开始做封面
          <ArrowRight />
        </a>
      </header>

      <main className="vh-main">
        {/* 第一屏：100 倍高转化视觉大片 Hero（左侧 3 秒魔力输入框 + 右侧 Before/After 滑动对比暴击） */}
        <section className="vh-hero vh-hero-v5">
          <div className="vh-hero-copy">
            <div className="vh-pill">
              <span className="vh-dot" />
              艺术总监图文共生引擎 · 内测免费 · 无需登录
            </div>
            <h1>
              输入标题，<em>30 秒</em>直出
              <br />
              2K 杂志级爆款封面
            </h1>
            <p className="vh-sub">
              告别廉价“贴字底图”。内置景深遮字、光影融合与 6 平台爆款流派，出图后一键看真机信息流实测，公众号自动同步导出 1:1 转发方图。
            </p>

            {/* 首屏 3 秒魔力输入框：选平台 + 输标题 → 直飞第 2 步挑流派出图 */}
            <form className="vh-magic-box" onSubmit={launchFromHero} aria-label="快速输入标题生成封面">
              <div className="vh-magic-platforms" role="group" aria-label="选择目标平台">
                {platformList.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={heroScene === p.scenes[0] ? "is-on" : ""}
                    onClick={() => setHeroScene(p.scenes[0])}
                  >
                    {p.short}
                  </button>
                ))}
              </div>
              <div className="vh-magic-input-row">
                <input
                  value={heroTitle}
                  maxLength={60}
                  placeholder="输入你的文章或视频标题，例如：为什么 AI 越强，人类大脑越值钱？"
                  onChange={(e) => setHeroTitle(e.target.value)}
                />
                <button type="submit" className="vh-btn vh-btn-accent vh-btn-lg">
                  <Sparkles />
                  免费出大片
                  <ArrowRight />
                </button>
              </div>
              <div className="vh-magic-chips">
                <span>试试热门标题：</span>
                {HERO_QUICK_TITLES.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setHeroScene(item.scene);
                      setHeroTitle(item.title);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </form>

            <div className="vh-metrics">
              <div>
                <strong>8 大流派</strong>
                <span>公众号 10w+ 专属矩阵</span>
              </div>
              <div>
                <strong>2K 直出</strong>
                <span>内测免费 · 30 秒成片</span>
              </div>
              <div>
                <strong>6 平台</strong>
                <span>真机信息流一键实测</span>
              </div>
            </div>
          </div>

          {/* 右侧视觉核弹：同一标题 Before / After 可拖拽滑动对比窗 */}
          <div className="vh-compare-stage" aria-label="普通贴字封面与 FOLIO 2K 大片滑动对比">
            <div className="vh-compare-head">
              <strong>
                <SlidersHorizontal /> 左右拖动滑块，看同一标题的降维打击
              </strong>
              <span>主题：普通人用 AI 的最后 24 个月</span>
            </div>
            <div className="vh-ba-box">
              {/* After 层（底层全幅：FOLIO 30 秒直出 2K IMAX 级 3D 遮字大片） */}
              <img src="/showcase/before-after-pro.webp" alt="FOLIO 30 秒直出的 2K 沙漏 3D 景深封面成品" className="vh-ba-after" />
              <span className="vh-ba-badge is-after">FOLIO 30 秒直出 2K · 3D 景深大片</span>

              {/* Before 层（上层按滑块裁剪：真实普通素材图 + 常见廉价贴字封面） */}
              <div className="vh-ba-before" style={{ clipPath: `inset(0 ${100 - comparePct}% 0 0)` }} aria-hidden="true">
                <img src="/showcase/before-after-raw.webp" alt="" className="vh-ba-raw-bg" />
                <div className="vh-ba-amateur">
                  <span className="vh-ba-amateur-tag">干货必看</span>
                  <strong>普通人用 AI 的最后 24 个月窗口期，错过就晚了！</strong>
                  <small>点击阅读全文 · 强烈建议收藏</small>
                </div>
                <span className="vh-ba-badge is-before">普通素材贴字 · 92% 划走</span>
              </div>

              {/* 发光分割线与双向拖动手柄 */}
              <div className="vh-ba-divider" style={{ left: `${comparePct}%` }} aria-hidden="true">
                <span className="vh-ba-knob">⇆</span>
              </div>
              <input
                type="range"
                min={6}
                max={94}
                value={comparePct}
                aria-label="拖动对比普通封面与 FOLIO 成品封面"
                className="vh-ba-range"
                onChange={(e) => setComparePct(Number(e.target.value))}
              />
            </div>
            <p className="vh-compare-foot">
              同一个标题：左边是普通网图 + 居中长句贴字；右边由 FOLIO 艺术总监引擎 30 秒直出（发光沙漏自然遮挡「24个月」3D 景深、0 错字）。
            </p>
          </div>
        </section>

        {/* 首屏下方紧跟：全平台 2K 爆款大片无限流动画廊（悬停暂停 + 一键做同款） */}
        <section className="vh-marquee-sec" aria-label="全平台 2K 爆款流派画廊">
          <div className="vh-marquee-head">
            <span>全平台 2K 视觉流派画廊 · 悬停暂停 · 点击任意大片一键做同款</span>
            <a href="/studio">
              进入工坊体验全部流派 <ArrowRight />
            </a>
          </div>
          <div className="vh-marquee-viewport">
            <div className="vh-marquee-track">
              {[...MARQUEE_POSTERS, ...MARQUEE_POSTERS].map((m, idx) => (
                <button
                  key={`${m.id}-${idx}`}
                  type="button"
                  className="vh-marquee-card"
                  onClick={() => applyArchetypeInStudio(m.archetype, m.scene)}
                >
                  <img src={m.src} alt={m.tag} loading="lazy" />
                  <span className="vh-marquee-tag">{m.tag}</span>
                  <div className="vh-marquee-ov">
                    <strong>{m.title}</strong>
                    <em>
                      <Sparkles /> 一键做同款
                    </em>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 第一核心板块：全平台真实爆款封面拆解参考（置顶紧随 Hero，按平台自动适配 16:9 / 2.35:1 / 3:4 画幅） */}
        <section id="cases" className="vh-sec" aria-label="全平台真实爆款封面拆解参考">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">REAL VIRAL BREAKDOWN · YOUTUBE / B站 / 公众号 10W+ / 小红书万赞</span>
              <h2>全平台真实爆款封面拆解参考</h2>
            </div>
            <div className="vh-tabs" role="tablist" aria-label="按平台筛选爆款">
              {(["video", "YouTube", "B站", "公众号", "小红书"] as const).map((pf) => (
                <button
                  key={pf}
                  role="tab"
                  aria-selected={platformFilter === pf}
                  className={platformFilter === pf ? "is-on" : ""}
                  onClick={() => {
                    setPlatformFilter(pf);
                    if (pf === "公众号" || pf === "小红书") setFilter("all");
                  }}
                >
                  {pf === "video"
                    ? `视频爆款精选（${viralCases.filter((x) => x.platform === "YouTube" || x.platform === "B站").length}）`
                    : pf === "YouTube"
                      ? `YouTube 百万爆款（${viralCases.filter((x) => x.platform === "YouTube").length}）`
                      : pf === "B站"
                        ? `B站千万爆款（${viralCases.filter((x) => x.platform === "B站").length}）`
                        : pf === "公众号"
                          ? `公众号 10w+（${viralCases.filter((x) => x.platform === "公众号").length}）`
                          : `小红书 万赞（${viralCases.filter((x) => x.platform === "小红书").length}）`}
                </button>
              ))}
            </div>
          </div>

          {isVideoTab ? (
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
          ) : null}

          <div className={galleryAspectClass}>
            {shownCases.map((c) => {
              const arch = archetypeById(c.archetype);
              const targetScene: SceneId =
                c.scene ?? (c.platform === "B站" ? "bili" : c.platform === "YouTube" ? "youtube" : c.platform === "公众号" ? "wechat" : "xhs");
              return (
                <article key={c.id} className="vh-case">
                  <div className="vh-case-media">
                    <img src={c.coverSrc} alt={c.title} loading="lazy" decoding="async" className="vh-case-real-img" />
                    <span className="vh-chip-dark">
                      {c.platform} · {c.category} · {c.viewsLabel}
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
                      {c.videoUrl ? (
                        <a href={c.videoUrl} target="_blank" rel="noreferrer" title={c.title}>
                          {c.channel} · 看原片 <ArrowUpRight />
                        </a>
                      ) : (
                        <span className="vh-compare-meta">{c.channel}</span>
                      )}
                      <button className="vh-btn vh-btn-ghost vh-btn-sm" onClick={() => applyArchetypeInStudio(c.archetype, targetScene)}>
                        用此原型 <ArrowRight />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 极简 3 步视觉流程条 */}
        <section className="vh-flow" aria-label="使用流程">
          <div className="vh-flow-item">
            <LayoutGrid />
            <div>
              <strong>不知道封面放什么</strong>
              <span>选一种头部封面常用构图，主体多大、字几个、放哪都给你定好</span>
            </div>
          </div>
          <div className="vh-flow-item">
            <Wand2 />
            <div>
              <strong>不会 PS，AI 出图又带乱码字</strong>
              <span>复制提示词去即梦、豆包或 GPT 出无字底图，回来自动排中文大字</span>
            </div>
          </div>
          <div className="vh-flow-item">
            <ScanEye />
            <div>
              <strong>做完不知道好不好</strong>
              <span>200px 手机小图体检，字数、遮挡、对比度亮红绿灯</span>
            </div>
          </div>
        </section>

        {/* 小白痛点共鸣与数据真相区：封面决定点击率生死线 */}
        <section id="truth" className="vh-section vh-truth" aria-label="为什么封面决定点击率">
          <div className="vh-truth-head">
            <span className="vh-truth-kicker">
              <span className="vh-dot vh-dot-red" />
              发出去没人看？先看看封面
            </span>
            <h2>
              花 10 小时剪的片，发出去只有 <em>200 播放</em>？
              <br />
              很可能是封面没让人点开
            </h2>
            <p>
              在手机信息流里，观众先看到的是封面和标题，而且只有<strong>拇指那么大</strong>。
              看不清、看不懂，就直接划走了；点开的人少，平台也就不愿意继续推。内容再用心，也得先让人点进来。
            </p>
          </div>

          <div className="vh-truth-stats">
            <article className="vh-stat-card is-danger">
              <strong>200px</strong>
              <h3>手机里封面只有拇指大</h3>
              <p>双列信息流里，一张封面大约只有 200 像素宽。电脑上看着清楚的字和人脸，缩到这么小常常糊成一片。</p>
            </article>
            <article className="vh-stat-card is-accent">
              <strong>98%</strong>
              <h3>头部封面都空出右下角</h3>
              <p>我们拆的 217 条百万播放视频里，213 条没在右下角放字或人脸。那里会被时长角标挡住。</p>
            </article>
            <article className="vh-stat-card">
              <strong>14%</strong>
              <h3>百万播放封面一个字都没写</h3>
              <p>217 条里有 31 条封面零文字，把悬念交给画面和标题。封面上的字往往越少越好，别把整句标题搬上去。</p>
            </article>
          </div>

          <p className="vh-truth-source">
            数据来源：FOLIO 拆解的 217 条近 24 个月播放过百万的长视频封面（YouTube 212 条、B站 5 条），B站、小红书样本持续补充中。
            它说明的是头部封面的共同做法，不代表照着做就一定爆。
          </p>

          <div className="vh-compare-grid">
            <article className="vh-compare-card is-bad">
              <div className="vh-compare-top">
                <span className="vh-badge-bad">× 新手随手截帧</span>
                <span className="vh-compare-meta">常见问题：字多、图乱、被挡住</span>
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
                <li>整句 15 字标题搬上封面，缩到手机小图就看不清了</li>
                <li>人物太小、背景又杂又灰，一眼找不到重点</li>
                <li>大字正好压在右下角，被时长角标挡住</li>
              </ul>
            </article>

            <article className="vh-compare-card is-good">
              <div className="vh-compare-top">
                <span className="vh-badge-good">✓ 套用 FOLIO 爆款骨架</span>
                <span className="vh-compare-meta">2K 实测成品 · 0.5 秒一眼看懂</span>
              </div>
              <div className="vh-compare-visual">
                <ShowcaseCover
                  src="/showcase/bili-doc.webp"
                  alt="套用 FOLIO 爆款骨架的人物纪实封面实测成品"
                  headline={"回村三天\n治好了我的\n精神内耗"}
                  variant="bili-doc"
                />
              </div>
              <ul className="vh-compare-list">
                <li>右侧真实人物占 40% 画面，左侧压暗背景一眼抓重点</li>
                <li>只放高对比大字故事钩子，缩到 200px 手机小图依然清晰</li>
                <li>右下角自然留空；换平台尺寸时代码自动重排，绝不被挡</li>
              </ul>
            </article>
          </div>

          <div className="vh-truth-cta">
            <div>
              <strong>不用学 PS，发片前花几分钟检查一下</strong>
              <span>套一个头部封面常用的构图，看看它在手机小图里是什么样，再决定发不发。</span>
            </div>
            <div className="vh-truth-cta-btns">
              <a className="vh-btn vh-btn-accent vh-btn-lg" href="/studio">
                测测我的下条封面
                <ArrowRight />
              </a>
              <a className="vh-btn vh-btn-ghost" href="#examples">
                先点个例子试玩
              </a>
            </div>
          </div>
        </section>

        {/* 为什么用 FOLIO：和模板网站、直接问 AI 的区别 */}
        <section id="why" className="vh-section vh-why" aria-label="为什么用 FOLIO">
          <div className="vh-truth-head">
            <span className="vh-truth-kicker">
              <span className="vh-dot" />
              为什么用 FOLIO
            </span>
            <h2>模板网站给你一个空框，FOLIO 帮你把封面做对</h2>
          </div>
          <div className="vh-why-grid">
            <article className="vh-why-card">
              <LayoutGrid />
              <h3>告诉你封面放什么</h3>
              <p>5 种头部封面常用构图，主体占多大、字写几个、放在哪都定好。写一句话说视频讲什么，就能拿到发给即梦、豆包、GPT 的出图提示词。</p>
              <small>对比：模板网站给你空框，字和画面还得自己想。</small>
            </article>
            <article className="vh-why-card">
              <ScanEye />
              <h3>发之前就知道清不清楚</h3>
              <p>200px 手机小图体检：字数超没超、有没有被角标挡住、字和背景的对比够不够，每项亮红绿灯，按提示改就行。</p>
              <small>对比：一般设计工具只管做图，不管它在手机里看不看得清。</small>
            </article>
            <article className="vh-why-card">
              <Layers />
              <h3>做一次，全平台一起出</h3>
              <p>一张底图自动排出 B站 16:9 / 4:3 / 3:4、小红书、抖音、视频号、公众号各个尺寸，每个尺寸还能单独调位置。</p>
              <small>对比：换一个平台就得从头再做一张。</small>
            </article>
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
            {viralArchetypes.map((a) => {
              const real = ARCHETYPE_REAL_COVER[a.id];
              return (
                <button key={a.id} className="vh-arch-card" onClick={() => applyArchetypeInStudio(a.id)}>
                  <div className="vh-arch-media">
                    {real ? (
                      <ShowcaseCover src={real.src} alt={a.name} headline={real.headline} subline={real.subline} variant={real.variant} compact />
                    ) : (
                      <ArchetypeDiagram archetype={a.id} />
                    )}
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
              );
            })}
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
            {guidedExamples.map((ex) => {
              const exCover = EXAMPLE_REAL_COVER[ex.id];
              return (
                <article key={ex.id} className="vh-demo-card" onClick={() => tryExample(ex)}>
                  <div className="vh-demo-media">
                    {exCover ? (
                      <ShowcaseCover src={exCover.src} alt={ex.title} headline={ex.coverTitle} subline={exCover.subline} variant={exCover.variant} compact />
                    ) : (
                      <ArchetypeDiagram archetype={ex.archetype} headline={ex.coverTitle} />
                    )}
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
              );
            })}
          </div>
        </section>

        {/* 全平台实测成品画廊（9 张 2K 原创无版权成品，按各平台爆款规律实测直出） */}
        <section id="gallery" className="vh-sec">
          <div className="vh-sec-head">
            <div>
              <span className="vh-kicker">REAL 2K SHOWCASE · 公众号 / B站 / 小红书 / 抖音</span>
              <h2>用这套规则实测做出的全平台爆款封面</h2>
            </div>
            <a className="vh-link-more" href="/studio">
              去做你的同款封面 <ArrowRight />
            </a>
          </div>

          <div className="vh-gallery">
            {REAL_SHOWCASE_WALL.map((item) => (
              <article key={item.id} className="vh-case">
                <div className="vh-case-media">
                  <ShowcaseCover src={item.src} alt={item.domain} headline={item.headline} subline={item.subline} variant={item.variant} compact />
                  <span className="vh-chip-dark">{item.platform}</span>
                  <span className="vh-chip-red">{item.domain}</span>
                </div>
                <div className="vh-case-content">
                  <p className="vh-case-why">{item.why}</p>
                  <div className="vh-case-actions">
                    <span className="vh-compare-meta">100% 原创 2K 实测成品</span>
                    <button
                      className="vh-btn vh-btn-ghost vh-btn-sm"
                      onClick={() => {
                        s.setScene(item.scene);
                        applyArchetypeInStudio(item.archetype);
                      }}
                    >
                      套用同款骨架 <ArrowRight />
                    </button>
                  </div>
                </div>
              </article>
            ))}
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
