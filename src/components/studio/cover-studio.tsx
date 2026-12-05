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
  Pipette,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { useStudio, presetFromJson, presetToJson } from "@/lib/studio/store";
import { loadLocalAsset, saveLocalAsset } from "@/lib/studio/local-cache";
import { defaultContent, templateList, palettes } from "@/lib/studio/defaults";
import { fontList } from "@/lib/studio/fonts";
import { platformList, platformOf, scenes } from "@/lib/studio/sizes";
import { archetypeById, viralArchetypes, type ArchetypeId } from "@/lib/studio/archetypes";
import { auditCover, type CoverAudit } from "@/lib/studio/audit";
import { guidedExamples } from "@/lib/studio/cases";
import { buildBasePrompt, buildDirectCoverPrompt, styleOptions } from "@/lib/studio/prompt";
import { buildLibraryPrompt } from "@/lib/studio/library";
import { domainById, domains, guessDomain, suggestCoverTexts, suggestPlans, type DomainId } from "@/lib/studio/suggest";
import { dominantColor, imageTone, renderCover, type BaseTransform } from "@/lib/studio/render";
import { download, ensureFonts, exportBatch, exportCover, exportPlatformBundle, layoutWithCanvas } from "@/lib/studio/export";
import { LibraryPicker, entryByNo, libraryImages, picksFor } from "@/components/studio/library-picker";
import { ArchetypeDiagram } from "@/components/studio/archetype-diagram";
import type { LayoutInput, SceneId, Tone } from "@/lib/studio/model";

const DEFAULT_TRANSFORM: BaseTransform = { scale: 1, offsetX: 0, offsetY: 0 };

interface LoadedImage {
  img: HTMLImageElement;
  tone: Tone;
  name: string;
  /** true 表示 AI 一步直出的完整成品封面，画布与导出直接满幅呈现，不再覆盖 Canvas 色块或重复排字。 */
  direct?: boolean;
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
  { id: 1, label: "1 · 填内容" },
  { id: 2, label: "2 · 选方案" },
  { id: 3, label: "3 · 生成与下载" },
] as const;

