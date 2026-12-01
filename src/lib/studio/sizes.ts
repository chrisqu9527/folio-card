import type { Rect, SceneId } from "./model.ts";

export interface SceneSpec {
  id: SceneId;
  name: string;
  short: string;
  width: number;
  height: number;
  ratioLabel: string;
  /** Region that must hold the title (WeChat square crop). */
  safe?: Rect;
  /** Region the platform may cover with its own UI. */
  obscured?: Rect;
  note: string;
}

const WECHAT_W = 1800;
const WECHAT_H = 766;
const BILI_W = 1920;
const BILI_H = 1080;

export const scenes: Record<SceneId, SceneSpec> = {
  wechat: {
    id: "wechat",
    name: "公众号头条封面",
    short: "公众号",
    width: WECHAT_W,
    height: WECHAT_H,
    ratioLabel: "2.35:1 · 另出 1:1 方图",
    safe: { x: 0, y: 0, w: WECHAT_H, h: WECHAT_H },
    note: "转发和次条会显示 1:1 方图。标题固定放在左侧方形安全区，导出时一并裁出方图。",
  },
  xhs: {
    id: "xhs",
    name: "小红书封面",
    short: "小红书",
    width: 1242,
    height: 1656,
    ratioLabel: "3:4 竖版",
    note: "信息流里封面很小，标题要大、字要少。",
  },
  bili: {
    id: "bili",
    name: "B站 / 横版视频封面",
    short: "B站",
    width: BILI_W,
    height: BILI_H,
    ratioLabel: "16:9 横版",
    obscured: { x: Math.round(BILI_W * 0.78), y: Math.round(BILI_H * 0.86), w: Math.round(BILI_W * 0.22), h: Math.round(BILI_H * 0.14) },
    note: "右下角会被播放时长遮住，标题和角标都避开这里。",
  },
};

export const sceneList: SceneSpec[] = [scenes.wechat, scenes.xhs, scenes.bili];
