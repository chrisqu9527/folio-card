/** 封面工坊共享类型定义。纯数据结构，不依赖 DOM，便于在 Node 中做单元测试。 */

export type PlatformId = "wechat" | "xhs" | "bili" | "douyin" | "channels" | "youtube";
export type Orientation = "wide" | "landscape" | "portrait";
export type SceneId =
  | "wechat"
  | "xhs"
  | "bili"
  | "bili43"
  | "bili34"
  | "douyin34"
  | "douyin43"
  | "channels34"
  | "channels43"
  | "youtube";
export type TemplateId = "editorial" | "split" | "fullbleed" | "notes" | "series";
export type FontId = "serif" | "sans" | "xiaowei" | "huangyou" | "brush";
export type Tone = "light" | "dark";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CoverContent {
  title: string;
  /** Subtitle; in the notes template each line (or ；) becomes a numbered point. */
  subtitle: string;
  /** Column name or category label. */
  tag: string;
  /** Issue number, e.g. "07". Empty hides it. */
  issue: string;
}

export interface Palette {
  paper: string;
  ink: string;
  accent: string;
}

export interface Preset extends Palette {
  titleFont: FontId;
  bodyFont: FontId;
  author: string;
  /** Logo as a data URL, kept in the browser only. */
  logo: string | null;
  aiLabel: boolean;
}

export type TextAlign = "left" | "center" | "right";

export type DrawOp =
  | { kind: "rect"; rect: Rect; color: string; alpha?: number; radius?: number }
  | { kind: "paper"; rect: Rect; color: string }
  | { kind: "grid"; rect: Rect; step: number; color: string; alpha: number }
  | { kind: "image"; rect: Rect; radius?: number }
  | {
      kind: "fade";
      rect: Rect;
      color: string;
      /** Side where the fade is fully opaque. */
      from: "left" | "right" | "top" | "bottom";
    }
  | {
      kind: "text";
      role: "title" | "subtitle" | "tag" | "issue" | "author" | "label" | "ghost" | "point";
      lines: string[];
      x: number;
      /** Top of the first line box. */
      y: number;
      lineHeight: number;
      size: number;
      family: string;
      weight: number;
      color: string;
      alpha?: number;
      align: TextAlign;
      letterSpacing?: number;
    }
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number; color: string; width: number; alpha?: number }
  | { kind: "logo"; rect: Rect };

export interface LayoutInput {
  scene: SceneId;
  template: TemplateId;
  content: CoverContent;
  preset: Preset;
  hasImage: boolean;
  /** Overall brightness of the uploaded image, used by full-bleed fades. */
  imageTone: Tone;
}

export interface LayoutResult {
  width: number;
  height: number;
  ops: DrawOp[];
  /** Title had to be truncated even at minimum size. */
  overflow: boolean;
  /** Bounding box of the title, for safe-zone checks. */
  titleBox: Rect;
}

/** Width of `text` at `size` px in the given family/weight. Canvas in the browser, a stub in tests. */
export type Measure = (text: string, size: number, family: string, weight: number) => number;