/** 每个构图原型对应的「按真爆款版式重做、人物全换掉」的 2K 原创示范图（替代抽象几何线框，一眼看懂成品感）。 */
function archetypePreviewSrc(archId: ArchetypeId, platformId: string): string {
  switch (archId) {
    case "wx-editorial":
      return "/showcase/wechat-cli.webp";
    case "wx-interact":
      return "/showcase/wechat-interact.webp";
    case "wx-polaroid":
      return "/showcase/wechat-polaroid.webp";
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

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const squareRef = useRef<HTMLCanvasElement>(null);
  const feedRef = useRef<HTMLCanvasElement>(null);
  const multiRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const renderId = useRef(0);
  const promptCopy = useCopy();

  useEffect(() => {
    setHydrated(true);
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

  async function runLocalGenerate() {
    setGenBusy(true);
    setGenSec(0);
    setGenDoneSec(null);
    setGenError(null);
    setGenUrl(null);
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setGenSec(Math.max(1, Math.floor((Date.now() - startedAt) / 1000)));
    }, 500);
    const ctrl = new AbortController();
    const timeoutId = window.setTimeout(() => ctrl.abort(), 60000);
    try {
      const size = spec.orientation === "portrait" ? "1024x1536" : "1536x1024";
      const payload: Record<string, unknown> = {
        prompt: copyableCoverPrompt,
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
      const data = (await res.json().catch(() => ({}))) as { data?: { b64_json?: string; url?: string }[]; error?: { message?: string } };
      if (!res.ok) throw new Error(data.error?.message || `生成失败（HTTP ${res.status}）`);
      const first = data.data?.[0];
      const src = first?.b64_json ? `data:image/png;base64,${first.b64_json}` : first?.url;
      if (!src) throw new Error("未收到生成的图片，请稍后重试");
      const img = await loadImage(src);
      setBase({ img, tone: imageTone(img), name: "AI 直出成品封面", direct: true });
      void saveLocalAsset("base", { src, name: "AI 直出成品封面", direct: true });
      setTransforms({});
      setGenUrl(src);
      setGenDoneSec(Math.max(1, Math.round((Date.now() - startedAt) / 1000)));
    } catch (err) {
      const aborted = (err as Error)?.name === "AbortError";
      setGenError(
        aborted
          ? "生成超时（超过 60 秒），请稍后重试，或直接用下方「方式二：复制提示词」自己出图。"
          : "当前未连上站内一键生图服务；请直接使用下方「方式二：复制提示词」出图，或上传本地照片合成。",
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
      const sq = squareRef.current;
      if (sq && spec.safe) {
        sq.width = spec.safe.w;
        sq.height = spec.safe.h;
        sq.getContext("2d")!.drawImage(canvasRef.current, spec.safe.x, spec.safe.y, spec.safe.w, spec.safe.h, 0, 0, spec.safe.w, spec.safe.h);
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

        <nav className="studio-wizard-steps" aria-label="4步制作流程">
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

      {/* 第 1 步聚焦居中填表（不露未成形画布）；第 2~4 步展开左实时画布 + 右向导双栏 */}
      <div className={`studio-workspace${step === 1 ? " is-intake" : ""}`}>
        <section className="studio-preview-col" aria-label="实时封面预览与 200px 红绿灯体检">
          <div className="studio-stage-bar">
            <div className="studio-size-pills" role="group" aria-label="快速切换当前平台尺寸">
              <strong>{platform.name}</strong>
              {platform.scenes.map((id) => {
                const sc = scenes[id];
                return (
                  <button key={sc.id} className={spec.id === sc.id ? "is-on" : ""} onClick={() => s.setScene(sc.id)}>
                    {sc.sizeLabel}
                  </button>
                );
              })}
              <span className="studio-dim">
                {spec.width}×{spec.height}
              </span>
            </div>
            <div className="studio-row">
              <label className="studio-toggle">
                <input type="checkbox" checked={showSafe} onChange={(e) => setShowSafe(e.target.checked)} />
                安全区
              </label>
              {step === 3 && !!base && (
                <>
                  <button className="studio-btn studio-primary" disabled={!!busy} onClick={() => void run("export", exportCurrentCover)}>
                    <Download />
                    {busy === "export" ? "导出中…" : "下载 PNG"}
                  </button>
                  {platform.scenes.length > 1 && (
                    <button
                      className="studio-btn"
                      disabled={!!busy}
                      title="一套设计，代码自动重排出本平台所有尺寸并打包 ZIP"
                      onClick={() => void run("bundle", () => exportPlatformBundle(input, assets, transformFor))}
                    >
                      <Layers />
                      {busy === "bundle" ? "打包中…" : `全尺寸 ZIP（${platform.scenes.length}张）`}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {!base && (
            <div className="studio-draft-banner" role="status">
              <strong>排版示意图（非最终成品）</strong>
              <span>这里只用来确认字的位置和大小；进入「第 3 步」一键生成或拖入图片后，自动合成最终成品封面。</span>
            </div>
          )}

          <div
            className="studio-canvas-wrap"
            style={{ aspectRatio: `${spec.width} / ${spec.height}`, maxWidth: spec.orientation === "portrait" ? 320 : 640 }}
          >
            <canvas ref={canvasRef} className="studio-canvas" aria-label="封面实时预览画布" />
            {genBusy && (
              <div className="studio-gen-overlay" role="status" aria-live="polite">
                <div className="studio-gen-spinner" />
                <strong>正在生成高清成品封面…</strong>
                <span>
                  {genSec < 4 ? "正在构图与匹配光影" : genSec < 12 ? "正在渲染 2K 画面细节" : "正在精修并自动合入大字"} · 已用 {genSec} 秒
                </span>
              </div>
            )}
            {fontsLoading && !genBusy && <span className="studio-font-pill">精排字体加载中…</span>}
            {showSafe && spec.safe && (
              <div className="studio-safe" style={{ left: pct(spec.safe.x, spec.width), top: pct(spec.safe.y, spec.height), width: pct(spec.safe.w, spec.width), height: pct(spec.safe.h, spec.height) }}>
                <span>1:1 方图安全区</span>
              </div>
            )}
            {showSafe && spec.obscured && (
              <div className="studio-obscured" style={{ left: pct(spec.obscured.x, spec.width), top: pct(spec.obscured.y, spec.height), width: pct(spec.obscured.w, spec.width), height: pct(spec.obscured.h, spec.height) }}>
                <span>{spec.obscuredLabel ?? "界面遮挡"}</span>
              </div>
            )}
          </div>

          {error && <p className="studio-note is-warn">{error}</p>}

          {/* 200px 手机信息流真实模拟 + 红绿灯打分体检 */}
          <div className="studio-audit-card" aria-label="200px 手机端红绿灯体检">
            <div className="studio-feed-card">
              <div className="studio-feed-thumb">
                <canvas ref={feedRef} aria-label="200px 手机缩略图" />
                {spec.orientation !== "wide" && <span className="studio-feed-badge">12:34</span>}
              </div>
              <div className="studio-feed-meta">
                <strong>{s.content.title.trim() || "请填写封面大字"}</strong>
                <span>{platform.name} · 200px 手机真实大小</span>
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

          {spec.safe && (
            <div className="studio-square">
              <canvas ref={squareRef} aria-label="1:1 转发方图预览" />
              <p>公众号转发/次条显示的 1:1 方图（导出时自动一并生成）</p>
            </div>
          )}
        </section>

        {/* 右侧：4 步线性向导面板（无重复表单、无三套编号打架） */}
        <aside className="studio-wizard-col" aria-label="封面制作步骤">
          {step === 1 && (
            <div className="studio-step-card">
              <h2>{platform.id === "wechat" ? "第 1 步 · 文章叫什么，发到哪？" : "第 1 步 · 视频叫什么，发到哪？"}</h2>
              <p className="studio-note">
                先填好这几项，点底部按钮后，为你展示「{platform.name}」
                {platform.scenes.length > 1 ? `全部 ${platform.scenes.length} 种尺寸` : spec.sizeLabel}的大致排版与 200px 体检。
              </p>

              <label className="studio-field">
                <span className="studio-field-head">
                  <span>{platform.id === "wechat" ? "文章标题" : "视频标题"}</span>
                  <em>必填</em>
                </span>
                <input
                  value={s.videoTitle}
                  maxLength={60}
                  placeholder={platform.id === "wechat" ? "例如：抖音开放官方 CLI 了，普通人不用写代码也能一键管号" : "例如：普通人用 AI 的 24 个月窗口期，错过就晚了"}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    s.setVideoTitle(nextTitle);
                    // 如果“一句话说画面”还残留着旧试玩例子的默认文案，输入新标题时自动清空，避免串题！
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
                    // 英文或含空格标题按完整单词截取，避免把单词劈成 "The 25-W" 这种半截词。
                    const fallback = /\s/.test(trimmed)
                      ? trimmed.split(/\s+/).slice(0, 3).join(" ")
                      : [...trimmed].slice(0, maxChars).join("");
                    s.setContent({ title: suggested || fallback });
                  }}
                />
                <small>填你的完整标题，下一步会自动帮你提炼封面短字并展示大致排版，随时可换或手改。</small>
              </label>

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
                          s.setScene(p.scenes[0]);
                          const firstNo = p.recommended.libraryNos.find((no) => !!entryByNo(no)) ?? null;
                          if (firstNo) s.setLibraryNo(firstNo);
                          if (p.id === "wechat" && !s.archetype.startsWith("wx-")) {
                            const nextArch = s.onCamera === true ? "wx-interact" : "wx-editorial";
                            selectArchetype(nextArch);
                            if (s.videoTitle.trim()) {
                              const nextText = suggestCoverTexts(s.videoTitle.trim(), nextArch, s.subject)[0];
                              if (nextText) s.setContent({ title: nextText });
                            }
                          } else if (p.id !== "wechat" && s.archetype.startsWith("wx-")) {
                            selectArchetype("closeup");
                            if (s.videoTitle.trim()) {
                              const nextText = suggestCoverTexts(s.videoTitle.trim(), "closeup", s.subject)[0];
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

              <div className="studio-field">
                <span className="studio-field-head">
                  <span>什么领域</span>
                  {!s.domain && guessedDomain && <em className="is-ok">按标题猜的，不对就改</em>}
                </span>
                <div className="studio-chips studio-domain-chips" role="radiogroup" aria-label="选择领域">
                  {domains.map((d) => (
                    <button key={d.id} role="radio" aria-checked={domainId === d.id} className={domainId === d.id ? "is-on" : ""} onClick={() => s.setDomain(d.id)}>
                      {d.label}
                      {!d.hasData && <small>通用</small>}
                    </button>
                  ))}
                </div>
                {!domainMeta.hasData && <small>这个领域我们的样本还不多，下一步给的是通用推荐。</small>}
              </div>

              <div className="studio-field">
                <span>你会露脸吗</span>
                <div className="studio-seg studio-seg-2" role="radiogroup" aria-label="是否露脸">
                  <button role="radio" aria-checked={s.onCamera === true} className={s.onCamera === true ? "is-on" : ""} onClick={() => {
                      s.setOnCamera(true);
                      if (s.archetype === "closeup") s.setHasCharRef(true);
                    }}>
                    <strong>会露脸</strong>
                    <small>用自己的照片做封面</small>
                  </button>
                  <button role="radio" aria-checked={s.onCamera === false} className={s.onCamera === false ? "is-on" : ""} onClick={() => s.setOnCamera(false)}>
                    <strong>不露脸</strong>
                    <small>用画面、插画或图表</small>
                  </button>
                </div>
                {s.onCamera === true && <small>第 3 步出图时，把你的一张清楚的正脸照和提示词一起发给 AI，人物就是你。</small>}
              </div>

              <label className="studio-field">
                一句话说画面（选填）
                <textarea
                  rows={2}
                  value={s.subject}
                  placeholder="不填就按标题出图。例如：范仲淹站在风雨中的岳阳楼上远望洞庭湖"
                  maxLength={240}
                  onChange={(e) => s.setSubject(e.target.value)}
                />
              </label>

              <details className="studio-fold">
                <summary>更多文字（栏目标签 / 副标题 / 期数，可选）</summary>
                <div className="studio-fold-body">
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
                  <label className="studio-field">
                    {s.template === "notes" ? "要点（每行一条，最多 3 条）" : "副标题"}
                    <textarea rows={2} value={s.content.subtitle} maxLength={120} onChange={(e) => s.setContent({ subtitle: e.target.value })} />
                  </label>
                </div>
              </details>
            </div>
          )}

          {step === 2 && (
            <div className="studio-step-card">
              <h2>第 2 步 · 选一套封面方案</h2>
              {!s.videoTitle.trim() ? (
                <div className="studio-empty-prompt">
                  <p className="studio-note">
                    <strong>还没有填视频标题。</strong>填了标题，才能帮你提炼封面字、推荐方案。
                  </p>
                  <button className="studio-btn studio-primary" onClick={() => setStep(1)}>
                    <ArrowLeft />
                    去第 1 步填标题
                  </button>
                </div>
              ) : (
                <>
                  <p className="studio-note">
                    按「{domainMeta.label}」{s.onCamera === true ? "、会露脸" : s.onCamera === false ? "、不露脸" : ""}推荐。点封面字直接放上画布，左边马上能看到效果。
                  </p>
                  <div className="studio-plan-list">
                    {plans.map((p, i) => (
                      <article key={p.archetype} className={`studio-plan${s.archetype === p.archetype ? " is-on" : ""}`}>
                        <button className="studio-plan-head" onClick={() => selectArchetype(p.archetype)} aria-pressed={s.archetype === p.archetype}>
                          <div className={`studio-arch-mini${platform.id === "wechat" ? " is-wide" : ""}`}>
                            <img src={archetypePreviewSrc(p.archetype, platform.id)} alt={p.name} className="studio-arch-real-img" loading="lazy" />
                          </div>
                          <div className="studio-arch-meta">
                            <div className="studio-arch-row">
                              <strong>
                                方案 {i + 1} · {p.name}
                              </strong>
                              {p.generic && <em>通用</em>}
                            </div>
                            <small>{p.reason}</small>
                          </div>
                        </button>
                        {p.coverTexts.length > 0 && (
                          <div className="studio-plan-texts" role="group" aria-label={`方案 ${i + 1} 的封面字`}>
                            {p.coverTexts.map((t) => (
                              <button
                                key={t}
                                className={s.archetype === p.archetype && s.content.title === t ? "is-on" : ""}
                                onClick={() => pickPlanText(p.archetype, t)}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              )}

              <label className="studio-field">
                <span className="studio-field-head">
                  <span>封面大字（可改；留空就是 0 字纯画面）</span>
                  <em className={titleCharLen > maxTitleChars ? "is-over" : ""}>
                    {titleCharLen} / 建议 ≤{maxTitleChars} 字
                  </em>
                </span>
                <textarea rows={2} value={s.content.title} maxLength={40} placeholder="点上面的封面字，或自己写" onChange={(e) => s.setContent({ title: e.target.value })} />
                <small>手动换行直接按回车。别把整句标题搬上来，和标题互补、留悬念最好。</small>
              </label>

              {platform.id !== "wechat" && (
                <details className="studio-fold">
                  <summary>切换其他适合「{platform.name}」的构图（共 5 种）</summary>
                  <div className="studio-fold-body">
                    <div className="studio-arch-list" role="radiogroup" aria-label={`${platform.name} 适用构图原型`}>
                      {viralArchetypes.map((a) => (
                        <button
                          key={a.id}
                          role="radio"
                          aria-checked={s.archetype === a.id}
                          className={s.archetype === a.id ? "is-on" : ""}
                          onClick={() => selectArchetype(a.id)}
                        >
                          <div className="studio-arch-mini">
                            <img src={archetypePreviewSrc(a.id, platform.id)} alt={a.name} className="studio-arch-real-img" loading="lazy" />
                          </div>
                          <div className="studio-arch-meta">
                            <div className="studio-arch-row">
                              <strong>{a.name}</strong>
                              <em>{a.outlier}</em>
                            </div>
                            <span>{a.titlePosLabel} · {a.subjectPosLabel}</span>
                            <small>适合：{a.bestFor}</small>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </details>
              )}

              <div className="studio-arch-tips">
                <p>
                  <b>构图：</b>
                  {activeArchetype.shotRule}
                </p>
                <p>
                  <b>安全区：</b>
                  {activeArchetype.safeRule}
                </p>
                <div className="studio-ref-links">
                  {activeArchetype.references.map((r) =>
                    r.url ? (
                      <a key={r.label} href={r.url} target="_blank" rel="noreferrer">
                        参考：{r.label}（{r.views}）<ArrowUpRight />
                      </a>
                    ) : (
                      <span key={r.label} className="studio-note">
                        实证参考：{r.label}（{r.views}）· {r.note}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="studio-step-card">
              <h2>
                {platform.scenes.length > 1
                  ? `第 3 步 · 生成封面并下载（${platform.scenes.length} 种尺寸）`
                  : spec.safe
                    ? "第 3 步 · 生成封面并下载（2.35:1 + 1:1 方图）"
                    : `第 3 步 · 生成封面并下载（${spec.sizeLabel}）`}
              </h2>
              <div className="studio-draft-banner" role="status">
                <strong>内测免费</strong>
                <span>本站不保存任何图片，封面生成好后请立即点击下载保存。</span>
              </div>

              {!effectiveSubject ? (
                <div className="studio-empty-prompt">
                  <p className="studio-note">
                    <strong>还没有填标题。</strong>请先回第 1 步填写标题，再生成封面。
                  </p>
                  <button className="studio-btn studio-primary" onClick={() => setStep(1)}>
                    <ArrowLeft />
                    去第 1 步填标题
                  </button>
                </div>
              ) : (
                <>
                  {/* 方式一：直接一键出图（内测免费） */}
                  <div className="studio-choice-card">
                    <div className="studio-choice-head">
                      <strong>方式一 · 直接一键出图</strong>
                      <span className="studio-choice-badge">内测免费</span>
                    </div>
                    <p className="studio-note">点一下直接生成完整成品封面（含构图与清晰大字）；手头已有现成照片也可以直接上传或 Ctrl+V 粘贴合成。</p>
                    <div className="studio-row">
                      <button className="studio-btn studio-primary" disabled={genBusy} onClick={() => void runLocalGenerate()}>
                        <Sparkles />
                        {genBusy ? `正在生成成品封面…（${genSec}s）` : "一键生成封面"}
                      </button>
                      <label className="studio-btn studio-file">
                        <ImagePlus />
                        上传本地照片
                        <input type="file" accept="image/*" onChange={(e) => void onBaseFile(e.target.files?.[0])} />
                      </label>
                    </div>
                    {genBusy && (
                      <div className="studio-gen-progress" role="status" aria-live="polite">
                        <div className="studio-gen-progress-head">
                          <span>
                            {genSec < 4 ? "正在构图并连接画师引擎…" : genSec < 12 ? "正在渲染 2K 高清画面（通常需要 15–25 秒）…" : "即将完成，正在自动合入中文大字…"}
                          </span>
                          <b>{genSec}s</b>
                        </div>
                        <div className="studio-gen-bar">
                          <i style={{ width: `${Math.min(94, 12 + genSec * 4)}%` }} />
                        </div>
                      </div>
                    )}
                    {genError && <p className="studio-note is-warn">{genError}</p>}
                    {genUrl && !genBusy && (
                      <p className="studio-note is-ok">
                        成品封面已生成{genDoneSec ? `（用时 ${genDoneSec} 秒）` : ""}！请立即点击下方按钮下载保存。
                      </p>
                    )}
                  </div>

                  {/* 成品下载区（生成或上传照片后立即高亮） */}
                  {base && (
                    <div className="studio-export-box">
                      <button className="studio-btn studio-primary" disabled={!!busy} onClick={() => void run("export", exportCurrentCover)}>
                        <Download />
                        {busy === "export" ? "正在导出…" : spec.safe ? "立即下载：头条大图 + 1:1 方图" : `立即下载 ${spec.sizeLabel} 成品封面 PNG`}
                      </button>
                      {platform.scenes.length > 1 && (
                        <button className="studio-btn" disabled={!!busy} onClick={() => void run("bundle", () => exportPlatformBundle(input, assets, transformFor))}>
                          <Layers />
                          {busy === "bundle" ? "正在重排打包…" : `一键下载 ${platform.name} 全部 ${platform.scenes.length} 种尺寸（${platform.scenes.map((id) => scenes[id].sizeLabel).join(" + ")} ZIP）`}
                        </button>
                      )}
                      <p className="studio-note">内测免费，本站不保存图片，请立即下载。</p>
                    </div>
                  )}

                  {/* 方式二：复制提示词自己去出成品封面 */}
                  <div className="studio-choice-card">
                    <div className="studio-choice-head">
                      <strong>方式二 · 复制提示词自己出图</strong>
                      <span className="studio-choice-badge is-sub">一步直出成品</span>
                    </div>
                    <div className="studio-prompt">
                      <pre tabIndex={0}>{copyableCoverPrompt}</pre>
                      <div className="studio-prompt-foot">
                        <small>包含构图、画风与大字，复制到任意生图工具一次出成品</small>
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

          {/* 底部向导翻页条（极简 3 步） */}
          <div className="studio-wizard-foot">
            <button className="studio-btn" disabled={step === 1} onClick={() => setStep((step - 1) as StepId)}>
              <ArrowLeft />
              上一步
            </button>
            <span className="studio-step-indicator">{step} / 3</span>
            {step < 3 ? (
              <button
                className="studio-btn studio-primary"
                onClick={() => {
                  if (step === 1 && s.videoTitle.trim()) {
                    const topPlan = plans[0];
                    if (topPlan) {
                      selectArchetype(topPlan.archetype);
                      if (topPlan.coverTexts[0]) s.setContent({ title: topPlan.coverTexts[0] });
                    }
                    if (!s.content.tag.trim() || domains.some((d) => d.label === s.content.tag.trim())) {
                      s.setContent({ tag: domainMeta.label });
                    }
                  }
                  setStep((step + 1) as StepId);
                }}
              >
                {step === 1
                  ? platform.scenes.length > 1
                    ? `查看「${platform.name}」排版方案（${platform.scenes.length} 种尺寸）`
                    : `查看「${platform.name}」${spec.sizeLabel} 排版方案`
                  : "去生成封面"}
                <ArrowRight />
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
    </div>
  );
}
