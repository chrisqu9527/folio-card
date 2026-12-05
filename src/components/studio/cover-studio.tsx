import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Copy,
  Download,
  ImageDown,
  ImagePlus,
  Layers,
  Maximize2,
  Pipette,
  RefreshCw,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { useStudio, presetFromJson, presetToJson } from "@/lib/studio/store";
import { loadLocalAsset, saveLocalAsset } from "@/lib/studio/local-cache";
import { defaultContent, templateList, palettes } from "@/lib/studio/defaults";
import { fontList } from "@/lib/studio/fonts";
import { platformList, platformOf, scenes } from "@/lib/studio/sizes";
import { archetypeById, archetypesForPlatform, type ArchetypeId } from "@/lib/studio/archetypes";
import { auditCover, type CoverAudit } from "@/lib/studio/audit";
import { guidedExamples } from "@/lib/studio/cases";
import { buildBasePrompt, buildDirectCoverPrompt, styleOptions } from "@/lib/studio/prompt";
import { buildLibraryPrompt } from "@/lib/studio/library";
import { domainById, domains, guessDomain, suggestCoverTexts, suggestPlans, type DomainId } from "@/lib/studio/suggest";
import { dominantColor, imageTone, renderCover, type BaseTransform } from "@/lib/studio/render";
import { download, ensureFonts, exportBatch, exportCover, exportPlatformBundle, layoutWithCanvas } from "@/lib/studio/export";
import { LibraryPicker, entryByNo, libraryImages, picksFor } from "@/components/studio/library-picker";
import { FeedMockup } from "@/components/studio/feed-mockup";
import type { LayoutInput, SceneId, Tone } from "@/lib/studio/model";

const DEFAULT_TRANSFORM: BaseTransform = { scale: 1, offsetX: 0, offsetY: 0 };

/** 第 3 步高频一键原图精修胶囊（保留当前画面主体与构图，精准微调文字或光影）。 */
const REFINE_PRESETS: { label: string; instruction: string }[] = [
  { label: "字体加粗放大", instruction: "保持画面主体与构图完全不变，将主标题字体换为更有力量的粗黑体并适当放大字号，提高手机小图辨识度" },
  { label: "字色加深更醒目", instruction: "保持画面主体与构图完全不变，加深主标题与副标题的文字颜色并增强与背景的明暗对比度，确保一眼看清" },
  { label: "文字微调避开裁切", instruction: "保持画面主体与构图不变，将文字整体稍微向内居中微调，确保在 2.35:1 横幅和 1:1 方图裁切时文字都完整居中绝不擦边" },
  { label: "换优雅宋体 / 书封风", instruction: "保持画面主体与构图不变，将封面文字改为极具设计感与文化厚度的精排衬线宋体，字距舒展高级" },
  { label: "去掉多余小字", instruction: "保持画面主体、光影和主标题完全不变，干净去除画面中多余的副标题小字或杂乱装饰字，只保留最核心的大字" },
  { label: "光影更有电影感", instruction: "保持人物主体、构图与所有文字内容位置完全不变，增强画面电影级明暗光影层次与质感，让整体更高级耐看" },
];

interface LoadedImage {
  img: HTMLImageElement;
  tone: Tone;
  name: string;
  /** true 表示 AI 一步直出的完整成品封面，画布与导出直接满幅呈现，不再覆盖 Canvas 色块或重复排字。 */
  direct?: boolean;
}

/** 单次会话内生成的多版本历史记录，用于 A/B 抽卡对比（仅存内存，不落服务器）。 */
interface GeneratedVersion {
  id: string;
  src: string;
  img: HTMLImageElement;
  tone: Tone;
  archId: ArchetypeId;
  archName: string;
  sec: number;
}

/** 满幅 cover 渲染（用于 AI 一步直出的完整成品封面，保留全部光影与海报设计感）。 */
function renderDirectArtwork(canvas: HTMLCanvasElement, img: HTMLImageElement, width: number, height: number, t: BaseTransform) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight) * Math.max(1, t.scale);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = -((dw - width) * (t.offsetX + 1)) / 2;
  const dy = -((dh - height) * (t.offsetY + 1)) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
}

/** 导出 AI 一步直出成品（支持公众号同步裁出 1:1 转发方图）。 */
async function exportDirectArtwork(img: HTMLImageElement, sceneId: SceneId, title: string, t: BaseTransform) {
  const sp = scenes[sceneId];
  const canvas = document.createElement("canvas");
  renderDirectArtwork(canvas, img, sp.width, sp.height, t);
  const baseName = (title.trim() || "FOLIO-封面").replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 28);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("导出图片失败"))), "image/png"),
  );
  download(blob, `${baseName}-${sp.sizeLabel.replace(":", "x")}.png`);
  if (sp.safe) {
    const sq = document.createElement("canvas");
    sq.width = sp.safe.w;
    sq.height = sp.safe.h;
    sq.getContext("2d")!.drawImage(canvas, sp.safe.x, sp.safe.y, sp.safe.w, sp.safe.h, 0, 0, sp.safe.w, sp.safe.h);
    const sqBlob = await new Promise<Blob>((resolve, reject) =>
      sq.toBlob((b) => (b ? resolve(b) : reject(new Error("导出方图失败"))), "image/png"),
    );
    download(sqBlob, `${baseName}-1x1方图.png`);
  }
}

const WIZARD_STEPS = [
  { id: 1, label: "1 · 填标题" },
  { id: 2, label: "2 · 选流派" },
  { id: 3, label: "3 · 出大片与下载" },
] as const;

/** 每个平台专属流派对应的 2K 原创示范图（全部按平台原生比例与爆款基因一一对应，绝不混用）。 */
function archetypePreviewSrc(archId: ArchetypeId, platformId: string): string {
  switch (archId) {
    // 微信公众号 8 套（2.35:1）
    case "wx-cinema":
      return "/showcase/wechat-cinema.webp";
    case "wx-editorial":
      return "/showcase/wechat-cli.webp";
    case "wx-shadow":
      return "/showcase/wechat-shadow.webp";
    case "wx-compare":
      return "/showcase/wechat-compare.webp";
    case "wx-mystery":
      return "/showcase/wechat-mystery.webp";
    case "wx-collage":
      return "/showcase/wechat-collage.webp";
    case "wx-interact":
      return "/showcase/wechat-interact.webp";
    case "wx-polaroid":
      return "/showcase/wechat-polaroid.webp";
    // 小红书 5 套（原生 3:4 竖图）
    case "xhs-magazine":
      return "/showcase/xhs-ai-24m.webp";
    case "xhs-memo":
      return "/showcase/xhs-memo.webp";
    case "xhs-3grid":
      return "/showcase/xhs-3grid.webp";
    case "xhs-guide":
      return "/showcase/xhs-guide.webp";
    case "xhs-ccd":
      return "/showcase/xhs-ccd.webp";
    // 抖音 / 视频号 5 套（原生 3:4 竖图）
    case "dy-darkhook":
      return "/showcase/douyin-effort.webp";
    case "dy-portrait3d":
      return "/showcase/dy-portrait3d.webp";
    case "dy-contrast":
      return "/showcase/dy-contrast.webp";
    case "dy-blackboard":
      return "/showcase/dy-blackboard.webp";
    case "dy-story":
      return "/showcase/bili-doc.webp";
    // B站 5 大分区（16:9）
    case "bili-epic":
      return "/showcase/bili-yueyanglou.webp";
    case "bili-tech3d":
      return "/showcase/bili-tech.webp";
    case "bili-science":
      return "/showcase/bili-science.webp";
    case "bili-doc":
      return "/showcase/bili-doc.webp";
    case "bili-archive":
      return "/showcase/bili-politics.webp";
    // YouTube 5 大 Outlier（16:9）
    case "yt-face":
      return "/showcase/bili-doc.webp";
    case "yt-evidence":
      return "/showcase/yt-evidence.webp";
    case "yt-depth3d":
      return "/showcase/before-after-pro.webp";
    case "yt-split":
      return "/showcase/bili-politics.webp";
    case "yt-minimal":
      return "/showcase/bili-tech.webp";
    // 兼容历史旧原型 ID
    case "depth3d":
      return "/showcase/before-after-pro.webp";
    case "closeup":
      return "/showcase/bili-doc.webp";
    case "spectacle":
      return "/showcase/bili-yueyanglou.webp";
    case "evidence":
      return "/showcase/bili-science.webp";
    case "split50":
      return "/showcase/bili-politics.webp";
    case "typography":
      if (platformId === "xhs") return "/showcase/xhs-ai-24m.webp";
      if (platformId === "douyin" || platformId === "channels") return "/showcase/douyin-effort.webp";
      return "/showcase/bili-tech.webp";
    default:
      return "/showcase/bili-yueyanglou.webp";
  }
}

type StepId = (typeof WIZARD_STEPS)[number]["id"];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("图片读取失败"));
    img.src = src;
  });
}

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

/** 缩小 Logo 后再存 localStorage。 */
async function shrinkLogo(dataUrl: string): Promise<string> {
  const img = await loadImage(dataUrl);
  const s = Math.min(1, 256 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * s);
  c.height = Math.round(img.height * s);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/png");
}

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }, []);
  return { copied, copy };
}

