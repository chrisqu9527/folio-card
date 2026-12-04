import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultContent, defaultPreset } from "./defaults.ts";
import { archetypeById, type ArchetypeId } from "./archetypes.ts";
import type { DomainId } from "./suggest.ts";
import type { CoverContent, Preset, SceneId, TemplateId } from "./model.ts";

/** Studio choices, kept in the browser. The uploaded base image is not persisted. */
interface StudioState {
  scene: SceneId;
  template: TemplateId;
  content: CoverContent;
  preset: Preset;
  style: string;
  subject: string;
  /** 视频完整标题（小白最先填的东西；封面字从它提炼，不直接上封面）。 */
  videoTitle: string;
  /** 用户选的领域；null 表示没选，界面按标题自动猜。 */
  domain: DomainId | null;
  /** 会不会露脸：true 露脸、false 不露脸、null 没回答。 */
  onCamera: boolean | null;
  /** 底图风格来源：按第 2 步所选流派原味直出、叠加 FOLIO 画风库、或通用 6 种风格。 */
  styleSource: "archetype" | "library" | "generic";
  libraryNo: string | null;
  promptMode: "distill" | "original";
  /** 工作区模式：默认先拿提示词去生图，或切到代码排字画布。 */
  workspace: "prompt" | "compose";
  /** 85 条真实爆款封面拆解出的 5 大构图原型。 */
  archetype: ArchetypeId;
  /** 提示词用途：只画底图（代码排字）或 GPT 直接出完整封面。 */
  promptTarget: "base" | "direct";
  /** 是否附带角色参考图上传给生图模型。 */
  hasCharRef: boolean;
  /** 角色补充说明（如主角身份、服装或气质）。 */
  characterNote: string;
  /** GPT 直出模式下，是否一次输出当前平台全部尺寸（如 B站 16:9/4:3/3:4）。 */
  allPlatformSizes: boolean;
  setWorkspace: (w: "prompt" | "compose") => void;
  setArchetype: (a: ArchetypeId) => void;
  setScene: (s: SceneId) => void;
  setTemplate: (t: TemplateId) => void;
  setContent: (patch: Partial<CoverContent>) => void;
  setPreset: (patch: Partial<Preset>) => void;
  replacePreset: (p: Preset) => void;
  setStyle: (s: string) => void;
  setSubject: (s: string) => void;
  setVideoTitle: (t: string) => void;
  setDomain: (d: DomainId | null) => void;
  setOnCamera: (v: boolean | null) => void;
  setStyleSource: (s: "archetype" | "library" | "generic") => void;
  setLibraryNo: (no: string | null) => void;
  setPromptMode: (m: "distill" | "original") => void;
  setPromptTarget: (t: "base" | "direct") => void;
  setHasCharRef: (v: boolean) => void;
  setCharacterNote: (s: string) => void;
  setAllPlatformSizes: (v: boolean) => void;
}

/** 首次进入工坊默认选中的原型；画布的模板、配色、字体从它派生，保证第一眼看到的就是这个原型。 */
const DEFAULT_ARCHETYPE: ArchetypeId = "closeup";

function presetForArchetype(id: ArchetypeId, base: Preset): Preset {
  const arch = archetypeById(id);
  return { ...base, ...arch.studioPreset.palette, titleFont: arch.studioPreset.titleFont };
}

export const useStudio = create<StudioState>()(
  persist(
    (set) => ({
      workspace: "prompt",
      archetype: DEFAULT_ARCHETYPE,
      scene: "bili",
      template: archetypeById(DEFAULT_ARCHETYPE).studioPreset.template,
      content: defaultContent,
      preset: presetForArchetype(DEFAULT_ARCHETYPE, defaultPreset),
      style: "minimal",
      subject: "",
      videoTitle: "",
      domain: null,
      onCamera: null,
      styleSource: "archetype",
      libraryNo: null,
      promptMode: "distill",
      promptTarget: "base",
      hasCharRef: false,
      characterNote: "",
      allPlatformSizes: true,
      setWorkspace: (workspace) => set({ workspace }),
      setArchetype: (archetype) => set({ archetype }),
      setScene: (scene) => set({ scene }),
      setTemplate: (template) => set({ template }),
      setContent: (patch) => set((s) => ({ content: { ...s.content, ...patch } })),
      setPreset: (patch) => set((s) => ({ preset: { ...s.preset, ...patch } })),
      replacePreset: (preset) => set({ preset: { ...defaultPreset, ...preset } }),
      setStyle: (style) => set({ style }),
      setSubject: (subject) => set({ subject }),
      setVideoTitle: (videoTitle) => set({ videoTitle }),
      setDomain: (domain) => set({ domain }),
      setOnCamera: (onCamera) => set({ onCamera }),
      setStyleSource: (styleSource) => set({ styleSource }),
      setLibraryNo: (libraryNo) => set({ libraryNo }),
      setPromptMode: (promptMode) => set({ promptMode }),
      setPromptTarget: (promptTarget) => set({ promptTarget }),
      setHasCharRef: (hasCharRef) => set({ hasCharRef }),
      setCharacterNote: (characterNote) => set({ characterNote }),
      setAllPlatformSizes: (allPlatformSizes) => set({ allPlatformSizes }),
    }),
    {
      name: "folio-studio",
      version: 5,
      migrate: (persisted: unknown, version: number) => {
        const st = (persisted && typeof persisted === "object" ? { ...(persisted as Record<string, unknown>) } : {}) as Record<string, unknown>;
        if (version < 4) {
          // 清理早期版本遗留的“科学小课堂 / 水结冰”默认文案，并默认对齐「画无字底图（推荐）」。
          const c = st.content as Partial<CoverContent> | undefined;
          if (!c || c.title === "为什么冰会浮在水面上" || c.tag === "科学小课堂") {
            st.content = { ...defaultContent };
          }
          st.promptTarget = "base";
        }
        if (version < 5) {
          // 旧默认：选中了原型但画布还是米色「全幅留白」默认配色。没改过配色的，按所选原型对齐。
          const p = st.preset as Partial<Preset> | undefined;
          const untouched = !p || (p.paper === defaultPreset.paper && p.ink === defaultPreset.ink && p.accent === defaultPreset.accent);
          if (untouched) {
            const id = (st.archetype as ArchetypeId | undefined) ?? DEFAULT_ARCHETYPE;
            st.preset = presetForArchetype(id, { ...defaultPreset, ...(p ?? {}) });
            st.template = archetypeById(id).studioPreset.template;
          }
        }
        return st as unknown as StudioState;
      },
    },
  ),
);

export function presetToJson(p: Preset): string {
  return JSON.stringify({ app: "folio-studio", version: 1, preset: p }, null, 2);
}

export function presetFromJson(text: string): Preset {
  const data = JSON.parse(text);
  const p = data?.preset ?? data;
  if (!p || typeof p !== "object" || typeof p.ink !== "string") throw new Error("不是有效的 FOLIO 预设文件");
  return { ...defaultPreset, ...p };
}
