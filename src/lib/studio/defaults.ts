import type { CoverContent, Palette, Preset, TemplateId } from "./model.ts";

export const palettes: { id: string; name: string; colors: Palette }[] = [
  { id: "folio", name: "纸墨", colors: { paper: "#f6f3eb", ink: "#26312d", accent: "#b8995b" } },
  { id: "cinnabar", name: "朱砂", colors: { paper: "#f4efe6", ink: "#1f1d1a", accent: "#b23a2b" } },
  { id: "indigo", name: "靛青", colors: { paper: "#eef1f2", ink: "#1d2a35", accent: "#2f5d8a" } },
  { id: "moss", name: "苔绿", colors: { paper: "#f1f0e6", ink: "#283126", accent: "#5f7a3a" } },
  { id: "night", name: "夜读", colors: { paper: "#1d211f", ink: "#f1ede2", accent: "#d9b66b" } },
];

export const defaultPreset: Preset = {
  ...palettes[0].colors,
  titleFont: "serif",
  bodyFont: "sans",
  author: "",
  logo: null,
  aiLabel: false,
};

export const defaultContent: CoverContent = {
  title: "为什么冰会浮在水面上",
  subtitle: "水结冰后体积变大；同样质量下密度更小；所以冰浮在水上",
  tag: "科学小课堂",
  issue: "07",
};

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  summary: string;
  needsImage: "no" | "yes" | "optional";
  /** Suggested title font for this template. */
  titleFont: Preset["titleFont"];
}

export const templateList: TemplateMeta[] = [
  { id: "editorial", name: "编辑大字", summary: "纸面大字，像杂志和书封。不需要底图，最快。", needsImage: "optional", titleFont: "serif" },
  { id: "split", name: "半幅插画", summary: "一半插画一半标题，文章和视频封面都适用。", needsImage: "yes", titleFont: "serif" },
  { id: "fullbleed", name: "全幅留白", summary: "底图铺满，标题压在留白处，适合氛围和文化类。", needsImage: "yes", titleFont: "xiaowei" },
  { id: "notes", name: "手绘知识卡", summary: "标题加三条要点，适合干货和科普。", needsImage: "optional", titleFont: "sans" },
  { id: "series", name: "系列栏目", summary: "固定栏目色块加期数，适合连载和系列视频。", needsImage: "optional", titleFont: "huangyou" },
];
