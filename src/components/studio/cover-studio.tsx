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
import { templateList, palettes } from "@/lib/studio/defaults";
import { fontList } from "@/lib/studio/fonts";
import { platformList, platformOf, scenes } from "@/lib/studio/sizes";
import { archetypeById, viralArchetypes, type ArchetypeId } from "@/lib/studio/archetypes";
import { auditCover, type CoverAudit } from "@/lib/studio/audit";
import { buildBasePrompt, buildDirectCoverPrompt, styleOptions } from "@/lib/studio/prompt";
import { buildLibraryPrompt } from "@/lib/studio/library";
import { dominantColor, imageTone, renderCover, type BaseTransform } from "@/lib/studio/render";
import { download, ensureFonts, exportBatch, exportCover, exportPlatformBundle, layoutWithCanvas } from "@/lib/studio/export";
import { LibraryPicker, entryByNo, libraryImages, picksFor } from "@/components/studio/library-picker";
import { ArchetypeDiagram } from "@/components/studio/archetype-diagram";
import type { LayoutInput, Tone } from "@/lib/studio/model";

const DEFAULT_TRANSFORM: BaseTransform = { scale: 1, offsetX: 0, offsetY: 0 };

interface LoadedImage {
  img: HTMLImageElement;
  tone: Tone;
  name: string;
}

