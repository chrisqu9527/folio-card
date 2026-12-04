import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, ImageDown, ImagePlus, Layers, Pipette, Sparkles, Trash2, Upload } from "lucide-react";
import { brand } from "@/lib/brand";
import { useStudio, presetFromJson, presetToJson } from "@/lib/studio/store";
import { templateList, palettes } from "@/lib/studio/defaults";
import { fontList } from "@/lib/studio/fonts";
import { platformList, platformOf, platforms, scenes } from "@/lib/studio/sizes";
import { archetypeById, viralArchetypes } from "@/lib/studio/archetypes";
import { buildBasePrompt, buildDirectCoverPrompt, styleOptions } from "@/lib/studio/prompt";
import { buildLibraryPrompt } from "@/lib/studio/library";
import { dominantColor, imageTone, renderCover, type BaseTransform } from "@/lib/studio/render";
import { download, ensureFonts, exportBatch, exportCover, layoutWithCanvas } from "@/lib/studio/export";
import { LibraryPicker, entryByNo, libraryImages, picksFor } from "@/components/studio/library-picker";
import type { LayoutInput, PlatformId, Tone } from "@/lib/studio/model";

interface LoadedImage {
  img: HTMLImageElement;
  tone: Tone;
  name: string;
}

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

/** Downscale a logo so it fits in localStorage. */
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

