import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultContent, defaultPreset } from "./defaults.ts";
import type { CoverContent, Preset, SceneId, TemplateId } from "./model.ts";

/** Studio choices, kept in the browser. The uploaded base image is not persisted. */
interface StudioState {
  scene: SceneId;
  template: TemplateId;
  content: CoverContent;
  preset: Preset;
  style: string;
  subject: string;
  setScene: (s: SceneId) => void;
  setTemplate: (t: TemplateId) => void;
  setContent: (patch: Partial<CoverContent>) => void;
  setPreset: (patch: Partial<Preset>) => void;
  replacePreset: (p: Preset) => void;
  setStyle: (s: string) => void;
  setSubject: (s: string) => void;
}

export const useStudio = create<StudioState>()(
  persist(
    (set) => ({
      scene: "wechat",
      template: "editorial",
      content: defaultContent,
      preset: defaultPreset,
      style: "minimal",
      subject: "",
      setScene: (scene) => set({ scene }),
      setTemplate: (template) => set({ template }),
      setContent: (patch) => set((s) => ({ content: { ...s.content, ...patch } })),
      setPreset: (patch) => set((s) => ({ preset: { ...s.preset, ...patch } })),
      replacePreset: (preset) => set({ preset: { ...defaultPreset, ...preset } }),
      setStyle: (style) => set({ style }),
      setSubject: (subject) => set({ subject }),
    }),
    { name: "folio-studio", version: 1 },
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