const WIZARD_STEPS = [
  { id: 1, label: "1 · 写主题" },
  { id: 2, label: "2 · 选原型" },
  { id: 3, label: "3 · 画底图" },
  { id: 4, label: "4 · 调图导出" },
] as const;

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
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  // 每个尺寸各存一组缩放与位置：调 3:4 不会把 16:9、4:3 一起带歪。
  const [transforms, setTransforms] = useState<Record<string, BaseTransform>>({});
  const [audit, setAudit] = useState<CoverAudit | null>(null);
  const [showSafe, setShowSafe] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [batch, setBatch] = useState("");
  const [error, setError] = useState<string | null>(null);
  // 本地测试直连生图配置（仅存本地浏览器，不上传服务器）
  const [apiBase, setApiBase] = useState("https://api.openai.com/v1");
  const [apiKey, setApiKey] = useState("");
  const [apiModel, setApiModel] = useState("gpt-image-1");
  const [genBusy, setGenBusy] = useState(false);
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
      if (saved.apiBase) setApiBase(saved.apiBase);
      if (saved.apiKey) setApiKey(saved.apiKey);
      if (saved.apiModel) setApiModel(saved.apiModel);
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

  const basePrompt = useMemo(
    () =>
      buildBasePrompt({
        scene: spec.id,
        template: "fullbleed",
        style: s.style,
        subject: s.subject,
        hasCharRef: s.hasCharRef,
        characterNote: s.characterNote,
      }),
    [spec.id, s.style, s.subject, s.hasCharRef, s.characterNote],
  );
  const libPrompt = useMemo(
    () =>
      entry
        ? buildLibraryPrompt({
            entry: { ...entry, creator: entry.creator },
            mode: "distill",
            scene: spec.id,
            template: "fullbleed",
            subject: s.subject,
            hasCharRef: s.hasCharRef,
            characterNote: s.characterNote,
          })
        : null,
    [entry, spec.id, s.subject, s.hasCharRef, s.characterNote],
  );
  const useLibrary = s.styleSource === "library" && !!libPrompt;
  const directPrompt = useMemo(
    () =>
      buildDirectCoverPrompt({
        scene: spec.id,
        archetype: s.archetype,
        stylePhrase: useLibrary && entry ? `${entry.style}，${entry.excerpt}` : genericStyle.phrase,
        styleCredit: useLibrary && entry ? `FOLIO #${entry.no}` : undefined,
        subject: s.subject,
        title: s.content.title,
        hasCharRef: s.hasCharRef,
        characterNote: s.characterNote,
      }),
    [spec.id, s.archetype, useLibrary, entry, genericStyle, s.subject, s.content.title, s.hasCharRef, s.characterNote],
  );
  const activePrompt = s.promptTarget === "direct" ? directPrompt : useLibrary ? libPrompt!.prompt : basePrompt.prompt;
  const batchTitles = batch.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);

  /** 选中原型时，左侧排字画布自动同步该原型的爆款配色、字体与模板，彻底解决“选了电影奇观还是米色杂志风”。 */
  function selectArchetype(id: ArchetypeId) {
    const arch = archetypeById(id);
    s.setArchetype(id);
    s.setTemplate(arch.studioPreset.template);
    s.setPreset({ ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont });
  }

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
    if (!apiBase.trim()) {
      setGenError("请先填写 API Base URL（如 http://127.0.0.1:8000/v1 或 https://api.openai.com/v1）");
      return;
    }
    setGenBusy(true);
    setGenError(null);
    try {
      const size = spec.orientation === "portrait" ? "1024x1536" : "1536x1024";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (apiKey.trim()) headers.Authorization = `Bearer ${apiKey.trim()}`;
      const res = await fetch(`${apiBase.trim().replace(/\/+$/, "")}/images/generations`, {
        method: "POST",
        headers,
        body: JSON.stringify({ model: apiModel.trim() || "gpt-image-1", prompt: activePrompt, size, n: 1 }),
      });
      const data = (await res.json().catch(() => ({}))) as { data?: { b64_json?: string; url?: string }[]; error?: { message?: string } };
      if (!res.ok) throw new Error(data.error?.message || `请求失败（HTTP ${res.status}）`);
      const first = data.data?.[0];
      const src = first?.b64_json ? `data:image/png;base64,${first.b64_json}` : first?.url;
      if (!src) throw new Error("接口未返回图片数据");
      setGenUrl(src);
      // 自动铺到左侧画布并进入第 4 步体检导出
      const img = await loadImage(src);
      setBase({ img, tone: imageTone(img), name: "AI 生成底图" });
      setTransforms({});
    } catch (e) {
      setGenError((e as Error).message || "生图请求失败，请检查地址、CORS 或 Key");
    } finally {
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
      renderCover(canvasRef.current, layout, assets);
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
      // 第 4 步若当前平台有多个尺寸，实时并排渲染全尺寸缩略预览，方便导出前检查裁切。
      if (step === 4 && platform.scenes.length > 1) {
        for (const sid of platform.scenes) {
          const el = multiRefs.current[sid];
          if (!el) continue;
          const mLayout = layoutWithCanvas({ ...input, scene: sid });
          renderCover(el, mLayout, { ...assets, transform: transformFor(sid) });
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
      const img = await loadImage(await readFile(file));
      setBase({ img, tone: imageTone(img), name: file.name || "粘贴的图片" });
      setTransforms({});
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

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

      {/* 单屏工作台：左实时画布 + 200px 红绿灯体检，右 4 步线性向导 */}
      <div className="studio-workspace">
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
              <button className="studio-btn studio-primary" disabled={!!busy} onClick={() => void run("export", () => exportCover(input, assets))}>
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
            </div>
          </div>

          <div
            className="studio-canvas-wrap"
            style={{ aspectRatio: `${spec.width} / ${spec.height}`, maxWidth: spec.orientation === "portrait" ? 440 : undefined }}
          >
            <canvas ref={canvasRef} className="studio-canvas" aria-label="封面实时预览画布" />
            {fontsLoading && <span className="studio-font-pill">精排字体加载中…</span>}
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
              <h2>第 1 步 · 发到哪，视频讲什么？</h2>
              <p className="studio-note">先选发布平台，用大白话写清主题和一句短标题（越短在手机小图里越炸）。</p>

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
                      }
                    }}
                  >
                    <strong>{p.short}</strong>
                    <small>{p.scenes.map((id) => scenes[id].sizeLabel).join(" / ")}</small>
                  </button>
                ))}
              </div>

              <label className="studio-field">
                一句话说视频/文章讲什么
                <textarea
                  rows={3}
                  value={s.subject}
                  placeholder="例如：范仲淹被贬后站在风雨洞庭湖畔写下《岳阳楼记》"
                  maxLength={240}
                  onChange={(e) => s.setSubject(e.target.value)}
                />
              </label>

              <label className="studio-field">
                <span className="studio-field-head">
                  <span>封面大字（留空则做 0 字纯画面）</span>
                  <em className={titleCharLen > maxTitleChars ? "is-over" : ""}>
                    {titleCharLen} / 建议 ≤{maxTitleChars} 字
                  </em>
                </span>
                <textarea rows={2} value={s.content.title} maxLength={40} placeholder="例如：跌落谷底" onChange={(e) => s.setContent({ title: e.target.value })} />
                <small>手动换行直接按回车；别直接抄长标题，用悬念或反差短句。</small>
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
              <h2>第 2 步 · 选一个实证爆款构图原型</h2>
              <p className="studio-note">点击任意原型，左侧画布会立刻同步切换成对应的爆款排版与高对比配色。</p>

              <div className="studio-arch-list" role="radiogroup" aria-label="5 大爆款构图原型">
                {viralArchetypes.map((a) => (
                  <button
                    key={a.id}
                    role="radio"
                    aria-checked={s.archetype === a.id}
                    className={s.archetype === a.id ? "is-on" : ""}
                    onClick={() => selectArchetype(a.id)}
                  >
                    <div className="studio-arch-mini">
                      <ArchetypeDiagram archetype={a.id} showSafe={false} />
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
                  {activeArchetype.references.map((r) => (
                    <a key={r.url} href={r.url} target="_blank" rel="noreferrer">
                      参考：{r.label}（{r.views}）<ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="studio-step-card">
              <h2>第 3 步 · 选画风并拿到图片</h2>
              <p className="studio-note">默认给你 6 个最对味画风。复制下方纯净提示词去即梦 / GPT 画完，直接 Ctrl+V 粘贴到页面即可铺进左侧画布。</p>

              <div className="studio-seg studio-seg-2" role="tablist" aria-label="画风来源">
                <button role="tab" aria-selected={s.styleSource === "library"} className={s.styleSource === "library" ? "is-on" : ""} onClick={() => s.setStyleSource("library")}>
                  <strong>精选画风</strong>
                  <small>最适配 {platform.name}</small>
                </button>
                <button role="tab" aria-selected={s.styleSource === "generic"} className={s.styleSource === "generic" ? "is-on" : ""} onClick={() => s.setStyleSource("generic")}>
                  <strong>通用 6 种</strong>
                  <small>极简 / 复古 / 水墨…</small>
                </button>
              </div>

              {s.styleSource === "library" ? (
                <>
                  {!showMoreStyles ? (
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
                            <img src={p.covers[0]} alt={p.title} loading="eager" decoding="async" />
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
                  )}
                </>
              ) : (
                <div className="studio-chips" role="radiogroup" aria-label="通用画风">
                  {styleOptions.map((o) => (
                    <button key={o.id} role="radio" aria-checked={s.style === o.id} className={s.style === o.id ? "is-on" : ""} onClick={() => s.setStyle(o.id)}>
                      {o.name}
                    </button>
                  ))}
                </div>
              )}

              <div className="studio-seg studio-seg-2" role="radiogroup" aria-label="出图方式">
                <button role="radio" aria-checked={s.promptTarget === "base"} className={s.promptTarget === "base" ? "is-on" : ""} onClick={() => s.setPromptTarget("base")}>
                  <strong>画无字底图（推荐）</strong>
                  <small>粘回来代码排字，一次出全尺寸</small>
                </button>
                <button role="radio" aria-checked={s.promptTarget === "direct"} className={s.promptTarget === "direct" ? "is-on" : ""} onClick={() => s.setPromptTarget("direct")}>
                  <strong>GPT 直接带字出图</strong>
                  <small>当前只出 {spec.sizeLabel} 一张图</small>
                </button>
              </div>

              <label className="studio-toggle">
                <input type="checkbox" checked={s.hasCharRef} onChange={(e) => s.setHasCharRef(e.target.checked)} />
                我有角色参考图（发给 AI 时一并上传）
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

              {!s.subject.trim() ? (
                <div className="studio-empty-prompt">
                  <p className="studio-note">
                    <strong>还没有写主题。</strong>请先回第 1 步用一句话写清楚视频讲什么，再生成专属生图提示词。
                  </p>
                  <button className="studio-btn studio-primary" onClick={() => setStep(1)}>
                    <ArrowLeft />
                    去第 1 步写主题
                  </button>
                </div>
              ) : (
                <div className="studio-prompt">
                  <pre tabIndex={0}>{activePrompt}</pre>
                  <div className="studio-prompt-foot">
                    <small>纯净视觉指令（单张 {spec.sizeLabel}，无多余杂质）</small>
                    <div className="studio-row">
                      {useLibrary && (
                        <button className="studio-btn" onClick={() => void downloadReference()}>
                          <ImageDown />
                          参考图
                        </button>
                      )}
                      <button className="studio-btn studio-primary" onClick={() => void promptCopy.copy(activePrompt)}>
                        {promptCopy.copied ? <Check /> : <Copy />}
                        {promptCopy.copied ? "已复制" : "复制提示词"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <label
                className="studio-drop"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  void onBaseFile(e.dataTransfer.files?.[0]);
                }}
              >
                <input type="file" accept="image/*" onChange={(e) => void onBaseFile(e.target.files?.[0])} />
                <ImagePlus />
                <span>{base ? `已载入：${base.name}（点击更换或 Ctrl+V）` : "画好底图后，点这里上传、拖入或直接 Ctrl+V 粘贴"}</span>
              </label>

              <details className="studio-fold">
                <summary>本地测试 · 直连本地 GPT / OpenAI 接口一键出图</summary>
                <div className="studio-fold-body">
                  <label className="studio-field">
                    API Base URL
                    <input value={apiBase} onChange={(e) => saveLocalApi({ apiBase: e.target.value })} />
                  </label>
                  <div className="studio-row">
                    <label className="studio-field">
                      API Key（仅存本机）
                      <input type="password" value={apiKey} placeholder="sk-..." onChange={(e) => saveLocalApi({ apiKey: e.target.value })} />
                    </label>
                    <label className="studio-field studio-narrow">
                      模型
                      <input value={apiModel} onChange={(e) => saveLocalApi({ apiModel: e.target.value })} />
                    </label>
                  </div>
                  <button className="studio-btn studio-primary" disabled={genBusy} onClick={() => void runLocalGenerate()}>
                    <Sparkles />
                    {genBusy ? "正在生成并自动铺入画布…" : `直接生成 ${spec.sizeLabel} 并铺入画布`}
                  </button>
                  {genError && <p className="studio-note is-warn">{genError}</p>}
                  {genUrl && <p className="studio-note">已自动铺入左侧画布，可直接点「下一步」微调和导出全尺寸。</p>}
                </div>
              </details>
            </div>
          )}

          {step === 4 && (
            <div className="studio-step-card">
              <h2>第 4 步 · 微调与全尺寸导出</h2>
              <p className="studio-note">确认左侧 200px 红绿灯体检全绿后，直接导出当前 PNG，或用代码一键重排出本平台全部尺寸。</p>

              {base && (
                <div className="studio-sliders">
                  {platform.scenes.length > 1 && (
                    <p className="studio-note">
                      正在调整 <strong>{spec.sizeLabel}</strong>，只影响这一个尺寸；其他尺寸在下方预览里点一下再调。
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
                    <button className="studio-btn" onClick={() => setBase(null)}>
                      <Trash2 />
                      移除底图
                    </button>
                  </div>
                </div>
              )}

              {platform.scenes.length > 1 && (
                <div className="studio-multi-preview" aria-label="全尺寸导出前并排预览">
                  <p className="studio-note">
                    <strong>导出前全尺寸预览：</strong>点击任意尺寸可切到左侧单独调整位置与缩放，确认不切脸后再打包。
                  </p>
                  <div className="studio-multi-grid">
                    {platform.scenes.map((sid) => {
                      const sc = scenes[sid];
                      return (
                        <button key={sid} className={spec.id === sid ? "is-on" : ""} onClick={() => s.setScene(sid)}>
                          <canvas
                            ref={(el) => {
                              multiRefs.current[sid] = el;
                            }}
                            style={{ aspectRatio: `${sc.width} / ${sc.height}` }}
                          />
                          <span>{sc.sizeLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="studio-export-box">
                <button className="studio-btn studio-primary" disabled={!!busy} onClick={() => void run("export", () => exportCover(input, assets))}>
                  <Download />
                  {busy === "export" ? "正在导出…" : spec.safe ? "下载头条图 + 1:1 方图" : `下载当前 ${spec.sizeLabel} PNG`}
                </button>
                {platform.scenes.length > 1 && (
                  <button className="studio-btn" disabled={!!busy} onClick={() => void run("bundle", () => exportPlatformBundle(input, assets, transformFor))}>
                    <Layers />
                    {busy === "bundle" ? "正在重排打包…" : `一键导出 ${platform.name} 全尺寸（${platform.scenes.map((id) => scenes[id].sizeLabel).join(" + ")} ZIP）`}
                  </button>
                )}
              </div>

              <details className="studio-fold" open>
                <summary>高级：版式模板 / 我的号品牌预设 / 批量出图</summary>
                <div className="studio-fold-body">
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

          {/* 底部向导翻页条 */}
          <div className="studio-wizard-foot">
            <button className="studio-btn" disabled={step === 1} onClick={() => setStep((step - 1) as StepId)}>
              <ArrowLeft />
              上一步
            </button>
            <span className="studio-step-indicator">{step} / 4</span>
            {step < 4 ? (
              <button className="studio-btn studio-primary" onClick={() => setStep((step + 1) as StepId)}>
                下一步
                <ArrowRight />
              </button>
            ) : (
              <button className="studio-btn studio-primary" disabled={!!busy} onClick={() => void run("export", () => exportCover(input, assets))}>
                <Download />
                下载成品
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