export function CoverStudio() {
  const s = useStudio();
  const [hydrated, setHydrated] = useState(false);
  const [base, setBase] = useState<LoadedImage | null>(null);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  const [transform, setTransform] = useState<BaseTransform>({ scale: 1, offsetX: 0, offsetY: 0 });
  const [overflow, setOverflow] = useState(false);
  const [showSafe, setShowSafe] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [batch, setBatch] = useState("");
  const [error, setError] = useState<string | null>(null);
  // 本地/自带 Key 直连生图测试状态（配置仅存在浏览器 localStorage，不上传服务器）
  const [apiBase, setApiBase] = useState("https://api.openai.com/v1");
  const [apiKey, setApiKey] = useState("");
  const [apiModel, setApiModel] = useState("gpt-image-1");
  const [genBusy, setGenBusy] = useState(false);
  const [genUrl, setGenUrl] = useState<string | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const squareRef = useRef<HTMLCanvasElement>(null);
  const feedRef = useRef<HTMLCanvasElement>(null);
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

  /** 本地测试：直接调用用户提供的 OpenAI/本地 GPT 兼容生图接口。 */
  async function runLocalGenerate() {
    if (!apiBase.trim()) {
      setGenError("请先填写 API Base URL（例如 https://api.openai.com/v1 或本地代理地址）");
      return;
    }
    setGenBusy(true);
    setGenError(null);
    try {
      const size = spec.orientation === "portrait" ? "1024x1536" : "1536x1024";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (apiKey.trim()) headers.Authorization = `Bearer ${apiKey.trim()}`;
      const endpoint = `${apiBase.trim().replace(/\/+$/, "")}/images/generations`;
      const res = await fetch(endpoint, {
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
    } catch (e) {
      setGenError((e as Error).message || "生图请求失败，请检查接口地址、跨域(CORS)或 Key");
    } finally {
      setGenBusy(false);
    }
  }

  /** 把本地测试生成的图片直接载入排字画布并切到排字模式。 */
  async function sendGeneratedToCompose() {
    if (!genUrl) return;
    try {
      const img = await loadImage(genUrl);
      setBase({ img, tone: imageTone(img), name: "AI 生成封面" });
      setTransform({ scale: 1, offsetX: 0, offsetY: 0 });
      s.setWorkspace("compose");
    } catch (e) {
      setGenError((e as Error).message || "载入画布失败");
    }
  }

  const spec = scenes[s.scene] ?? scenes.bili;
  const platform = platformOf(spec.id);
  const template = templateList.find((t) => t.id === s.template)!;
  const input: LayoutInput = useMemo(
    () => ({ scene: spec.id, template: s.template, content: s.content, preset: s.preset, hasImage: !!base, imageTone: base?.tone ?? "light" }),
    [spec.id, s.template, s.content, s.preset, base],
  );
  const assets = useMemo(() => ({ base: base?.img, logo: logoImg ?? undefined, transform }), [base, logoImg, transform]);
  // 在「拿提示词去生图」模式下，只画底图时强制按当前所选平台画幅（fullbleed）出比例，不让局部排版模板偷偷改成 1:1 或 3:4。
  const promptTemplate = s.workspace === "prompt" ? "fullbleed" : s.template;
  const basePrompt = useMemo(
    () =>
      buildBasePrompt({
        scene: spec.id,
        template: promptTemplate,
        style: s.style,
        subject: s.subject,
        hasCharRef: s.hasCharRef,
        characterNote: s.characterNote,
      }),
    [spec.id, promptTemplate, s.style, s.subject, s.hasCharRef, s.characterNote],
  );
  // 画风库条目：优先已选编号，否则取当前平台与模板的精选首条。
  const entry = useMemo(() => entryByNo(s.libraryNo) ?? picksFor(s.template, 1, platform.id)[0], [s.libraryNo, s.template, platform.id]);
  const libPrompt = useMemo(
    () =>
      entry
        ? buildLibraryPrompt({
            entry: { ...entry, creator: entry.creator },
            mode: s.promptMode,
            scene: spec.id,
            template: promptTemplate,
            subject: s.subject,
            hasCharRef: s.hasCharRef,
            characterNote: s.characterNote,
          })
        : null,
    [entry, s.promptMode, spec.id, promptTemplate, s.subject, s.hasCharRef, s.characterNote],
  );
  const useLibrary = s.styleSource === "library" && !!libPrompt;
  const genericStyle = useMemo(() => styleOptions.find((o) => o.id === s.style) ?? styleOptions[0], [s.style]);
  const activeArchetype = useMemo(() => archetypeById(s.archetype), [s.archetype]);
  const directPrompt = useMemo(
    () =>
      buildDirectCoverPrompt({
        scene: spec.id,
        archetype: s.archetype,
        stylePhrase: useLibrary && entry ? `${entry.style}（${entry.excerpt}）` : genericStyle.phrase,
        styleCredit: useLibrary && entry ? `FOLIO #${entry.no}「${entry.title}」@${entry.creator.handle}` : undefined,
        subject: s.subject,
        title: s.content.title,
        hasCharRef: s.hasCharRef,
        characterNote: s.characterNote,
        allPlatformSizes: s.allPlatformSizes,
      }),
    [spec.id, s.archetype, useLibrary, entry, genericStyle, s.subject, s.content.title, s.hasCharRef, s.characterNote, s.allPlatformSizes],
  );
  const activePrompt = s.promptTarget === "direct" ? directPrompt : useLibrary ? libPrompt!.prompt : basePrompt.prompt;

  /** 一键套用当前平台的推荐模板、配色、字体与画风库编号。 */
  function applyPlatformStyle(pid: PlatformId) {
    const rec = platforms[pid].recommended;
    const pal = palettes.find((p) => p.id === rec.paletteId);
    s.setTemplate(rec.template);
    s.setPreset({ ...(pal ? pal.colors : {}), titleFont: rec.titleFont });
    const firstValidNo = rec.libraryNos.find((no) => !!entryByNo(no)) ?? null;
    if (firstValidNo) {
      s.setStyleSource("library");
      s.setLibraryNo(firstValidNo);
    }
  }

  async function downloadReference() {
    if (!entry) return;
    const res = await fetch(entry.covers[0]);
    const blob = await res.blob();
    const ext = (entry.covers[0].split(".").pop() ?? "jpg").split("?")[0];
    download(blob, `FOLIO-${entry.no}-风格参考图.${ext}`);
  }
  const batchTitles = batch.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);

  // Logo lives in the preset as a data URL; decode it for drawing.
  useEffect(() => {
    if (!s.preset.logo) return setLogoImg(null);
    let alive = true;
    loadImage(s.preset.logo).then((img) => alive && setLogoImg(img)).catch(() => alive && setLogoImg(null));
    return () => {
      alive = false;
    };
  }, [s.preset.logo]);

  // Render preview: load glyphs first, then lay out with real metrics.
  useEffect(() => {
    if (!hydrated || s.workspace !== "compose") return;
    const id = ++renderId.current;
    (async () => {
      await ensureFonts(input.preset, Object.values(input.content));
      if (id !== renderId.current || !canvasRef.current) return;
      const layout = layoutWithCanvas(input);
      renderCover(canvasRef.current, layout, assets);
      setOverflow(layout.overflow);
      const sq = squareRef.current;
      if (sq && spec.safe) {
        sq.width = spec.safe.w;
        sq.height = spec.safe.h;
        sq.getContext("2d")!.drawImage(canvasRef.current, spec.safe.x, spec.safe.y, spec.safe.w, spec.safe.h, 0, 0, spec.safe.w, spec.safe.h);
      }
      // 同步绘制 200px 手机信息流模拟缩略图，便于 0.5 秒验收小图可读性。
      const feed = feedRef.current;
      if (feed) {
        const fw = 400;
        const fh = Math.round((fw * spec.height) / spec.width);
        feed.width = fw;
        feed.height = fh;
        feed.getContext("2d")!.drawImage(canvasRef.current, 0, 0, fw, fh);
      }
    })();
  }, [hydrated, s.workspace, input, assets, spec]);

  async function onBaseFile(file: File | undefined | null) {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const img = await loadImage(await readFile(file));
      setBase({ img, tone: imageTone(img), name: file.name || "粘贴的图片" });
      setTransform({ scale: 1, offsetX: 0, offsetY: 0 });
      s.setWorkspace("compose");
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  // Paste an image anywhere on the page.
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

  return (
    <div className="studio">
      <header className="studio-top">
        <a className="studio-back" href="/" aria-label="返回爆款封面首页">
          <ArrowLeft />
          <img src={brand.mark} alt="" width={28} height={28} />
          <span>爆款案例与教程</span>
        </a>
        <strong className="studio-name">
          封面工坊 <small style={{ fontSize: 11, color: "var(--color-brand-gold)", fontWeight: 600 }}>{brand.version}</small>
        </strong>
        <div className="studio-mode-tabs" role="tablist" aria-label="封面工坊模式">
          <button
            role="tab"
            aria-selected={s.workspace === "prompt"}
            className={s.workspace === "prompt" ? "is-on" : ""}
            onClick={() => s.setWorkspace("prompt")}
          >
            1 · 拿提示词去生图
          </button>
          <button
            role="tab"
            aria-selected={s.workspace === "compose"}
            className={s.workspace === "compose" ? "is-on" : ""}
            onClick={() => s.setWorkspace("compose")}
          >
            2 · 拖底图进来排字
          </button>
        </div>
        <span className="studio-tagline">
          {s.workspace === "prompt" ? "选平台和画风、写大概故事，直接复制提示词给 GPT / 即梦出图。" : "已有无字底图？拖进来代码排中文字，自动避开角标并导出 PNG。"}
        </span>
      </header>

      {s.workspace === "prompt" ? (
        <div className="studio-body">
          <aside className="studio-panel" aria-label="封面策划设置">
            <section>
              <h2>1 · 用在哪（平台与尺寸）</h2>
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
              {platform.scenes.length > 1 && (
                <div className="studio-seg" role="group" aria-label="选择平台尺寸">
                  {platform.scenes.map((id) => {
                    const sc = scenes[id];
                    return (
                      <button key={sc.id} aria-pressed={spec.id === sc.id} className={spec.id === sc.id ? "is-on" : ""} onClick={() => s.setScene(sc.id)}>
                        <strong>{sc.sizeLabel}</strong>
                        <small>{sc.ratioLabel}</small>
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="studio-platform-card">
                <p className="studio-note">
                  <strong>{platform.name}调性：</strong>
                  {platform.tone}
                </p>
                <p className="studio-note">
                  <strong>文字建议：</strong>
                  {platform.titleGuide}
                </p>
                <button className="studio-btn" onClick={() => applyPlatformStyle(platform.id)}>
                  <Sparkles />
                  套用「{platform.name}」推荐画风
                </button>
              </div>
            </section>

            <section>
              <h2>2 · 故事与角色</h2>
              <label className="studio-field">
                大概故事 / 画面内容
                <textarea
                  rows={4}
                  value={s.subject}
                  placeholder="写大概故事、人物冲突或想画的场景（例如：范仲淹被贬后写下《岳阳楼记》，站在雨夜城楼上远望洞庭湖）"
                  maxLength={300}
                  onChange={(e) => s.setSubject(e.target.value)}
                />
              </label>
              <label className="studio-field">
                期望主标题（可选，留空则让 GPT 按平台规则自动起 3 个备选）
                <input value={s.content.title} placeholder="例如：他早就知道赢不了" maxLength={40} onChange={(e) => s.setContent({ title: e.target.value })} />
              </label>
              <label className="studio-toggle">
                <input type="checkbox" checked={s.hasCharRef} onChange={(e) => s.setHasCharRef(e.target.checked)} />
                我有角色参考图（复制提示词后，连同角色图一起发给 GPT / 即梦）
              </label>
              {s.hasCharRef && (
                <label className="studio-field">
                  角色补充说明（可选）
                  <input
                    value={s.characterNote}
                    placeholder="例如：穿青衫的中年文官，神情沉郁克制"
                    maxLength={100}
                    onChange={(e) => s.setCharacterNote(e.target.value)}
                  />
                </label>
              )}
            </section>

            <section>
              <h2>3 · 出图方式</h2>
              <div className="studio-seg studio-seg-2" role="radiogroup" aria-label="生成方式">
                <button role="radio" aria-checked={s.promptTarget === "direct"} className={s.promptTarget === "direct" ? "is-on" : ""} onClick={() => s.setPromptTarget("direct")}>
                  <strong>GPT 直接出封面</strong>
                  <small>自主构思画面、写字并避开角标</small>
                </button>
                <button role="radio" aria-checked={s.promptTarget === "base"} className={s.promptTarget === "base" ? "is-on" : ""} onClick={() => s.setPromptTarget("base")}>
                  <strong>只画无字底图</strong>
                  <small>画完拖回“排字模式”代码加字</small>
                </button>
              </div>
              {s.promptTarget === "direct" && platform.scenes.length > 1 && (
                <label className="studio-toggle">
                  <input type="checkbox" checked={s.allPlatformSizes} onChange={(e) => s.setAllPlatformSizes(e.target.checked)} />
                  一次输出「{platform.name}」全部尺寸（{platform.scenes.map((id) => scenes[id].sizeLabel).join(" + ")}）
                </label>
              )}
            </section>
          </aside>

          <main className="studio-stage studio-prompt-stage" aria-label="画风与提示词工作台">
            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <strong>第一步：选 5 大实证爆款构图原型（217 条百万播放样本拆解）</strong>
                  <p className="studio-note">先定高点击构图骨架（景别占比、背景亮度、字数与安全区），再配画风皮肤。当前已选：{activeArchetype.name}（{activeArchetype.outlier}）。</p>
                </div>
              </div>
              <div className="studio-archetypes" role="radiogroup" aria-label="5 大爆款构图原型">
                {viralArchetypes.map((a) => (
                  <button
                    key={a.id}
                    role="radio"
                    aria-checked={s.archetype === a.id}
                    className={s.archetype === a.id ? "is-on" : ""}
                    onClick={() => {
                      s.setArchetype(a.id);
                      s.setTemplate(a.studioTemplate);
                    }}
                  >
                    <div className="studio-arch-thumb">
                      <img src={a.sampleThumb} alt={a.name} loading="lazy" decoding="async" />
                      <span className="studio-arch-badge">{a.outlier}</span>
                      <span className={`studio-arch-guide is-${a.id}`} aria-hidden="true">
                        <i>{a.titlePosLabel}</i>
                      </span>
                    </div>
                    <div className="studio-arch-body">
                      <strong>{a.name}</strong>
                      <span>{a.subjectPosLabel}</span>
                      <small>{a.bestFor}</small>
                    </div>
                  </button>
                ))}
              </div>

              <div className="studio-arch-detail" aria-label="当前原型构图与标题拆解">
                <div className="studio-arch-rules">
                  <div>
                    <em>如何构图</em>
                    <p>{activeArchetype.shotRule}</p>
                  </div>
                  <div>
                    <em>标题放哪</em>
                    <p>{activeArchetype.textRule}</p>
                  </div>
                  <div>
                    <em>配色与安全区</em>
                    <p>{activeArchetype.colorRule}</p>
                  </div>
                </div>
                <div className="studio-arch-examples">
                  {activeArchetype.examples.map((ex) => (
                    <figure key={ex.thumb} className="studio-arch-ex">
                      <img src={ex.thumb} alt={ex.note} loading="lazy" decoding="async" />
                      <figcaption>
                        <b>{ex.views}</b>
                        <span>{ex.note}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <strong>第二步：选画风皮肤（FOLIO 画风库 / 通用风格）</strong>
                  <p className="studio-note">点击大图即可切换画面材质与氛围，系统已按「{platform.name}」把最对味的画风排在前面。</p>
                </div>
                <div className="studio-seg studio-seg-2 studio-compact-seg" role="tablist" aria-label="画风来源">
                  <button role="tab" aria-selected={s.styleSource === "library"} className={s.styleSource === "library" ? "is-on" : ""} onClick={() => s.setStyleSource("library")}>
                    <strong>画风库（{libraryImages.length}）</strong>
                  </button>
                  <button role="tab" aria-selected={s.styleSource === "generic"} className={s.styleSource === "generic" ? "is-on" : ""} onClick={() => s.setStyleSource("generic")}>
                    <strong>通用 6 种</strong>
                  </button>
                </div>
              </div>

              {s.styleSource === "library" ? (
                <div className="studio-wide-library">
                  <LibraryPicker template={s.template} platform={platform.id} selectedNo={entry?.no ?? null} onSelect={(no) => s.setLibraryNo(no)} />
                  {entry && libPrompt && (
                    <div className="studio-entry studio-entry-wide">
                      <img src={entry.covers[0]} alt={entry.title} />
                      <div>
                        <strong>
                          #{entry.no} {entry.title}
                        </strong>
                        <span>{entry.style}</span>
                        <span className="studio-model">
                          推荐模型：<b>{libPrompt.model.label}</b>
                          <em>{libPrompt.model.source === "author" ? "作者标注" : libPrompt.model.source === "inferred" ? "FOLIO 推断" : "未标注"}</em>
                        </span>
                        <a href={entry.sourceUrl} target="_blank" rel="noreferrer">
                          @{entry.creator.handle} · 原帖 <ArrowUpRight />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="studio-chips" role="radiogroup" aria-label="底图风格">
                  {styleOptions.map((o) => (
                    <button key={o.id} role="radio" aria-checked={s.style === o.id} className={s.style === o.id ? "is-on" : ""} onClick={() => s.setStyle(o.id)}>
                      {o.name}
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <strong>第三步：复制提示词发给 GPT / 即梦</strong>
                  <p className="studio-note">
                    {s.promptTarget === "direct"
                      ? "这是一份导演构思型指令：发给 GPT 时附带你的角色参考图，它会先按你的故事构思最佳画面瞬间和短文案，再直接出图。"
                      : "生成无字底图后，直接在这里按 Ctrl+V 粘贴（或点顶部「2 · 拖底图进来排字」），用代码精准排字并导出 PNG。"}
                  </p>
                </div>
                <div className="studio-row">
                  {useLibrary && (
                    <button className="studio-btn" onClick={() => void downloadReference()} title="把原作图当风格参考图一起上传，画风更稳">
                      <ImageDown />
                      下载风格参考图
                    </button>
                  )}
                  <button className="studio-btn studio-primary" onClick={() => void promptCopy.copy(activePrompt)}>
                    {promptCopy.copied ? <Check /> : <Copy />}
                    {promptCopy.copied ? "已复制提示词" : "复制提示词"}
                  </button>
                </div>
              </div>
              <div className="studio-prompt studio-prompt-large">
                <pre tabIndex={0}>{activePrompt}</pre>
              </div>
              <div className="studio-card-foot">
                <span className="studio-note">
                  {useLibrary ? `风格参考来自 FOLIO #${entry!.no} @${entry!.creator.handle}，原作版权归原作者。` : `推荐模型：${basePrompt.model}（${basePrompt.modelNote}）。`}
                </span>
                <button className="studio-btn" onClick={() => s.setWorkspace("compose")}>
                  已有底图？去代码排字导出 →
                </button>
              </div>

              <details className="studio-local-gpt">
                <summary>本地测试 · 直连本地 GPT / OpenAI 兼容生图接口（Key 仅存本机浏览器）</summary>
                <div className="studio-local-gpt-body">
                  <div className="studio-row">
                    <label className="studio-field">
                      API Base URL
                      <input
                        value={apiBase}
                        placeholder="https://api.openai.com/v1 或 http://127.0.0.1:8000/v1"
                        onChange={(e) => saveLocalApi({ apiBase: e.target.value })}
                      />
                    </label>
                    <label className="studio-field">
                      API Key（本地代理无鉴权可留空）
                      <input type="password" value={apiKey} placeholder="sk-..." onChange={(e) => saveLocalApi({ apiKey: e.target.value })} />
                    </label>
                    <label className="studio-field studio-narrow">
                      模型
                      <input value={apiModel} placeholder="gpt-image-1" onChange={(e) => saveLocalApi({ apiModel: e.target.value })} />
                    </label>
                  </div>
                  <div className="studio-row">
                    <button className="studio-btn studio-primary" disabled={genBusy} onClick={() => void runLocalGenerate()}>
                      <Sparkles />
                      {genBusy ? "正在调用生图接口…" : `按当前 ${spec.sizeLabel} 直接测试出图`}
                    </button>
                    {genUrl && (
                      <>
                        <button className="studio-btn" onClick={() => void sendGeneratedToCompose()}>
                          送进「2 · 排字画布」看 200px 体检 →
                        </button>
                        <a className="studio-btn" href={genUrl} download={`FOLIO-${spec.short}-测试封面.png`}>
                          <Download />
                          保存图片
                        </a>
                      </>
                    )}
                  </div>
                  {genError && <p className="studio-note is-warn">{genError}</p>}
                  {genUrl && (
                    <div className="studio-gen-preview">
                      <img src={genUrl} alt="本地 GPT 测试生成封面" />
                    </div>
                  )}
                </div>
              </details>
            </section>
          </main>
        </div>
      ) : (
      <div className="studio-body">
        <aside className="studio-panel" aria-label="封面设置">
          <section>
            <h2>1 · 用在哪（平台与尺寸）</h2>
            <div className="studio-platforms" role="group" aria-label="选择发布平台">
              {platformList.map((p) => (
                <button
                  key={p.id}
                  aria-pressed={platform.id === p.id}
                  className={platform.id === p.id ? "is-on" : ""}
                  onClick={() => {
                    if (platform.id !== p.id) {
                      s.setScene(p.scenes[0]);
                      // 切换平台时，若当前画风不在新平台推荐池里，自动切到新平台首选画风。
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
            {platform.scenes.length > 1 && (
              <div className="studio-seg" role="group" aria-label="选择平台尺寸">
                {platform.scenes.map((id) => {
                  const sc = scenes[id];
                  return (
                    <button key={sc.id} aria-pressed={spec.id === sc.id} className={spec.id === sc.id ? "is-on" : ""} onClick={() => s.setScene(sc.id)}>
                      <strong>{sc.sizeLabel}</strong>
                      <small>{sc.ratioLabel}</small>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="studio-platform-card">
              <p className="studio-note">
                <strong>{platform.name}调性：</strong>
                {platform.tone}
              </p>
              <p className="studio-note">
                <strong>文字建议：</strong>
                {platform.titleGuide}
              </p>
              <p className="studio-note">{spec.note}</p>
              <button className="studio-btn" onClick={() => applyPlatformStyle(platform.id)}>
                <Sparkles />
                套用「{platform.name}」推荐模板与画风
              </button>
            </div>
          </section>

          <section>
            <h2>2 · 选模板</h2>
            <div className="studio-templates">
              {templateList.map((t) => (
                <button
                  key={t.id}
                  aria-pressed={s.template === t.id}
                  className={s.template === t.id ? "is-on" : ""}
                  onClick={() => {
                    s.setTemplate(t.id);
                    s.setPreset({ titleFont: t.titleFont });
                  }}
                >
                  <strong>{t.name}</strong>
                  <span>{t.summary}</span>
                  <em>{t.needsImage === "no" ? "不用底图" : t.needsImage === "yes" ? "需要底图" : "底图可选"}</em>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2>3 · 写文字</h2>
            <label className="studio-field">
              主标题
              <textarea rows={2} value={s.content.title} maxLength={60} onChange={(e) => s.setContent({ title: e.target.value })} />
              <small>想手动换行就按回车。</small>
            </label>
            <label className="studio-field">
              {s.template === "notes" ? "要点（每行一条，最多 3 条）" : "副标题"}
              <textarea rows={s.template === "notes" ? 3 : 2} value={s.content.subtitle} maxLength={160} onChange={(e) => s.setContent({ subtitle: e.target.value })} />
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
          </section>

          <section>
            <h2>4 · 底图</h2>
            <p className="studio-note">选一种画风，复制提示词去即梦、豆包或 GPT 生成，再把图拖进来（也可以直接粘贴）。</p>
            <div className="studio-seg studio-seg-2" role="tablist" aria-label="画风来源">
              <button role="tab" aria-selected={s.styleSource === "library"} className={s.styleSource === "library" ? "is-on" : ""} onClick={() => s.setStyleSource("library")}>
                <strong>从画风库选</strong>
                <small>{libraryImages.length} 条图像画风</small>
              </button>
              <button role="tab" aria-selected={s.styleSource === "generic"} className={s.styleSource === "generic" ? "is-on" : ""} onClick={() => s.setStyleSource("generic")}>
                <strong>通用风格</strong>
                <small>6 种基础画风</small>
              </button>
            </div>

            {s.styleSource === "library" ? (
              <>
                <LibraryPicker template={s.template} platform={platform.id} selectedNo={entry?.no ?? null} onSelect={(no) => s.setLibraryNo(no)} />
                {entry && libPrompt && (
                  <div className="studio-entry">
                    <img src={entry.covers[0]} alt={entry.title} />
                    <div>
                      <strong>
                        #{entry.no} {entry.title}
                      </strong>
                      <span>{entry.style}</span>
                      <span className="studio-model">
                        推荐模型：<b>{libPrompt.model.label}</b>
                        <em>{libPrompt.model.source === "author" ? "作者标注" : libPrompt.model.source === "inferred" ? "FOLIO 推断" : "未标注"}</em>
                      </span>
                      <a href={entry.sourceUrl} target="_blank" rel="noreferrer">
                        @{entry.creator.handle} · 原帖 <ArrowUpRight />
                      </a>
                    </div>
                  </div>
                )}
                <div className="studio-seg studio-seg-2" role="radiogroup" aria-label="提示词写法">
                  <button role="radio" aria-checked={s.promptMode === "distill"} className={s.promptMode === "distill" ? "is-on" : ""} onClick={() => s.setPromptMode("distill")}>
                    <strong>提炼画风</strong>
                    <small>只取风格，不会带字（推荐）</small>
                  </button>
                  <button role="radio" aria-checked={s.promptMode === "original"} className={s.promptMode === "original" ? "is-on" : ""} onClick={() => s.setPromptMode("original")}>
                    <strong>原作者提示词</strong>
                    <small>原文填好槽位，追加封面要求</small>
                  </button>
                </div>
                {s.promptMode === "original" && libPrompt?.textWarning && (
                  <p className="studio-note is-warn">这条原提示词要求画文字，已追加“忽略文字”。如果出图还是带字，换成“提炼画风”。</p>
                )}
              </>
            ) : (
              <div className="studio-chips" role="radiogroup" aria-label="底图风格">
                {styleOptions.map((o) => (
                  <button key={o.id} role="radio" aria-checked={s.style === o.id} className={s.style === o.id ? "is-on" : ""} onClick={() => s.setStyle(o.id)}>
                    {o.name}
                  </button>
                ))}
              </div>
            )}

            <label className="studio-field">
              大概故事 / 画面内容
              <textarea
                rows={3}
                value={s.subject}
                placeholder="写大概故事、人物冲突或想画的场景（例如：李白三次求官碰壁后大笑离去，身旁散落诗稿）"
                maxLength={300}
                onChange={(e) => s.setSubject(e.target.value)}
              />
            </label>
            <label className="studio-toggle">
              <input type="checkbox" checked={s.hasCharRef} onChange={(e) => s.setHasCharRef(e.target.checked)} />
              我有角色参考图（复制提示词后，把角色图一起发给 GPT / 即梦）
            </label>
            {s.hasCharRef && (
              <label className="studio-field">
                角色补充说明（可选）
                <input
                  value={s.characterNote}
                  placeholder="例如：穿青衫的年轻书生，眼神带着不甘与倔强"
                  maxLength={100}
                  onChange={(e) => s.setCharacterNote(e.target.value)}
                />
              </label>
            )}
            <div className="studio-seg studio-seg-2" role="radiogroup" aria-label="生成方式">
              <button role="radio" aria-checked={s.promptTarget === "base"} className={s.promptTarget === "base" ? "is-on" : ""} onClick={() => s.setPromptTarget("base")}>
                <strong>只画底图</strong>
                <small>无字底图，回这里代码排字</small>
              </button>
              <button role="radio" aria-checked={s.promptTarget === "direct"} className={s.promptTarget === "direct" ? "is-on" : ""} onClick={() => s.setPromptTarget("direct")}>
                <strong>GPT 直接出封面</strong>
                <small>自动带平台调性、字数与安全区</small>
              </button>
            </div>
            {s.promptTarget === "direct" && platform.scenes.length > 1 && (
              <label className="studio-toggle">
                <input type="checkbox" checked={s.allPlatformSizes} onChange={(e) => s.setAllPlatformSizes(e.target.checked)} />
                一次输出「{platform.name}」全部尺寸（{platform.scenes.map((id) => scenes[id].sizeLabel).join(" + ")}）
              </label>
            )}
            <div className="studio-prompt">
              <pre tabIndex={0}>{activePrompt}</pre>
              <div className="studio-prompt-foot">
                <span>
                  {s.promptTarget === "direct" ? (
                    <small>适合 GPT Image / 即梦直接出完整封面，附带角色参考图即可保持人物一致</small>
                  ) : useLibrary ? (
                    <small>{libPrompt!.model.basis}</small>
                  ) : (
                    <>
                      推荐：<strong>{basePrompt.model}</strong>
                      <small>（{basePrompt.modelNote}；FOLIO 推断，非实测）</small>
                    </>
                  )}
                </span>
                <div className="studio-row">
                  {useLibrary && (
                    <button className="studio-btn" onClick={() => void downloadReference()} title="把原作图当风格参考图一起上传，画风更稳">
                      <ImageDown />
                      参考图
                    </button>
                  )}
                  <button className="studio-btn" onClick={() => void promptCopy.copy(activePrompt)}>
                    {promptCopy.copied ? <Check /> : <Copy />}
                    {promptCopy.copied ? "已复制" : "复制提示词"}
                  </button>
                </div>
              </div>
            </div>
            {useLibrary && <p className="studio-note">小技巧：把“参考图”和提示词一起交给 GPT Image、Nano Banana 或即梦，画风最接近原作。原作版权归 @{entry!.creator.handle}，仅作风格参考。</p>}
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
              <span>{base ? `已载入：${base.name}（点击更换）` : "点击、拖入或粘贴底图"}</span>
            </label>
            {base && (
              <div className="studio-sliders">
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
                  <button className="studio-btn" onClick={() => s.setPreset({ accent: dominantColor(base.img) })}>
                    <Pipette />
                    用底图主色做强调色
                  </button>
                  <button className="studio-btn" onClick={() => setBase(null)}>
                    <Trash2 />
                    移除底图
                  </button>
                </div>
              </div>
            )}
          </section>

          <section>
            <h2>5 · 我的号</h2>
            <div className="studio-swatches">
              {palettes.map((p) => (
                <button key={p.id} title={p.name} onClick={() => s.setPreset(p.colors)} aria-label={`配色：${p.name}`}>
                  <i style={{ background: p.colors.paper }} />
                  <i style={{ background: p.colors.ink }} />
                  <i style={{ background: p.colors.accent }} />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
            <div className="studio-row studio-colors">
              {(["paper", "ink", "accent"] as const).map((k) => (
                <label key={k}>
                  {{ paper: "底色", ink: "文字", accent: "强调" }[k]}
                  <input type="color" value={s.preset[k]} onChange={(e) => s.setPreset({ [k]: e.target.value })} />
                </label>
              ))}
            </div>
            <div className="studio-row">
              <label className="studio-field">
                标题字体
                <select value={s.preset.titleFont} onChange={(e) => s.setPreset({ titleFont: e.target.value as typeof s.preset.titleFont })}>
                  {fontList.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label} · {f.note}
                    </option>
                  ))}
                </select>
              </label>
              <label className="studio-field">
                正文字体
                <select value={s.preset.bodyFont} onChange={(e) => s.setPreset({ bodyFont: e.target.value as typeof s.preset.bodyFont })}>
                  {fontList
                    .filter((f) => f.id === "sans" || f.id === "serif" || f.id === "xiaowei")
                    .map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <label className="studio-field">
              署名
              <input value={s.preset.author} placeholder="例如：公众号 · AI博物志" maxLength={30} onChange={(e) => s.setPreset({ author: e.target.value })} />
            </label>
            <div className="studio-row">
              <label className="studio-btn studio-file">
                <Upload />
                {s.preset.logo ? "更换 Logo" : "上传 Logo"}
                <input type="file" accept="image/*" onChange={(e) => void onLogoFile(e)} />
              </label>
              {s.preset.logo && (
                <button className="studio-btn" onClick={() => s.setPreset({ logo: null })}>
                  <Trash2 />
                  去掉 Logo
                </button>
              )}
            </div>
            <label className="studio-toggle">
              <input type="checkbox" checked={s.preset.aiLabel} onChange={(e) => s.setPreset({ aiLabel: e.target.checked })} />
              加“AI 生成”角标（平台要求标注 AI 内容时打开）
            </label>
            <div className="studio-row">
              <button className="studio-btn" onClick={() => download(new Blob([presetToJson(s.preset)], { type: "application/json" }), "FOLIO-我的号.json")}>
                导出预设
              </button>
              <label className="studio-btn studio-file">
                导入预设
                <input type="file" accept="application/json,.json" onChange={(e) => void onPresetImport(e)} />
              </label>
            </div>
          </section>

          <section>
            <h2>6 · 批量出图</h2>
            <label className="studio-field">
              一行一个标题，按当前模板和“我的号”一次导出
              <textarea rows={4} value={batch} placeholder={"第一期标题\n第二期标题\n第三期标题"} onChange={(e) => setBatch(e.target.value)} />
            </label>
            <button
              className="studio-btn"
              disabled={!batchTitles.length || !!busy}
              onClick={() => void run("batch", () => exportBatch(input, assets, batchTitles, (n) => setBusy(`batch ${n}/${batchTitles.length}`)))}
            >
              <Layers />
              {busy?.startsWith("batch") ? `正在导出 ${busy.slice(6)}` : `批量导出 ${batchTitles.length || ""} 张（zip）`}
            </button>
          </section>
        </aside>

        <main className="studio-stage" aria-label="封面预览">
          <div className="studio-stage-bar">
            <div>
              <strong>{spec.name}</strong>
              <span>
                {spec.width} × {spec.height} px · {template.name}
              </span>
            </div>
            <label className="studio-toggle">
              <input type="checkbox" checked={showSafe} onChange={(e) => setShowSafe(e.target.checked)} />
              显示安全区
            </label>
            <button className="studio-btn studio-primary" disabled={!!busy} onClick={() => void run("export", () => exportCover(input, assets))}>
              <Download />
              {busy === "export" ? "正在导出…" : spec.safe ? "下载头条图 + 方图" : "下载 PNG"}
            </button>
          </div>

          <div className="studio-canvas-wrap" style={{ aspectRatio: `${spec.width} / ${spec.height}`, maxWidth: spec.orientation === "portrait" ? 520 : undefined }}>
            <canvas ref={canvasRef} className="studio-canvas" aria-label="封面预览图" />
            {showSafe && spec.safe && (
              <div className="studio-safe" style={{ left: pct(spec.safe.x, spec.width), top: pct(spec.safe.y, spec.height), width: pct(spec.safe.w, spec.width), height: pct(spec.safe.h, spec.height) }}>
                <span>方图安全区</span>
              </div>
            )}
            {showSafe && spec.obscured && (
              <div className="studio-obscured" style={{ left: pct(spec.obscured.x, spec.width), top: pct(spec.obscured.y, spec.height), width: pct(spec.obscured.w, spec.width), height: pct(spec.obscured.h, spec.height) }}>
                <span>{spec.obscuredLabel ?? "界面遮挡"}</span>
              </div>
            )}
          </div>

          <div className="studio-messages" aria-live="polite">
            {overflow && <p className="is-warn">标题太长，已在最小字号下截断。建议缩短到 20 字以内。</p>}
            {template.needsImage === "yes" && !base && <p>这个模板需要底图。现在显示的是占位色块，导出也能用，但加上底图效果更好。</p>}
            {error && <p className="is-warn">{error}</p>}
          </div>

          <div className="studio-feed-sim" aria-label="200px 手机信息流真实模拟">
            <div className="studio-feed-card">
              <div className="studio-feed-thumb">
                <canvas ref={feedRef} aria-label="200px 手机缩略图预览" />
                {spec.orientation !== "wide" && <span className="studio-feed-badge">12:34</span>}
              </div>
              <div className="studio-feed-meta">
                <strong>{s.content.title.trim() || "在这里写标题"}</strong>
                <span>{platform.name} · 200px 手机信息流真实大小</span>
              </div>
            </div>
            <p className="studio-note">
              <strong>0.5 秒体检：</strong>缩到 200px 宽时，主视觉、人物表情和大字能否一眼看清？右下角有没有被时长角标挡住？
            </p>
          </div>

          {spec.safe && (
            <div className="studio-square">
              <canvas ref={squareRef} aria-label="方图预览" />
              <p>转发和次条显示的方图（自动从左侧裁出）</p>
            </div>
          )}
        </main>
      </div>
      )}
    </div>
  );
}
