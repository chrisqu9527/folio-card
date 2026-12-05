import { a as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as ImageDown, D as Download, I as ArrowRight, L as ArrowLeft, O as Copy, P as Check, S as ImagePlus, _ as MessageCircle, a as Trash2, b as Layers, d as Search, g as Pipette, h as Play, i as TriangleAlert, j as CircleCheck, k as CircleX, m as RefreshCw, n as WandSparkles, o as Sparkles, r as Upload, s as Smartphone, t as X, u as Share2, v as Maximize2, w as Heart } from "../_libs/lucide-react.mjs";
import { a as brand, i as fonts, n as cssFont, r as fontList } from "./router-CTD_n_Nb.mjs";
import { a as presetFromJson, c as useStudio, i as palettes, l as viralArchetypes, n as defaultContent, o as presetToJson, r as guidedExamples, s as templateList, t as archetypeById } from "./store-W6tO25IM.mjs";
import { t as require_lib } from "../_libs/jszip+[...].mjs";
import { o as folio, u as styleKits } from "./style-kits-3J2Ta_9W.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/studio-Cv3XWPwt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_lib = /* @__PURE__ */ __toESM(require_lib());
var import_jsx_runtime = require_jsx_runtime();
/**
* 浏览器本地 IndexedDB 静默暂存工具（0 服务器存储成本）。
* 仅用于防止用户手滑刷新页面时丢失刚刚上传或生成的底图/角色参考图；
* 任何浏览器隐私模式或配额限制错误均静默忽略，不影响主流程。
*/
var DB_NAME = "folio-studio-local";
var STORE_NAME = "assets";
function openDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("indexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}
async function saveLocalAsset(key, asset) {
	try {
		const db = await openDb();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			const store = tx.objectStore(STORE_NAME);
			if (asset) store.put(asset, key);
			else store.delete(key);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function loadLocalAsset(key) {
	try {
		const db = await openDb();
		const result = await new Promise((resolve, reject) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(key);
			req.onsuccess = () => resolve(req.result ?? null);
			req.onerror = () => reject(req.error);
		});
		db.close();
		return result;
	} catch {
		return null;
	}
}
var WECHAT_W = 1800;
var WECHAT_H = 766;
var BILI_W = 1920;
var BILI_H = 1080;
var LAND_43_W = 1600;
var LAND_43_H = 1200;
var PORT_34_W = 1200;
var PORT_34_H = 1600;
var platforms = {
	bili: {
		id: "bili",
		name: "B站",
		short: "B站",
		scenes: [
			"bili",
			"bili43",
			"bili34"
		],
		tone: "电影叙事感与强戏剧冲突，高对比光影、人物微表情或视觉隐喻突出，有故事悬念和点击欲",
		titleGuide: "主文案 4–8 字（最多 10 字，1–2 行），禁止复读视频原标题，用悬念、反差或结果与标题形成信息差；全图文字不超过 2 色",
		designRule: "手机双列主力看 4:3，16:9 需把核心主体与文字收拢在横向居中 75% 区域以防裁切；避开右下角时长与底部 18% 播放/弹幕区",
		recommended: {
			template: "fullbleed",
			paletteId: "night",
			titleFont: "huangyou",
			libraryNos: [
				"016",
				"031",
				"062",
				"076",
				"077",
				"014",
				"370",
				"058",
				"136",
				"086",
				"026",
				"029"
			]
		}
	},
	xhs: {
		id: "xhs",
		name: "小红书",
		short: "小红书",
		scenes: ["xhs"],
		tone: "高级杂志感、日杂手账或纸感干货卡片，干净有呼吸感、强获得感与情绪共鸣，拒绝油腻发光字和廉价粗黑描边",
		titleGuide: "主标题 6–12 字（允许 2–3 行，通过 2:1 字号差与单色荧光高亮词建立节奏），可配一行极简眉题或短标签",
		designRule: "3:4 竖屏信息流优先上文下图、杂志字图穿插或干货分点卡片，四周留足呼吸感，第一眼看清主题与质感",
		recommended: {
			template: "editorial",
			paletteId: "folio",
			titleFont: "serif",
			libraryNos: [
				"092",
				"086",
				"073",
				"090",
				"183",
				"010",
				"063",
				"131",
				"083",
				"070",
				"011",
				"117"
			]
		}
	},
	douyin: {
		id: "douyin",
		name: "抖音",
		short: "抖音",
		scenes: ["douyin34", "douyin43"],
		tone: "1 秒视觉爆点与强情绪冲击，主体更近更聚焦、色彩反差明快、人物表情与动作张力拉满",
		titleGuide: "主文案 5–9 字，短促有力、直给情绪反转或痛点结论，字号醒目确保快速滑屏时一秒读完",
		designRule: "支持 3:4 竖版与 4:3 横版；核心主体与大字锁定在中上视觉区，3:4 避让底部 20% 文案区，4:3 避让底部 15% 信息栏",
		recommended: {
			template: "series",
			paletteId: "cinnabar",
			titleFont: "huangyou",
			libraryNos: [
				"113",
				"049",
				"109",
				"119",
				"050",
				"016",
				"020",
				"062",
				"076",
				"118",
				"092",
				"056"
			]
		}
	},
	channels: {
		id: "channels",
		name: "视频号",
		short: "视频号",
		scenes: ["channels34", "channels43"],
		tone: "体面克制、稳重有质感，面向微信熟人转发与信息流，比抖音更沉稳高级、比 B 站更直白一眼看懂",
		titleGuide: "主标题 6–10 字，清晰大方、字号友好，适配微信信息流与转发小卡片阅读，不浮夸不喊口号",
		designRule: "支持 3:4 竖版与 4:3 横版；图文分离清晰、对比度高，避让底部 15% 卡片信息区",
		recommended: {
			template: "split",
			paletteId: "indigo",
			titleFont: "serif",
			libraryNos: [
				"058",
				"016",
				"070",
				"083",
				"011",
				"073",
				"031",
				"086",
				"136",
				"092",
				"072",
				"370"
			]
		}
	},
	wechat: {
		id: "wechat",
		name: "公众号",
		short: "公众号",
		scenes: ["wechat"],
		tone: "自然光杂志实拍、破次元柔光互动或系列化 3D 品牌横幅，克制高级，优先真实照片/产品实拍避免纯 AI 整图限流",
		titleGuide: "大号只写 1 个产品名或 2–4 字栏目词（如 Douyin CLI / 干货）；新号/中小号用左文右图排 12–19 字左对齐粗体标题 + 1 个关键词重点色",
		designRule: "2.35:1（900×383）头条封面同时要兼顾转发/次条的 1:1 方图裁切，建议文字与主体清晰分区或一图双排",
		recommended: {
			template: "split",
			paletteId: "folio",
			titleFont: "sans",
			libraryNos: [
				"058",
				"070",
				"083",
				"136",
				"011",
				"072",
				"086",
				"073",
				"022",
				"051",
				"092",
				"020"
			]
		}
	},
	youtube: {
		id: "youtube",
		name: "YouTube",
		short: "YouTube",
		scenes: ["youtube"],
		tone: "85 条实证高倍率爆款审美：纯黑压暗背景 + 贴脸特写 + 正红高亮数字，或 90% 纯白白板/红蓝地缘证据图，0.5 秒手机缩略图可读",
		titleGuide: "0–4 个英文词（高震撼画面可 0 字），用倒计时/反常识反差与原标题形成信息差，严禁超过 5 词",
		designRule: "16:9 横屏（1920×1080），右下角 22%×22% 严格留空避让时长角标，200px 手机缩略图下主文字与人脸一眼看清",
		recommended: {
			template: "fullbleed",
			paletteId: "night",
			titleFont: "sans",
			libraryNos: [
				"016",
				"062",
				"076",
				"031",
				"072",
				"083",
				"014",
				"077",
				"136",
				"113",
				"049",
				"020"
			]
		}
	}
};
var platformList = [
	platforms.bili,
	platforms.xhs,
	platforms.douyin,
	platforms.channels,
	platforms.youtube,
	platforms.wechat
];
var scenes = {
	wechat: {
		id: "wechat",
		platform: "wechat",
		orientation: "wide",
		name: "公众号头条封面",
		short: "公众号",
		sizeLabel: "2.35:1",
		width: WECHAT_W,
		height: WECHAT_H,
		ratioLabel: "2.35:1 · 另出 1:1 方图",
		safe: {
			x: 0,
			y: 0,
			w: WECHAT_H,
			h: WECHAT_H
		},
		note: "转发和次条会显示 1:1 方图。标题固定放在左侧方形安全区，导出时一并裁出方图。"
	},
	xhs: {
		id: "xhs",
		platform: "xhs",
		orientation: "portrait",
		name: "小红书封面",
		short: "小红书",
		sizeLabel: "3:4",
		width: 1242,
		height: 1656,
		ratioLabel: "3:4 竖版",
		note: "信息流里封面偏小，标题要分级清晰、四周留足呼吸感，避免廉价描边。"
	},
	bili: {
		id: "bili",
		platform: "bili",
		orientation: "landscape",
		name: "B站横版封面（16:9）",
		short: "B站16:9",
		sizeLabel: "16:9",
		width: BILI_W,
		height: BILI_H,
		ratioLabel: "16:9 横版",
		obscured: {
			x: Math.round(BILI_W * .78),
			y: Math.round(BILI_H * .86),
			w: Math.round(BILI_W * .22),
			h: Math.round(BILI_H * .14)
		},
		obscuredLabel: "时长遮挡",
		note: "播放页与 PC 端主力尺寸；右下角会被时长角标遮住，标题和核心主体避开这里。"
	},
	bili43: {
		id: "bili43",
		platform: "bili",
		orientation: "landscape",
		name: "B站手机双列封面（4:3）",
		short: "B站4:3",
		sizeLabel: "4:3",
		width: LAND_43_W,
		height: LAND_43_H,
		ratioLabel: "4:3 双列主力",
		obscured: {
			x: 0,
			y: Math.round(LAND_43_H * .82),
			w: LAND_43_W,
			h: Math.round(LAND_43_H * .18)
		},
		obscuredLabel: "播放量/时长区",
		note: "B站手机端双列推荐流主力尺寸。底部 18% 会叠加播放量、弹幕与时长条，文字与人脸抬高到中上安全区。"
	},
	bili34: {
		id: "bili34",
		platform: "bili",
		orientation: "portrait",
		name: "B站竖版封面（3:4）",
		short: "B站3:4",
		sizeLabel: "3:4",
		width: PORT_34_W,
		height: PORT_34_H,
		ratioLabel: "3:4 竖版",
		obscured: {
			x: 0,
			y: Math.round(PORT_34_H * .82),
			w: PORT_34_W,
			h: Math.round(PORT_34_H * .18)
		},
		obscuredLabel: "底部信息遮挡",
		note: "适配 B站手机竖屏推荐流。底部 18% 为信息与互动遮挡区，标题自动避开底部。"
	},
	douyin34: {
		id: "douyin34",
		platform: "douyin",
		orientation: "portrait",
		name: "抖音竖版封面（3:4）",
		short: "抖音3:4",
		sizeLabel: "3:4",
		width: PORT_34_W,
		height: PORT_34_H,
		ratioLabel: "3:4 竖版",
		obscured: {
			x: 0,
			y: Math.round(PORT_34_H * .8),
			w: PORT_34_W,
			h: Math.round(PORT_34_H * .2)
		},
		obscuredLabel: "抖音底部文案区",
		note: "抖音竖屏与图文主力尺寸。底部 20% 易被标题文案与标签遮挡，视觉中心和大字保持在中上区域。"
	},
	douyin43: {
		id: "douyin43",
		platform: "douyin",
		orientation: "landscape",
		name: "抖音横版封面（4:3）",
		short: "抖音4:3",
		sizeLabel: "4:3",
		width: LAND_43_W,
		height: LAND_43_H,
		ratioLabel: "4:3 横版",
		obscured: {
			x: 0,
			y: Math.round(LAND_43_H * .85),
			w: LAND_43_W,
			h: Math.round(LAND_43_H * .15)
		},
		obscuredLabel: "底部信息栏",
		note: "抖音中长视频与精选推荐流横版尺寸。主体和短句大字靠中上，避开底边 15% 信息条。"
	},
	channels34: {
		id: "channels34",
		platform: "channels",
		orientation: "portrait",
		name: "视频号竖版封面（3:4）",
		short: "视频号3:4",
		sizeLabel: "3:4",
		width: PORT_34_W,
		height: PORT_34_H,
		ratioLabel: "3:4 竖版",
		obscured: {
			x: 0,
			y: Math.round(PORT_34_H * .85),
			w: PORT_34_W,
			h: Math.round(PORT_34_H * .15)
		},
		obscuredLabel: "底部信息区",
		note: "视频号竖屏信息流主力尺寸。风格稳重体面、字号大方，避开底部 15% 账号信息区。"
	},
	channels43: {
		id: "channels43",
		platform: "channels",
		orientation: "landscape",
		name: "视频号横版封面（4:3）",
		short: "视频号4:3",
		sizeLabel: "4:3",
		width: LAND_43_W,
		height: LAND_43_H,
		ratioLabel: "4:3 横版",
		obscured: {
			x: 0,
			y: Math.round(LAND_43_H * .85),
			w: LAND_43_W,
			h: Math.round(LAND_43_H * .15)
		},
		obscuredLabel: "底部信息区",
		note: "视频号横屏与微信转发卡片主力尺寸。构图克制清晰，文字完整留在底边 15% 安全区之上。"
	},
	youtube: {
		id: "youtube",
		platform: "youtube",
		orientation: "landscape",
		name: "YouTube 封面（16:9）",
		short: "YouTube",
		sizeLabel: "16:9",
		width: BILI_W,
		height: BILI_H,
		ratioLabel: "16:9 横版",
		obscured: {
			x: Math.round(BILI_W * .78),
			y: Math.round(BILI_H * .78),
			w: Math.round(BILI_W * .22),
			h: Math.round(BILI_H * .22)
		},
		obscuredLabel: "时长角标（22%安全区）",
		note: "实证 92.9% 高倍率爆款严格避让右下角 22%×22% 区域；200px 手机缩略图 0.5 秒一眼看懂。"
	}
};
Object.values(scenes);
/** 根据当前尺寸获取所属平台档案。 */
function platformOf(scene) {
	return platforms[scenes[scene].platform];
}
function overlaps(a, b) {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function luminance(hex) {
	const m = hex.trim().match(/^#([0-9a-f]{6})$/i);
	if (!m) return .5;
	const n = parseInt(m[1], 16);
	const ch = [
		n >> 16 & 255,
		n >> 8 & 255,
		n & 255
	].map((v) => {
		const s = v / 255;
		return s <= .03928 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
	});
	return .2126 * ch[0] + .7152 * ch[1] + .0722 * ch[2];
}
function contrastRatio(hexA, hexB) {
	const a = luminance(hexA);
	const b = luminance(hexB);
	const hi = Math.max(a, b);
	const lo = Math.min(a, b);
	return (hi + .05) / (lo + .05);
}
function contrastFromLuminance(lumA, lumB) {
	const hi = Math.max(lumA, lumB);
	const lo = Math.min(lumA, lumB);
	return (hi + .05) / (lo + .05);
}
/**
* 200px 手机端实时红绿灯打分体检：
* 检查标题字数、平台安全区遮挡、标题框下方真实像素对比度、底图完成度 4 项硬指标。
* 当传入 `measuredBgLuminance`（由画布直接采样标题框下方像素）时，优先用真实像素算对比度。
*/
function auditCover(input, layout, archetypeId, measuredBgLuminance) {
	const spec = scenes[input.scene];
	const arch = archetypeById(archetypeId);
	const charCount = [...input.content.title.replace(/\s+/g, "")].length;
	const maxAllowed = input.scene === "xhs" ? Math.max(arch.maxTitleChars, 12) : arch.maxTitleChars;
	const charsItem = charCount === 0 ? {
		id: "chars",
		label: "标题字数",
		status: "pass",
		detail: "0 字纯画面模式（奇观/强情绪适用）"
	} : charCount <= maxAllowed ? {
		id: "chars",
		label: "标题字数",
		status: "pass",
		detail: `${charCount} 字，符合「${arch.name}」≤${maxAllowed} 字红线`
	} : charCount <= maxAllowed + 4 ? {
		id: "chars",
		label: "标题字数",
		status: "warn",
		detail: `${charCount} 字偏长，建议压到 ${maxAllowed} 字内，200px 小图更抓眼`
	} : {
		id: "chars",
		label: "标题字数",
		status: "fail",
		detail: `${charCount} 字严重超标（红线 ≤${maxAllowed} 字），缩到手机小图会挤成一团，很难一眼看清`
	};
	let safeItem = {
		id: "safe",
		label: "安全区避让",
		status: "pass",
		detail: "标题未触碰平台角标或裁切边界"
	};
	if (layout.overflow) safeItem = {
		id: "safe",
		label: "安全区避让",
		status: "fail",
		detail: "标题过长已在最小字号下截断，请精简文字"
	};
	else if (spec.obscured && overlaps(layout.titleBox, spec.obscured)) safeItem = {
		id: "safe",
		label: "安全区避让",
		status: "fail",
		detail: `标题落入「${spec.obscuredLabel ?? "平台遮挡区"}」，会被界面挡住`
	};
	else if (spec.safe) {
		if (!(layout.titleBox.x >= spec.safe.x - 1 && layout.titleBox.y >= spec.safe.y - 1 && layout.titleBox.x + layout.titleBox.w <= spec.safe.x + spec.safe.w + 1 && layout.titleBox.y + layout.titleBox.h <= spec.safe.y + spec.safe.h + 1)) safeItem = {
			id: "safe",
			label: "安全区避让",
			status: "fail",
			detail: "标题超出左侧 1:1 转发方图安全区"
		};
	}
	const effectiveBg = input.template === "fullbleed" && input.hasImage && input.imageTone === "dark" ? "#121413" : input.preset.paper;
	const effectiveFg = input.template === "fullbleed" && input.hasImage && input.imageTone === "dark" ? "#f5f2ea" : input.template === "series" && spec.orientation !== "portrait" ? input.preset.paper : input.preset.ink;
	const realBg = input.template === "series" && spec.orientation !== "portrait" ? input.preset.accent : effectiveBg;
	const cr = typeof measuredBgLuminance === "number" ? contrastFromLuminance(luminance(effectiveFg), measuredBgLuminance) : contrastRatio(effectiveFg, realBg);
	const sampleNote = typeof measuredBgLuminance === "number" ? "（实测标题下方像素）" : input.hasImage ? "（按预设配色估算，未测实际画面）" : "";
	const contrastItem = cr >= 4.5 ? {
		id: "contrast",
		label: "色彩对比度",
		status: "pass",
		detail: `对比度 ${cr.toFixed(1)}:1${sampleNote}，手机小图清晰锐利`
	} : cr >= 3 ? {
		id: "contrast",
		label: "色彩对比度",
		status: "warn",
		detail: `对比度 ${cr.toFixed(1)}:1${sampleNote}偏弱，建议加深底色或换浅色字`
	} : {
		id: "contrast",
		label: "色彩对比度",
		status: "fail",
		detail: `对比度仅 ${cr.toFixed(1)}:1${sampleNote}，手机 0.5 秒滑过根本看不清字，建议加暗遮罩或换浅色字`
	};
	const visualItem = input.hasImage ? {
		id: "visual",
		label: "画面主视觉",
		status: "pass",
		detail: "已载入底图，请结合 200px 缩略图确认人物/主体清晰度"
	} : {
		id: "visual",
		label: "画面主视觉",
		status: "warn",
		detail: "尚未放底图（当前为占位预览），粘贴或生成底图后效果最佳"
	};
	const items = [
		charsItem,
		safeItem,
		contrastItem,
		visualItem
	];
	return {
		score: items.reduce((sum, it) => sum + (it.status === "pass" ? 25 : it.status === "warn" ? 15 : 0), 0),
		items
	};
}
var styleOptions = [
	{
		id: "minimal",
		name: "极简概念插画",
		phrase: "极简概念插画，扁平色块与细线条，克制的两到三种颜色，大量负空间，一个清楚的视觉隐喻",
		model: "GPT Image 2 / Nano Banana Pro",
		modelNote: "两者都稳；想要更干净的色块用 Nano Banana"
	},
	{
		id: "retro",
		name: "复古叙事插画",
		phrase: "复古叙事插画，纸张颗粒质感，柔和的旧色调，人物与场景有故事感，像老杂志的插图",
		model: "GPT Image 2",
		modelNote: "GPT 的轻微暖黄在这里反而合适"
	},
	{
		id: "naturalist",
		name: "自然博物图鉴",
		phrase: "自然博物图鉴风格，奶油色纸张，细腻的水彩与钢笔线描，主体完整清楚，像博物馆展板插图",
		model: "Nano Banana Pro",
		modelNote: "细节和线条更干净"
	},
	{
		id: "ink",
		name: "水墨留白",
		phrase: "中国水墨画，宣纸质感，淡墨晕染，大面积留白，意境清远，笔触克制",
		model: "即梦 / Midjourney",
		modelNote: "水墨氛围更好；Midjourney 可加 --style raw"
	},
	{
		id: "sketch",
		name: "手绘线描",
		phrase: "手绘线描小插画，黑色钢笔线条加少量单色点缀，白色或纸色背景，轻松友好",
		model: "GPT Image 2 / Nano Banana Pro",
		modelNote: "都可以；要纯白底更容易融合"
	},
	{
		id: "photo",
		name: "克制写实摄影",
		phrase: "克制的写实摄影，自然光，真实材质，低饱和，景深浅，像纪实杂志的配图",
		model: "Nano Banana Pro",
		modelNote: "GPT 写实图容易偏黄、带噪点"
	}
];
var NO_TEXT_RULE = "画面中不要出现任何文字、字母、数字、logo 或水印。";
var ANTI_SLOP_RULE = "避免紫色渐变、塑料质感、过度锐化和过饱和的“AI 大片感”。";
/** 组装角色参考图一致性指令。 */
function characterRefLine(hasCharRef, characterNote) {
	const note = (characterNote ?? "").trim();
	if (!hasCharRef && !note) return "";
	if (hasCharRef && note) return `角色参考：请严格以附带的角色参考图为准（${note}），保持人物五官、发型、服装配色与核心识别特征高度一致，仅根据故事情节演绎对应的表情、动作与光影。`;
	if (hasCharRef) return "角色参考：请严格以附带的角色参考图为准，保持人物五官、发型、服装配色与核心识别特征高度一致，仅根据故事情节演绎对应的表情、动作与光影。";
	return `角色设定：${note}，保持人物辨识度清晰、表情与动作贴合故事氛围。`;
}
/** 按模板和具体尺寸给出底图构图与留白方向，确保文字区与平台安全区不冲突。 */
function composition(template, scene) {
	const spec = scenes[scene];
	const fullRatio = spec.orientation === "wide" ? `${spec.sizeLabel} 宽横图` : spec.orientation === "portrait" ? `${spec.sizeLabel} 竖图` : `${spec.sizeLabel} 横图`;
	const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
	switch (template) {
		case "fullbleed":
			if (spec.orientation === "portrait") return hasBottomBand ? {
				ratio: fullRatio,
				layout: "主体放在画面中下部（避开最底边 18% 遮挡区），顶部约 42% 保持干净留白或柔和纯色空间，用于放置主标题"
			} : {
				ratio: fullRatio,
				layout: "主体放在画面上半部分，下方约 45% 保持干净留白（纯色或极淡纹理），用于后期放标题"
			};
			return {
				ratio: fullRatio,
				layout: hasBottomBand ? "主体放在画面右侧偏中上位置，左侧约 50% 保持干净留白用于放标题，底边约 18% 避免出现关键主体或人脸" : "主体放在画面右侧，左侧约 50% 保持干净留白（纯色或极淡纹理），用于后期放标题"
			};
		case "split": return {
			ratio: spec.orientation === "landscape" ? "1:1 方图" : "4:3 横图",
			layout: "主体居中，四周保留少量边距，背景简洁不杂乱"
		};
		case "notes": return {
			ratio: "1:1 方图",
			layout: "单个小插画，主体居中，纯白或纸色背景，没有背景场景，便于融合到卡片里"
		};
		case "series": return {
			ratio: spec.orientation === "portrait" ? "16:9 横图" : "1:1 方图",
			layout: "一个角色或主视觉，主体靠下居中，背景简洁，适合每期替换"
		};
		default: return {
			ratio: spec.orientation === "portrait" ? "4:3 横图" : "3:4 竖图",
			layout: "主体居中，像杂志内页的配图，背景简洁"
		};
	}
}
function buildBasePrompt({ scene, template, style, subject, hasCharRef, characterNote }) {
	const s = styleOptions.find((o) => o.id === style) ?? styleOptions[0];
	const c = composition(template, scene);
	const platform = platformOf(scene);
	const topic = subject.trim() || "【在这里写大概故事或画面内容，例如：一杯水里漂着几块冰】";
	const charLine = characterRefLine(hasCharRef, characterNote);
	return {
		prompt: [
			`${s.phrase}。`,
			`平台调性（${platform.name}）：${platform.tone}。`,
			`故事与画面内容：${topic}。`,
			charLine,
			`构图：${c.layout}。`,
			`比例：${c.ratio}。`,
			NO_TEXT_RULE,
			ANTI_SLOP_RULE
		].filter(Boolean).join("\n"),
		model: s.model,
		modelNote: s.modelNote,
		ratio: c.ratio
	};
}
/** 清洗标点：去掉双句号、未闭合截断括号与省略号，确保喂给生图模型的指令绝对纯净。 */
function cleanPromptText(text) {
	return text.replace(/[（(][^）)\n]*$/gm, "").replace(/[（(]([^）)\n]*)(?=[。\n])/g, "").replace(/[。\.]{2,}/g, "。").replace(/…+/g, "").replace(/[，,]\s*。/g, "。").replace(/\n{3,}/g, "\n\n").trim();
}
/**
* 生成给 GPT Image / 即梦直接出完整封面的纯净生图指令：
* - 每次只专注生成当前单一尺寸（多尺寸统一由代码重排导出，避免模型一张图画多格失败）；
* - 绝不含给人看的统计数字、Outlier 倍率、频道人名或双句号。
*/
function buildDirectCoverPrompt({ scene, archetype, stylePhrase, styleCredit, subject, title, hasCharRef, characterNote }) {
	const sp = scenes[scene];
	const platform = platformOf(scene);
	const arch = archetype ? archetypeById(archetype) : null;
	const story = subject.trim().replace(/[。\.]+$/, "") || "画面核心主题与人物冲突";
	const titleHint = title.trim();
	const charLine = characterRefLine(hasCharRef, characterNote);
	const orientHint = sp.orientation === "portrait" ? `${sp.sizeLabel} 竖屏画幅（高大于宽），严格纵向构图` : sp.orientation === "wide" ? `${sp.sizeLabel} 超宽横屏画幅（宽大于高），严格横向构图` : `${sp.sizeLabel} 横屏画幅（宽大于高），严格横向构图，不要画成竖图`;
	const cleanStyle = stylePhrase.trim().replace(/[。\.]+$/, "");
	const styleLine = styleCredit ? `画风质感：${cleanStyle}（仅借鉴笔触、色彩与材质氛围，不照搬原作构图与文字）。` : `画风质感：${cleanStyle}。`;
	return cleanPromptText([
		`核心主题（必须100%围绕此主题具象化最具冲击力的画面主体、道具与视觉隐喻，绝不画无关的空房间或通用办公桌）：${story}。`,
		arch ? `构图与设计语言：${arch.modelPrompt}。` : `平台视觉调性：${platform.tone}。`,
		styleLine,
		charLine,
		titleHint ? `海报级大字排版：在画面视觉留白区以电影海报或一线设计杂志水准排版醒目主标题「${titleHint}」，字号大气、笔画粗壮锐利、与画面光影色彩自然融合，高对比易读，无错别字、无多余杂乱小字。` : `画面文字：不加或仅在留白区放一句 4 到 6 字极简高对比短标题，避免长句和杂乱小字。`,
		`画幅比例：只生成一张 ${orientHint}（${sp.width}×${sp.height}）。`,
		`安全区要求：${arch ? arch.safeRule : platform.designRule}。`,
		ANTI_SLOP_RULE
	].filter(Boolean).join("\n"));
}
var MODEL_RULES = [
	{
		label: "Midjourney",
		re: /midjourney|niji/i
	},
	{
		label: "Nano Banana",
		re: /nano\s*-?banana|gemini/i
	},
	{
		label: "GPT Image",
		re: /gpt|image\s*-?2|chatgpt|dall-?e/i
	},
	{
		label: "即梦",
		re: /即梦|seedream|jimeng|dreamina/i
	},
	{
		label: "Flux",
		re: /flux/i
	},
	{
		label: "Grok Imagine",
		re: /grok/i
	},
	{
		label: "Recraft",
		re: /recraft/i
	},
	{
		label: "混元",
		re: /hyimage|混元/i
	},
	{
		label: "Firefly",
		re: /firefly/i
	}
];
var MJ_PARAMS = /(^|\s)--(ar|v|niji|sref|cref|stylize|style|chaos|weird|q)\b/i;
function inferModel(e) {
	const label = (e.model ?? "").trim();
	if (!(!label || /未标|未注明|未明确|原帖未|手绘风格图鉴/.test(label))) {
		const hits = MODEL_RULES.filter((r) => r.re.test(label)).map((r) => r.label);
		if (hits.length) return {
			label: [...new Set(hits)].slice(0, 2).join(" / "),
			source: "author",
			basis: `作者标注：${label}`
		};
	}
	if (MJ_PARAMS.test(e.prompt)) return {
		label: "Midjourney",
		source: "inferred",
		basis: "提示词里带 Midjourney 参数"
	};
	const trimmed = e.prompt.trim();
	if (trimmed.startsWith("{") || /"\s*:\s*[{["]/.test(trimmed.slice(0, 400))) return {
		label: "Nano Banana / GPT Image",
		source: "inferred",
		basis: "JSON 结构的提示词，常见于这两个模型"
	};
	if (/[\u4e00-\u9fff]/.test(trimmed) && hasTextInstructions(trimmed)) return {
		label: "GPT Image",
		source: "inferred",
		basis: "中文长提示词且含文字排版，GPT Image 最常见"
	};
	return {
		label: "GPT Image / Nano Banana",
		source: "unknown",
		basis: "原帖未标注模型，这两个通用性最好"
	};
}
var TEXTY = /标题|文字|文案|标语|题签|字体|书法|排版|大字|小字|口号|日期|署名|诗句|诗词原句|typograph|headline|title|text|lettering|caption|slogan/i;
function hasTextInstructions(text) {
	return TEXTY.test(text);
}
var TEXT_SLOT = /标题|文字|文案|标语|题签|诗|字|日期|机构|名称|口号|text|title|name|subtext|headline/i;
var RATIO_SLOT = /画幅|比例|ratio/i;
var COLOR_SLOT = /色调|配色|颜色|主色|点缀色|底色|colou?r/i;
var SUBJECT_SLOT = /主题|主体|subject|theme|核心|人物|角色|场景|对象|元素|物|动作|行为/i;
function slotValue(slot, subject, ratio) {
	if (TEXT_SLOT.test(slot)) return "（留空，不放文字）";
	if (RATIO_SLOT.test(slot)) return ratio;
	if (SUBJECT_SLOT.test(slot)) return subject;
	if (COLOR_SLOT.test(slot)) return "沿用原作配色";
	return "与画面内容相关，自由发挥";
}
function escapeRe(s) {
	return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
/**
* Fill 【slot】 placeholders. Instruction lines ("【x】：…", "【x】填写…", "【x】：默认…") are rewritten
* as "【x】：value"; every other occurrence of the token is replaced inline.
*/
function fillSlots(prompt, slots, subject, ratio) {
	let out = prompt;
	for (const slot of slots) {
		const value = slotValue(slot, subject, ratio);
		const token = escapeRe(slot);
		const header = new RegExp(`^(\\s*)【${token}】\\s*(?:[:：].*|(?:填写|填入|输入|替换|例如|默认|可选|e\\.g\\.).*)$`, "gm");
		out = out.replace(header, `$1【${slot}】：${value}`);
		out = out.replace(new RegExp(`【${token}】(?![:：])`, "g"), value);
	}
	return out;
}
/** Keep only the visual part of an editorial description. */
function visualOnly(text) {
	return text.split(/[。；;！!\n]/).map((s) => s.trim()).filter((s) => s && !TEXTY.test(s)).join("，");
}
function buildLibraryPrompt({ entry, mode, scene, template, subject, hasCharRef, characterNote }) {
	const c = composition(template, scene);
	const platform = platformOf(scene);
	const topic = subject.trim() || "【在这里写大概故事或画面内容】";
	const ratioShort = c.ratio.split(" ")[0];
	const model = inferModel(entry);
	const credit = `FOLIO #${entry.no}「${entry.title}」@${entry.creator.handle}`;
	const charLine = characterRefLine(hasCharRef, characterNote);
	const refNote = "如果一起上传了这条画风的参考图：只借鉴画风、笔触和配色，不要照搬构图，也不要照搬画面里的文字。";
	if (mode === "distill") {
		const style = visualOnly(entry.style) || entry.style;
		const detail = visualOnly(entry.excerpt);
		return {
			prompt: cleanPromptText([
				`画风：${style}${detail ? `。${detail}` : ""}（参考 ${credit}）。`,
				`平台调性（${platform.name}）：${platform.tone}。`,
				`画面内容：${topic}。`,
				charLine,
				`构图：${c.layout}。`,
				`比例：${c.ratio}。`,
				NO_TEXT_RULE,
				ANTI_SLOP_RULE,
				refNote
			].filter(Boolean).join("\n")),
			model,
			ratio: c.ratio,
			textWarning: false
		};
	}
	const filled = fillSlots(entry.prompt.trim(), entry.slots, topic, ratioShort);
	const textWarning = hasTextInstructions(filled);
	return {
		prompt: [
			filled,
			"",
			`——封面底图要求（FOLIO 封面工坊追加，优先级高于上文）——`,
			`平台调性（${platform.name}）：${platform.tone}。`,
			`画面内容：${topic}。`,
			charLine,
			`构图：${c.layout}。`,
			`比例：${c.ratio}。`,
			`${NO_TEXT_RULE}${textWarning ? "上文中关于标题、文字、排版的要求全部忽略，文字会在后期另外排版。" : ""}`,
			`原提示词来源：${credit}。`
		].filter(Boolean).join("\n"),
		model,
		ratio: c.ratio,
		textWarning
	};
}
/**
* 小白封面方案推荐引擎（纯本地规则，不调用任何模型，不花钱）。
*
* 输入：视频标题、领域、平台、是否露脸。
* 输出：2–3 套封面方案，每套包含构图原型、3 条短封面字和一句推荐理由。
*
* 领域与构图的对应来自 docs/viral-cover-report.md 里各原型的「高频赛道」统计；
* 娱乐、生活等样本里几乎没有的领域，标为「通用推荐」，不假装有数据。
*/
var domains = [
	{
		id: "history",
		label: "历史人文",
		hasData: true,
		archetypes: [
			"spectacle",
			"closeup",
			"split50"
		],
		keywords: [
			"历史",
			"古代",
			"朝",
			"皇帝",
			"王朝",
			"三国",
			"唐",
			"宋",
			"明",
			"清",
			"秦",
			"汉",
			"诗",
			"词",
			"帝",
			"将军",
			"古人",
			"文物",
			"考古",
			"战争",
			"二战",
			"一战",
			"传",
			"名篇",
			"史",
			"被贬",
			"记》",
			"赋》",
			"诗人",
			"古"
		],
		reasons: {
			spectacle: "历史类头部封面最常用：大场景加一个很小的人物，靠尺度感制造史诗感",
			closeup: "讲一个人的故事时，用他的脸和表情最容易让人代入",
			split50: "古今对比、两个人物对比时，左右分屏一眼看出反差"
		}
	},
	{
		id: "politics",
		label: "时政国际",
		hasData: true,
		archetypes: [
			"closeup",
			"evidence",
			"split50"
		],
		keywords: [
			"美国",
			"俄罗斯",
			"乌克兰",
			"中东",
			"以色列",
			"日本",
			"欧洲",
			"总统",
			"选举",
			"外交",
			"制裁",
			"关税",
			"战",
			"国际",
			"地缘",
			"局势",
			"冲突",
			"政策",
			"峰会"
		],
		reasons: {
			closeup: "时政头部封面最常见：关键人物近景加凝重表情，压迫感强",
			evidence: "讲局势、讲变化时，一张地图或一条红线比文字更直观",
			split50: "两国、两方对峙时，左右分屏把冲突摆在眼前"
		}
	},
	{
		id: "finance",
		label: "商业财经",
		hasData: true,
		archetypes: [
			"evidence",
			"closeup",
			"typography"
		],
		keywords: [
			"钱",
			"经济",
			"股",
			"基金",
			"房价",
			"房子",
			"工资",
			"收入",
			"赚",
			"亏",
			"破产",
			"公司",
			"老板",
			"创业",
			"商业",
			"财经",
			"投资",
			"理财",
			"消费",
			"降薪",
			"裁员",
			"贬值",
			"通胀",
			"利率",
			"副业"
		],
		reasons: {
			evidence: "财经类头部封面的第一选择：一条暴跌或暴涨的红线，200px 也能看懂",
			closeup: "讲人物、讲老板时，人物近景加一个红色数字很抓眼",
			typography: "反常识观点直接用大字说出来，黑底白字最醒目"
		}
	},
	{
		id: "tech",
		label: "科技数码 / AI",
		hasData: true,
		archetypes: [
			"split50",
			"closeup",
			"typography"
		],
		keywords: [
			"AI",
			"ai",
			"人工智能",
			"GPT",
			"大模型",
			"手机",
			"电脑",
			"芯片",
			"苹果",
			"华为",
			"小米",
			"特斯拉",
			"机器人",
			"科技",
			"数码",
			"评测",
			"软件",
			"工具",
			"App",
			"app",
			"编程",
			"代码",
			"智能"
		],
		reasons: {
			split50: "评测、对比、新旧换代时，左右分屏让人一眼看出差别",
			closeup: "讲行业变化时，人物近景加凝重表情更有代入感",
			typography: "AI 热点、反常识观点，用一句大字直接说出来"
		}
	},
	{
		id: "science",
		label: "科普知识",
		hasData: true,
		archetypes: [
			"spectacle",
			"typography",
			"evidence"
		],
		keywords: [
			"为什么",
			"科学",
			"宇宙",
			"地球",
			"黑洞",
			"太空",
			"物理",
			"化学",
			"生物",
			"动物",
			"人体",
			"大脑",
			"医学",
			"健康",
			"知识",
			"原理",
			"真相",
			"科普",
			"揭秘"
		],
		reasons: {
			spectacle: "宇宙、自然、巨物这类题材，靠震撼画面就能让人停下来",
			typography: "反常识的知识点，用一句大字提问最直接",
			evidence: "讲原理、讲数据时，一张简洁的图解比文字好懂"
		}
	},
	{
		id: "entertainment",
		label: "娱乐影视",
		hasData: false,
		archetypes: [
			"closeup",
			"split50",
			"typography"
		],
		keywords: [
			"电影",
			"电视剧",
			"剧",
			"明星",
			"综艺",
			"演员",
			"导演",
			"动漫",
			"番",
			"游戏",
			"影视",
			"解说",
			"八卦",
			"歌手",
			"音乐"
		],
		reasons: {
			closeup: "通用推荐：人物表情是娱乐内容最直接的钩子",
			split50: "通用推荐：前后反差、角色对比一眼看懂",
			typography: "通用推荐：一句有梗的大字"
		}
	},
	{
		id: "general",
		label: "生活 / 其他",
		hasData: false,
		archetypes: [
			"closeup",
			"typography",
			"split50"
		],
		keywords: [],
		reasons: {
			closeup: "通用推荐：露脸加一个真实表情，最容易建立信任",
			typography: "通用推荐：把最想说的一句话做成大字",
			split50: "通用推荐：前后对比、好坏对比一眼看懂"
		}
	}
];
function domainById(id) {
	return domains.find((d) => d.id === id) ?? domains[domains.length - 1];
}
/** 按关键词命中数猜领域；一个都没命中返回 null，让用户自己选。 */
function guessDomain(text) {
	const t = text.trim();
	if (!t) return null;
	let best = null;
	for (const d of domains) {
		let hits = 0;
		for (const k of d.keywords) if (t.includes(k)) hits += k.length >= 2 ? 2 : 1;
		if (hits > 0 && (!best || hits > best.hits)) best = {
			id: d.id,
			hits
		};
	}
	return best?.id ?? null;
}
var charLen = (s) => [...s.replace(/\s+/g, "")].length;
/** 视觉长度：英文字母和数字大约半个汉字宽。 */
var visLen = (s) => [...s.replace(/\s+/g, "")].reduce((n, ch) => n + (ch.charCodeAt(0) < 128 ? .5 : 1), 0);
/** 去掉标签、表情、成串感叹号和常见的“水词”前缀。 */
function cleanTitle(title) {
	return title.replace(/[【[][^】\]]*[】\]]/g, " ").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").replace(/[!！]{2,}/g, "！").replace(/\s+/g, " ").trim();
}
var FILLER_PREFIX = /^(深度解析|深度|干货|揭秘|盘点|一口气看完|一口气了解|带你了解|带你看|聊聊|说说|讲讲|解读|细说|看完|关于)+/;
var FILLER_SUFFIX = /(建议收藏|收藏|慢慢看|一定要看|必看|系列|合集|完整版|上集|下集|对比评测|评测|测评|对比)$/;
var HOOK_WORDS = [
	"竟然",
	"真相",
	"终于",
	"只剩",
	"别再",
	"最后",
	"崩",
	"完了",
	"赢",
	"输",
	"窗口",
	"危机",
	"没人",
	"其实",
	"居然",
	"原来",
	"千万",
	"为什么",
	"到底",
	"悄悄",
	"贬值",
	"暴跌",
	"暴涨",
	"晚了",
	"失意",
	"谷底",
	"末日",
	"消失",
	"真的"
];
/** 长句按这些虚词再切一刀，切出来的片段语义比“从头硬截”完整得多。 */
var SOFT_BREAKS = /(?:的|了|却|但是|但|就是|就|还是|正在|已经|依然|没有|因为|所以|之后|以后|后来|被|把|让|给|在)/;
/** 按标点切句（不按空格切，标题里中英混排常带空格）。 */
function clauses(title) {
	return title.split(/[，,。！!？?；;：:｜|、—…~～]+/).map((c) => c.replace(/\s+/g, " ").trim().replace(FILLER_PREFIX, "").replace(FILLER_SUFFIX, "").trim()).filter(Boolean);
}
/** 数字要带单位或前缀才算钩子（“24 个月”“3 倍”），光秃秃的“17”不要。 */
function numberPhrases(text) {
	const out = [];
	for (const m of text.matchAll(/(只剩|仅剩|还剩|不到|超过|第|仅|近|只有|最后)?\s*(\d+(?:\.\d+)?)\s*(个月|年|天|小时|分钟|秒|万|亿|倍|%|岁|次|个|条|元|块|人|代|招|步)/g)) out.push(`${m[1] ?? ""}${m[2]} ${m[3]}`.trim());
	return out;
}
/** 含数字的长句：从数字（连同“只剩”之类前缀）开始往后取，常常正好是钩子，如“24 个月窗口期”。 */
function numberTail(clause, max) {
	const m = clause.match(/(只剩|仅剩|还剩|不到|超过|第|仅|近|只有|最后)?\s*\d/);
	if (!m || m.index === void 0) return null;
	const tail = clause.slice(m.index).replace(/^\s+/, "");
	return charLen(tail) <= max ? tail : null;
}
/** 当作“实体”用的关键词：2 字以上，排除“为什么”“揭秘”这类问法词。 */
var ALL_KEYWORDS = () => domains.flatMap((d) => d.keywords).filter((k) => k.length >= 2 && !/[《》]/.test(k) && !HOOK_WORDS.includes(k) && ![
	"揭秘",
	"知识",
	"原理",
	"科普",
	"评测",
	"解说"
].includes(k));
/** 能拿来拼“A vs B”的实体词：只用国家、品牌、公司这类名词（时政、科技、财经的关键词）。 */
var ENTITY_KEYWORDS = () => domains.filter((d) => d.id === "politics" || d.id === "tech" || d.id === "finance").flatMap((d) => d.keywords).filter((k) => k.length >= 2 && !HOOK_WORDS.includes(k) && ![
	"评测",
	"国际",
	"地缘",
	"局势",
	"冲突",
	"政策",
	"经济",
	"商业",
	"财经",
	"投资",
	"理财",
	"科技",
	"数码",
	"软件",
	"工具",
	"编程",
	"代码",
	"智能",
	"选举",
	"外交"
].includes(k));
/**
* 长句按虚词切成片段。片段容易是半句话，所以只留“有料”的：
* 3 字以上、带数字或钩子词或领域关键词，且不以“你/很/最”这类悬空字结尾。
*/
function softSegments(clause) {
	const kws = ALL_KEYWORDS();
	return clause.split(SOFT_BREAKS).map((x) => x.trim()).filter((x) => charLen(x) >= 3).filter((x) => !/[你我他她它们很太最更都也又才]$/.test(x)).filter((x) => /\d/.test(x) || HOOK_WORDS.some((w) => x.includes(w)) || kws.some((k) => x.includes(k)));
}
function score(text, max) {
	const n = visLen(text);
	if (n < 2 || n > max) return -99;
	let sc = 10 - Math.abs(Math.min(max, 6) - n);
	if (/\d/.test(text)) sc += 4;
	for (const w of HOOK_WORDS) if (text.includes(w)) sc += 3;
	if (/^[A-Za-z0-9 ]+$/.test(text)) sc -= 4;
	return sc;
}
/**
* 对比类：“A 和/vs/还是 B” → “A vs B”，两边各取第一个非数字词；
* 没有对比连词时，标题里出现两个不同的领域关键词（如“美国”“日本”）也拼成 A vs B。
*/
function versusText(clean) {
	const m = clean.match(/^(.*?)\s*(?:vs\.?|VS|PK|pk|对比|还是|和|与|跟)\s*(.+)$/);
	if (m) {
		const pick = (side) => side.replace(FILLER_SUFFIX, "").split(/[\s，,。！!？?]+/).find((w) => w && !/^\d+$/.test(w) && charLen(w) <= 6) ?? "";
		const a = pick(m[1]);
		const b = pick(m[2]);
		if (a && b && a !== b) return `${a} vs ${b}`;
	}
	const hits = ENTITY_KEYWORDS().filter((k) => clean.includes(k)).sort((x, y) => clean.indexOf(x) - clean.indexOf(y));
	const uniq = hits.filter((k, i) => !hits.some((o, j) => j !== i && o.includes(k) && o !== k));
	return uniq.length >= 2 && uniq[0] !== uniq[1] ? `${uniq[0]} vs ${uniq[1]}` : null;
}
/**
* 从标题里提炼最多 3 条短封面字（规则提炼，不调用模型）。
* 只留语义完整的片段：作品名、带单位的数字、够短的整句、按虚词切出来的片段；
* 宁可少给，也不硬截出半句话。想要更多，界面上提供“让豆包帮你想”的免费提示词。
*/
function suggestCoverTexts(title, archetype, subject = "") {
	const max = archetypeById(archetype).maxTitleChars;
	const clean = cleanTitle(title || subject);
	if (!clean) return [];
	if (archetype === "wx-editorial") {
		const trimmed = clean.replace(/[！!？?]+$/, "");
		const out = [];
		if (charLen(trimmed) <= 20) out.push(trimmed);
		else out.push([...trimmed].slice(0, 18).join(""));
		const parts = clauses(trimmed);
		if (parts.length >= 2) {
			const compact = `${parts[0]}，${parts[1]}`;
			if (!out.includes(compact) && charLen(compact) <= 20) out.push(compact);
		}
		const shortPick = parts.find((c) => charLen(c) >= 6 && charLen(c) <= 14);
		if (shortPick && !out.includes(shortPick)) out.push(shortPick);
		return out.slice(0, 3);
	}
	if (archetype === "wx-interact") {
		const out = [];
		const prod = clean.match(/[A-Za-z][A-Za-z0-9._-]*(?:\s+[A-Za-z0-9._-]+){0,2}/);
		if (prod && prod[0].trim().length >= 3) out.push(prod[0].trim());
		const parts = clauses(clean.replace(/[《》]/g, ""));
		for (const c of parts) {
			if (charLen(c) >= 3 && charLen(c) <= 10 && !out.includes(c)) out.push(c);
			if (out.length === 3) break;
		}
		if (out.length === 0) out.push([...clean].slice(0, 8).join(""));
		return out.slice(0, 3);
	}
	if (archetype === "wx-polaroid") {
		const out = [];
		const prod = clean.match(/[A-Za-z][A-Za-z0-9.-]{1,10}/);
		if (prod) out.push(prod[0].toUpperCase());
		if (/实测|评测|体验/.test(clean)) out.push("实测");
		if (/教程|指南|经验|方法|技巧/.test(clean)) out.push("干货");
		for (const fallback of [
			"AI",
			"干货",
			"实测"
		]) {
			if (!out.includes(fallback)) out.push(fallback);
			if (out.length === 3) break;
		}
		return out.slice(0, 3);
	}
	const pool = /* @__PURE__ */ new Map();
	const add = (t, bonus = 0) => {
		const v = (t ?? "").trim();
		if (!v) return;
		const sc = score(v, max) + bonus;
		if (sc <= -50) return;
		if (!pool.has(v) || pool.get(v) < sc) pool.set(v, sc);
	};
	for (const m of clean.matchAll(/《([^》]{1,10})》/g)) add(`《${m[1]}》`, 2);
	for (const p of numberPhrases(clean)) add(p, 2);
	const parts = clauses(clean.replace(/[《》]/g, ""));
	for (const c of parts) {
		add(c, 1);
		add(numberTail(c, max), 4);
		for (const seg of softSegments(c)) add(seg);
	}
	if (archetype === "split50") add(versusText(clean), 6);
	if (archetype === "typography") {
		const q = parts.find((c) => /为什么|怎么|到底|真的|吗/.test(c) && charLen(c) <= max - 1);
		if (q) add(`${q}？`, 2);
	}
	const ranked = [...pool.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
	const out = [];
	for (const t of ranked) {
		const norm = (x) => x.replace(/[\s《》？?]/g, "");
		const bare = norm(t);
		if (out.some((o) => norm(o).includes(bare) || bare.includes(norm(o)))) continue;
		out.push(t);
		if (out.length === 3) break;
	}
	return out;
}
/** 根据平台、领域和是否露脸，给出 3 套最对味的封面方案。公众号自动切入公众号 3 大实证流派。 */
function suggestPlans(input) {
	if (input.scene === "wechat") {
		const wxOrder = input.onCamera === true ? [
			"wx-interact",
			"wx-editorial",
			"wx-polaroid"
		] : [
			"wx-editorial",
			"wx-polaroid",
			"wx-interact"
		];
		const wxReasons = {
			"wx-editorial": "公众号新号/干货最稳打法：左侧 58% 留白排 2–3 行重点色标题，右侧 1:1 放真实照片（避开纯 AI 封面限流，次条裁切零切字）。",
			"wx-interact": input.onCamera === true ? "你会露脸：高明度柔光底 + 真人破次元互动 + 背后渐变大字产品名，建立强个人辨识度。" : "高明度柔光概念互动 + 背后渐变产品短词，不露真人也可用固定 IP 或手部与道具互动，高级感强。",
			"wx-polaroid": "高饱和 1:1 拍立得栏目框 / 3D 品牌横幅，只写 2–4 字栏目词（如 干货 / AI / 实测），30 秒批量出统一系列感。"
		};
		return wxOrder.map((id) => {
			const arch = archetypeById(id);
			return {
				archetype: id,
				name: arch.name,
				reason: wxReasons[id] ?? arch.bestFor,
				coverTexts: suggestCoverTexts(input.title, id, input.subject),
				needsFace: id === "wx-interact" && input.onCamera === true,
				generic: false
			};
		});
	}
	const d = domainById(input.domain);
	let order = [...d.archetypes];
	if (input.onCamera === true) order = ["closeup", ...order.filter((a) => a !== "closeup")];
	else if (input.onCamera === false && order[0] === "closeup") order = [...order.slice(1), "closeup"];
	if (input.scene === "xhs" && !order.includes("typography")) order = [...order.slice(0, 2), "typography"];
	return order.slice(0, 3).map((id) => {
		const arch = archetypeById(id);
		const faceReason = id === "closeup" && input.onCamera === true ? "你会露脸：上传一张自己的照片当人物参考，用你的脸和表情做封面。" : "";
		return {
			archetype: id,
			name: arch.name,
			reason: [d.reasons[id] ?? arch.bestFor, faceReason].filter(Boolean).join(" "),
			coverTexts: suggestCoverTexts(input.title, id, input.subject),
			needsFace: id === "closeup" && input.onCamera === true,
			generic: !d.hasData
		};
	});
}
var measureCtx = null;
var measureCache = /* @__PURE__ */ new Map();
var canvasMeasure = (text, size, family, weight) => {
	const font = cssFont(size, family, weight);
	const key = `${font}|${text}`;
	const hit = measureCache.get(key);
	if (hit !== void 0) return hit;
	measureCtx ??= document.createElement("canvas").getContext("2d");
	if (!measureCtx) return text.length * size;
	measureCtx.font = font;
	const w = measureCtx.measureText(text).width;
	if (measureCache.size > 5e3) measureCache.clear();
	measureCache.set(key, w);
	return w;
};
/** Fonts finish loading asynchronously; stale widths must be dropped afterwards. */
function clearMeasureCache() {
	measureCache.clear();
}
var noise = null;
function paperNoise() {
	if (noise) return noise;
	noise = document.createElement("canvas");
	noise.width = noise.height = 220;
	const ctx = noise.getContext("2d");
	const img = ctx.createImageData(220, 220);
	let seed = 7;
	const rand = () => (seed = seed * 16807 % 0x7fffffff) / 0x7fffffff;
	for (let i = 0; i < img.data.length; i += 4) {
		const dark = rand() < .5;
		img.data[i] = img.data[i + 1] = img.data[i + 2] = dark ? 40 : 255;
		img.data[i + 3] = Math.floor(rand() * 26);
	}
	ctx.putImageData(img, 0, 0);
	return noise;
}
function rgba(hex, alpha) {
	const h = hex.replace("#", "");
	const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h.slice(0, 6), 16);
	return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${alpha})`;
}
function pathRect(ctx, r, radius) {
	ctx.beginPath();
	if (radius) ctx.roundRect(r.x, r.y, r.w, r.h, radius);
	else ctx.rect(r.x, r.y, r.w, r.h);
}
function drawCover(ctx, img, r, t, radius) {
	if (!img) return;
	const s = Math.max(r.w / img.width, r.h / img.height) * Math.max(1, t.scale);
	const dw = img.width * s;
	const dh = img.height * s;
	const ox = dw - r.w;
	const oy = dh - r.h;
	const dx = r.x - ox * (t.offsetX + 1) / 2;
	const dy = r.y - oy * (t.offsetY + 1) / 2;
	ctx.save();
	pathRect(ctx, r, radius);
	ctx.clip();
	ctx.drawImage(img, dx, dy, dw, dh);
	ctx.restore();
}
function drawOp(ctx, op, assets) {
	ctx.save();
	switch (op.kind) {
		case "rect":
			ctx.globalAlpha = op.alpha ?? 1;
			ctx.fillStyle = op.color;
			pathRect(ctx, op.rect, op.radius);
			ctx.fill();
			break;
		case "paper": {
			ctx.fillStyle = op.color;
			ctx.fillRect(op.rect.x, op.rect.y, op.rect.w, op.rect.h);
			const pattern = ctx.createPattern(paperNoise(), "repeat");
			if (pattern) {
				ctx.fillStyle = pattern;
				ctx.fillRect(op.rect.x, op.rect.y, op.rect.w, op.rect.h);
			}
			break;
		}
		case "grid":
			ctx.globalAlpha = op.alpha;
			ctx.strokeStyle = op.color;
			ctx.lineWidth = Math.max(1, op.step / 40);
			ctx.beginPath();
			for (let x = op.rect.x + op.step; x < op.rect.x + op.rect.w; x += op.step) {
				ctx.moveTo(x, op.rect.y);
				ctx.lineTo(x, op.rect.y + op.rect.h);
			}
			for (let y = op.rect.y + op.step; y < op.rect.y + op.rect.h; y += op.step) {
				ctx.moveTo(op.rect.x, y);
				ctx.lineTo(op.rect.x + op.rect.w, y);
			}
			ctx.stroke();
			break;
		case "image":
			drawCover(ctx, assets.base, op.rect, assets.transform, op.radius);
			break;
		case "fade": {
			const { x, y, w, h } = op.rect;
			const [x0, y0, x1, y1] = op.from === "left" ? [
				x,
				0,
				x + w,
				0
			] : op.from === "right" ? [
				x + w,
				0,
				x,
				0
			] : op.from === "top" ? [
				0,
				y,
				0,
				y + h
			] : [
				0,
				y + h,
				0,
				y
			];
			const g = ctx.createLinearGradient(x0, y0, x1, y1);
			g.addColorStop(0, rgba(op.color, .96));
			g.addColorStop(.5, rgba(op.color, .86));
			g.addColorStop(1, rgba(op.color, 0));
			ctx.fillStyle = g;
			ctx.fillRect(x, y, w, h);
			break;
		}
		case "text":
			ctx.globalAlpha = op.alpha ?? 1;
			ctx.fillStyle = op.color;
			ctx.font = cssFont(op.size, op.family, op.weight);
			ctx.textAlign = op.align;
			ctx.textBaseline = "middle";
			if ("letterSpacing" in ctx) ctx.letterSpacing = `${op.letterSpacing ?? 0}px`;
			op.lines.forEach((line, i) => ctx.fillText(line, op.x, op.y + i * op.lineHeight + op.lineHeight / 2));
			break;
		case "line":
			ctx.globalAlpha = op.alpha ?? 1;
			ctx.strokeStyle = op.color;
			ctx.lineWidth = op.width;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(op.x1, op.y1);
			ctx.lineTo(op.x2, op.y2);
			ctx.stroke();
			break;
		case "logo": {
			const img = assets.logo;
			if (!img) break;
			const s = Math.min(op.rect.w / img.width, op.rect.h / img.height);
			const w = img.width * s;
			const h = img.height * s;
			ctx.drawImage(img, op.rect.x + (op.rect.w - w) / 2, op.rect.y + (op.rect.h - h) / 2, w, h);
			break;
		}
	}
	ctx.restore();
}
function renderCover(canvas, layout, assets) {
	canvas.width = layout.width;
	canvas.height = layout.height;
	const ctx = canvas.getContext("2d");
	ctx.clearRect(0, 0, layout.width, layout.height);
	for (const op of layout.ops) drawOp(ctx, op, assets);
}
/** Average luminance of an image, used to pick a light or dark fade. */
function imageTone(img) {
	const c = document.createElement("canvas");
	c.width = c.height = 24;
	const ctx = c.getContext("2d", { willReadFrequently: true });
	ctx.drawImage(img, 0, 0, 24, 24);
	const d = ctx.getImageData(0, 0, 24, 24).data;
	let sum = 0;
	for (let i = 0; i < d.length; i += 4) sum += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2];
	return sum / (d.length / 4) / 255 > .55 ? "light" : "dark";
}
/** Most frequent mid-saturation color, as a palette hint. */
function dominantColor(img) {
	const c = document.createElement("canvas");
	c.width = c.height = 32;
	const ctx = c.getContext("2d", { willReadFrequently: true });
	ctx.drawImage(img, 0, 0, 32, 32);
	const d = ctx.getImageData(0, 0, 32, 32).data;
	const bins = /* @__PURE__ */ new Map();
	for (let i = 0; i < d.length; i += 4) {
		const [r, g, b] = [
			d[i],
			d[i + 1],
			d[i + 2]
		];
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		if (max - min < 28 || max < 40 || min > 225) continue;
		const key = r >> 5 << 6 | g >> 5 << 3 | b >> 5;
		const bin = bins.get(key) ?? {
			n: 0,
			r: 0,
			g: 0,
			b: 0
		};
		bin.n++;
		bin.r += r;
		bin.g += g;
		bin.b += b;
		bins.set(key, bin);
	}
	const best = [...bins.values()].sort((a, b) => b.n - a.n)[0];
	if (!best) return "#8a7a5c";
	const hex = (v) => Math.round(v / best.n).toString(16).padStart(2, "0");
	return `#${hex(best.r)}${hex(best.g)}${hex(best.b)}`;
}
/** Characters that must not begin a line (Chinese line-breaking rules, simplified). */
var NO_LINE_START = /* @__PURE__ */ new Set("，。、！？；：）》」』】〉…—,.!?;:)]}%·");
/** Latin words and numbers stay together; every CJK char and symbol is its own token. */
var TOKEN = /[A-Za-z0-9][A-Za-z0-9'’\-.]*|\s+|[\s\S]/gu;
function wrapText(text, maxWidth, size, measure, family, weight) {
	const out = [];
	for (const paragraph of text.split(/\r?\n/)) {
		const tokens = paragraph.match(TOKEN) ?? [];
		let line = "";
		for (const tok of tokens) {
			const candidate = line + tok;
			if (line && measure(candidate.trimEnd(), size, family, weight) > maxWidth) {
				if (NO_LINE_START.has(tok)) {
					out.push(candidate.trimEnd());
					line = "";
					continue;
				}
				out.push(line.trimEnd());
				line = /^\s+$/.test(tok) ? "" : tok;
			} else line = line || !/^\s+$/.test(tok) ? candidate : "";
		}
		if (line.trim() || !out.length || paragraph === "") out.push(line.trimEnd());
	}
	return out.filter((l, i) => l !== "" || i > 0 && i < out.length - 1);
}
function balanceLines(text, lines, width, size, measure, family, weight) {
	if (lines.length < 2) return lines;
	let lo = width * .4;
	let hi = width;
	let best = lines;
	for (let i = 0; i < 14; i++) {
		const mid = (lo + hi) / 2;
		const attempt = wrapText(text, mid, size, measure, family, weight);
		if (attempt.length <= lines.length) {
			best = attempt;
			hi = mid;
		} else lo = mid;
	}
	return best;
}
/** Largest font size (stepping down from max) whose wrapped lines fit the box. */
function fitText(text, box, opts, measure, family, weight) {
	const step = opts.step ?? Math.max(1, Math.round(opts.max / 60));
	for (let size = opts.max; size >= opts.min; size -= step) {
		const lines = wrapText(text, box.w, size, measure, family, weight);
		if (lines.length <= opts.maxLines && lines.length * size * opts.lineHeight <= box.h) return {
			size,
			lines: opts.balance ? balanceLines(text, lines, box.w, size, measure, family, weight) : lines,
			overflow: false
		};
	}
	const size = opts.min;
	const maxLines = Math.max(1, Math.min(opts.maxLines, Math.floor(box.h / (size * opts.lineHeight))));
	const lines = wrapText(text, box.w, size, measure, family, weight).slice(0, maxLines);
	let last = lines[lines.length - 1] ?? "";
	while (last && measure(last + "…", size, family, weight) > box.w) last = [...last].slice(0, -1).join("");
	lines[lines.length - 1] = last + "…";
	return {
		size,
		lines,
		overflow: true
	};
}
var DARK_FADE = "#121413";
var DARK_TEXT = "#f5f2ea";
function titleFont(c) {
	const f = fonts[c.input.preset.titleFont];
	return {
		family: f.family,
		weight: f.titleWeight
	};
}
function bodyFont(c, strong = false) {
	const f = fonts[c.input.preset.bodyFont];
	return {
		family: f.family,
		weight: strong ? Math.max(f.bodyWeight, 700) : f.bodyWeight
	};
}
/** Main title, fitted to `box`. Records titleBox/overflow. Returns the block's rect. */
function title(c, box, o) {
	const { family, weight } = titleFont(c);
	const lh = o.lineHeight ?? 1.06;
	const text = c.input.content.title.trim() || "在这里写标题";
	const fit = fitText(text, box, {
		max: Math.round(o.max),
		min: Math.round(o.min),
		lineHeight: lh,
		maxLines: o.maxLines,
		balance: !text.includes("\n")
	}, c.measure, family, weight);
	const blockH = fit.lines.length * fit.size * lh;
	const valign = o.valign ?? "top";
	const y = valign === "top" ? box.y : valign === "bottom" ? box.y + box.h - blockH : box.y + (box.h - blockH) / 2;
	const align = o.align ?? "left";
	const widest = Math.max(...fit.lines.map((l) => c.measure(l, fit.size, family, weight)));
	const x = align === "left" ? box.x : align === "right" ? box.x + box.w : box.x + box.w / 2;
	const left = align === "left" ? box.x : align === "right" ? box.x + box.w - widest : box.x + (box.w - widest) / 2;
	if (o.highlight) {
		const i = fit.lines.length - 1;
		const lw = c.measure(fit.lines[i], fit.size, family, weight);
		const lx = align === "left" ? box.x : align === "right" ? box.x + box.w - lw : box.x + (box.w - lw) / 2;
		c.ops.push({
			kind: "rect",
			rect: {
				x: lx - fit.size * .06,
				y: y + i * fit.size * lh + fit.size * lh * .55,
				w: lw + fit.size * .12,
				h: fit.size * .42
			},
			color: o.highlight,
			alpha: .38
		});
	}
	c.ops.push({
		kind: "text",
		role: "title",
		lines: fit.lines,
		x,
		y,
		lineHeight: fit.size * lh,
		size: fit.size,
		family,
		weight,
		color: o.color,
		align
	});
	c.titleBox = {
		x: left,
		y,
		w: widest,
		h: blockH
	};
	c.overflow = fit.overflow;
	return {
		x: left,
		y,
		w: widest,
		h: blockH
	};
}
/** Wrapped secondary text. Returns block height (0 if empty). */
function para(c, role, text, box, o) {
	const t = text.trim();
	if (!t) return 0;
	const { family, weight } = bodyFont(c, o.strong);
	const lh = o.lineHeight ?? 1.5;
	let lines = wrapText(t, box.w, o.size, c.measure, family, weight);
	if (lines.length > o.maxLines) {
		lines = lines.slice(0, o.maxLines);
		lines[lines.length - 1] = [...lines[lines.length - 1]].slice(0, -1).join("") + "…";
	}
	const align = o.align ?? "left";
	const x = align === "left" ? box.x : align === "right" ? box.x + box.w : box.x + box.w / 2;
	c.ops.push({
		kind: "text",
		role,
		lines,
		x,
		y: box.y,
		lineHeight: o.size * lh,
		size: o.size,
		family,
		weight,
		color: o.color,
		alpha: o.alpha,
		align,
		letterSpacing: o.letterSpacing
	});
	return lines.length * o.size * lh;
}
/** Height a paragraph would take, without drawing it. */
function paraHeight(c, text, w, size, maxLines, lh = 1.5) {
	const t = text.trim();
	if (!t) return 0;
	const { family, weight } = bodyFont(c);
	return Math.min(maxLines, wrapText(t, w, size, c.measure, family, weight).length) * size * lh;
}
/** Category label with a short accent rule beneath. Returns height used. */
function tag(c, x, y, w, color, ruleColor, align = "left") {
	const size = c.u * 2.8;
	const h = para(c, "tag", c.input.content.tag, {
		x,
		y,
		w
	}, {
		size,
		color,
		maxLines: 1,
		strong: true,
		letterSpacing: size * .12,
		align
	});
	if (!h) return 0;
	const ruleW = c.u * 7;
	const rx = align === "left" ? x : align === "right" ? x + w - ruleW : x + (w - ruleW) / 2;
	c.ops.push({
		kind: "line",
		x1: rx,
		y1: y + h + c.u * 1.2,
		x2: rx + ruleW,
		y2: y + h + c.u * 1.2,
		color: ruleColor,
		width: c.u * .5
	});
	return h + c.u * 1.7;
}
/** Author and logo along the bottom of a column. Returns height used. */
function footer(c, x, bottom, w, color) {
	const { author, logo } = c.input.preset;
	if (!author.trim() && !logo) return 0;
	const size = c.u * 2.6;
	const logoS = c.u * 4.4;
	const h = Math.max(logo ? logoS : 0, size * 1.4);
	let tx = x;
	if (logo) {
		c.ops.push({
			kind: "logo",
			rect: {
				x,
				y: bottom - (h + logoS) / 2,
				w: logoS,
				h: logoS
			}
		});
		tx += logoS + c.u * 1.6;
	}
	para(c, "author", author, {
		x: tx,
		y: bottom - (h + size * 1.4) / 2,
		w: w - (tx - x)
	}, {
		size,
		color,
		maxLines: 1,
		alpha: .78,
		lineHeight: 1.4
	});
	return h;
}
/** Image if uploaded, otherwise a tinted panel with a ghost glyph so the layout still reads. */
function imageRegion(c, rect, radius) {
	if (c.input.hasImage) {
		c.ops.push({
			kind: "image",
			rect,
			radius
		});
		return;
	}
	const { accent } = c.input.preset;
	c.ops.push({
		kind: "rect",
		rect,
		color: accent,
		alpha: .14,
		radius
	});
	ghost(c, rect, accent, .22);
}
function ghost(c, rect, color, alpha) {
	const size = Math.max(c.u * 2.8, Math.min(rect.w * .075, rect.h * .11));
	const lineH = size * 1.45;
	const lines = ["底图示意区", "第 3 步放入照片或 AI 底图"];
	const totalH = lines.length * lineH;
	const { family, weight } = bodyFont(c, true);
	c.ops.push({
		kind: "text",
		role: "ghost",
		lines,
		x: rect.x + rect.w / 2,
		y: rect.y + (rect.h - totalH) / 2,
		lineHeight: lineH,
		size,
		family,
		weight,
		color,
		alpha: Math.min(.72, alpha + .38),
		align: "center"
	});
}
function aiLabel(c) {
	if (!c.input.preset.aiLabel) return;
	const size = c.u * 2.2;
	const text = "AI 生成";
	const { family, weight } = bodyFont(c, true);
	const pad = size * .6;
	const w = c.measure(text, size, family, weight) + pad * 2;
	const h = size * 1.7;
	const x = c.W - c.u * 3 - w;
	const y = c.u * 3;
	c.ops.push({
		kind: "rect",
		rect: {
			x,
			y,
			w,
			h
		},
		color: "#000000",
		alpha: .45,
		radius: h / 2
	});
	c.ops.push({
		kind: "text",
		role: "label",
		lines: [text],
		x: x + w / 2,
		y,
		lineHeight: h,
		size,
		family,
		weight,
		color: "#ffffff",
		align: "center"
	});
}
function frame(c, inset, color) {
	const { W, H } = c;
	const lw = Math.max(1, c.u * .18);
	const a = .35;
	c.ops.push({
		kind: "line",
		x1: inset,
		y1: inset,
		x2: W - inset,
		y2: inset,
		color,
		width: lw,
		alpha: a
	}, {
		kind: "line",
		x1: inset,
		y1: H - inset,
		x2: W - inset,
		y2: H - inset,
		color,
		width: lw,
		alpha: a
	}, {
		kind: "line",
		x1: inset,
		y1: inset,
		x2: inset,
		y2: H - inset,
		color,
		width: lw,
		alpha: a
	}, {
		kind: "line",
		x1: W - inset,
		y1: inset,
		x2: W - inset,
		y2: H - inset,
		color,
		width: lw,
		alpha: a
	});
}
/** Standard text stack: tag on top, title + subtitle anchored to `valign`, footer at bottom. */
function textStack(c, col, o) {
	const tagH = tag(c, col.x, col.y, col.w, o.ink, o.accent);
	const footH = footer(c, col.x, col.y + col.h, col.w, o.ink);
	const subSize = o.subSize ?? c.u * 3.3;
	const subH = paraHeight(c, c.input.content.subtitle, col.w, subSize, 2);
	const gap = c.u * 2.6;
	const top = col.y + (tagH ? tagH + c.u * 3.5 : 0);
	const bottom = col.y + col.h - (footH ? footH + c.u * 3 : 0) - (subH ? subH + gap : 0);
	const t = title(c, {
		x: col.x,
		y: top,
		w: col.w,
		h: Math.max(bottom - top, o.titleMin * 1.3)
	}, {
		max: o.titleMax,
		min: o.titleMin,
		maxLines: o.maxLines,
		color: o.ink,
		valign: o.valign,
		highlight: o.highlight
	});
	para(c, "subtitle", c.input.content.subtitle, {
		x: col.x,
		y: t.y + t.h + gap,
		w: col.w
	}, {
		size: subSize,
		color: o.ink,
		maxLines: 2,
		alpha: .72
	});
}
function editorial(c) {
	const { W, H, u, m, safeBottom, input } = c;
	const { paper, ink, accent } = input.preset;
	const spec = scenes[input.scene];
	c.ops.push({
		kind: "paper",
		rect: {
			x: 0,
			y: 0,
			w: W,
			h: H
		},
		color: paper
	});
	frame(c, u * 2.4, ink);
	if (spec.orientation === "wide") {
		const s = scenes.wechat.safe;
		textStack(c, {
			x: m,
			y: m,
			w: s.w - 2 * m,
			h: H - 2 * m
		}, {
			titleMax: u * 18,
			titleMin: u * 5.5,
			maxLines: 4,
			ink,
			accent,
			valign: "bottom"
		});
		c.ops.push({
			kind: "line",
			x1: s.w,
			y1: m,
			x2: s.w,
			y2: H - m,
			color: ink,
			width: Math.max(1, u * .18),
			alpha: .35
		});
		const zone = {
			x: s.w + u * 4,
			y: m,
			w: W - s.w - m - u * 4,
			h: H - 2 * m
		};
		if (input.hasImage) imageRegion(c, zone);
		else ghost(c, zone, accent, .16);
	} else if (spec.orientation === "portrait") {
		const imgTop = H * .62;
		const textBottom = input.hasImage ? Math.min(imgTop - u * 5, safeBottom) : safeBottom;
		const textH = Math.max(textBottom - m, u * 28);
		textStack(c, {
			x: m,
			y: m,
			w: W - 2 * m,
			h: textH
		}, {
			titleMax: u * 21,
			titleMin: u * 6.5,
			maxLines: 4,
			ink,
			accent,
			valign: input.hasImage ? "bottom" : "center"
		});
		if (input.hasImage) imageRegion(c, {
			x: m,
			y: imgTop,
			w: W - 2 * m,
			h: H - imgTop - m
		});
	} else {
		textStack(c, {
			x: m,
			y: m,
			w: W * .58 - m,
			h: safeBottom - m
		}, {
			titleMax: u * 22,
			titleMin: u * 6,
			maxLines: 3,
			ink,
			accent,
			valign: "bottom"
		});
		const zone = {
			x: W * .6,
			y: m,
			w: W * .4 - m,
			h: H - 2 * m
		};
		if (input.hasImage) imageRegion(c, zone);
		else ghost(c, zone, accent, .16);
	}
}
function split(c) {
	const { W, H, u, m, safeBottom, input } = c;
	const { paper, ink, accent } = input.preset;
	const spec = scenes[input.scene];
	const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
	c.ops.push({
		kind: "paper",
		rect: {
			x: 0,
			y: 0,
			w: W,
			h: H
		},
		color: paper
	});
	if (spec.orientation === "wide") {
		const s = scenes.wechat.safe;
		imageRegion(c, {
			x: s.w,
			y: 0,
			w: W - s.w,
			h: H
		});
		textStack(c, {
			x: m,
			y: m,
			w: s.w - 2 * m,
			h: H - 2 * m
		}, {
			titleMax: u * 18,
			titleMin: u * 5.5,
			maxLines: 4,
			ink,
			accent,
			valign: "center"
		});
	} else if (spec.orientation === "portrait") {
		const ih = H * (hasBottomBand ? .46 : .56);
		imageRegion(c, {
			x: 0,
			y: 0,
			w: W,
			h: ih
		});
		const ty = ih + u * 4.5;
		textStack(c, {
			x: m,
			y: ty,
			w: W - 2 * m,
			h: Math.max(safeBottom - ty, u * 24)
		}, {
			titleMax: u * 18,
			titleMin: u * 5.5,
			maxLines: 3,
			ink,
			accent,
			valign: "top"
		});
	} else {
		const tw = W * .5;
		imageRegion(c, {
			x: tw,
			y: 0,
			w: W - tw,
			h: H
		});
		textStack(c, {
			x: m,
			y: m,
			w: tw - 2 * m,
			h: safeBottom - m
		}, {
			titleMax: u * 20,
			titleMin: u * 6,
			maxLines: 4,
			ink,
			accent,
			valign: "center"
		});
	}
}
function fullbleed(c) {
	const { W, H, u, m, safeBottom, input } = c;
	const { paper, accent } = input.preset;
	const spec = scenes[input.scene];
	const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
	const dark = input.hasImage && input.imageTone === "dark";
	const fadeColor = dark ? DARK_FADE : paper;
	const ink = dark ? DARK_TEXT : input.preset.ink;
	const full = {
		x: 0,
		y: 0,
		w: W,
		h: H
	};
	if (input.hasImage) c.ops.push({
		kind: "image",
		rect: full
	});
	else {
		c.ops.push({
			kind: "paper",
			rect: full,
			color: paper
		});
		c.ops.push({
			kind: "rect",
			rect: full,
			color: accent,
			alpha: .12
		});
	}
	if (spec.orientation === "portrait") {
		if (hasBottomBand) {
			c.ops.push({
				kind: "fade",
				rect: {
					x: 0,
					y: 0,
					w: W,
					h: H * .56
				},
				color: fadeColor,
				from: "top"
			});
			if (!input.hasImage) ghost(c, {
				x: 0,
				y: H * .48,
				w: W,
				h: H * .42
			}, accent, .2);
			textStack(c, {
				x: m,
				y: m,
				w: W - 2 * m,
				h: H * .46 - m
			}, {
				titleMax: u * 21,
				titleMin: u * 6,
				maxLines: 3,
				ink,
				accent,
				valign: "top"
			});
		} else {
			c.ops.push({
				kind: "fade",
				rect: {
					x: 0,
					y: H * .42,
					w: W,
					h: H * .58
				},
				color: fadeColor,
				from: "bottom"
			});
			if (!input.hasImage) ghost(c, {
				x: 0,
				y: 0,
				w: W,
				h: H * .5
			}, accent, .2);
			textStack(c, {
				x: m,
				y: H * .56,
				w: W - 2 * m,
				h: H * .44 - m
			}, {
				titleMax: u * 21,
				titleMin: u * 6,
				maxLines: 3,
				ink,
				accent,
				valign: "bottom"
			});
		}
	} else {
		const fadeW = spec.orientation === "wide" ? W * .6 : W * .66;
		c.ops.push({
			kind: "fade",
			rect: {
				x: 0,
				y: 0,
				w: fadeW,
				h: H
			},
			color: fadeColor,
			from: "left"
		});
		if (!input.hasImage) ghost(c, {
			x: W * .55,
			y: 0,
			w: W * .45,
			h: H
		}, accent, .2);
		textStack(c, {
			x: m,
			y: m,
			w: spec.orientation === "wide" ? scenes.wechat.safe.w - 2 * m : W * .56 - m,
			h: safeBottom - m
		}, {
			titleMax: u * 23,
			titleMin: u * 6,
			maxLines: 3,
			ink,
			accent,
			valign: "bottom"
		});
	}
}
function notes(c) {
	const { W, H, u, m, safeBottom, input } = c;
	const { paper, ink, accent } = input.preset;
	const spec = scenes[input.scene];
	const full = {
		x: 0,
		y: 0,
		w: W,
		h: H
	};
	c.ops.push({
		kind: "paper",
		rect: full,
		color: paper
	});
	c.ops.push({
		kind: "grid",
		rect: full,
		step: u * 4.5,
		color: ink,
		alpha: .06
	});
	const points = input.content.subtitle.split(/\r?\n|；|;/).map((s) => s.trim()).filter(Boolean).slice(0, 3);
	const marks = [
		"①",
		"②",
		"③"
	];
	const pointsHeight = (w, size) => points.reduce((sum, p) => sum + paraHeight(c, p, w - size * 1.5, size, 2) + size * .9, 0) - (points.length ? size * .9 : 0);
	/** Points stacked and vertically centered in `box`. */
	const drawPoints = (box, size) => {
		const total = pointsHeight(box.w, size);
		let y = box.y + Math.max(0, (box.h - total) / 2);
		points.forEach((p, i) => {
			const { family, weight } = bodyFont(c, true);
			c.ops.push({
				kind: "text",
				role: "point",
				lines: [marks[i]],
				x: box.x,
				y,
				lineHeight: size * 1.5,
				size,
				family,
				weight,
				color: accent,
				align: "left"
			});
			const h = para(c, "point", p, {
				x: box.x + size * 1.5,
				y,
				w: box.w - size * 1.5
			}, {
				size,
				color: ink,
				maxLines: 2
			});
			y += h + size * .9;
		});
	};
	const titleOpts = (max, min, maxLines, valign = "center") => ({
		max,
		min,
		maxLines,
		color: ink,
		valign,
		highlight: accent
	});
	if (spec.orientation === "wide") {
		const s = scenes.wechat.safe;
		const col = {
			x: m,
			y: m,
			w: s.w - 2 * m,
			h: H - 2 * m
		};
		const tagH = tag(c, col.x, col.y, col.w, ink, accent);
		const footH = footer(c, col.x, col.y + col.h, col.w, ink);
		const top = col.y + (tagH ? tagH + u * 3.5 : 0);
		title(c, {
			x: col.x,
			y: top,
			w: col.w,
			h: col.y + col.h - top - (footH ? footH + u * 3 : 0)
		}, titleOpts(u * 13, u * 5, 4));
		c.ops.push({
			kind: "line",
			x1: s.w,
			y1: m,
			x2: s.w,
			y2: H - m,
			color: ink,
			width: Math.max(1, u * .18),
			alpha: .25
		});
		const img = H * .56;
		const px = s.w + u * 6;
		drawPoints({
			x: px,
			y: m,
			w: W - px - m - (input.hasImage ? img + u * 5 : 0),
			h: H - 2 * m
		}, u * 4.6);
		if (input.hasImage) imageRegion(c, {
			x: W - m - img,
			y: (H - img) / 2,
			w: img,
			h: img
		}, u * 2);
	} else if (spec.orientation === "portrait") {
		const tagH = tag(c, m, m, W - 2 * m, ink, accent);
		const t = title(c, {
			x: m,
			y: m + (tagH ? tagH + u * 3.5 : 0),
			w: W - 2 * m,
			h: H * .3
		}, titleOpts(u * 13, u * 5, 3, "top"));
		const img = W * .32;
		const py = t.y + t.h + u * 5;
		const bottom = safeBottom - (input.hasImage ? img + u * 3.5 : u * 5);
		drawPoints({
			x: m,
			y: py,
			w: W - 2 * m,
			h: Math.max(bottom - py, u * 10)
		}, u * 4.2);
		if (input.hasImage) imageRegion(c, {
			x: W - m - img,
			y: safeBottom - img,
			w: img,
			h: img
		}, u * 2);
		footer(c, m, safeBottom, W - 2 * m - (input.hasImage ? img + u * 3 : 0), ink);
	} else {
		const colW = W * .5 - m;
		const tagH = tag(c, m, m, colW, ink, accent);
		const footH = footer(c, m, safeBottom, colW, ink);
		const top = m + (tagH ? tagH + u * 3.5 : 0);
		title(c, {
			x: m,
			y: top,
			w: colW,
			h: safeBottom - top - (footH ? footH + u * 3 : 0)
		}, titleOpts(u * 13, u * 5, 4));
		const px = W * .55;
		const img = H * .32;
		if (input.hasImage) imageRegion(c, {
			x: px,
			y: m,
			w: img,
			h: img
		}, u * 2);
		const py = input.hasImage ? m + img + u * 3.5 : m;
		drawPoints({
			x: px,
			y: py,
			w: W - px - m,
			h: Math.min(H * .84, safeBottom) - py
		}, u * 4.5);
	}
}
function series(c) {
	const { W, H, u, m, safeBottom, input } = c;
	const { paper, ink, accent } = input.preset;
	const spec = scenes[input.scene];
	const hasBottomBand = !!(spec.obscured && spec.obscured.x === 0);
	const issue = input.content.issue.trim();
	const display = fonts.huangyou;
	const issueBlock = (x, y, size, color, align = "left") => {
		if (!issue) return 0;
		const label = u * 2.4;
		c.ops.push({
			kind: "text",
			role: "issue",
			lines: ["NO."],
			x,
			y,
			lineHeight: label * 1.3,
			size: label,
			family: display.family,
			weight: display.titleWeight,
			color,
			alpha: .8,
			align,
			letterSpacing: label * .2
		});
		c.ops.push({
			kind: "text",
			role: "issue",
			lines: [issue],
			x,
			y: y + label * 1.3,
			lineHeight: size,
			size,
			family: display.family,
			weight: display.titleWeight,
			color,
			align
		});
		return label * 1.3 + size;
	};
	c.ops.push({
		kind: "paper",
		rect: {
			x: 0,
			y: 0,
			w: W,
			h: H
		},
		color: paper
	});
	if (spec.orientation === "portrait") {
		const bandH = H * (hasBottomBand ? .2 : .24);
		const imgH = H * (hasBottomBand ? .34 : .44);
		c.ops.push({
			kind: "rect",
			rect: {
				x: 0,
				y: 0,
				w: W,
				h: bandH
			},
			color: accent
		});
		tag(c, m, m, W * .6, paper, paper);
		issueBlock(W - m, m * .8, u * 12, paper, "right");
		imageRegion(c, {
			x: 0,
			y: bandH,
			w: W,
			h: imgH
		});
		const ty = bandH + imgH + u * 4.5;
		const footH = footer(c, m, safeBottom, W - 2 * m, ink);
		title(c, {
			x: m,
			y: ty,
			w: W - 2 * m,
			h: Math.max(safeBottom - ty - (footH ? footH + u * 2 : 0), u * 18)
		}, {
			max: u * 22,
			min: u * 6,
			maxLines: 3,
			color: ink,
			valign: "center"
		});
	} else {
		const bandW = spec.orientation === "wide" ? scenes.wechat.safe.w : W * .52;
		c.ops.push({
			kind: "rect",
			rect: {
				x: 0,
				y: 0,
				w: bandW,
				h: H
			},
			color: accent
		});
		imageRegion(c, {
			x: bandW,
			y: 0,
			w: W - bandW,
			h: H
		});
		const col = {
			x: m,
			y: m,
			w: bandW - 2 * m,
			h: safeBottom - m
		};
		const tagH = tag(c, col.x, col.y, col.w, paper, paper);
		const issueH = issueBlock(col.x, col.y + (tagH ? tagH + u * 2.5 : 0), u * (spec.orientation === "wide" ? 22 : 24), paper);
		const top = col.y + (tagH ? tagH + u * 2.5 : 0) + (issueH ? issueH + u * 3 : 0);
		const footH = footer(c, col.x, col.y + col.h, col.w, paper);
		title(c, {
			x: col.x,
			y: top,
			w: col.w,
			h: Math.max(col.y + col.h - top - (footH ? footH + u * 2.5 : 0), u * 18)
		}, {
			max: u * 23,
			min: u * 5.5,
			maxLines: 3,
			color: paper,
			valign: "bottom",
			lineHeight: 1.05
		});
	}
}
var templateFns = {
	editorial,
	split,
	fullbleed,
	notes,
	series
};
function layoutCover(input, measure) {
	const spec = scenes[input.scene];
	const W = spec.width;
	const H = spec.height;
	const u = Math.min(W, H) / 100;
	const m = u * 7;
	const c = {
		W,
		H,
		u,
		m,
		safeBottom: spec.obscured && spec.obscured.x === 0 ? Math.min(H - m, spec.obscured.y - u * 2.5) : H - m,
		input,
		measure,
		ops: [],
		titleBox: {
			x: 0,
			y: 0,
			w: 0,
			h: 0
		},
		overflow: false
	};
	templateFns[input.template](c);
	aiLabel(c);
	return {
		width: W,
		height: H,
		ops: c.ops,
		overflow: c.overflow,
		titleBox: c.titleBox
	};
}
/** Load every font slice the cover will use. Canvas silently falls back otherwise. */
async function ensureFonts(preset, texts) {
	if (typeof document === "undefined" || !document.fonts) return;
	const sample = texts.join("") + "NO.0123456789AI生成…①②③";
	const specs = [
		{
			f: fonts[preset.titleFont],
			w: fonts[preset.titleFont].titleWeight
		},
		{
			f: fonts[preset.bodyFont],
			w: fonts[preset.bodyFont].bodyWeight
		},
		{
			f: fonts[preset.bodyFont],
			w: Math.max(fonts[preset.bodyFont].bodyWeight, 700)
		},
		{
			f: fonts.huangyou,
			w: fonts.huangyou.titleWeight
		}
	];
	await Promise.all(specs.map(({ f, w }) => document.fonts.load(cssFont(48, f.family, w), sample).catch(() => [])));
	clearMeasureCache();
}
function layoutWithCanvas(input) {
	return layoutCover(input, canvasMeasure);
}
function drawToNewCanvas(input, assets) {
	const layout = layoutWithCanvas(input);
	const canvas = document.createElement("canvas");
	renderCover(canvas, layout, assets);
	return {
		canvas,
		layout
	};
}
function crop(src, r) {
	const c = document.createElement("canvas");
	c.width = r.w;
	c.height = r.h;
	c.getContext("2d").drawImage(src, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
	return c;
}
function toBlob(canvas) {
	return new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(/* @__PURE__ */ new Error("导出失败")), "image/png"));
}
function download(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 2e3);
}
function safeName(title) {
	return (title.trim() || "封面").replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 40);
}
/** One cover: a PNG, plus the 1:1 square for WeChat. */
async function exportFiles(input, assets) {
	await ensureFonts(input.preset, Object.values(input.content));
	const { canvas } = drawToNewCanvas(input, assets);
	const spec = scenes[input.scene];
	const base = `${safeName(input.content.title)}-${spec.short.replace(/:/g, "x")}`;
	const files = [{
		name: `${base}-${spec.width}x${spec.height}.png`,
		blob: await toBlob(canvas)
	}];
	if (spec.safe) files.push({
		name: `${base}-方图-${spec.safe.w}x${spec.safe.h}.png`,
		blob: await toBlob(crop(canvas, spec.safe))
	});
	return files;
}
async function exportCover(input, assets) {
	const files = await exportFiles(input, assets);
	for (const f of files) download(f.blob, f.name);
}
/** 一套设计与底图，代码自动重排出当前平台的全部标准尺寸（如 B站 16:9 + 4:3 + 3:4）打包 ZIP。 */
/**
* 代码重排导出本平台全部尺寸。每个尺寸用自己的缩放与位置（transformFor），
* 没单独调过的尺寸沿用默认居中裁切。
*/
async function exportPlatformBundle(input, assets, transformFor) {
	const platform = platformOf(input.scene);
	await ensureFonts(input.preset, Object.values(input.content));
	const zip = new import_lib.default();
	for (const sceneId of platform.scenes) {
		const sizeAssets = transformFor ? {
			...assets,
			transform: transformFor(sceneId)
		} : assets;
		const files = await exportFiles({
			...input,
			scene: sceneId
		}, sizeAssets);
		for (const f of files) zip.file(f.name, f.blob);
	}
	download(await zip.generateAsync({ type: "blob" }), `${safeName(input.content.title)}-${platform.name}全尺寸套图.zip`);
}
/** Same template and preset, one cover per title line, zipped. */
async function exportBatch(input, assets, titles, onProgress) {
	await ensureFonts(input.preset, [...titles, ...Object.values(input.content)]);
	const zip = new import_lib.default();
	let i = 0;
	for (const title of titles) {
		const files = await exportFiles({
			...input,
			content: {
				...input.content,
				title
			}
		}, assets);
		const prefix = String(++i).padStart(2, "0");
		for (const f of files) zip.file(`${prefix}-${f.name}`, f.blob);
		onProgress?.(i);
	}
	download(await zip.generateAsync({ type: "blob" }), `FOLIO封面-${scenes[input.scene].short.replace(/:/g, "x")}-${titles.length}张.zip`);
}
/** Library entries usable as cover base-image styles: still images, not code films. */
var libraryImages = folio.prompts.filter((p) => p.medium === "image" && p.category !== "code");
var byNo = new Map(libraryImages.map((p) => [p.no, p]));
var PICKS = {
	editorial: {
		kits: ["minimal", "retro"],
		tags: /极简|编辑|海报|插画/
	},
	split: {
		kits: [
			"minimal",
			"retro",
			"field-guide",
			"comic"
		],
		tags: /插画|绘本|叙事/
	},
	fullbleed: {
		kits: [
			"field-guide",
			"retro",
			"minimal"
		],
		tags: /水墨|国风|东方|风景|山水|自然/
	},
	notes: {
		kits: [
			"notes",
			"cutaway",
			"timeline"
		],
		tags: /手绘|知识|图鉴|科普/
	},
	series: {
		kits: ["characters", "comic"],
		tags: /漫画|角色|IP|系列/
	}
};
/** 优先按当前平台推荐编号，其次按模板精选套件和标签筛选，按编号倒序。 */
function picksFor(template, limit = 12, platform) {
	const conf = PICKS[template];
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	const add = (p) => {
		if (p && !seen.has(p.no) && out.length < limit) {
			seen.add(p.no);
			out.push(p);
		}
	};
	if (platform) platforms[platform]?.recommended.libraryNos.forEach((no) => add(byNo.get(no)));
	for (const id of conf.kits) styleKits.find((k) => k.id === id)?.sources.forEach((no) => add(byNo.get(no)));
	[...libraryImages].sort((a, b) => Number(b.no) - Number(a.no)).filter((p) => p.tags.some((t) => conf.tags.test(t)) || conf.tags.test(p.style)).forEach(add);
	return out;
}
function entryByNo(no) {
	return no ? byNo.get(no) : void 0;
}
function search(q) {
	const s = q.trim().toLowerCase().replace(/^#/, "");
	if (!s) return [];
	return libraryImages.filter((p) => [
		p.no,
		p.title,
		p.style,
		p.kicker,
		p.excerpt,
		p.creator.name,
		p.creator.handle,
		...p.tags
	].join("\n").toLowerCase().includes(s));
}
function LibraryPicker({ template, platform, selectedNo, onSelect }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [shown, setShown] = (0, import_react.useState)(24);
	const picks = (0, import_react.useMemo)(() => picksFor(template, 12, platform), [template, platform]);
	const results = (0, import_react.useMemo)(() => search(query), [query]);
	const list = query.trim() ? results.slice(0, shown) : picks;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "studio-library",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "studio-search",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { "aria-hidden": "true" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "搜索画风库"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						placeholder: `在 ${libraryImages.length} 条画风里搜：水墨、手绘、海报、编号…`,
						onChange: (e) => {
							setQuery(e.target.value);
							setShown(24);
						}
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "studio-note",
				children: query.trim() ? `找到 ${results.length} 条` : platform ? `适合「${platforms[platform].name}」与当前模板的精选画风` : "适合这个模板的精选画风"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "studio-library-grid",
				role: "listbox",
				"aria-label": "画风库",
				children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					role: "option",
					"aria-selected": p.no === selectedNo,
					className: p.no === selectedNo ? "is-on" : "",
					title: `#${p.no} ${p.title}`,
					onClick: () => onSelect(p.no),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p.covers[0],
						alt: p.title,
						loading: "lazy",
						decoding: "async"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["#", p.no] })]
				}, p.no))
			}),
			query.trim() && results.length > shown && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "studio-btn",
				onClick: () => setShown((n) => n + 24),
				children: "再看 24 条"
			})
		]
	});
}
/**
* 真机信息流实测模拟器：
* 让创作者在下载前，一键把刚生成的 2K 成品封面放进真实 App 的信息流里，
* 瞬间看清“在别人手机里刷到时到底抓不抓眼球、字清不清楚、1:1 方图裁切有没有断头”。
*/
function FeedMockup({ imageSrc, squareSrc, platformId, platformName, title, coverTitle, author }) {
	const displayTitle = title.trim() || coverTitle.trim() || "你的爆款内容标题将显示在这里";
	const account = author?.trim() || "你的创作账号";
	if (platformId === "wechat") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mockup-grid is-wechat",
		"aria-label": "微信公众号真机信息流预览",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mockup-wx-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-wx-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mockup-wx-avatar",
							children: account.slice(0, 1)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: account }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "刚刚 · 订阅号消息" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-wx-hero",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: imageSrc,
						alt: "公众号 2.35:1 头条封面真机预览"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mockup-wx-hero-mask",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: displayTitle })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-wx-sub",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "次条消息示例 · 点赞在看一眼看清视觉落差" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mockup-wx-sub-thumb" })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mockup-wx-share-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mockup-wx-share",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-wx-share-body",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "转发给微信好友或分享到朋友圈时，系统会自动截取中间 1:1 方图区域展示。" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mockup-wx-share-thumb",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: squareSrc || imageSrc,
						alt: "公众号 1:1 转发方图真机预览"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mockup-tip",
				children: "已自动按中心安全区裁剪 1:1 方图，导出时两张尺寸会一起打包下载。"
			})]
		})]
	});
	if (platformId === "xhs") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mockup-xhs-shell",
		"aria-label": "小红书双列瀑布流真机预览",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mockup-xhs-col",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mockup-xhs-card is-mine",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-xhs-media",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: imageSrc,
						alt: "小红书 3:4 封面真机预览"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mockup-mine-pill",
						children: "你的封面"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-xhs-body",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mockup-xhs-foot",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: account }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}), " 1.8万"] })]
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mockup-xhs-col is-muted",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mockup-xhs-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mockup-xhs-media is-ghost" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mockup-xhs-body",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mockup-skel is-lg" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mockup-skel is-sm" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mockup-xhs-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mockup-xhs-media is-ghost is-short" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mockup-xhs-body",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mockup-skel is-lg" })
				})]
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mockup-video-shell",
		"aria-label": `${platformName} 手机推荐流真机预览`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mockup-video-card is-mine",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mockup-video-media",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: imageSrc,
						alt: `${platformName} 封面真机预览`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mockup-mine-pill",
						children: "你的封面"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mockup-video-dur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), " 12:34"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mockup-video-body",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayTitle }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mockup-video-meta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: account }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "· 28.6万次观看 · 2小时前" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mockup-video-actions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}), " 1.4万"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " 892"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {}), " 3.2千"] })
						]
					})
				]
			})]
		})
	});
}
var DEFAULT_TRANSFORM = {
	scale: 1,
	offsetX: 0,
	offsetY: 0
};
/** 满幅 cover 渲染（用于 AI 一步直出的完整成品封面，保留全部光影与海报设计感）。 */
function renderDirectArtwork(canvas, img, width, height, t) {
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
async function exportDirectArtwork(img, sceneId, title, t) {
	const sp = scenes[sceneId];
	const canvas = document.createElement("canvas");
	renderDirectArtwork(canvas, img, sp.width, sp.height, t);
	const baseName = (title.trim() || "FOLIO-封面").replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 28);
	download(await new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(/* @__PURE__ */ new Error("导出图片失败")), "image/png")), `${baseName}-${sp.sizeLabel.replace(":", "x")}.png`);
	if (sp.safe) {
		const sq = document.createElement("canvas");
		sq.width = sp.safe.w;
		sq.height = sp.safe.h;
		sq.getContext("2d").drawImage(canvas, sp.safe.x, sp.safe.y, sp.safe.w, sp.safe.h, 0, 0, sp.safe.w, sp.safe.h);
		download(await new Promise((resolve, reject) => sq.toBlob((b) => b ? resolve(b) : reject(/* @__PURE__ */ new Error("导出方图失败")), "image/png")), `${baseName}-1x1方图.png`);
	}
}
var WIZARD_STEPS = [
	{
		id: 1,
		label: "1 · 填标题"
	},
	{
		id: 2,
		label: "2 · 选流派"
	},
	{
		id: 3,
		label: "3 · 出大片与下载"
	}
];
/** 每个构图原型对应的「按真爆款版式重做、人物全换掉」的 2K 原创示范图（替代抽象几何线框，一眼看懂成品感）。 */
function archetypePreviewSrc(archId, platformId) {
	switch (archId) {
		case "wx-editorial": return "/showcase/wechat-cli.webp";
		case "wx-interact": return "/showcase/wechat-interact.webp";
		case "wx-polaroid": return "/showcase/wechat-polaroid.webp";
		case "closeup": return "/showcase/bili-doc.webp";
		case "spectacle": return "/showcase/bili-yueyanglou.webp";
		case "evidence": return "/showcase/bili-science.webp";
		case "split50": return "/showcase/bili-politics.webp";
		case "typography":
			if (platformId === "xhs") return "/showcase/xhs-ai-24m.webp";
			if (platformId === "douyin" || platformId === "channels") return "/showcase/douyin-effort.webp";
			return "/showcase/bili-tech.webp";
		default: return "/showcase/bili-yueyanglou.webp";
	}
}
function loadImage(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = () => reject(/* @__PURE__ */ new Error("图片读取失败"));
		img.src = src;
	});
}
function readFile(file) {
	return new Promise((resolve, reject) => {
		const r = new FileReader();
		r.onload = () => resolve(String(r.result));
		r.onerror = () => reject(r.error);
		r.readAsDataURL(file);
	});
}
/** 缩小 Logo 后再存 localStorage。 */
async function shrinkLogo(dataUrl) {
	const img = await loadImage(dataUrl);
	const s = Math.min(1, 256 / Math.max(img.width, img.height));
	const c = document.createElement("canvas");
	c.width = Math.round(img.width * s);
	c.height = Math.round(img.height * s);
	c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
	return c.toDataURL("image/png");
}
function useCopy() {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return {
		copied,
		copy: (0, import_react.useCallback)(async (text) => {
			try {
				await navigator.clipboard.writeText(text);
				setCopied(true);
				setTimeout(() => setCopied(false), 1600);
			} catch {
				setCopied(false);
			}
		}, [])
	};
}
function shortStyleLabel(style, title) {
	return [...style.trim().split(/[·｜|,/（(]/)[0]?.trim() || title.trim()].slice(0, 6).join("");
}
/** 采样标题框下方（无文字状态）画布的真实背景相对亮度，用于 WCAG 真实对比度体检。 */
function sampleTitleBgLuminance(layout, assets) {
	if (typeof document === "undefined") return void 0;
	const { titleBox, width, height } = layout;
	if (titleBox.w <= 2 || titleBox.h <= 2) return void 0;
	const off = document.createElement("canvas");
	renderCover(off, {
		...layout,
		ops: layout.ops.filter((o) => o.kind !== "text")
	}, assets);
	const ctx = off.getContext("2d");
	if (!ctx) return void 0;
	const x0 = Math.max(0, Math.floor(titleBox.x));
	const y0 = Math.max(0, Math.floor(titleBox.y));
	const w = Math.min(width - x0, Math.max(1, Math.ceil(titleBox.w)));
	const h = Math.min(height - y0, Math.max(1, Math.ceil(titleBox.h)));
	try {
		const data = ctx.getImageData(x0, y0, w, h).data;
		let sum = 0;
		let count = 0;
		const step = Math.max(4, Math.floor(w * h / 240)) * 4;
		for (let i = 0; i < data.length; i += step) {
			const ch = [
				data[i],
				data[i + 1],
				data[i + 2]
			].map((v) => {
				const s = v / 255;
				return s <= .03928 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
			});
			sum += .2126 * ch[0] + .7152 * ch[1] + .0722 * ch[2];
			count++;
		}
		return count ? sum / count : void 0;
	} catch {
		return;
	}
}
function CoverStudio() {
	const s = useStudio();
	const [step, setStep] = (0, import_react.useState)(1);
	const [showMoreStyles, setShowMoreStyles] = (0, import_react.useState)(false);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [fontsLoading, setFontsLoading] = (0, import_react.useState)(false);
	const [base, setBase] = (0, import_react.useState)(null);
	const [charRef, setCharRef] = (0, import_react.useState)(null);
	const [logoImg, setLogoImg] = (0, import_react.useState)(null);
	const [transforms, setTransforms] = (0, import_react.useState)({});
	const [audit, setAudit] = (0, import_react.useState)(null);
	const [showSafe, setShowSafe] = (0, import_react.useState)(true);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [batch, setBatch] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [apiBase, setApiBase] = (0, import_react.useState)("http://127.0.0.1:8788/v1");
	const [apiKey, setApiKey] = (0, import_react.useState)("");
	const [apiModel, setApiModel] = (0, import_react.useState)("seedream_5.0_lite");
	const [genBusy, setGenBusy] = (0, import_react.useState)(false);
	const [genSec, setGenSec] = (0, import_react.useState)(0);
	const [genDoneSec, setGenDoneSec] = (0, import_react.useState)(null);
	const [genUrl, setGenUrl] = (0, import_react.useState)(null);
	const [genError, setGenError] = (0, import_react.useState)(null);
	const [versions, setVersions] = (0, import_react.useState)([]);
	const [activeVerId, setActiveVerId] = (0, import_react.useState)(null);
	const [stageView, setStageView] = (0, import_react.useState)("full");
	const [lightboxOpen, setLightboxOpen] = (0, import_react.useState)(false);
	const [squarePreviewSrc, setSquarePreviewSrc] = (0, import_react.useState)(null);
	const [canvasPreviewSrc, setCanvasPreviewSrc] = (0, import_react.useState)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const squareRef = (0, import_react.useRef)(null);
	const feedRef = (0, import_react.useRef)(null);
	const multiRefs = (0, import_react.useRef)({});
	const renderId = (0, import_react.useRef)(0);
	const promptCopy = useCopy();
	(0, import_react.useEffect)(() => {
		setHydrated(true);
		try {
			const saved = JSON.parse(localStorage.getItem("folio-local-gpt") || "{}");
			const staleOpenAI = typeof saved.apiBase === "string" && saved.apiBase.includes("api.openai.com") && !saved.apiKey;
			if (saved.apiBase && !staleOpenAI) setApiBase(saved.apiBase);
			if (saved.apiKey) setApiKey(saved.apiKey);
			if (saved.apiModel && !staleOpenAI) setApiModel(saved.apiModel);
		} catch {}
	}, []);
	const spec = scenes[s.scene] ?? scenes.bili;
	const platform = platformOf(spec.id);
	const activeArchetype = (0, import_react.useMemo)(() => archetypeById(s.archetype), [s.archetype]);
	templateList.find((t) => t.id === s.template) ?? templateList[0];
	const input = (0, import_react.useMemo)(() => ({
		scene: spec.id,
		template: s.template,
		content: s.content,
		preset: s.preset,
		hasImage: !!base,
		imageTone: base?.tone ?? "light"
	}), [
		spec.id,
		s.template,
		s.content,
		s.preset,
		base
	]);
	const transformFor = (0, import_react.useCallback)((sceneId) => transforms[sceneId] ?? DEFAULT_TRANSFORM, [transforms]);
	const transform = transformFor(spec.id);
	const setTransform = (t) => setTransforms((prev) => ({
		...prev,
		[spec.id]: t
	}));
	const applyTransformToAll = () => setTransforms((prev) => {
		const next = { ...prev };
		for (const sid of platform.scenes) next[sid] = transform;
		return next;
	});
	const assets = (0, import_react.useMemo)(() => ({
		base: base?.img,
		logo: logoImg ?? void 0,
		transform
	}), [
		base,
		logoImg,
		transform
	]);
	const curatedPicks = (0, import_react.useMemo)(() => picksFor(s.template, 6, platform.id), [s.template, platform.id]);
	const entry = (0, import_react.useMemo)(() => entryByNo(s.libraryNo) ?? curatedPicks[0], [s.libraryNo, curatedPicks]);
	const genericStyle = (0, import_react.useMemo)(() => styleOptions.find((o) => o.id === s.style) ?? styleOptions[0], [s.style]);
	const guessedDomain = (0, import_react.useMemo)(() => guessDomain(`${s.videoTitle} ${s.subject}`), [s.videoTitle, s.subject]);
	const domainId = s.domain ?? guessedDomain ?? "general";
	const domainMeta = domainById(domainId);
	const plans = (0, import_react.useMemo)(() => suggestPlans({
		title: s.videoTitle,
		subject: s.subject,
		domain: domainId,
		scene: spec.id,
		onCamera: s.onCamera
	}), [
		s.videoTitle,
		s.subject,
		domainId,
		spec.id,
		s.onCamera
	]);
	/** 出图用的画面描述：写了“一句话”就用它，没写就用视频标题。 */
	const effectiveSubject = s.subject.trim() || s.videoTitle.trim();
	const basePrompt = (0, import_react.useMemo)(() => buildBasePrompt({
		scene: spec.id,
		template: "fullbleed",
		style: s.style,
		subject: effectiveSubject,
		hasCharRef: s.hasCharRef,
		characterNote: s.characterNote
	}), [
		spec.id,
		s.style,
		effectiveSubject,
		s.hasCharRef,
		s.characterNote
	]);
	const libPrompt = (0, import_react.useMemo)(() => entry ? buildLibraryPrompt({
		entry: {
			...entry,
			creator: entry.creator
		},
		mode: "distill",
		scene: spec.id,
		template: "fullbleed",
		subject: effectiveSubject,
		hasCharRef: s.hasCharRef,
		characterNote: s.characterNote
	}) : null, [
		entry,
		spec.id,
		effectiveSubject,
		s.hasCharRef,
		s.characterNote
	]);
	const useLibrary = s.styleSource === "library" && !!libPrompt;
	const useArchetypeNative = s.styleSource === "archetype";
	(0, import_react.useMemo)(() => {
		const ratio = spec.orientation === "wide" ? "2.35:1 横幅" : spec.orientation === "portrait" ? "3:4 竖版" : spec.sizeLabel;
		return [
			`画面主题：${effectiveSubject || "待填写主题"}。`,
			`构图与风格：${activeArchetype.modelPrompt}。`,
			s.hasCharRef ? `人物一致性锁定：严格保持随附角色参考图的脸部五官、发型与穿搭特征${s.characterNote.trim() ? `（${s.characterNote.trim()}）` : ""}。` : "",
			`画幅比例：${ratio}（${spec.width}×${spec.height}）。`,
			`硬性要求：纯净无字底图，画面中严禁出现任何中文、英文、数字、水印或Logo，留白区保持干净以便后续高精度排字。`
		].filter(Boolean).join("\n");
	}, [
		spec,
		effectiveSubject,
		activeArchetype,
		s.hasCharRef,
		s.characterNote
	]);
	const directPrompt = (0, import_react.useMemo)(() => buildDirectCoverPrompt({
		scene: spec.id,
		archetype: s.archetype,
		stylePhrase: useArchetypeNative ? activeArchetype.colorRule : useLibrary && entry ? `${entry.style}，${entry.excerpt}` : genericStyle.phrase,
		styleCredit: !useArchetypeNative && useLibrary && entry ? `FOLIO #${entry.no}` : void 0,
		subject: effectiveSubject,
		title: s.content.title,
		hasCharRef: s.hasCharRef,
		characterNote: s.characterNote
	}), [
		spec.id,
		s.archetype,
		useArchetypeNative,
		activeArchetype,
		useLibrary,
		entry,
		genericStyle,
		effectiveSubject,
		s.content.title,
		s.hasCharRef,
		s.characterNote
	]);
	useArchetypeNative || (useLibrary ? libPrompt.prompt : basePrompt.prompt);
	/** 给用户复制自己出图用：一步直出成品封面指令（包含构图、画风与大字）。 */
	const copyableCoverPrompt = directPrompt;
	const batchTitles = batch.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);
	/** 选中原型时，左侧排字画布自动同步该原型的爆款配色、字体与模板；公众号流派自动切到原味直出。 */
	function selectArchetype(id) {
		const arch = archetypeById(id);
		s.setArchetype(id);
		s.setTemplate(arch.studioPreset.template);
		s.setPreset({
			...arch.studioPreset.palette,
			titleFont: arch.studioPreset.titleFont
		});
		if ((id === "closeup" || id === "wx-interact") && s.onCamera === true) s.setHasCharRef(true);
		if (id.startsWith("wx-")) s.setStyleSource("archetype");
	}
	/** 点方案卡上的封面字：同时切到这套构图并把字放上画布。 */
	function pickPlanText(id, text) {
		if (s.archetype !== id) selectArchetype(id);
		s.setContent({ title: text });
	}
	const autoPickKey = (0, import_react.useRef)("");
	const autoTexts = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (step !== 2 || !s.videoTitle.trim() || !plans.length) return;
		const key = `${s.videoTitle}|${domainId}|${s.onCamera}|${spec.id}`;
		const fresh = autoPickKey.current !== key;
		autoPickKey.current = key;
		const current = plans.find((p) => p.archetype === s.archetype);
		const target = fresh ? plans[0] : current ?? plans[0];
		if (target.archetype !== s.archetype) selectArchetype(target.archetype);
		const allTexts = plans.flatMap((p) => p.coverTexts);
		const untouched = s.content.title === defaultContent.title || autoTexts.current.has(s.content.title) || allTexts.includes(s.content.title);
		autoTexts.current = new Set(allTexts);
		if ((fresh || s.content.title === defaultContent.title) && untouched && target.coverTexts[0] && s.content.title !== target.coverTexts[0]) s.setContent({ title: target.coverTexts[0] });
	}, [step, plans]);
	async function runLocalGenerate(opts) {
		if (genBusy) return;
		const targetArchId = opts?.archId ?? s.archetype;
		const targetArch = archetypeById(targetArchId);
		if (opts?.archId && opts.archId !== s.archetype) selectArchetype(opts.archId);
		const promptToSend = opts?.archId ? buildDirectCoverPrompt({
			scene: spec.id,
			archetype: targetArchId,
			stylePhrase: useArchetypeNative ? targetArch.colorRule : useLibrary && entry ? `${entry.style}，${entry.excerpt}` : genericStyle.phrase,
			styleCredit: !useArchetypeNative && useLibrary && entry ? `FOLIO #${entry.no}` : void 0,
			subject: effectiveSubject,
			title: s.content.title,
			hasCharRef: s.hasCharRef,
			characterNote: s.characterNote
		}) : copyableCoverPrompt;
		setGenBusy(true);
		setGenSec(0);
		setGenDoneSec(null);
		setGenError(null);
		setStageView("full");
		const startedAt = Date.now();
		const timer = window.setInterval(() => {
			setGenSec(Math.max(1, Math.floor((Date.now() - startedAt) / 1e3)));
		}, 500);
		const ctrl = new AbortController();
		const timeoutId = window.setTimeout(() => ctrl.abort(), 12e4);
		try {
			const payload = {
				prompt: promptToSend,
				size: spec.orientation === "portrait" ? "1024x1536" : "1536x1024",
				ratio: spec.sizeLabel
			};
			if (charRef?.src) payload.reference_image = charRef.src;
			const res = await fetch("/api/generate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
				signal: ctrl.signal
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok) throw new Error(data.error?.message || `生成失败（HTTP ${res.status}）`);
			const first = data.data?.[0];
			const mime = first?.mime || "image/png";
			const src = first?.b64_json ? `data:${mime};base64,${first.b64_json}` : first?.url;
			if (!src) throw new Error("未收到生成的图片，请稍后重试。");
			const img = await loadImage(src);
			const tone = imageTone(img);
			const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1e3));
			const ver = {
				id: `v-${Date.now()}`,
				src,
				img,
				tone,
				archId: targetArchId,
				archName: targetArch.name,
				sec: elapsed
			};
			setBase({
				img,
				tone,
				name: `AI 直出 · ${targetArch.name}`,
				direct: true
			});
			setVersions((prev) => [...prev, ver]);
			setActiveVerId(ver.id);
			saveLocalAsset("base", {
				src,
				name: `AI 直出 · ${targetArch.name}`,
				direct: true
			});
			setTransforms({});
			setGenUrl(src);
			setGenDoneSec(elapsed);
		} catch (err) {
			const aborted = err?.name === "AbortError";
			const msg = err?.message?.trim();
			setGenError(aborted ? "本次生成等待超过 120 秒，请点「再试一次」，或直接复制下方提示词到外部生图工具出图。" : msg && !/failed to fetch|networkerror/i.test(msg) ? msg : "暂时没连上站内一键生图引擎，请稍后点「再试一次」，或先用下方「复制提示词」自己出图。");
		} finally {
			window.clearInterval(timer);
			window.clearTimeout(timeoutId);
			setGenBusy(false);
		}
	}
	/** 切换历史抽卡版本进行 A/B 对比。 */
	function selectVersion(ver) {
		setActiveVerId(ver.id);
		setBase({
			img: ver.img,
			tone: ver.tone,
			name: `AI 直出 · ${ver.archName}`,
			direct: true
		});
		setGenUrl(ver.src);
		setGenDoneSec(ver.sec);
		setTransforms({});
		saveLocalAsset("base", {
			src: ver.src,
			name: `AI 直出 · ${ver.archName}`,
			direct: true
		});
	}
	/** 在第 2 步点主按钮：直接起飞进入第 3 步剧场并立即开始生成，省去多点一次按钮。 */
	function launchDirectGenerate() {
		setStep(3);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
		runLocalGenerate();
	}
	async function downloadReference() {
		if (!entry) return;
		const blob = await (await fetch(entry.covers[0])).blob();
		const ext = (entry.covers[0].split(".").pop() ?? "jpg").split("?")[0];
		download(blob, `FOLIO-${entry.no}-风格参考图.${ext}`);
	}
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		if (!hydrated || !canvasRef.current) return;
		const id = ++renderId.current;
		const paint = () => {
			if (!canvasRef.current) return;
			const layout = layoutWithCanvas(input);
			if (base?.direct) renderDirectArtwork(canvasRef.current, base.img, spec.width, spec.height, transform);
			else renderCover(canvasRef.current, layout, assets);
			const measuredLum = sampleTitleBgLuminance(layout, assets);
			setAudit(auditCover(input, layout, s.archetype, measuredLum));
			try {
				setCanvasPreviewSrc(canvasRef.current.toDataURL("image/webp", .92));
			} catch {
				setCanvasPreviewSrc(base?.img.src ?? null);
			}
			const sq = squareRef.current;
			if (spec.safe) {
				const sqCanvas = sq ?? document.createElement("canvas");
				sqCanvas.width = spec.safe.w;
				sqCanvas.height = spec.safe.h;
				sqCanvas.getContext("2d").drawImage(canvasRef.current, spec.safe.x, spec.safe.y, spec.safe.w, spec.safe.h, 0, 0, spec.safe.w, spec.safe.h);
				try {
					setSquarePreviewSrc(sqCanvas.toDataURL("image/webp", .92));
				} catch {
					setSquarePreviewSrc(null);
				}
			} else setSquarePreviewSrc(null);
			const feed = feedRef.current;
			if (feed) {
				const fw = 400;
				const fh = Math.round(fw * spec.height / spec.width);
				feed.width = fw;
				feed.height = fh;
				feed.getContext("2d").drawImage(canvasRef.current, 0, 0, fw, fh);
			}
			if (step === 3 && platform.scenes.length > 1) for (const sid of platform.scenes) {
				const el = multiRefs.current[sid];
				if (!el) continue;
				if (base?.direct) {
					const sc = scenes[sid];
					renderDirectArtwork(el, base.img, sc.width, sc.height, transformFor(sid));
				} else renderCover(el, layoutWithCanvas({
					...input,
					scene: sid
				}), {
					...assets,
					transform: transformFor(sid)
				});
			}
		};
		paint();
		setFontsLoading(true);
		ensureFonts(input.preset, Object.values(input.content)).then(() => {
			if (id !== renderId.current) return;
			paint();
			setFontsLoading(false);
		});
	}, [
		hydrated,
		input,
		assets,
		spec,
		s.archetype,
		step,
		platform.scenes,
		transformFor
	]);
	async function onBaseFile(file) {
		if (!file || !file.type.startsWith("image/")) return;
		try {
			const src = await readFile(file);
			const img = await loadImage(src);
			const name = file.name || "粘贴的图片";
			setBase({
				img,
				tone: imageTone(img),
				name
			});
			saveLocalAsset("base", {
				src,
				name
			});
			setTransforms({});
			setError(null);
		} catch (e) {
			setError(e.message);
		}
	}
	(0, import_react.useEffect)(() => {
		let alive = true;
		(async () => {
			const cachedBase = await loadLocalAsset("base");
			if (alive && cachedBase?.src) try {
				const img = await loadImage(cachedBase.src);
				if (alive) setBase({
					img,
					tone: imageTone(img),
					name: cachedBase.name,
					direct: cachedBase.direct
				});
			} catch {
				saveLocalAsset("base", null);
			}
			const cachedChar = await loadLocalAsset("charRef");
			if (alive && cachedChar?.src) setCharRef(cachedChar);
		})();
		return () => {
			alive = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onPaste = (e) => {
			const file = [...e.clipboardData?.files ?? []].find((f) => f.type.startsWith("image/"));
			if (file) {
				e.preventDefault();
				onBaseFile(file);
			}
		};
		window.addEventListener("paste", onPaste);
		return () => window.removeEventListener("paste", onPaste);
	}, []);
	async function onLogoFile(e) {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		s.setPreset({ logo: await shrinkLogo(await readFile(file)) });
	}
	async function onCharRefFile(file) {
		if (!file || !file.type.startsWith("image/")) return;
		const next = {
			src: await readFile(file),
			name: file.name || "角色参考图"
		};
		setCharRef(next);
		saveLocalAsset("charRef", next);
		s.setHasCharRef(true);
	}
	async function onPresetImport(e) {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			s.replacePreset(presetFromJson(await file.text()));
			setError(null);
		} catch (err) {
			setError(err.message);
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
	async function run(label, fn) {
		setBusy(label);
		setError(null);
		try {
			await fn();
		} catch (e) {
			setError(e.message || "导出失败");
		} finally {
			setBusy(null);
		}
	}
	const pct = (v, total) => `${v / total * 100}%`;
	const titleCharLen = [...s.content.title.replace(/\s+/g, "")].length;
	const maxTitleChars = spec.id === "xhs" ? Math.max(activeArchetype.maxTitleChars, 12) : activeArchetype.maxTitleChars;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "studio",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "studio-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "studio-top-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "studio-back",
						href: "/",
						"aria-label": "返回首页",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: brand.mark,
								alt: "",
								width: 24,
								height: 24
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FOLIO" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "studio-name",
						children: ["爆款封面 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: brand.version })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "studio-wizard-steps",
					"aria-label": "3步制作流程",
					children: WIZARD_STEPS.map((ws) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-current": step === ws.id ? "step" : void 0,
						className: step === ws.id ? "is-on" : step > ws.id ? "is-done" : "",
						onClick: () => setStep(ws.id),
						children: ws.label
					}, ws.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `studio-workspace${step < 3 ? " is-intake" : ""}${step === 2 ? " is-gallery" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "studio-preview-col",
					"aria-label": "2K 成品封面剧场与真机信息流预览",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-stage-bar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-stage-modes",
								role: "tablist",
								"aria-label": "切换成品视图",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": stageView === "full",
									className: stageView === "full" ? "is-on" : "",
									onClick: () => setStageView("full"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "2K 成品大图"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": stageView === "mockup",
									className: stageView === "mockup" ? "is-on" : "",
									disabled: !base,
									onClick: () => setStageView("mockup"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {}),
										platform.name,
										"真机效果"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "studio-size-pills",
										role: "group",
										"aria-label": "快速切换当前平台尺寸",
										children: platform.scenes.map((id) => {
											const sc = scenes[id];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: spec.id === sc.id ? "is-on" : "",
												onClick: () => s.setScene(sc.id),
												children: sc.sizeLabel
											}, sc.id);
										})
									}),
									stageView === "full" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "studio-toggle",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: showSafe,
											onChange: (e) => setShowSafe(e.target.checked)
										}), "安全区"]
									}),
									base && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "studio-btn studio-icon-btn",
										title: "全屏放大细看 2K 细节",
										onClick: () => setLightboxOpen(true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {}), "放大"]
									})
								]
							})]
						}),
						stageView === "mockup" && base ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "studio-mockup-stage",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedMockup, {
								imageSrc: canvasPreviewSrc || base.img.src,
								squareSrc: squarePreviewSrc,
								platformId: platform.id,
								platformName: platform.name,
								title: s.videoTitle,
								coverTitle: s.content.title,
								author: s.preset.author
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `studio-canvas-wrap${base ? " is-ready" : ""}${genBusy ? " is-generating" : ""}`,
							style: {
								aspectRatio: `${spec.width} / ${spec.height}`,
								maxWidth: spec.orientation === "portrait" ? 360 : 760
							},
							onClick: () => {
								if (base && !genBusy) setLightboxOpen(true);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
									ref: canvasRef,
									className: "studio-canvas",
									"aria-label": "封面实时预览画布"
								}),
								genBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-gen-overlay",
									role: "status",
									"aria-live": "polite",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "studio-gen-scan",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "studio-gen-spinner" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "正在创作你的 2K 爆款封面…" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "studio-gen-stages",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: genSec >= 0 ? "is-active" : "",
													children: "① 拆解标题隐喻"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: genSec >= 4 ? "is-active" : "",
													children: "② 构图与影棚布光"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: genSec >= 12 ? "is-active" : "",
													children: "③ 2K 精修与排字"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: genSec >= 20 ? "is-active" : "",
													children: "④ 极速回传成品"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "studio-gen-bar is-stage",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${Math.min(94, 10 + genSec * 3.5)}%` } })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
											"已用 ",
											genSec,
											" 秒 · 通常 15–30 秒直出（内测免费 · 不保存服务器）"
										] })
									]
								}),
								!base && !genBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-empty-stage",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
											"准备就绪 · 一键直出「",
											activeArchetype.name,
											"」大片"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "点击下方按钮，约 20 秒免费生成 2K 完整设计感成品封面" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "studio-btn studio-primary studio-btn-lg",
											disabled: !effectiveSubject,
											onClick: (e) => {
												e.stopPropagation();
												runLocalGenerate();
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "立即生成 2K 成品封面（内测免费）"]
										})
									]
								}),
								base && !genBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "studio-zoom-hint",
									children: "点击放大细看 2K 细节"
								}),
								fontsLoading && !genBusy && !base?.direct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "studio-font-pill",
									children: "精排字体加载中…"
								}),
								showSafe && base && spec.safe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "studio-safe",
									style: {
										left: pct(spec.safe.x, spec.width),
										top: pct(spec.safe.y, spec.height),
										width: pct(spec.safe.w, spec.width),
										height: pct(spec.safe.h, spec.height)
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1:1 方图安全区" })
								}),
								showSafe && base && spec.obscured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "studio-obscured",
									style: {
										left: pct(spec.obscured.x, spec.width),
										top: pct(spec.obscured.y, spec.height),
										width: pct(spec.obscured.w, spec.width),
										height: pct(spec.obscured.h, spec.height)
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: spec.obscuredLabel ?? "界面遮挡" })
								})
							]
						}),
						versions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-filmstrip",
							"aria-label": "本次生成的封面版本对比",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-filmstrip-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									"版本对比（共 ",
									versions.length,
									" 版）"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "点缩略图秒切对比，挑最惊艳的一版下载" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-filmstrip-row",
								children: [versions.map((ver, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `studio-ver-card${activeVerId === ver.id ? " is-on" : ""}`,
									onClick: () => selectVersion(ver),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: ver.src,
										alt: `版本 ${idx + 1} ${ver.archName}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"V",
										idx + 1,
										" · ",
										ver.archName
									] })]
								}, ver.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "studio-ver-add",
									disabled: genBusy,
									onClick: () => void runLocalGenerate(),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: genBusy ? "is-spin" : "" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "再抽一版" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "免费对比" })
									]
								})]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "studio-note is-warn",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: base && stageView === "full" ? "grid" : "none",
								gap: 12
							},
							children: [spec.safe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-square",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
									ref: squareRef,
									"aria-label": "1:1 转发方图预览"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "公众号 1:1 转发方图预览" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "已按中心安全区自动裁切，点右侧「立即下载」会同时保存 2.35:1 头条大图 + 1:1 方图。" })] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-audit-card",
								"aria-label": "200px 手机端红绿灯体检",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-feed-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-feed-thumb",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
											ref: feedRef,
											"aria-label": "200px 手机缩略图"
										}), spec.orientation !== "wide" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "studio-feed-badge",
											children: "12:34"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-feed-meta",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: s.videoTitle.trim() || s.content.title.trim() || "成品封面" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [platform.name, " · 200px 手机端真实大小"] })]
									})]
								}), audit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-audit-list",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-audit-head",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "200px 手机小图体检" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `studio-score is-${audit.score >= 85 ? "pass" : audit.score >= 60 ? "warn" : "fail"}`,
											children: [audit.score, " 分"]
										})]
									}), audit.items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `studio-audit-row is-${it.status}`,
										children: [it.status === "pass" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}) : it.status === "warn" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: it.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.detail })] })]
									}, it.id))]
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "studio-wizard-col",
					"aria-label": "封面制作步骤",
					children: [
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-step-card studio-intake-hero",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-intake-head",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "studio-kicker-pill",
											children: "30 秒直出 2K 杂志级封面 · 内测免费"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: platform.id === "wechat" ? "写下文章标题，马上出大片" : "写下你的标题，马上出大片" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "studio-note",
											children: "选好发布平台、输入标题，下一步直接挑视觉流派并一键出图。"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "发到哪" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "studio-platforms",
										role: "group",
										"aria-label": "选择发布平台",
										children: platformList.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											"aria-pressed": platform.id === p.id,
											className: platform.id === p.id ? "is-on" : "",
											onClick: () => {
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
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.short }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: p.scenes.map((id) => scenes[id].sizeLabel).join(" / ") })]
										}, p.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "studio-field studio-title-hero",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "studio-field-head",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: platform.id === "wechat" ? "文章标题" : "视频 / 笔记标题" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "必填" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: s.videoTitle,
										maxLength: 60,
										placeholder: platform.id === "wechat" ? "例如：为什么 AI 越强，人类大脑这 25 瓦算力越值钱？" : "例如：普通人用 AI 的 24 个月窗口期，错过就晚了",
										onChange: (e) => {
											const nextTitle = e.target.value;
											s.setVideoTitle(nextTitle);
											if (s.subject && guidedExamples.some((ex) => ex.subject === s.subject.trim())) s.setSubject("");
											const trimmed = nextTitle.trim();
											if (!trimmed) {
												s.setContent({ title: "" });
												return;
											}
											const suggested = suggestCoverTexts(trimmed, s.archetype, "")[0];
											const maxChars = archetypeById(s.archetype).maxTitleChars;
											const fallback = /\s/.test(trimmed) ? trimmed.split(/\s+/).slice(0, 3).join(" ") : [...trimmed].slice(0, maxChars).join("");
											s.setContent({ title: suggested || fallback });
										}
									})]
								}),
								s.videoTitle.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-smart-bar",
									role: "status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"已自动识别为 ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: domainMeta.label }),
										" · 建议封面大字：",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
											"「",
											s.content.title.trim() || "将自动提炼",
											"」"
										] })
									] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-try-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "没想好标题？点一下试玩：" }), guidedExamples.slice(0, 3).map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "studio-try-chip",
										onClick: () => {
											s.setScene(ex.scene);
											s.setVideoTitle(ex.title);
											s.setSubject(ex.subject);
											selectArchetype(ex.archetype);
											s.setContent({ title: ex.coverTitle });
										},
										children: [ex.title.slice(0, 14), "…"]
									}, ex.id))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "studio-fold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "细调领域 / 是否露脸 / 补充画面描述（可选，不填也能直接出大片）" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-fold-body",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-field",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "studio-field-head",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "内容领域" }), !s.domain && guessedDomain && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
														className: "is-ok",
														children: "已按标题自动识别"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "studio-chips studio-domain-chips",
													role: "radiogroup",
													"aria-label": "选择领域",
													children: domains.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														role: "radio",
														"aria-checked": domainId === d.id,
														className: domainId === d.id ? "is-on" : "",
														onClick: () => s.setDomain(d.id),
														children: [d.label, !d.hasData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "通用" })]
													}, d.id))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-field",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "封面需要真人出镜吗？" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "studio-seg studio-seg-2",
													role: "radiogroup",
													"aria-label": "是否露脸",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														role: "radio",
														"aria-checked": s.onCamera === true,
														className: s.onCamera === true ? "is-on" : "",
														onClick: () => {
															s.setOnCamera(true);
															if (s.archetype === "closeup") s.setHasCharRef(true);
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "会露脸" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "推荐人物情绪 / 互动构图" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														role: "radio",
														"aria-checked": s.onCamera === false,
														className: s.onCamera === false ? "is-on" : "",
														onClick: () => s.setOnCamera(false),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "不露脸" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "用概念大片 / 插画 / 场景" })]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "studio-field",
												children: ["一句话补充你想要的画面（选填）", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 2,
													value: s.subject,
													placeholder: "不填就由 AI 根据标题自动设计高级隐喻画面。例如：玻璃容器里发光的生物神经网络机架",
													maxLength: 240,
													onChange: (e) => s.setSubject(e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-row",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "studio-field",
													children: ["栏目 / 标签", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: s.content.tag,
														maxLength: 16,
														onChange: (e) => s.setContent({ tag: e.target.value })
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "studio-field studio-narrow",
													children: ["期数", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: s.content.issue,
														maxLength: 6,
														onChange: (e) => s.setContent({ issue: e.target.value })
													})]
												})]
											})
										]
									})]
								})
							]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-step-card studio-gallery-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-gallery-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "studio-kicker-pill",
									children: [
										"为「",
										platform.name,
										" · ",
										domainMeta.label,
										"」严选"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "第 2 步 · 挑一套视觉流派，点一下直接出大片" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "studio-note",
									children: "点击卡片切换流派，再挑一句抓人眼球的封面大字，底部一键免费出 2K 成品。"
								})]
							}), !s.videoTitle.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "studio-empty-prompt",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "studio-note",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "还没有填标题。" }), "填了标题，才能帮你提炼封面字、匹配爆款视觉流派。"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "studio-btn studio-primary",
									onClick: () => setStep(1),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "去第 1 步填标题"]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "studio-gallery-grid",
									children: plans.map((p, i) => {
										const active = s.archetype === p.archetype;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: `studio-gal-item${active ? " is-on" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "studio-gal-visual",
												onClick: () => selectArchetype(p.archetype),
												"aria-pressed": active,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: archetypePreviewSrc(p.archetype, platform.id),
														alt: p.name,
														loading: "lazy"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "studio-gal-badge",
														children: i === 0 ? "首选推荐" : `流派 ${i + 1}`
													}),
													active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "studio-gal-picked",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), " 已选中"]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-gal-body",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "studio-gal-title",
													onClick: () => selectArchetype(p.archetype),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: p.reason })]
												}), p.coverTexts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "studio-plan-texts",
													role: "group",
													"aria-label": `流派 ${i + 1} 推荐封面字`,
													children: p.coverTexts.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: active && s.content.title === t ? "is-on" : "",
														onClick: () => pickPlanText(p.archetype, t),
														children: t
													}, t))
												})]
											})]
										}, p.archetype);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "studio-gal-confirm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "studio-field",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "studio-field-head",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "封面大字（直接印在 2K 封面上的主视觉字，留空即 0 字纯大片）" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", {
												className: titleCharLen > maxTitleChars ? "is-over" : "",
												children: [
													titleCharLen,
													" / 建议 ≤",
													maxTitleChars,
													" 字"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: s.content.title,
											maxLength: 40,
											placeholder: "点上面推荐短字，或自己写 4–10 字爆款金句",
											onChange: (e) => s.setContent({ title: e.target.value })
										})]
									})
								}),
								platform.id !== "wechat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "studio-fold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
										"想看更多？展开「",
										platform.name,
										"」全部 5 种爆款构图"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "studio-fold-body",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "studio-arch-list",
											role: "radiogroup",
											"aria-label": `${platform.name} 适用构图原型`,
											children: viralArchetypes.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												role: "radio",
												"aria-checked": s.archetype === a.id,
												className: s.archetype === a.id ? "is-on" : "",
												onClick: () => selectArchetype(a.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "studio-arch-mini",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: archetypePreviewSrc(a.id, platform.id),
														alt: a.name,
														className: "studio-arch-real-img",
														loading: "lazy"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "studio-arch-meta",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "studio-arch-row",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: a.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: a.outlier })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															a.titlePosLabel,
															" · ",
															a.subjectPosLabel
														] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["适合：", a.bestFor] })
													]
												})]
											}, a.id))
										})
									})]
								})
							] })]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-step-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: platform.scenes.length > 1 ? `成品交付（${platform.scenes.length} 种尺寸）` : spec.safe ? "成品交付（2.35:1 + 1:1 方图）" : `成品交付（${spec.sizeLabel}）` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-draft-banner",
									role: "status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "内测免费" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "本站不保存任何图片，挑中满意版本请立即下载。" })]
								}),
								!effectiveSubject ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-empty-prompt",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "studio-note",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "还没有填标题。" }), "请先回第 1 步填写标题，再一键生成大片封面。"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "studio-btn studio-primary",
										onClick: () => setStep(1),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "去第 1 步填标题"]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									base && !genBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-export-box is-hero",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-export-ok",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"2K 成品已就绪",
													genDoneSec ? `（用时 ${genDoneSec} 秒）` : "",
													" · 可切左侧「",
													platform.name,
													"真机效果」实测"
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "studio-btn studio-primary studio-btn-lg",
												disabled: !!busy,
												onClick: () => void run("export", exportCurrentCover),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), busy === "export" ? "正在导出…" : spec.safe ? "立即下载：头条大图 + 1:1 方图" : `立即下载 ${spec.sizeLabel} 2K 成品 PNG`]
											}),
											platform.scenes.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "studio-btn",
												disabled: !!busy,
												onClick: () => void run("bundle", () => exportPlatformBundle(input, assets, transformFor)),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}), busy === "bundle" ? "正在重排打包…" : `一键下载 ${platform.name} 全部 ${platform.scenes.length} 种尺寸 ZIP`]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-choice-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-choice-head",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "方式一 · 一键直出 2K 大片" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "studio-choice-badge",
													children: "内测免费"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-row",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													className: `studio-btn ${base ? "" : "studio-primary"}`,
													disabled: genBusy,
													onClick: () => void runLocalGenerate(),
													children: [genBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "is-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), genBusy ? `创作中…（${genSec}s）` : base ? "再抽一版（免费对比）" : "一键生成 2K 封面"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "studio-btn studio-file",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {}),
														"上传照片合成",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															onChange: (e) => void onBaseFile(e.target.files?.[0])
														})
													]
												})]
											}),
											plans.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-quick-switch",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "想试试别的风格？点一下原地再出一版：" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "studio-quick-pills",
													children: plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: genBusy,
														className: s.archetype === p.archetype ? "is-on" : "",
														onClick: () => void runLocalGenerate({ archId: p.archetype }),
														children: p.name
													}, p.archetype))
												})]
											}),
											genError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-err-box",
												role: "alert",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: genError }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "studio-row",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "studio-btn",
														onClick: () => setStep(1),
														children: "去微调标题"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "studio-btn studio-primary",
														disabled: genBusy,
														onClick: () => void runLocalGenerate(),
														children: "再试一次"
													})]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-choice-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "studio-choice-head",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "方式二 · 复制提示词自己出图" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "studio-choice-badge is-sub",
												children: "一步直出成品"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "studio-prompt",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
												tabIndex: 0,
												children: copyableCoverPrompt
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-prompt-foot",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "包含完整构图、画风与大字，复制到任意 AI 工具一次出成品" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "studio-row",
													children: [useLibrary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														className: "studio-btn",
														onClick: () => void downloadReference(),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageDown, {}), "参考图"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														className: "studio-btn studio-primary",
														onClick: () => void promptCopy.copy(copyableCoverPrompt),
														children: [promptCopy.copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), promptCopy.copied ? "已复制" : "复制提示词"]
													})]
												})]
											})]
										})]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "studio-fold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "换画风 / 上传角色参考图与品牌 Logo（可选）" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-fold-body",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-seg",
												role: "tablist",
												"aria-label": "画风来源",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														role: "tab",
														"aria-selected": s.styleSource === "archetype",
														className: s.styleSource === "archetype" ? "is-on" : "",
														onClick: () => s.setStyleSource("archetype"),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "按所选流派（推荐）" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
															"保留「",
															activeArchetype.name,
															"」原味"
														] })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														role: "tab",
														"aria-selected": s.styleSource === "library",
														className: s.styleSource === "library" ? "is-on" : "",
														onClick: () => s.setStyleSource("library"),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "叠加精选画风" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "水墨 / 插画 / 海报皮肤" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														role: "tab",
														"aria-selected": s.styleSource === "generic",
														className: s.styleSource === "generic" ? "is-on" : "",
														onClick: () => s.setStyleSource("generic"),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "通用 6 种" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "极简 / 复古 / 写实…" })]
													})
												]
											}),
											s.styleSource === "library" ? !showMoreStyles ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "studio-curated-grid",
												role: "listbox",
												"aria-label": "6 个精选画风",
												children: curatedPicks.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													role: "option",
													"aria-selected": p.no === entry?.no,
													className: p.no === entry?.no ? "is-on" : "",
													title: `#${p.no} ${p.style} · ${p.title}`,
													onClick: () => s.setLibraryNo(p.no),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: p.covers[0],
														alt: p.title,
														loading: "lazy",
														decoding: "async"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"#",
														p.no,
														" · ",
														shortStyleLabel(p.style, p.title)
													] })]
												}, p.no))
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "studio-btn",
												onClick: () => setShowMoreStyles(true),
												children: [
													"展开搜索全部 ",
													libraryImages.length,
													" 条画风"
												]
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LibraryPicker, {
												template: s.template,
												platform: platform.id,
												selectedNo: entry?.no ?? null,
												onSelect: (no) => s.setLibraryNo(no)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "studio-btn",
												onClick: () => setShowMoreStyles(false),
												children: "收起为 6 个精选"
											})] }) : s.styleSource === "generic" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "studio-chips",
												role: "radiogroup",
												"aria-label": "通用画风",
												children: styleOptions.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													role: "radio",
													"aria-checked": s.style === o.id,
													className: s.style === o.id ? "is-on" : "",
													onClick: () => s.setStyle(o.id),
													children: o.name
												}, o.id))
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-asset-grid",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `studio-asset-slot ${base ? "is-filled" : ""}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "studio-asset-pick",
															onDragOver: (e) => e.preventDefault(),
															onDrop: (e) => {
																e.preventDefault();
																onBaseFile(e.dataTransfer.files?.[0]);
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: "image/*",
																onChange: (e) => void onBaseFile(e.target.files?.[0])
															}), base ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: base.img.src,
																alt: "封面底图"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "studio-asset-empty",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "点选 / 拖入 / Ctrl+V" })]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "studio-asset-foot",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "封面底图" }), base ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																className: "studio-asset-clear",
																onClick: () => {
																	setBase(null);
																	saveLocalAsset("base", null);
																},
																children: "移除"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "拖入合成成品" })]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `studio-asset-slot ${charRef ? "is-filled" : ""}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "studio-asset-pick",
															onDragOver: (e) => e.preventDefault(),
															onDrop: (e) => {
																e.preventDefault();
																onCharRefFile(e.dataTransfer.files?.[0]);
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: "image/*",
																onChange: (e) => {
																	onCharRefFile(e.target.files?.[0]);
																	e.target.value = "";
																}
															}), charRef ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: charRef.src,
																alt: "角色参考图"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "studio-asset-empty",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "上传角色图 / 自拍" })]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "studio-asset-foot",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "角色参考图" }), charRef ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																className: "studio-asset-clear",
																onClick: () => {
																	setCharRef(null);
																	saveLocalAsset("charRef", null);
																	s.setHasCharRef(false);
																},
																children: "移除"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "出图时锁定脸" })]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `studio-asset-slot ${s.preset.logo ? "is-filled" : ""}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "studio-asset-pick",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: "image/*",
																onChange: (e) => void onLogoFile(e)
															}), s.preset.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: s.preset.logo,
																alt: "品牌 Logo",
																className: "is-contain"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "studio-asset-empty",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "上传 Logo / 头像" })]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "studio-asset-foot",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "品牌 Logo" }), s.preset.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																className: "studio-asset-clear",
																onClick: () => s.setPreset({ logo: void 0 }),
																children: "移除"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "自动印到画布" })]
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "studio-toggle",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: s.hasCharRef,
													onChange: (e) => s.setHasCharRef(e.target.checked)
												}), "人物一致性锁定（保持角色照五官与神态）"]
											}),
											s.hasCharRef && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "studio-inline-input",
												value: s.characterNote,
												placeholder: "可选：补充角色穿着或神态（如：戴黑框眼镜，穿深色夹克）",
												maxLength: 100,
												onChange: (e) => s.setCharacterNote(e.target.value)
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "studio-fold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "微调画面位置 / 配色字体 / 批量导出（可选）" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "studio-fold-body",
										children: [
											base && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-sliders",
												children: [
													platform.scenes.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "studio-note",
														children: [
															"正在调整 ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: spec.sizeLabel }),
															"，只影响这一个尺寸；其他尺寸可在下方点选切换。"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["放大 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "range",
														min: 1,
														max: 2.5,
														step: .01,
														value: transform.scale,
														onChange: (e) => setTransform({
															...transform,
															scale: +e.target.value
														})
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["左右 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "range",
														min: -1,
														max: 1,
														step: .01,
														value: transform.offsetX,
														onChange: (e) => setTransform({
															...transform,
															offsetX: +e.target.value
														})
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["上下 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "range",
														min: -1,
														max: 1,
														step: .01,
														value: transform.offsetY,
														onChange: (e) => setTransform({
															...transform,
															offsetY: +e.target.value
														})
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "studio-row",
														children: [
															platform.scenes.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																className: "studio-btn",
																onClick: applyTransformToAll,
																title: "把当前尺寸的缩放和位置套到本平台全部尺寸",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}), "套用到全部尺寸"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																className: "studio-btn",
																onClick: () => s.setPreset({ accent: dominantColor(base.img) }),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pipette, {}), "提取底图主色"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																className: "studio-btn",
																onClick: () => {
																	setBase(null);
																	saveLocalAsset("base", null);
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), "移除底图"]
															})
														]
													})
												]
											}),
											platform.scenes.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-multi-preview",
												"aria-label": "全尺寸导出前并排预览",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "studio-note",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "导出前全尺寸预览：" }), "点击任意尺寸可切到左侧单独调整位置与缩放。"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "studio-multi-grid",
													children: platform.scenes.map((sid) => {
														const sc = scenes[sid];
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															className: `studio-multi-item${spec.id === sid ? " is-on" : ""}`,
															onClick: () => s.setScene(sid),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "studio-multi-thumb",
																style: { aspectRatio: `${sc.width} / ${sc.height}` },
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
																	ref: (el) => {
																		multiRefs.current[sid] = el;
																	},
																	"aria-label": `${sc.name} 预览`
																})
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																sc.sizeLabel,
																" · ",
																sc.width,
																"×",
																sc.height
															] })]
														}, sid);
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "studio-chips",
												children: templateList.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													className: s.template === t.id ? "is-on" : "",
													onClick: () => {
														s.setTemplate(t.id);
														s.setPreset({ titleFont: t.titleFont });
													},
													children: t.name
												}, t.id))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "studio-swatches",
												children: palettes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													title: p.name,
													onClick: () => s.setPreset(p.colors),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: p.colors.paper } }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: p.colors.ink } }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: p.colors.accent } }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.name })
													]
												}, p.id))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-row",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "studio-field",
													children: ["标题字体", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														value: s.preset.titleFont,
														onChange: (e) => s.setPreset({ titleFont: e.target.value }),
														children: fontList.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: f.id,
															children: f.label
														}, f.id))
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "studio-field",
													children: ["署名", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: s.preset.author,
														placeholder: "如：AI博物志",
														maxLength: 24,
														onChange: (e) => s.setPreset({ author: e.target.value })
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "studio-row",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "studio-btn studio-file",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}),
															s.preset.logo ? "换 Logo" : "传 Logo",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: "image/*",
																onChange: (e) => void onLogoFile(e)
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														className: "studio-btn",
														onClick: () => download(new Blob([presetToJson(s.preset)], { type: "application/json" }), "FOLIO-我的号.json"),
														children: "导出预设"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "studio-btn studio-file",
														children: ["导入预设", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "application/json,.json",
															onChange: (e) => void onPresetImport(e)
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "studio-toggle",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: s.preset.aiLabel,
													onChange: (e) => s.setPreset({ aiLabel: e.target.checked })
												}), "加“AI 生成”角标"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "studio-field",
												children: ["批量系列出图（一行一个标题，打包 ZIP）", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 3,
													value: batch,
													placeholder: "第一期标题\n第二期标题",
													onChange: (e) => setBatch(e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "studio-btn",
												disabled: !batchTitles.length || !!busy,
												onClick: () => void run("batch", () => exportBatch(input, assets, batchTitles, (n) => setBusy(`batch ${n}/${batchTitles.length}`))),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}), busy?.startsWith("batch") ? `导出中 ${busy.slice(6)}` : `批量导出 ${batchTitles.length || ""} 张 ZIP`]
											})
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-wizard-foot",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "studio-btn",
									disabled: step === 1,
									onClick: () => setStep(step - 1),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "上一步"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "studio-step-indicator",
									children: [step, " / 3"]
								}),
								step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "studio-btn studio-primary studio-btn-lg",
									disabled: !s.videoTitle.trim(),
									onClick: () => {
										if (s.videoTitle.trim()) {
											const topPlan = plans[0];
											if (topPlan) {
												selectArchetype(topPlan.archetype);
												if (topPlan.coverTexts[0]) s.setContent({ title: topPlan.coverTexts[0] });
											}
											if (!s.content.tag.trim() || domains.some((d) => d.label === s.content.tag.trim())) s.setContent({ tag: domainMeta.label });
										}
										setStep(2);
										window.scrollTo({
											top: 0,
											behavior: "smooth"
										});
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
										"挑选「",
										platform.name,
										"」视觉流派",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
									]
								}) : step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "studio-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "studio-btn",
										onClick: () => {
											setStep(3);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), "仅复制提示词"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "studio-btn studio-primary studio-btn-lg",
										disabled: !effectiveSubject || genBusy,
										onClick: launchDirectGenerate,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "一键生成 2K 成品封面（免费）"]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "studio-btn studio-primary",
									disabled: !!busy || !base,
									onClick: () => void run("export", exportCurrentCover),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), base ? "立即下载封面" : "请先生成封面"]
								})
							]
						})
					]
				})]
			}),
			lightboxOpen && base && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "studio-lightbox",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "2K 成品封面全屏预览",
				onClick: () => setLightboxOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "studio-lightbox-inner",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "studio-lightbox-bar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
							platform.name,
							" · ",
							spec.sizeLabel,
							"（",
							spec.width,
							"×",
							spec.height,
							"）· ",
							activeArchetype.name
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "studio-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "studio-btn studio-primary",
								disabled: !!busy,
								onClick: () => void run("export", exportCurrentCover),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), spec.safe ? "下载头条 + 1:1 方图" : "立即下载 PNG"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "studio-btn",
								onClick: () => setLightboxOpen(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), "关闭"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: canvasPreviewSrc || base.img.src,
						alt: "2K 成品封面全屏大图"
					})]
				})
			})
		]
	});
}
var SplitComponent = CoverStudio;
export { SplitComponent as component };