function shortStyleLabel(style: string, title: string): string {
  const s = style.trim().split(/[·｜|,/（(]/)[0]?.trim() || title.trim();
  return [...s].slice(0, 6).join("");
}

/** 采样标题框下方（无文字状态）画布的真实背景相对亮度，用于 WCAG 真实对比度体检。 */
function sampleTitleBgLuminance(layout: ReturnType<typeof layoutWithCanvas>, assets: Parameters<typeof renderCover>[2]): number | undefined {
  if (typeof document === "undefined") return undefined;
  const { titleBox, width, height } = layout;
  if (titleBox.w <= 2 || titleBox.h <= 2) return undefined;
  const off = document.createElement("canvas");
  renderCover(off, { ...layout, ops: layout.ops.filter((o) => o.kind !== "text") }, assets);
  const ctx = off.getContext("2d");
  if (!ctx) return undefined;
  const x0 = Math.max(0, Math.floor(titleBox.x));
  const y0 = Math.max(0, Math.floor(titleBox.y));
  const w = Math.min(width - x0, Math.max(1, Math.ceil(titleBox.w)));
  const h = Math.min(height - y0, Math.max(1, Math.ceil(titleBox.h)));
  try {
    const data = ctx.getImageData(x0, y0, w, h).data;
    let sum = 0;
    let count = 0;
    const step = Math.max(4, Math.floor((w * h) / 240)) * 4;
    for (let i = 0; i < data.length; i += step) {
      const ch = [data[i], data[i + 1], data[i + 2]].map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      sum += 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
      count++;
    }
    return count ? sum / count : undefined;
  } catch {
    return undefined;
  }
}

export function CoverStudio() {
  const s = useStudio();
  const [step, setStep] = useState<StepId>(1);
  const [showMoreStyles, setShowMoreStyles] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [fontsLoading, setFontsLoading] = useState(false);
  const [base, setBase] = useState<LoadedImage | null>(null);
  const [charRef, setCharRef] = useState<{ src: string; name: string } | null>(null);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  // 每个尺寸各存一组缩放与位置：调 3:4 不会把 16:9、4:3 一起带歪。
  const [transforms, setTransforms] = useState<Record<string, BaseTransform>>({});
  const [audit, setAudit] = useState<CoverAudit | null>(null);
  const [showSafe, setShowSafe] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [batch, setBatch] = useState("");
  const [error, setError] = useState<string | null>(null);
  // 生图服务配置（当前内测默认走本机 0 积分桥接，后续可无缝切换云端代理）
  const [apiBase, setApiBase] = useState("http://127.0.0.1:8788/v1");
  const [apiKey, setApiKey] = useState("");
  const [apiModel, setApiModel] = useState("seedream_5.0_lite");
  const [genBusy, setGenBusy] = useState(false);
  const [genSec, setGenSec] = useState(0);
  const [genDoneSec, setGenDoneSec] = useState<number | null>(null);
  const [genUrl, setGenUrl] = useState<string | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  // 成品剧场升级状态：多版本对比画廊、真机信息流实测视图、全屏灯箱、公众号 1:1 方图同步预览
  const [versions, setVersions] = useState<GeneratedVersion[]>([]);
  const [activeVerId, setActiveVerId] = useState<string | null>(null);
  const [stageView, setStageView] = useState<"full" | "mockup">("full");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [squarePreviewSrc, setSquarePreviewSrc] = useState<string | null>(null);
  const [canvasPreviewSrc, setCanvasPreviewSrc] = useState<string | null>(null);
  const [refineNote, setRefineNote] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const squareRef = useRef<HTMLCanvasElement>(null);
  const feedRef = useRef<HTMLCanvasElement>(null);
  const multiRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const renderId = useRef(0);
  const promptCopy = useCopy();

  useEffect(() => {
    setHydrated(true);
    try {
      // 支持首页魔力输入框直飞第 2 步（/studio?step=2）
      const qStep = new URLSearchParams(window.location.search).get("step");
      if (qStep === "2") setStep(2);
      else if (qStep === "3") setStep(3);
    } catch {
      // 忽略 URL 解析异常
    }
    try {
      const saved = JSON.parse(localStorage.getItem("folio-local-gpt") || "{}");
      const staleOpenAI = typeof saved.apiBase === "string" && saved.apiBase.includes("api.openai.com") && !saved.apiKey;
      if (saved.apiBase && !staleOpenAI) setApiBase(saved.apiBase);
      if (saved.apiKey) setApiKey(saved.apiKey);
      if (saved.apiModel && !staleOpenAI) setApiModel(saved.apiModel);
    } catch {
      // 忽略本地存储读取异常
    }
  }, []);

  const spec = scenes[s.scene] ?? scenes.bili;
  const platform = platformOf(spec.id);
  const activeArchetype = useMemo(() => archetypeById(s.archetype), [s.archetype]);
  const template = templateList.find((t) => t.id === s.template) ?? templateList[0];

  const input: LayoutInput = useMemo(
    () => ({ scene: spec.id, template: s.template, content: s.content, preset: s.preset, hasImage: !!base, imageTone: base?.tone ?? "light" }),
    [spec.id, s.template, s.content, s.preset, base],
  );
  const transformFor = useCallback((sceneId: string): BaseTransform => transforms[sceneId] ?? DEFAULT_TRANSFORM, [transforms]);
  const transform = transformFor(spec.id);
  const setTransform = (t: BaseTransform) => setTransforms((prev) => ({ ...prev, [spec.id]: t }));
  const applyTransformToAll = () =>
    setTransforms((prev) => {
      const next = { ...prev };
      for (const sid of platform.scenes) next[sid] = transform;
      return next;
    });
  const assets = useMemo(() => ({ base: base?.img, logo: logoImg ?? undefined, transform }), [base, logoImg, transform]);

  // 精选 6 个画风（默认只展 6 个，避免 583 条淹没小白）
  const curatedPicks = useMemo(() => picksFor(s.template, 6, platform.id), [s.template, platform.id]);
  const entry = useMemo(() => entryByNo(s.libraryNo) ?? curatedPicks[0], [s.libraryNo, curatedPicks]);
  const genericStyle = useMemo(() => styleOptions.find((o) => o.id === s.style) ?? styleOptions[0], [s.style]);

  // 小白流程：标题 → 平台 → 领域（没选就按标题猜）→ 露脸 → 推荐 2–3 套方案
  const guessedDomain = useMemo(() => guessDomain(`${s.videoTitle} ${s.subject}`), [s.videoTitle, s.subject]);
  const domainId: DomainId = s.domain ?? guessedDomain ?? "general";
  const domainMeta = domainById(domainId);
  const plans = useMemo(
    () => suggestPlans({ title: s.videoTitle, subject: s.subject, domain: domainId, scene: spec.id, onCamera: s.onCamera }),
    [s.videoTitle, s.subject, domainId, spec.id, s.onCamera],
  );
  /** 出图用的画面描述：写了“一句话”就用它，没写就用视频标题。 */
  const effectiveSubject = s.subject.trim() || s.videoTitle.trim();

  const basePrompt = useMemo(
    () =>
      buildBasePrompt({
        scene: spec.id,
        template: "fullbleed",
        style: s.style,
        subject: effectiveSubject,
        hasCharRef: s.hasCharRef,
        characterNote: s.characterNote,
      }),
    [spec.id, s.style, effectiveSubject, s.hasCharRef, s.characterNote],
  );
  const libPrompt = useMemo(
    () =>
      entry
        ? buildLibraryPrompt({
            entry: { ...entry, creator: entry.creator },
            mode: "distill",
            scene: spec.id,
            template: "fullbleed",
            subject: effectiveSubject,
            hasCharRef: s.hasCharRef,
            characterNote: s.characterNote,
          })
        : null,
    [entry, spec.id, effectiveSubject, s.hasCharRef, s.characterNote],
  );
  const useLibrary = s.styleSource === "library" && !!libPrompt;
  const useArchetypeNative = s.styleSource === "archetype";
  const archetypeBasePrompt = useMemo(() => {
    const ratio = spec.orientation === "wide" ? "2.35:1 横幅" : spec.orientation === "portrait" ? "3:4 竖版" : spec.sizeLabel;
    const parts = [
      `画面主题：${effectiveSubject || "待填写主题"}。`,
      `构图与风格：${activeArchetype.modelPrompt}。`,
      s.hasCharRef
        ? `人物一致性锁定：严格保持随附角色参考图的脸部五官、发型与穿搭特征${s.characterNote.trim() ? `（${s.characterNote.trim()}）` : ""}。`
        : "",
      `画幅比例：${ratio}（${spec.width}×${spec.height}）。`,
      `硬性要求：纯净无字底图，画面中严禁出现任何中文、英文、数字、水印或Logo，留白区保持干净以便后续高精度排字。`,
    ].filter(Boolean);
    return parts.join("\n");
  }, [spec, effectiveSubject, activeArchetype, s.hasCharRef, s.characterNote]);
  const directPrompt = useMemo(
    () =>
      buildDirectCoverPrompt({
        scene: spec.id,
        archetype: s.archetype,
        stylePhrase: useArchetypeNative
          ? activeArchetype.colorRule
          : useLibrary && entry
            ? `${entry.style}，${entry.excerpt}`
            : genericStyle.phrase,
        styleCredit: !useArchetypeNative && useLibrary && entry ? `FOLIO #${entry.no}` : undefined,
        subject: effectiveSubject,
        title: s.content.title,
        hasCharRef: s.hasCharRef,
        characterNote: s.characterNote,
      }),
    [spec.id, s.archetype, useArchetypeNative, activeArchetype, useLibrary, entry, genericStyle, effectiveSubject, s.content.title, s.hasCharRef, s.characterNote],
  );
  /** 站内一键生成封面用：内部先出无字底图，再由画布毫秒级精准合成中文大字成品（零错字）。 */
  const internalBasePrompt = useArchetypeNative ? archetypeBasePrompt : useLibrary ? libPrompt!.prompt : basePrompt.prompt;
  /** 给用户复制自己出图用：一步直出成品封面指令（包含构图、画风与大字）。 */
  const copyableCoverPrompt = directPrompt;
  const batchTitles = batch.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);

  /** 选中原型时，左侧排字画布自动同步该原型的爆款配色、字体与模板；公众号流派自动切到原味直出。 */
  function selectArchetype(id: ArchetypeId) {
    const arch = archetypeById(id);
    s.setArchetype(id);
    s.setTemplate(arch.studioPreset.template);
    s.setPreset({ ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont });
    if ((id === "closeup" || id === "wx-interact") && s.onCamera === true) s.setHasCharRef(true);
    if (id.startsWith("wx-")) s.setStyleSource("archetype");
  }

  /** 点方案卡上的封面字：同时切到这套构图并把字放上画布。 */
  function pickPlanText(id: ArchetypeId, text: string) {
    if (s.archetype !== id) selectArchetype(id);
    s.setContent({ title: text });
  }

  // 进第 2 步时：当前构图不在推荐方案里就选方案 1；封面字还是示例文案就换成提炼出的第一条。
  // 标题、领域、露脸变了才重新自动选；用户在第 2 步手动换方案后不被覆盖。
  const autoPickKey = useRef("");
  const autoTexts = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (step !== 2 || !s.videoTitle.trim() || !plans.length) return;
    const key = `${s.videoTitle}|${domainId}|${s.onCamera}|${spec.id}`;
    const fresh = autoPickKey.current !== key;
    autoPickKey.current = key;
    const current = plans.find((p) => p.archetype === s.archetype);
    const target = fresh ? plans[0] : (current ?? plans[0]);
    if (target.archetype !== s.archetype) selectArchetype(target.archetype);
    // 封面字是示例文案，或是上一版推荐里的字（用户没手改）→ 跟着新标题换；用户自己写的不动
    const allTexts = plans.flatMap((p) => p.coverTexts);
    const untouched = s.content.title === defaultContent.title || autoTexts.current.has(s.content.title) || allTexts.includes(s.content.title);
    autoTexts.current = new Set(allTexts);
    if ((fresh || s.content.title === defaultContent.title) && untouched && target.coverTexts[0] && s.content.title !== target.coverTexts[0])
      s.setContent({ title: target.coverTexts[0] });
    // 只在进入第 2 步或方案变化时跑
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, plans]);

  function saveLocalApi(next: { apiBase?: string; apiKey?: string; apiModel?: string }) {
    const merged = { apiBase, apiKey, apiModel, ...next };
    if (next.apiBase !== undefined) setApiBase(next.apiBase);
    if (next.apiKey !== undefined) setApiKey(next.apiKey);
    if (next.apiModel !== undefined) setApiModel(next.apiModel);
    try {
      localStorage.setItem("folio-local-gpt", JSON.stringify(merged));
    } catch {
      // 忽略本地存储写入异常
    }
  }

  async function runLocalGenerate(opts?: { archId?: ArchetypeId }) {
    if (genBusy) return;
    const targetArchId = opts?.archId ?? s.archetype;
    const targetArch = archetypeById(targetArchId);
    if (opts?.archId && opts.archId !== s.archetype) {
      selectArchetype(opts.archId);
    }
    const promptToSend = opts?.archId
      ? buildDirectCoverPrompt({
          scene: spec.id,
          archetype: targetArchId,
          stylePhrase: useArchetypeNative
            ? targetArch.colorRule
            : useLibrary && entry
              ? `${entry.style}，${entry.excerpt}`
              : genericStyle.phrase,
          styleCredit: !useArchetypeNative && useLibrary && entry ? `FOLIO #${entry.no}` : undefined,
          subject: effectiveSubject,
          title: s.content.title,
          hasCharRef: s.hasCharRef,
          characterNote: s.characterNote,
        })
      : copyableCoverPrompt;

    setGenBusy(true);
    setGenSec(0);
    setGenDoneSec(null);
    setGenError(null);
    setStageView("full");
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setGenSec(Math.max(1, Math.floor((Date.now() - startedAt) / 1000)));
    }, 500);
    const ctrl = new AbortController();
    // 放宽至 120 秒，结合桥接端极速 WebP 压缩（体积缩小 10-15 倍），彻底杜绝快出图被误掐断
    const timeoutId = window.setTimeout(() => ctrl.abort(), 120000);
    try {
      const size = spec.orientation === "portrait" ? "1024x1536" : "1536x1024";
      const payload: Record<string, unknown> = {
        prompt: promptToSend,
        size,
        ratio: spec.sizeLabel,
      };
      // 如果用户在第 3 步上传了角色参考图，一并透传走图生图锁脸
      if (charRef?.src) payload.reference_image = charRef.src;
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      const data = (await res.json().catch(() => ({}))) as {
        data?: { b64_json?: string; mime?: string; url?: string }[];
        error?: { message?: string };
      };
      if (!res.ok) throw new Error(data.error?.message || `生成失败（HTTP ${res.status}）`);
      const first = data.data?.[0];
      const mime = first?.mime || "image/png";
      const src = first?.b64_json ? `data:${mime};base64,${first.b64_json}` : first?.url;
      if (!src) throw new Error("未收到生成的图片，请稍后重试。");
      const img = await loadImage(src);
      const tone = imageTone(img);
      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      const ver: GeneratedVersion = {
        id: `v-${Date.now()}`,
        src,
        img,
        tone,
        archId: targetArchId,
        archName: targetArch.name,
        sec: elapsed,
      };
      setBase({ img, tone, name: `AI 直出 · ${targetArch.name}`, direct: true });
      setVersions((prev) => [...prev, ver]);
      setActiveVerId(ver.id);
      void saveLocalAsset("base", { src, name: `AI 直出 · ${targetArch.name}`, direct: true });
      setTransforms({});
      setGenUrl(src);
      setGenDoneSec(elapsed);
    } catch (err) {
      const aborted = (err as Error)?.name === "AbortError";
      const msg = (err as Error)?.message?.trim();
      setGenError(
        aborted
          ? "本次生成等待超过 120 秒，请点「再试一次」，或直接复制下方提示词到外部生图工具出图。"
          : msg && !/failed to fetch|networkerror/i.test(msg)
            ? msg
            : "暂时没连上站内一键生图引擎，请稍后点「再试一次」，或先用下方「复制提示词」自己出图。",
      );
    } finally {
      window.clearInterval(timer);
      window.clearTimeout(timeoutId);
      setGenBusy(false);
    }
  }

  /** 切换历史抽卡版本进行 A/B 对比。 */
  function selectVersion(ver: GeneratedVersion) {
    setActiveVerId(ver.id);
    setBase({ img: ver.img, tone: ver.tone, name: `AI 直出 · ${ver.archName}`, direct: true });
    setGenUrl(ver.src);
    setGenDoneSec(ver.sec);
    setTransforms({});
    void saveLocalAsset("base", { src: ver.src, name: `AI 直出 · ${ver.archName}`, direct: true });
  }

  /** 在第 2 步点主按钮：直接起飞进入第 3 步剧场并立即开始生成，省去多点一次按钮。 */
  function launchDirectGenerate() {
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
    void runLocalGenerate();
  }

  /** 基于当前成品图进行局部精修（i2i 锁定原图构图与人物，仅修改用户指定的字体/颜色/位置/细节）。 */
  async function runRefineCurrent(customInstruction?: string, badgeLabel?: string) {
    if (genBusy || !base) return;
    const instruction = (customInstruction ?? refineNote).trim();
    if (!instruction) return;

    const currentSrc = canvasPreviewSrc || base.img.src;
    setGenBusy(true);
    setGenSec(0);
    setGenDoneSec(null);
    setGenError(null);
    setStageView("full");
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setGenSec(Math.max(1, Math.floor((Date.now() - startedAt) / 1000)));
    }, 500);
    const ctrl = new AbortController();
    const timeoutId = window.setTimeout(() => ctrl.abort(), 120000);
    try {
      const size = spec.orientation === "portrait" ? "1024x1536" : "1536x1024";
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: instruction,
          size,
          ratio: spec.sizeLabel,
          reference_image: currentSrc,
          edit_mode: "refine",
        }),
        signal: ctrl.signal,
      });
      const data = (await res.json().catch(() => ({}))) as {
        data?: { b64_json?: string; mime?: string; url?: string }[];
        error?: { message?: string };
      };
      if (!res.ok) throw new Error(data.error?.message || `精修失败（HTTP ${res.status}）`);
      const first = data.data?.[0];
      const mime = first?.mime || "image/png";
      const src = first?.b64_json ? `data:${mime};base64,${first.b64_json}` : first?.url;
      if (!src) throw new Error("未收到精修后的图片，请稍后重试。");
      const img = await loadImage(src);
      const tone = imageTone(img);
      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      const shortTag = badgeLabel || `精修·${[...instruction].slice(0, 6).join("")}`;
      const ver: GeneratedVersion = {
        id: `v-${Date.now()}`,
        src,
        img,
        tone,
        archId: s.archetype,
        archName: shortTag,
        sec: elapsed,
      };
      setBase({ img, tone, name: `AI 精修 · ${shortTag}`, direct: true });
      setVersions((prev) => [...prev, ver]);
      setActiveVerId(ver.id);
      void saveLocalAsset("base", { src, name: `AI 精修 · ${shortTag}`, direct: true });
      setTransforms({});
      setGenUrl(src);
      setGenDoneSec(elapsed);
      if (!customInstruction) setRefineNote("");
    } catch (err) {
      const aborted = (err as Error)?.name === "AbortError";
      const msg = (err as Error)?.message?.trim();
      setGenError(
        aborted
          ? "本次精修等待超过 120 秒，请点「再试一次」。"
          : msg && !/failed to fetch|networkerror/i.test(msg)
            ? msg
            : "暂时没连上站内生图引擎，请稍后再试。",
      );
    } finally {
      window.clearInterval(timer);
      window.clearTimeout(timeoutId);
      setGenBusy(false);
    }
  }

  async function downloadReference() {
    if (!entry) return;
    const res = await fetch(entry.covers[0]);
    const blob = await res.blob();
    const ext = (entry.covers[0].split(".").pop() ?? "jpg").split("?")[0];
    download(blob, `FOLIO-${entry.no}-风格参考图.${ext}`);
  }

  useEffect(() => {
    if (!s.preset.logo) return setLogoImg(null);
    let alive = true;
    loadImage(s.preset.logo).then((img) => alive && setLogoImg(img)).catch(() => alive && setLogoImg(null));
    return () => {
      alive = false;
    };
  }, [s.preset.logo]);

  /**
   * 0ms 首帧直出渲染策略：
   * 1. 立即用系统字体同步画出第一帧（彻底消灭 5 秒白屏）；
   * 2. 后台静默加载云端精排字体，就绪后自动高清重绘。
   */
  useEffect(() => {
    if (!hydrated || !canvasRef.current) return;
    const id = ++renderId.current;
    const paint = () => {
      if (!canvasRef.current) return;
      const layout = layoutWithCanvas(input);
      if (base?.direct) {
        renderDirectArtwork(canvasRef.current, base.img, spec.width, spec.height, transform);
      } else {
        renderCover(canvasRef.current, layout, assets);
      }
      const measuredLum = sampleTitleBgLuminance(layout, assets);
      setAudit(auditCover(input, layout, s.archetype, measuredLum));
      try {
        setCanvasPreviewSrc(canvasRef.current.toDataURL("image/webp", 0.92));
      } catch {
        setCanvasPreviewSrc(base?.img.src ?? null);
      }
      const sq = squareRef.current;
      if (spec.safe) {
        const sqCanvas = sq ?? document.createElement("canvas");
        sqCanvas.width = spec.safe.w;
        sqCanvas.height = spec.safe.h;
        sqCanvas.getContext("2d")!.drawImage(canvasRef.current, spec.safe.x, spec.safe.y, spec.safe.w, spec.safe.h, 0, 0, spec.safe.w, spec.safe.h);
        try {
          setSquarePreviewSrc(sqCanvas.toDataURL("image/webp", 0.92));
        } catch {
          setSquarePreviewSrc(null);
        }
      } else {
        setSquarePreviewSrc(null);
      }
      const feed = feedRef.current;
      if (feed) {
        const fw = 400;
        const fh = Math.round((fw * spec.height) / spec.width);
        feed.width = fw;
        feed.height = fh;
        feed.getContext("2d")!.drawImage(canvasRef.current, 0, 0, fw, fh);
      }
      // 第 3 步若当前平台有多个尺寸，实时并排渲染全尺寸缩略预览，方便导出前检查裁切。
      if (step === 3 && platform.scenes.length > 1) {
        for (const sid of platform.scenes) {
          const el = multiRefs.current[sid];
          if (!el) continue;
          if (base?.direct) {
            const sc = scenes[sid];
            renderDirectArtwork(el, base.img, sc.width, sc.height, transformFor(sid));
          } else {
            const mLayout = layoutWithCanvas({ ...input, scene: sid });
            renderCover(el, mLayout, { ...assets, transform: transformFor(sid) });
          }
        }
      }
    };

    paint();
    setFontsLoading(true);
    void ensureFonts(input.preset, Object.values(input.content)).then(() => {
      if (id !== renderId.current) return;
      paint();
      setFontsLoading(false);
    });
  }, [hydrated, input, assets, spec, s.archetype, step, platform.scenes, transformFor]);

  async function onBaseFile(file: File | undefined | null) {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const src = await readFile(file);
      const img = await loadImage(src);
      const name = file.name || "粘贴的图片";
      setBase({ img, tone: imageTone(img), name });
      void saveLocalAsset("base", { src, name });
      setTransforms({});
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  // 页面加载时静默恢复当前浏览器的本地暂存底图与角色参考图，防止误刷新丢失。
  useEffect(() => {
    let alive = true;
    void (async () => {
      const cachedBase = await loadLocalAsset("base");
      if (alive && cachedBase?.src) {
        try {
          const img = await loadImage(cachedBase.src);
          if (alive) setBase({ img, tone: imageTone(img), name: cachedBase.name, direct: cachedBase.direct });
        } catch {
          void saveLocalAsset("base", null);
        }
      }
      const cachedChar = await loadLocalAsset("charRef");
      if (alive && cachedChar?.src) {
        setCharRef(cachedChar);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
      if (file) {
        e.preventDefault();
        void onBaseFile(file);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  async function onLogoFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    s.setPreset({ logo: await shrinkLogo(await readFile(file)) });
  }

  async function onCharRefFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    const src = await readFile(file);
    const next = { src, name: file.name || "角色参考图" };
    setCharRef(next);
    void saveLocalAsset("charRef", next);
    s.setHasCharRef(true);
  }

  async function onPresetImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      s.replacePreset(presetFromJson(await file.text()));
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  /** 统一导出当前封面：AI 一步直出成品走满幅高清导出，本地照片合成走 Canvas 排字导出。 */
  async function exportCurrentCover() {
    if (base?.direct) {
      await exportDirectArtwork(base.img, spec.id, s.content.title || s.videoTitle, transform);
      return;
    }
    await exportCover(input, assets);
  }

  async function run(label: string, fn: () => Promise<void>) {
    setBusy(label);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message || "导出失败");
    } finally {
      setBusy(null);
    }
  }

  const pct = (v: number, total: number) => `${(v / total) * 100}%`;
  const titleCharLen = [...s.content.title.replace(/\s+/g, "")].length;
  const maxTitleChars = spec.id === "xhs" ? Math.max(activeArchetype.maxTitleChars, 12) : activeArchetype.maxTitleChars;

  return (
    <div className="studio">
      {/* 手机/桌面自适应防挤压顶栏 + 唯一一套 4 步向导进度条 */}
      <header className="studio-top">
        <div className="studio-top-left">
          <a className="studio-back" href="/" aria-label="返回首页">
            <ArrowLeft />
            <img src={brand.mark} alt="" width={24} height={24} />
            <span>FOLIO</span>
          </a>
          <strong className="studio-name">
            爆款封面 <small>{brand.version}</small>
          </strong>
        </div>

        <nav className="studio-wizard-steps" aria-label="3步制作流程">
          {WIZARD_STEPS.map((ws) => (
            <button
              key={ws.id}
              aria-current={step === ws.id ? "step" : undefined}
              className={step === ws.id ? "is-on" : step > ws.id ? "is-done" : ""}
              onClick={() => setStep(ws.id)}
            >
              {ws.label}
            </button>
          ))}
        </nav>
      </header>

      {/* 第 1 步与第 2 步均为居中沉浸布局（彻底告别灰扑扑的空白占位画布）；第 3 步展开「电影级成品剧场 + 右侧极简操作栏」 */}
      <div className={`studio-workspace${step < 3 ? " is-intake" : ""}${step === 2 ? " is-gallery" : ""}`}>
        <section className="studio-preview-col" aria-label="2K 成品封面剧场与真机信息流预览">
          <div className="studio-stage-bar">
            <div className="studio-stage-modes" role="tablist" aria-label="切换成品视图">
              <button
                type="button"
                role="tab"
                aria-selected={stageView === "full"}
                className={stageView === "full" ? "is-on" : ""}
                onClick={() => setStageView("full")}
              >
                <Sparkles />
                2K 成品大图
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={stageView === "mockup"}
                className={stageView === "mockup" ? "is-on" : ""}
                disabled={!base}
                onClick={() => setStageView("mockup")}
              >
                <Smartphone />
                {platform.name}真机效果
              </button>
            </div>

            <div className="studio-row">
              <div className="studio-size-pills" role="group" aria-label="快速切换当前平台尺寸">
                {platform.scenes.map((id) => {
                  const sc = scenes[id];
                  return (
                    <button key={sc.id} className={spec.id === sc.id ? "is-on" : ""} onClick={() => s.setScene(sc.id)}>
                      {sc.sizeLabel}
                    </button>
                  );
                })}
              </div>
              {stageView === "full" && (
                <label className="studio-toggle">
                  <input type="checkbox" checked={showSafe} onChange={(e) => setShowSafe(e.target.checked)} />
                  安全区
                </label>
              )}
              {base && (
                <button
                  type="button"
                  className="studio-btn studio-icon-btn"
                  title="全屏放大细看 2K 细节"
                  onClick={() => setLightboxOpen(true)}
                >
                  <Maximize2 />
                  放大
                </button>
              )}
            </div>
          </div>

          {/* 舞台主体：2K 成品大片 OR 真机信息流实测 */}
          {stageView === "mockup" && base ? (
            <div className="studio-mockup-stage">
              <FeedMockup
                imageSrc={canvasPreviewSrc || base.img.src}
                squareSrc={squarePreviewSrc}
                platformId={platform.id}
                platformName={platform.name}
                title={s.videoTitle}
                coverTitle={s.content.title}
                author={s.preset.author}
              />
            </div>
          ) : (
            <div
              className={`studio-canvas-wrap${base ? " is-ready" : ""}${genBusy ? " is-generating" : ""}`}
              style={{ aspectRatio: `${spec.width} / ${spec.height}`, maxWidth: spec.orientation === "portrait" ? 360 : 760 }}
              onClick={() => {
                if (base && !genBusy) setLightboxOpen(true);
              }}
            >
              <canvas ref={canvasRef} className="studio-canvas" aria-label="封面实时预览画布" />

              {/* 生成中：电影级流光扫描 + 4 阶段真实进度播报 */}
              {genBusy && (
                <div className="studio-gen-overlay" role="status" aria-live="polite">
                  <div className="studio-gen-scan" aria-hidden="true" />
                  <div className="studio-gen-spinner" />
                  <strong>正在创作你的 2K 爆款封面…</strong>
                  <div className="studio-gen-stages">
                    <span className={genSec >= 0 ? "is-active" : ""}>① 拆解标题隐喻</span>
                    <span className={genSec >= 4 ? "is-active" : ""}>② 构图与影棚布光</span>
                    <span className={genSec >= 12 ? "is-active" : ""}>③ 2K 精修与排字</span>
                    <span className={genSec >= 20 ? "is-active" : ""}>④ 极速回传成品</span>
                  </div>
                  <div className="studio-gen-bar is-stage">
                    <i style={{ width: `${Math.min(94, 10 + genSec * 3.5)}%` }} />
                  </div>
                  <small>已用 {genSec} 秒 · 通常 15–30 秒直出（内测免费 · 不保存服务器）</small>
                </div>
              )}

              {/* 尚未生图时的优雅空态引导 */}
              {!base && !genBusy && (
                <div className="studio-empty-stage">
                  <Wand2 />
                  <strong>准备就绪 · 一键直出「{activeArchetype.name}」大片</strong>
                  <span>点击下方按钮，约 20 秒免费生成 2K 完整设计感成品封面</span>
                  <button
                    type="button"
                    className="studio-btn studio-primary studio-btn-lg"
                    disabled={!effectiveSubject}
                    onClick={(e) => {
                      e.stopPropagation();
                      void runLocalGenerate();
                    }}
                  >
                    <Sparkles />
                    立即生成 2K 成品封面（内测免费）
                  </button>
                </div>
              )}

              {base && !genBusy && (
                <span className="studio-zoom-hint">点击放大细看 2K 细节</span>
              )}

              {fontsLoading && !genBusy && !base?.direct && <span className="studio-font-pill">精排字体加载中…</span>}
              {showSafe && base && spec.safe && (
                <div className="studio-safe" style={{ left: pct(spec.safe.x, spec.width), top: pct(spec.safe.y, spec.height), width: pct(spec.safe.w, spec.width), height: pct(spec.safe.h, spec.height) }}>
                  <span>1:1 方图安全区</span>
                </div>
              )}
              {showSafe && base && spec.obscured && (
                <div className="studio-obscured" style={{ left: pct(spec.obscured.x, spec.width), top: pct(spec.obscured.y, spec.height), width: pct(spec.obscured.w, spec.width), height: pct(spec.obscured.h, spec.height) }}>
                  <span>{spec.obscuredLabel ?? "界面遮挡"}</span>
                </div>
              )}
            </div>
          )}

          {/* 多版本抽卡胶片对比条（V1 / V2 / V3… + 一键再抽一版） */}
          {versions.length > 0 && (
            <div className="studio-filmstrip" aria-label="本次生成的封面版本对比">
              <div className="studio-filmstrip-head">
                <strong>版本对比（共 {versions.length} 版）</strong>
                <span>点缩略图秒切对比，挑最惊艳的一版下载</span>
              </div>
              <div className="studio-filmstrip-row">
                {versions.map((ver, idx) => (
                  <button
                    key={ver.id}
                    type="button"
                    className={`studio-ver-card${activeVerId === ver.id ? " is-on" : ""}`}
                    onClick={() => selectVersion(ver)}
                  >
                    <img src={ver.src} alt={`版本 ${idx + 1} ${ver.archName}`} />
                    <span>
                      V{idx + 1} · {ver.archName}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  className="studio-ver-add"
                  disabled={genBusy}
                  onClick={() => void runLocalGenerate()}
                >
                  <RefreshCw className={genBusy ? "is-spin" : ""} />
                  <strong>再抽一版</strong>
                  <small>免费对比</small>
                </button>
              </div>
            </div>
          )}

          {error && <p className="studio-note is-warn">{error}</p>}

          {/* 隐藏保留供 canvas 同步绘制 1:1 与 200px 预览的轻量节点（仅在有成品且非 mockup 时展示精简体检） */}
          <div style={{ display: base && stageView === "full" ? "grid" : "none", gap: 12 }}>
            {spec.safe && (
              <div className="studio-square">
                <canvas ref={squareRef} aria-label="1:1 转发方图预览" />
                <div>
                  <strong>公众号 1:1 转发方图预览</strong>
                  <p>已按中心安全区自动裁切，点右侧「立即下载」会同时保存 2.35:1 头条大图 + 1:1 方图。</p>
                </div>
              </div>
            )}

            <div className="studio-audit-card" aria-label="200px 手机端红绿灯体检">
              <div className="studio-feed-card">
                <div className="studio-feed-thumb">
                  <canvas ref={feedRef} aria-label="200px 手机缩略图" />
                  {spec.orientation !== "wide" && <span className="studio-feed-badge">12:34</span>}
                </div>
                <div className="studio-feed-meta">
                  <strong>{s.videoTitle.trim() || s.content.title.trim() || "成品封面"}</strong>
                  <span>{platform.name} · 200px 手机端真实大小</span>
                </div>
              </div>

              {audit && (
                <div className="studio-audit-list">
                  <div className="studio-audit-head">
                    <strong>200px 手机小图体检</strong>
                    <span className={`studio-score is-${audit.score >= 85 ? "pass" : audit.score >= 60 ? "warn" : "fail"}`}>{audit.score} 分</span>
                  </div>
                  {audit.items.map((it) => (
                    <div key={it.id} className={`studio-audit-row is-${it.status}`}>
                      {it.status === "pass" ? <CheckCircle2 /> : it.status === "warn" ? <AlertTriangle /> : <XCircle />}
                      <div>
                        <b>{it.label}</b>
                        <span>{it.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 右侧/居中向导区：第 1 步灵感台 · 第 2 步 2K 流派画廊 · 第 3 步剧场行动栏 */}
        <aside className="studio-wizard-col" aria-label="封面制作步骤">
          {step === 1 && (
            <div className="studio-step-card studio-intake-hero">
              <div className="studio-intake-head">
                <span className="studio-kicker-pill">30 秒直出 2K 杂志级封面 · 内测免费</span>
                <h2>{platform.id === "wechat" ? "写下文章标题，马上出大片" : "写下你的标题，马上出大片"}</h2>
                <p className="studio-note">选好发布平台、输入标题，下一步直接挑视觉流派并一键出图。</p>
              </div>

              <div className="studio-field">
                <span>发到哪</span>
                <div className="studio-platforms" role="group" aria-label="选择发布平台">
                  {platformList.map((p) => (
                    <button
                      key={p.id}
                      aria-pressed={platform.id === p.id}
                      className={platform.id === p.id ? "is-on" : ""}
                      onClick={() => {
                        if (platform.id !== p.id) {
                          const nextScene = p.scenes[0];
                          s.setScene(nextScene);
                          const firstNo = p.recommended.libraryNos.find((no) => !!entryByNo(no)) ?? null;
                          if (firstNo) s.setLibraryNo(firstNo);
                          // 切换平台时自动切入该平台的专属流派，绝不把旧平台流派串带过去
                          const nextPlans = suggestPlans({
                            title: s.videoTitle,
                            subject: s.subject,
                            domain: domainId,
                            scene: nextScene,
                            onCamera: s.onCamera,
                          });
                          const firstArch = nextPlans[0]?.archetype ?? archetypesForPlatform(p.id)[0]?.id;
                          if (firstArch) {
                            selectArchetype(firstArch);
                            if (firstArch === "wx-cinema" || firstArch === "xhs-ccd") {
                              s.setContent({ title: "" });
                            } else if (s.videoTitle.trim()) {
                              const nextText = suggestCoverTexts(s.videoTitle.trim(), firstArch, s.subject)[0];
                              if (nextText) s.setContent({ title: nextText });
                            }
                          }
                        }
                      }}
                    >
                      <strong>{p.short}</strong>
                      <small>{p.scenes.map((id) => scenes[id].sizeLabel).join(" / ")}</small>
                    </button>
                  ))}
                </div>
              </div>

              <label className="studio-field studio-title-hero">
                <span className="studio-field-head">
                  <span>{platform.id === "wechat" ? "文章标题" : "视频 / 笔记标题"}</span>
                  <em>必填</em>
                </span>
                <input
                  value={s.videoTitle}
                  maxLength={60}
                  placeholder={platform.id === "wechat" ? "例如：为什么 AI 越强，人类大脑这 25 瓦算力越值钱？" : "例如：普通人用 AI 的 24 个月窗口期，错过就晚了"}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    s.setVideoTitle(nextTitle);
                    if (s.subject && guidedExamples.some((ex) => ex.subject === s.subject.trim())) {
                      s.setSubject("");
                    }
                    const trimmed = nextTitle.trim();
                    if (!trimmed) {
                      s.setContent({ title: "" });
                      return;
                    }
                    const suggested = suggestCoverTexts(trimmed, s.archetype, "")[0];
                    const maxChars = archetypeById(s.archetype).maxTitleChars;
                    const fallback = /\s/.test(trimmed)
                      ? trimmed.split(/\s+/).slice(0, 3).join(" ")
                      : [...trimmed].slice(0, maxChars).join("");
                    s.setContent({ title: suggested || fallback });
                  }}
                />
              </label>

              {/* AI 实时感知胶囊：填完标题瞬间给出智能识别与推荐短句 */}
              {s.videoTitle.trim() ? (
                <div className="studio-smart-bar" role="status">
                  <Sparkles />
                  <span>
                    已自动识别为 <b>{domainMeta.label}</b> · 建议封面大字：<b>「{s.content.title.trim() || "将自动提炼"}」</b>
                  </span>
                </div>
              ) : (
                <div className="studio-try-row">
                  <span>没想好标题？点一下试玩：</span>
                  {guidedExamples.slice(0, 3).map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      className="studio-try-chip"
                      onClick={() => {
                        s.setScene(ex.scene);
                        s.setVideoTitle(ex.title);
                        s.setSubject(ex.subject);
                        selectArchetype(ex.archetype);
                        s.setContent({ title: ex.coverTitle });
                      }}
                    >
                      {ex.title.slice(0, 14)}…
                    </button>
                  ))}
                </div>
              )}

              <details className="studio-fold">
                <summary>细调领域 / 是否露脸 / 补充画面描述（可选，不填也能直接出大片）</summary>
                <div className="studio-fold-body">
                  <div className="studio-field">
                    <span className="studio-field-head">
                      <span>内容领域</span>
                      {!s.domain && guessedDomain && <em className="is-ok">已按标题自动识别</em>}
                    </span>
                    <div className="studio-chips studio-domain-chips" role="radiogroup" aria-label="选择领域">
                      {domains.map((d) => (
                        <button key={d.id} role="radio" aria-checked={domainId === d.id} className={domainId === d.id ? "is-on" : ""} onClick={() => s.setDomain(d.id)}>
                          {d.label}
                          {!d.hasData && <small>通用</small>}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-field">
                    <span>封面需要真人出镜吗？</span>
                    <div className="studio-seg studio-seg-2" role="radiogroup" aria-label="是否露脸">
                      <button
                        role="radio"
                        aria-checked={s.onCamera === true}
                        className={s.onCamera === true ? "is-on" : ""}
                        onClick={() => {
                          s.setOnCamera(true);
                          if (s.archetype === "closeup") s.setHasCharRef(true);
                        }}
                      >
                        <strong>会露脸</strong>
                        <small>推荐人物情绪 / 互动构图</small>
                      </button>
                      <button role="radio" aria-checked={s.onCamera === false} className={s.onCamera === false ? "is-on" : ""} onClick={() => s.setOnCamera(false)}>
                        <strong>不露脸</strong>
                        <small>用概念大片 / 插画 / 场景</small>
                      </button>
                    </div>
                  </div>

                  <label className="studio-field">
                    一句话补充你想要的画面（选填）
                    <textarea
                      rows={2}
                      value={s.subject}
                      placeholder="不填就由 AI 根据标题自动设计高级隐喻画面。例如：玻璃容器里发光的生物神经网络机架"
                      maxLength={240}
                      onChange={(e) => s.setSubject(e.target.value)}
                    />
                  </label>

                  <div className="studio-row">
                    <label className="studio-field">
                      栏目 / 标签
                      <input value={s.content.tag} maxLength={16} onChange={(e) => s.setContent({ tag: e.target.value })} />
                    </label>
                    <label className="studio-field studio-narrow">
                      期数
                      <input value={s.content.issue} maxLength={6} onChange={(e) => s.setContent({ issue: e.target.value })} />
                    </label>
                  </div>
                </div>
              </details>
            </div>
          )}

          {step === 2 && (
            <div className="studio-step-card studio-gallery-card">
              <div className="studio-gallery-head">
                <div className="studio-gallery-top">
                  <div>
                    <span className="studio-kicker-pill">
                      为「{platform.name} {spec.sizeLabel} · {domainMeta.label}」专属严选
                    </span>
                    <h2>第 2 步 · 挑一套适合「{platform.name}」的视觉流派</h2>
                  </div>
                  {platform.scenes.length > 1 && (
                    <div className="studio-size-pills" role="group" aria-label="切换当前平台画幅尺寸">
                      <strong>切换画幅</strong>
                      {platform.scenes.map((id) => {
                        const sc = scenes[id];
                        return (
                          <button key={sc.id} type="button" className={spec.id === sc.id ? "is-on" : ""} onClick={() => s.setScene(sc.id)}>
                            {sc.sizeLabel}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                <p className="studio-note">
                  不同平台的流量打法与画幅比例不同，以下已按「{platform.name} {spec.sizeLabel}（{spec.width}×{spec.height}）」专属排序。
                </p>
              </div>

              {!s.videoTitle.trim() ? (
                <div className="studio-empty-prompt">
                  <p className="studio-note">
                    <strong>还没有填标题。</strong>填了标题，才能帮你提炼封面字、匹配爆款视觉流派。
                  </p>
                  <button className="studio-btn studio-primary" onClick={() => setStep(1)}>
                    <ArrowLeft />
                    去第 1 步填标题
                  </button>
                </div>
              ) : (
                <>
                  <div className={`studio-gallery-grid is-orient-${spec.orientation}`}>
                    {plans.map((p, i) => {
                      const active = s.archetype === p.archetype;
                      return (
                        <article key={p.archetype} className={`studio-gal-item${active ? " is-on" : ""}`}>
                          <button
                            type="button"
                            className="studio-gal-visual"
                            style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
                            onClick={() => selectArchetype(p.archetype)}
                            aria-pressed={active}
                          >
                            <img src={archetypePreviewSrc(p.archetype, platform.id)} alt={p.name} loading="lazy" />
                            <span className="studio-gal-badge">
                              {i === 0 ? `${platform.short}首选` : `推荐 ${i + 1}`} · {spec.sizeLabel}
                            </span>
                            {active && (
                              <span className="studio-gal-picked">
                                <Check /> 已选中
                              </span>
                            )}
                          </button>
                          <div className="studio-gal-body">
                            <button type="button" className="studio-gal-title" onClick={() => selectArchetype(p.archetype)}>
                              <strong>{p.name}</strong>
                              <small>{p.reason}</small>
                            </button>
                            {p.coverTexts.length > 0 && (
                              <div className="studio-plan-texts" role="group" aria-label={`流派 ${i + 1} 推荐封面字`}>
                                {p.coverTexts.map((t) => (
                                  <button
                                    key={t}
                                    type="button"
                                    className={active && s.content.title === t ? "is-on" : ""}
                                    onClick={() => pickPlanText(p.archetype, t)}
                                  >
                                    {t}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* 更多流派直接摊开成高清视觉画廊（严格只显示当前平台的专属流派库！） */}
                  {(() => {
                    const allList = archetypesForPlatform(platform.id);
                    const recommendedIds = new Set(plans.map((p) => p.archetype));
                    const moreList = allList.filter((a) => !recommendedIds.has(a.id));
                    if (!moreList.length) return null;
                    return (
                      <div className="studio-more-sec">
                        <div className="studio-more-head">
                          <strong>更多「{platform.name}」专属爆款流派（共 {moreList.length} 套，点卡片直接切换）</strong>
                          <span>全部基于「{platform.name}」真实高播/高赞封面基因定制</span>
                        </div>
                        <div className="studio-more-grid" role="radiogroup" aria-label={`更多 ${platform.name} 爆款流派`}>
                          {moreList.map((a) => {
                            const active = s.archetype === a.id;
                            return (
                              <button
                                key={a.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                className={`studio-more-card${active ? " is-on" : ""}`}
                                onClick={() => {
                                  selectArchetype(a.id);
                                  if (a.id === "wx-cinema" || a.id === "xhs-ccd") {
                                    s.setContent({ title: "" });
                                  } else if (s.videoTitle.trim()) {
                                    const nextText = suggestCoverTexts(s.videoTitle.trim(), a.id, s.subject)[0];
                                    if (nextText !== undefined) s.setContent({ title: nextText });
                                  }
                                }}
                              >
                                <div className="studio-more-media" style={{ aspectRatio: `${spec.width} / ${spec.height}` }}>
                                  <img
                              src={archetypePreviewSrc(a.id, platform.id)}
                              alt={a.name}
                              loading="lazy"
                              style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
                            />
                                  <span className="studio-more-tag">{a.outlier} · {spec.sizeLabel}</span>
                                  {active && (
                                    <span className="studio-gal-picked">
                                      <Check /> 已选中
                                    </span>
                                  )}
                                </div>
                                <div className="studio-more-body">
                                  <strong>{a.name}</strong>
                                  <small>{a.bestFor}</small>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  <div className="studio-gal-confirm">
                    <label className="studio-field">
                      <span className="studio-field-head">
                        <span>封面大字（直接印在 2K 封面上的主视觉字，留空即 0 字纯大片）</span>
                        <em className={titleCharLen > maxTitleChars ? "is-over" : ""}>
                          {titleCharLen} / 建议 ≤{maxTitleChars} 字
                        </em>
                      </span>
                      <textarea rows={2} value={s.content.title} maxLength={40} placeholder="支持任意中文大字或中英混排（如：24个月 / 算力革命），留空即 0 字纯大片" onChange={(e) => s.setContent({ title: e.target.value })} />
                    </label>
                  </div>

                  {/* 出图前确认面板：清晰核对平台尺寸 + 已选流派 + 封面大字，一键确认起飞 */}
                  <div className="studio-confirm-bar" role="region" aria-label="确认封面方案并开始生成">
                    <div className="studio-confirm-summary">
                      <img src={archetypePreviewSrc(s.archetype, platform.id)} alt={activeArchetype.name} className="studio-confirm-thumb" />
                      <div className="studio-confirm-meta">
                        <span className="studio-confirm-kicker">
                          <CheckCircle2 /> 已选定出图方案 · 确认无误后点右侧生成
                        </span>
                        <div className="studio-confirm-tags">
                          <b>{platform.name} · {spec.safe ? "2.35:1 + 1:1方图" : spec.sizeLabel}</b>
                          <em>流派：{activeArchetype.name}</em>
                          <span>大字：{s.content.title.trim() ? `「${s.content.title.trim()}」` : "0 字纯画面大片"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="studio-confirm-actions">
                      <button
                        type="button"
                        className="studio-btn studio-primary studio-btn-lg"
                        disabled={!effectiveSubject || genBusy}
                        onClick={launchDirectGenerate}
                      >
                        <Check />
                        确认方案，立即生成 2K 封面（免费）
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="studio-step-card">
              <h2>
                {platform.scenes.length > 1
                  ? `成品交付（${platform.scenes.length} 种尺寸）`
                  : spec.safe
                    ? "成品交付（2.35:1 + 1:1 方图）"
                    : `成品交付（${spec.sizeLabel}）`}
              </h2>
              <div className="studio-draft-banner" role="status">
                <strong>内测免费</strong>
                <span>本站不保存任何图片，挑中满意版本请立即下载。</span>
              </div>

              {!effectiveSubject ? (
                <div className="studio-empty-prompt">
                  <p className="studio-note">
                    <strong>还没有填标题。</strong>请先回第 1 步填写标题，再一键生成大片封面。
                  </p>
                  <button className="studio-btn studio-primary" onClick={() => setStep(1)}>
                    <ArrowLeft />
                    去第 1 步填标题
                  </button>
                </div>
              ) : (
                <>
                  {/* 成品下载主卡（出图后置顶高亮，一眼直达下载） */}
                  {base && !genBusy && (
                    <div className="studio-export-box is-hero">
                      <div className="studio-export-ok">
                        <CheckCircle2 />
                        <span>
                          2K 成品已就绪{genDoneSec ? `（用时 ${genDoneSec} 秒）` : ""} · 可切左侧「{platform.name}真机效果」实测
                        </span>
                      </div>
                      <button className="studio-btn studio-primary studio-btn-lg" disabled={!!busy} onClick={() => void run("export", exportCurrentCover)}>
                        <Download />
                        {busy === "export" ? "正在导出…" : spec.safe ? "立即下载：头条大图 + 1:1 方图" : `立即下载 ${spec.sizeLabel} 2K 成品 PNG`}
                      </button>
                      {platform.scenes.length > 1 && (
                        <button className="studio-btn" disabled={!!busy} onClick={() => void run("bundle", () => exportPlatformBundle(input, assets, transformFor))}>
                          <Layers />
                          {busy === "bundle" ? "正在重排打包…" : `一键下载 ${platform.name} 全部 ${platform.scenes.length} 种尺寸 ZIP`}
                        </button>
                      )}
                    </div>
                  )}

                  {/* 不满意？一句话基于当前图局部微调（保留原画面，精准改字体/字色/位置/光影，自动生成 V2 对比） */}
                  {base && (
                    <div className="studio-choice-card studio-refine-card">
                      <div className="studio-choice-head">
                        <strong>
                          <Wand2 /> 不满意？基于当前图局部微调
                        </strong>
                        <span className="studio-choice-badge">保留原画面</span>
                      </div>
                      <p className="studio-note">
                        不用推翻重来：直接告诉 AI 怎么改字体、颜色、位置或细节，精修后会作为新版本放进左侧胶片条对比。
                      </p>
                      <div className="studio-refine-presets">
                        {REFINE_PRESETS.map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            disabled={genBusy}
                            onClick={() => void runRefineCurrent(p.instruction, p.label)}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                      <div className="studio-refine-row">
                        <input
                          value={refineNote}
                          maxLength={120}
                          disabled={genBusy}
                          placeholder="例如：把“普通人的”改成深黑色、文字稍微往左挪一点避开安全区虚线"
                          onChange={(e) => setRefineNote(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && refineNote.trim() && !genBusy) {
                              e.preventDefault();
                              void runRefineCurrent();
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="studio-btn studio-primary"
                          disabled={genBusy || !refineNote.trim()}
                          onClick={() => void runRefineCurrent()}
                        >
                          <Sparkles />
                          {genBusy ? `精修中 ${genSec}s` : "应用修改"}
                        </button>
                      </div>

                      {/* 0 秒无损构图位置微调（不重画，实时救回 1:1 裁切擦边） */}
                      <div className="studio-mini-nudge">
                        <div className="studio-mini-nudge-head">
                          <span>0 秒微调构图位置（实时对齐安全区，无需重新生图）</span>
                          {(transform.scale !== 1 || transform.offsetX !== 0 || transform.offsetY !== 0) && (
                            <button type="button" onClick={() => setTransform(DEFAULT_TRANSFORM)}>
                              还原
                            </button>
                          )}
                        </div>
                        <div className="studio-mini-sliders">
                          <label>
                            缩放
                            <input type="range" min={1} max={1.8} step={0.01} value={transform.scale} onChange={(e) => setTransform({ ...transform, scale: +e.target.value })} />
                          </label>
                          <label>
                            左右
                            <input type="range" min={-1} max={1} step={0.01} value={transform.offsetX} onChange={(e) => setTransform({ ...transform, offsetX: +e.target.value })} />
                          </label>
                          <label>
                            上下
                            <input type="range" min={-1} max={1} step={0.01} value={transform.offsetY} onChange={(e) => setTransform({ ...transform, offsetY: +e.target.value })} />
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 方式一：一键生成 / 再抽一版 / 原地换流派抽卡 */}
                  <div className="studio-choice-card">
                    <div className="studio-choice-head">
                      <strong>方式一 · 一键直出 2K 大片</strong>
                      <span className="studio-choice-badge">内测免费</span>
                    </div>
                    <label className="studio-field">
                      <span className="studio-field-head">
                        <span>封面大字（支持中文 / 英文自由改，留空即 0 字纯大片）</span>
                        <em>{titleCharLen} 字</em>
                      </span>
                      <input
                        value={s.content.title}
                        maxLength={40}
                        placeholder="输入想印在封面上的中文或英文大字"
                        onChange={(e) => s.setContent({ title: e.target.value })}
                      />
                    </label>
                    <div className="studio-row">
                      <button
                        className="studio-btn studio-primary"
                        disabled={genBusy}
                        onClick={() => void runLocalGenerate()}
                      >
                        {genBusy ? <RefreshCw className="is-spin" /> : <Sparkles />}
                        {genBusy
                          ? `正在用「${activeArchetype.name}」创作…（${genSec}s）`
                          : base
                            ? `确认用「${activeArchetype.name}」生成一版（免费）`
                            : `确认用「${activeArchetype.name}」一键生成（免费）`}
                      </button>
                      <label className="studio-btn studio-file">
                        <ImagePlus />
                        上传照片合成
                        <input type="file" accept="image/*" onChange={(e) => void onBaseFile(e.target.files?.[0])} />
                      </label>
                    </div>

                    {/* 切换当前平台专属爆款流派：点击仅选中预览，绝不误触生图，确认后点上方按钮再出图 */}
                    <div className="studio-quick-switch">
                      <div className="studio-quick-head">
                        <span>
                          切换「{platform.name}」专属流派（共 {archetypesForPlatform(platform.id).length} 套）
                        </span>
                        <small>点卡片先选中，确认后点上方按钮再生成</small>
                      </div>
                      <div className="studio-quick-grid">
                        {archetypesForPlatform(platform.id).map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            disabled={genBusy}
                            className={`studio-quick-card${s.archetype === a.id ? " is-on" : ""}`}
                            title={a.bestFor}
                            onClick={() => selectArchetype(a.id)}
                          >
                            <img
                              src={archetypePreviewSrc(a.id, platform.id)}
                              alt={a.name}
                              loading="lazy"
                              style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
                            />
                            <span>{a.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {genError && (
                      <div className="studio-err-box" role="alert">
                        <p>{genError}</p>
                        <div className="studio-row">
                          <button type="button" className="studio-btn" onClick={() => setStep(1)}>
                            去微调标题
                          </button>
                          <button type="button" className="studio-btn studio-primary" disabled={genBusy} onClick={() => void runLocalGenerate()}>
                            再试一次
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 方式二：复制提示词自己去出成品封面 */}
                  <div className="studio-choice-card">
                    <div className="studio-choice-head">
                      <strong>方式二 · 复制提示词自己出图</strong>
                      <span className="studio-choice-badge is-sub">一步直出成品</span>
                    </div>
                    <div className="studio-prompt">
                      <pre tabIndex={0}>{copyableCoverPrompt}</pre>
                      <div className="studio-prompt-foot">
                        <small>包含完整构图、画风与大字，复制到任意 AI 工具一次出成品</small>
                        <div className="studio-row">
                          {useLibrary && (
                            <button className="studio-btn" onClick={() => void downloadReference()}>
                              <ImageDown />
                              参考图
                            </button>
                          )}
                          <button className="studio-btn studio-primary" onClick={() => void promptCopy.copy(copyableCoverPrompt)}>
                            {promptCopy.copied ? <Check /> : <Copy />}
                            {promptCopy.copied ? "已复制" : "复制提示词"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* 折叠 1：画风切换 + 角色参考图 / Logo（按需展开，不干扰极简主流程） */}
              <details className="studio-fold">
                <summary>换画风 / 上传角色参考图与品牌 Logo（可选）</summary>
                <div className="studio-fold-body">
                  <div className="studio-seg" role="tablist" aria-label="画风来源">
                    <button role="tab" aria-selected={s.styleSource === "archetype"} className={s.styleSource === "archetype" ? "is-on" : ""} onClick={() => s.setStyleSource("archetype")}>
                      <strong>按所选流派（推荐）</strong>
                      <small>保留「{activeArchetype.name}」原味</small>
                    </button>
                    <button role="tab" aria-selected={s.styleSource === "library"} className={s.styleSource === "library" ? "is-on" : ""} onClick={() => s.setStyleSource("library")}>
                      <strong>叠加精选画风</strong>
                      <small>水墨 / 插画 / 海报皮肤</small>
                    </button>
                    <button role="tab" aria-selected={s.styleSource === "generic"} className={s.styleSource === "generic" ? "is-on" : ""} onClick={() => s.setStyleSource("generic")}>
                      <strong>通用 6 种</strong>
                      <small>极简 / 复古 / 写实…</small>
                    </button>
                  </div>

                  {s.styleSource === "library" ? (
                    !showMoreStyles ? (
                      <>
                        <div className="studio-curated-grid" role="listbox" aria-label="6 个精选画风">
                          {curatedPicks.map((p) => (
                            <button
                              key={p.no}
                              role="option"
                              aria-selected={p.no === entry?.no}
                              className={p.no === entry?.no ? "is-on" : ""}
                              title={`#${p.no} ${p.style} · ${p.title}`}
                              onClick={() => s.setLibraryNo(p.no)}
                            >
                              <img src={p.covers[0]} alt={p.title} loading="lazy" decoding="async" />
                              <span>
                                #{p.no} · {shortStyleLabel(p.style, p.title)}
                              </span>
                            </button>
                          ))}
                        </div>
                        <button className="studio-btn" onClick={() => setShowMoreStyles(true)}>
                          展开搜索全部 {libraryImages.length} 条画风
                        </button>
                      </>
                    ) : (
                      <>
                        <LibraryPicker template={s.template} platform={platform.id} selectedNo={entry?.no ?? null} onSelect={(no) => s.setLibraryNo(no)} />
                        <button className="studio-btn" onClick={() => setShowMoreStyles(false)}>
                          收起为 6 个精选
                        </button>
                      </>
                    )
                  ) : s.styleSource === "generic" ? (
                    <div className="studio-chips" role="radiogroup" aria-label="通用画风">
                      {styleOptions.map((o) => (
                        <button key={o.id} role="radio" aria-checked={s.style === o.id} className={s.style === o.id ? "is-on" : ""} onClick={() => s.setStyle(o.id)}>
                          {o.name}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  <div className="studio-asset-grid">
                    <div className={`studio-asset-slot ${base ? "is-filled" : ""}`}>
                      <label
                        className="studio-asset-pick"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          void onBaseFile(e.dataTransfer.files?.[0]);
                        }}
                      >
                        <input type="file" accept="image/*" onChange={(e) => void onBaseFile(e.target.files?.[0])} />
                        {base ? (
                          <img src={base.img.src} alt="封面底图" />
                        ) : (
                          <div className="studio-asset-empty">
                            <ImagePlus />
                            <span>点选 / 拖入 / Ctrl+V</span>
                          </div>
                        )}
                      </label>
                      <div className="studio-asset-foot">
                        <strong>封面底图</strong>
                        {base ? (
                          <button
                            type="button"
                            className="studio-asset-clear"
                            onClick={() => {
                              setBase(null);
                              void saveLocalAsset("base", null);
                            }}
                          >
                            移除
                          </button>
                        ) : (
                          <small>拖入合成成品</small>
                        )}
                      </div>
                    </div>

                    <div className={`studio-asset-slot ${charRef ? "is-filled" : ""}`}>
                      <label
                        className="studio-asset-pick"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          void onCharRefFile(e.dataTransfer.files?.[0]);
                        }}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            void onCharRefFile(e.target.files?.[0]);
                            e.target.value = "";
                          }}
                        />
                        {charRef ? (
                          <img src={charRef.src} alt="角色参考图" />
                        ) : (
                          <div className="studio-asset-empty">
                            <Upload />
                            <span>上传角色图 / 自拍</span>
                          </div>
                        )}
                      </label>
                      <div className="studio-asset-foot">
                        <strong>角色参考图</strong>
                        {charRef ? (
                          <button
                            type="button"
                            className="studio-asset-clear"
                            onClick={() => {
                              setCharRef(null);
                              void saveLocalAsset("charRef", null);
                              s.setHasCharRef(false);
                            }}
                          >
                            移除
                          </button>
                        ) : (
                          <small>出图时锁定脸</small>
                        )}
                      </div>
                    </div>

                    <div className={`studio-asset-slot ${s.preset.logo ? "is-filled" : ""}`}>
                      <label className="studio-asset-pick">
                        <input type="file" accept="image/*" onChange={(e) => void onLogoFile(e)} />
                        {s.preset.logo ? (
                          <img src={s.preset.logo} alt="品牌 Logo" className="is-contain" />
                        ) : (
                          <div className="studio-asset-empty">
                            <Upload />
                            <span>上传 Logo / 头像</span>
                          </div>
                        )}
                      </label>
                      <div className="studio-asset-foot">
                        <strong>品牌 Logo</strong>
                        {s.preset.logo ? (
                          <button type="button" className="studio-asset-clear" onClick={() => s.setPreset({ logo: undefined })}>
                            移除
                          </button>
                        ) : (
                          <small>自动印到画布</small>
                        )}
                      </div>
                    </div>
                  </div>

                  <label className="studio-toggle">
                    <input type="checkbox" checked={s.hasCharRef} onChange={(e) => s.setHasCharRef(e.target.checked)} />
                    人物一致性锁定（保持角色照五官与神态）
                  </label>
                  {s.hasCharRef && (
                    <input
                      className="studio-inline-input"
                      value={s.characterNote}
                      placeholder="可选：补充角色穿着或神态（如：戴黑框眼镜，穿深色夹克）"
                      maxLength={100}
                      onChange={(e) => s.setCharacterNote(e.target.value)}
                    />
                  )}
                </div>
              </details>

              {/* 折叠 2：画面微调 / 多尺寸预览 / 配色与批量导出 */}
              <details className="studio-fold">
                <summary>微调画面位置 / 配色字体 / 批量导出（可选）</summary>
                <div className="studio-fold-body">
                  {base && (
                    <div className="studio-sliders">
                      {platform.scenes.length > 1 && (
                        <p className="studio-note">
                          正在调整 <strong>{spec.sizeLabel}</strong>，只影响这一个尺寸；其他尺寸可在下方点选切换。
                        </p>
                      )}
                      <label>
                        放大 <input type="range" min={1} max={2.5} step={0.01} value={transform.scale} onChange={(e) => setTransform({ ...transform, scale: +e.target.value })} />
                      </label>
                      <label>
                        左右 <input type="range" min={-1} max={1} step={0.01} value={transform.offsetX} onChange={(e) => setTransform({ ...transform, offsetX: +e.target.value })} />
                      </label>
                      <label>
                        上下 <input type="range" min={-1} max={1} step={0.01} value={transform.offsetY} onChange={(e) => setTransform({ ...transform, offsetY: +e.target.value })} />
                      </label>
                      <div className="studio-row">
                        {platform.scenes.length > 1 && (
                          <button className="studio-btn" onClick={applyTransformToAll} title="把当前尺寸的缩放和位置套到本平台全部尺寸">
                            <Layers />
                            套用到全部尺寸
                          </button>
                        )}
                        <button className="studio-btn" onClick={() => s.setPreset({ accent: dominantColor(base.img) })}>
                          <Pipette />
                          提取底图主色
                        </button>
                        <button
                          className="studio-btn"
                          onClick={() => {
                            setBase(null);
                            void saveLocalAsset("base", null);
                          }}
                        >
                          <Trash2 />
                          移除底图
                        </button>
                      </div>
                    </div>
                  )}

                  {platform.scenes.length > 1 && (
                    <div className="studio-multi-preview" aria-label="全尺寸导出前并排预览">
                      <p className="studio-note">
                        <strong>导出前全尺寸预览：</strong>点击任意尺寸可切到左侧单独调整位置与缩放。
                      </p>
                      <div className="studio-multi-grid">
                        {platform.scenes.map((sid) => {
                          const sc = scenes[sid];
                          return (
                            <button
                              key={sid}
                              type="button"
                              className={`studio-multi-item${spec.id === sid ? " is-on" : ""}`}
                              onClick={() => s.setScene(sid)}
                            >
                              <div className="studio-multi-thumb" style={{ aspectRatio: `${sc.width} / ${sc.height}` }}>
                                <canvas
                                  ref={(el) => {
                                    multiRefs.current[sid] = el;
                                  }}
                                  aria-label={`${sc.name} 预览`}
                                />
                              </div>
                              <span>
                                {sc.sizeLabel} · {sc.width}×{sc.height}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="studio-chips">
                    {templateList.map((t) => (
                      <button
                        key={t.id}
                        className={s.template === t.id ? "is-on" : ""}
                        onClick={() => {
                          s.setTemplate(t.id);
                          s.setPreset({ titleFont: t.titleFont });
                        }}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                  <div className="studio-swatches">
                    {palettes.map((p) => (
                      <button key={p.id} title={p.name} onClick={() => s.setPreset(p.colors)}>
                        <i style={{ background: p.colors.paper }} />
                        <i style={{ background: p.colors.ink }} />
                        <i style={{ background: p.colors.accent }} />
                        <span>{p.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="studio-row">
                    <label className="studio-field">
                      标题字体
                      <select value={s.preset.titleFont} onChange={(e) => s.setPreset({ titleFont: e.target.value as typeof s.preset.titleFont })}>
                        {fontList.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="studio-field">
                      署名
                      <input value={s.preset.author} placeholder="如：AI博物志" maxLength={24} onChange={(e) => s.setPreset({ author: e.target.value })} />
                    </label>
                  </div>
                  <div className="studio-row">
                    <label className="studio-btn studio-file">
                      <Upload />
                      {s.preset.logo ? "换 Logo" : "传 Logo"}
                      <input type="file" accept="image/*" onChange={(e) => void onLogoFile(e)} />
                    </label>
                    <button className="studio-btn" onClick={() => download(new Blob([presetToJson(s.preset)], { type: "application/json" }), "FOLIO-我的号.json")}>
                      导出预设
                    </button>
                    <label className="studio-btn studio-file">
                      导入预设
                      <input type="file" accept="application/json,.json" onChange={(e) => void onPresetImport(e)} />
                    </label>
                  </div>
                  <label className="studio-toggle">
                    <input type="checkbox" checked={s.preset.aiLabel} onChange={(e) => s.setPreset({ aiLabel: e.target.checked })} />
                    加“AI 生成”角标
                  </label>
                  <label className="studio-field">
                    批量系列出图（一行一个标题，打包 ZIP）
                    <textarea rows={3} value={batch} placeholder={"第一期标题\n第二期标题"} onChange={(e) => setBatch(e.target.value)} />
                  </label>
                  <button
                    className="studio-btn"
                    disabled={!batchTitles.length || !!busy}
                    onClick={() => void run("batch", () => exportBatch(input, assets, batchTitles, (n) => setBusy(`batch ${n}/${batchTitles.length}`)))}
                  >
                    <Layers />
                    {busy?.startsWith("batch") ? `导出中 ${busy.slice(6)}` : `批量导出 ${batchTitles.length || ""} 张 ZIP`}
                  </button>
                </div>
              </details>
            </div>
          )}

          {/* 底部向导翻页条（第 2 步主按钮一步直飞生成 2K 大片，少一次多余点击！） */}
          <div className="studio-wizard-foot">
            <button className="studio-btn" disabled={step === 1} onClick={() => setStep((step - 1) as StepId)}>
              <ArrowLeft />
              上一步
            </button>
            <span className="studio-step-indicator">{step} / 3</span>
            {step === 1 ? (
              <button
                className="studio-btn studio-primary studio-btn-lg"
                disabled={!s.videoTitle.trim()}
                onClick={() => {
                  if (s.videoTitle.trim()) {
                    const topPlan = plans[0];
                    if (topPlan) {
                      selectArchetype(topPlan.archetype);
                      if (topPlan.coverTexts[0]) s.setContent({ title: topPlan.coverTexts[0] });
                    }
                    if (!s.content.tag.trim() || domains.some((d) => d.label === s.content.tag.trim())) {
                      s.setContent({ tag: domainMeta.label });
                    }
                  }
                  setStep(2);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Sparkles />
                挑选「{platform.name}」视觉流派
                <ArrowRight />
              </button>
            ) : step === 2 ? (
              <button
                type="button"
                className="studio-btn"
                onClick={() => {
                  setStep(3);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Copy />
                仅复制提示词（去外部工具出图）
              </button>
            ) : (
              <button className="studio-btn studio-primary" disabled={!!busy || !base} onClick={() => void run("export", exportCurrentCover)}>
                <Download />
                {base ? "立即下载封面" : "请先生成封面"}
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* 全屏 2K 灯箱赏鉴 */}
      {lightboxOpen && base && (
        <div className="studio-lightbox" role="dialog" aria-modal="true" aria-label="2K 成品封面全屏预览" onClick={() => setLightboxOpen(false)}>
          <div className="studio-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="studio-lightbox-bar">
              <strong>
                {platform.name} · {spec.sizeLabel}（{spec.width}×{spec.height}）· {activeArchetype.name}
              </strong>
              <div className="studio-row">
                <button
                  type="button"
                  className="studio-btn studio-primary"
                  disabled={!!busy}
                  onClick={() => void run("export", exportCurrentCover)}
                >
                  <Download />
                  {spec.safe ? "下载头条 + 1:1 方图" : "立即下载 PNG"}
                </button>
                <button type="button" className="studio-btn" onClick={() => setLightboxOpen(false)}>
                  <X />
                  关闭
                </button>
              </div>
            </div>
            <img src={canvasPreviewSrc || base.img.src} alt="2K 成品封面全屏大图" />
          </div>
        </div>
      )}
    </div>
  );
}
