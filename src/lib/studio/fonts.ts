import type { FontId } from "./model.ts";

/**
 * Open-licensed (SIL OFL) Chinese fonts served by Google Fonts with unicode-range slicing,
 * so only the glyphs in use are downloaded. Before a public mainland-China launch, self-host
 * the slices (Google Fonts is unreliable there); only FONT_CSS_HREF needs to change.
 */
export interface FontSpec {
  id: FontId;
  label: string;
  family: string;
  titleWeight: number;
  bodyWeight: number;
  note: string;
}

export const fonts: Record<FontId, FontSpec> = {
  serif: { id: "serif", label: "思源宋体", family: "Noto Serif SC", titleWeight: 900, bodyWeight: 500, note: "编辑感、观点文" },
  sans: { id: "sans", label: "思源黑体", family: "Noto Sans SC", titleWeight: 900, bodyWeight: 400, note: "清楚、通用" },
  xiaowei: { id: "xiaowei", label: "站酷小薇", family: "ZCOOL XiaoWei", titleWeight: 400, bodyWeight: 400, note: "文艺、文化类" },
  huangyou: { id: "huangyou", label: "站酷庆科黄油体", family: "ZCOOL QingKe HuangYou", titleWeight: 400, bodyWeight: 400, note: "冲击感大字、视频封面" },
  brush: { id: "brush", label: "马善政毛笔楷书", family: "Ma Shan Zheng", titleWeight: 400, bodyWeight: 400, note: "书法、国风" },
};

export const fontList: FontSpec[] = Object.values(fonts);

export const FONT_CSS_HREF =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;900&family=Noto+Sans+SC:wght@400;700;900&family=ZCOOL+XiaoWei&family=ZCOOL+QingKe+HuangYou&family=Ma+Shan+Zheng&display=swap";

/** CSS font shorthand for canvas. */
export function cssFont(size: number, family: string, weight: number): string {
  return `${weight} ${Math.round(size)}px "${family}", "Noto Sans SC", sans-serif`;
}
