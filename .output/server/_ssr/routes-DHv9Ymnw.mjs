import { a as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { F as ArrowUpRight, I as ArrowRight, b as Layers, f as ScanEye, h as Play, n as WandSparkles, o as Sparkles, y as LayoutGrid } from "../_libs/lucide-react.mjs";
import { a as brand } from "./router-CTD_n_Nb.mjs";
import { c as useStudio, l as viralArchetypes, r as guidedExamples, t as archetypeById, u as viralCases } from "./store-W6tO25IM.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DHv9Ymnw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* 原创矢量构图示意图组件（零外部图床依赖、国内秒开、零第三方版权风险）。
* 每种原型直观呈现：主体占位与景别、标题摆放象限、冷暖对比关系、以及右下角 22% 时长安全区。
*/
function ArchetypeDiagram({ archetype, headline, showSafe = true, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 320 180",
		className: `arch-svg ${className}`,
		role: "img",
		"aria-label": `${archetype} 爆款构图示意图`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "bg-dark",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#12161f"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#090b0f"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
					id: "glow-warm",
					cx: "75%",
					cy: "46%",
					r: "50%",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#ff9f43",
						stopOpacity: "0.42"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#ff9f43",
						stopOpacity: "0"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "spec-sky",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#162235"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "65%",
							stopColor: "#263952"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#0d1117"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "split-warm",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#5a2e14"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#231209"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "split-cool",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#132942"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#09111c"
					})]
				})
			] }),
			archetype === "closeup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "url(#bg-dark)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "url(#glow-warm)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "236",
					cy: "78",
					rx: "44",
					ry: "52",
					fill: "#2a3140",
					stroke: "#ffb36b",
					strokeOpacity: "0.55",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M168 180 C174 134, 298 134, 304 180 Z",
					fill: "#1b202b"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "222",
					cy: "74",
					r: "4",
					fill: "#f5f5f7",
					fillOpacity: "0.85"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "250",
					cy: "74",
					r: "4",
					fill: "#f5f5f7",
					fillOpacity: "0.85"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "34",
					width: "132",
					height: "24",
					rx: "4",
					fill: "#ffffff",
					fillOpacity: "0.92"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "66",
					width: "114",
					height: "32",
					rx: "5",
					fill: "#e63946"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "28",
					y: "88",
					fill: "#ffffff",
					fontSize: "15",
					fontWeight: "800",
					children: headline || "只剩 24 个月"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "20",
					y: "122",
					fill: "#9aa4b2",
					fontSize: "9.5",
					children: "人物占右侧 45% · 背景压暗"
				})
			] }),
			archetype === "spectacle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "url(#spec-sky)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "0,180 78,62 152,180",
					fill: "#182230"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "96,180 184,36 286,180",
					fill: "#223247",
					stroke: "#7fb3ff",
					strokeOpacity: "0.32",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "210,180 278,76 320,148 320,180",
					fill: "#111824"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "184",
					cy: "54",
					r: "18",
					fill: "#ffd166",
					fillOpacity: "0.82"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "157",
					y: "138",
					width: "5",
					height: "14",
					rx: "2",
					fill: "#ff3b4e"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "159.5",
					cy: "134",
					r: "3",
					fill: "#ff3b4e"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "92",
					y: "14",
					width: "136",
					height: "24",
					rx: "5",
					fill: "#0b0c0e",
					fillOpacity: "0.58",
					stroke: "#ccff00",
					strokeOpacity: "0.65",
					strokeDasharray: "3 2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "160",
					y: "30",
					textAnchor: "middle",
					fill: "#ffffff",
					fontSize: "12.5",
					fontWeight: "800",
					children: headline || "0字 或 顶部极简"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "14",
					y: "166",
					fill: "#a8b8cc",
					fontSize: "9.5",
					children: "宏大奇观 85% + 微小人比例尺"
				})
			] }),
			archetype === "evidence" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "#f5f1e8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M0 45 H320 M0 90 H320 M0 135 H320 M80 0 V180 M160 0 V180 M240 0 V180",
					stroke: "#1f2328",
					strokeOpacity: "0.06",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
					points: "24,132 108,118 168,62 214,70 286,144",
					fill: "none",
					stroke: "#c1121f",
					strokeWidth: "5.5",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "168",
					cy: "62",
					r: "6",
					fill: "#c1121f"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "292,150 276,146 286,134",
					fill: "#c1121f"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "18",
					y: "18",
					width: "128",
					height: "28",
					rx: "5",
					fill: "#181a1f"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "28",
					y: "37",
					fill: "#ffffff",
					fontSize: "13",
					fontWeight: "800",
					children: headline || "才刚开始"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "18",
					y: "164",
					fill: "#525866",
					fontSize: "9.5",
					fontWeight: "600",
					children: "90% 暖白留白 + 单根血红拐点"
				})
			] }),
			archetype === "split50" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "0",
					y: "0",
					width: "160",
					height: "180",
					fill: "url(#split-warm)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "160",
					y: "0",
					width: "160",
					height: "180",
					fill: "url(#split-cool)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "160",
					y1: "0",
					x2: "160",
					y2: "180",
					stroke: "#ffffff",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "28",
					y: "58",
					width: "104",
					height: "76",
					rx: "10",
					fill: "#ff9f43",
					fillOpacity: "0.25",
					stroke: "#ffb36b",
					strokeOpacity: "0.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "188",
					y: "58",
					width: "104",
					height: "76",
					rx: "10",
					fill: "#4dabf7",
					fillOpacity: "0.22",
					stroke: "#74c0fc",
					strokeOpacity: "0.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "160",
					cy: "96",
					r: "16",
					fill: "#ff2e43"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "160",
					y: "101",
					textAnchor: "middle",
					fill: "#ffffff",
					fontSize: "11",
					fontWeight: "900",
					children: "VS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "82",
					y: "14",
					width: "156",
					height: "24",
					rx: "5",
					fill: "#0b0c0e",
					fillOpacity: "0.82",
					stroke: "#ccff00",
					strokeOpacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "160",
					y: "30",
					textAnchor: "middle",
					fill: "#ffffff",
					fontSize: "12",
					fontWeight: "800",
					children: headline || "左暖 45% vs 右冷 45%"
				})
			] }),
			archetype === "typography" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "#0c0d10"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "20",
					y: "64",
					fill: "#ffffff",
					fontSize: "22",
					fontWeight: "900",
					children: (headline || "超大粗体字").slice(0, 10)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "78",
					width: "124",
					height: "28",
					rx: "5",
					fill: "#ccff00"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "28",
					y: "97",
					fill: "#0b0c0e",
					fontSize: "13",
					fontWeight: "900",
					children: "高亮关键词"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "118",
					width: "96",
					height: "8",
					rx: "4",
					fill: "#ffffff",
					fillOpacity: "0.22"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "242",
					cy: "84",
					r: "44",
					fill: "#ff2e43",
					fillOpacity: "0.16",
					stroke: "#ff2e43",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "242",
					cy: "84",
					r: "18",
					fill: "#ff2e43"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "20",
					y: "164",
					fill: "#8b949e",
					fontSize: "9.5",
					children: "纯黑压暗 80% + 单一高反差焦点"
				})
			] }),
			archetype === "wx-editorial" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "0",
					y: "0",
					width: "186",
					height: "180",
					fill: "#f7f6f2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "186",
					y: "0",
					width: "134",
					height: "180",
					fill: "#e6dfd5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "206",
					y: "42",
					width: "94",
					height: "62",
					rx: "6",
					fill: "#2c333f"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "212",
					y: "48",
					width: "82",
					height: "46",
					rx: "3",
					fill: "#dce6f2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "253",
					cy: "134",
					rx: "42",
					ry: "16",
					fill: "#ffffff",
					fillOpacity: "0.88"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "282",
					cy: "128",
					r: "10",
					fill: "#a45a2a",
					fillOpacity: "0.82"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "188",
					y: "4",
					width: "128",
					height: "172",
					rx: "4",
					fill: "none",
					stroke: "#a45a2a",
					strokeWidth: "1.4",
					strokeDasharray: "4 3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "252",
					y: "168",
					textAnchor: "middle",
					fill: "#7c3f1d",
					fontSize: "9",
					fontWeight: "700",
					children: "右侧 1:1 实拍安全区"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "16",
					y: "34",
					fill: "#6b7280",
					fontSize: "9.5",
					fontWeight: "700",
					children: "账号名 · 专栏"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "16",
					y: "68",
					fill: "#182b49",
					fontSize: "15.5",
					fontWeight: "900",
					children: (headline || "3篇10万+后，").slice(0, 10)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "16",
					y: "94",
					fill: "#a45a2a",
					fontSize: "15.5",
					fontWeight: "900",
					children: "爆款封面重点色"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "16",
					y: "120",
					fill: "#182b49",
					fontSize: "15.5",
					fontWeight: "900",
					children: "左对齐 2–3 行"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "16",
					y: "158",
					fill: "#787f8a",
					fontSize: "9",
					children: "左 58% 留白排字 · 右 42% 实拍防限流"
				})
			] }),
			archetype === "wx-interact" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "#e8f3ee"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "160",
					y: "54",
					textAnchor: "middle",
					fill: "#2f6653",
					fillOpacity: "0.72",
					fontSize: "24",
					fontWeight: "900",
					children: (headline || "Douyin CLI").slice(0, 14)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "222",
					cy: "86",
					rx: "28",
					ry: "32",
					fill: "#24473b",
					fillOpacity: "0.88"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M174 180 C180 128, 264 128, 270 180 Z",
					fill: "#356857"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "64",
					y: "84",
					width: "104",
					height: "66",
					rx: "10",
					fill: "#151c24",
					stroke: "#4e8c72",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "76",
					y: "100",
					width: "58",
					height: "7",
					rx: "3",
					fill: "#4ade80"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "76",
					y: "114",
					width: "76",
					height: "6",
					rx: "3",
					fill: "#ffffff",
					fillOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "76",
					y: "127",
					width: "44",
					height: "6",
					rx: "3",
					fill: "#ccff00"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "16",
					y: "166",
					fill: "#2c5949",
					fontSize: "9.5",
					fontWeight: "700",
					children: "浅色柔光 + 人物压字 + 实物互动隐喻"
				})
			] }),
			archetype === "wx-polaroid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "320",
					height: "180",
					fill: "#1d4ed8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "24",
					cy: "18",
					r: "3.5",
					fill: "#ffffff",
					fillOpacity: "0.75"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "296",
					cy: "18",
					r: "3.5",
					fill: "#ffffff",
					fillOpacity: "0.75"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "34",
					y: "24",
					width: "252",
					height: "114",
					rx: "10",
					fill: "#eff6ff"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "160",
					cy: "78",
					r: "32",
					fill: "#3b82f6",
					fillOpacity: "0.2",
					stroke: "#2563eb",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "142",
					y: "60",
					width: "36",
					height: "36",
					rx: "9",
					fill: "#2563eb"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "160",
					y: "83",
					textAnchor: "middle",
					fill: "#ffffff",
					fontSize: "14",
					fontWeight: "900",
					children: "3D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "160",
					y: "166",
					textAnchor: "middle",
					fill: "#ffffff",
					fontSize: "22",
					fontWeight: "900",
					fontStyle: "italic",
					children: (headline || "干货").slice(0, 6)
				})
			] }),
			showSafe && !archetype.startsWith("wx-") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "252",
				y: "146",
				width: "58",
				height: "24",
				rx: "5",
				fill: "#0b0c0e",
				fillOpacity: "0.88",
				stroke: "#ccff00",
				strokeOpacity: "0.75",
				strokeDasharray: "3 2"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "281",
				y: "162",
				textAnchor: "middle",
				fill: "#ccff00",
				fontSize: "10",
				fontWeight: "700",
				children: "12:34"
			})] })
		]
	});
}
function ShowcaseCover({ src, alt, headline, subline, variant = "cinema", compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `vh-real-cover is-${variant} ${compact ? "is-compact" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt,
			loading: "eager",
			decoding: "async"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "vh-real-ov",
			"aria-hidden": "true",
			children: [
				variant === "wechat-split" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-wx",
					children: [subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: subline }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline })]
				}),
				variant === "bili-tech" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-tech",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "能跑" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI" })]
				}),
				variant === "bili-science" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-sci",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline }), subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: subline })]
				}),
				variant === "bili-doc" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-doc",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline }), subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: subline })]
				}),
				variant === "bili-classic" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "vh-ov-classic",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline })
				}),
				variant === "bili-politics" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-pol",
					children: [subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: subline }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline })]
				}),
				variant === "xhs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-xhs",
					children: [subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: subline }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline })]
				}),
				variant === "douyin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "vh-ov-dy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline }), subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: subline })]
				}),
				variant === "cinema" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "vh-ov-cinema",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: headline })
				})
			]
		})]
	});
}
var ARCHETYPE_REAL_COVER = {
	closeup: {
		src: "/showcase/bili-doc.webp",
		headline: "治好了我的\n精神内耗",
		subline: "人物纪实",
		variant: "bili-doc"
	},
	spectacle: {
		src: "/showcase/bili-yueyanglou.webp",
		headline: "跌落谷底",
		variant: "cinema"
	},
	evidence: {
		src: "/showcase/bili-science.webp",
		headline: "管子里的水",
		subline: "为啥螺旋下流？",
		variant: "bili-science"
	},
	split50: {
		src: "/showcase/bili-politics.webp",
		headline: "全球变局",
		subline: "国际观察",
		variant: "bili-politics"
	},
	typography: {
		src: "/showcase/bili-tech.webp",
		headline: "能跑 AI",
		variant: "bili-tech"
	}
};
var EXAMPLE_REAL_COVER = {
	"bili-history": {
		src: "/showcase/bili-yueyanglou.webp",
		variant: "cinema"
	},
	"ai-closeup": {
		src: "/showcase/xhs-ai-24m.webp",
		variant: "xhs",
		subline: "AI 观察"
	},
	"xhs-finance": {
		src: "/showcase/douyin-effort.webp",
		variant: "douyin",
		subline: "商业思维"
	}
};
var REAL_SHOWCASE_WALL = [
	{
		id: "sc-wechat-cli",
		platform: "公众号 2.35:1",
		domain: "左文右图杂志实拍",
		archetype: "wx-editorial",
		scene: "wechat",
		src: "/showcase/wechat-cli.webp",
		variant: "wechat-split",
		headline: "抖音开放官方 CLI，\n一行命令接管运营",
		subline: "AI 实战 · 深度测评",
		why: "左侧 58% 纯白留白排重点色标题，右侧 42% 实拍电脑与咖啡完美落入 1:1 次条安全区。"
	},
	{
		id: "sc-bili-yueyang",
		platform: "B站 16:9",
		domain: "历史人文 · 电影奇观",
		archetype: "spectacle",
		scene: "bili",
		src: "/showcase/bili-yueyanglou.webp",
		variant: "cinema",
		headline: "跌落谷底",
		why: "巨浪孤楼占 85% + 极小红衣背影比例尺，顶部暗云排 4 字大标，右下角自然暗部避让时长。"
	},
	{
		id: "sc-bili-tech",
		platform: "B站 16:9",
		domain: "数码科技 · 居中硬件",
		archetype: "typography",
		scene: "bili",
		src: "/showcase/bili-tech.webp",
		variant: "bili-tech",
		headline: "能跑 AI",
		why: "纯黑影棚居中 80 年代复古电脑 + 左右对称巨型大字，0.5 秒极强年代反差感。"
	},
	{
		id: "sc-bili-sci",
		platform: "B站 16:9",
		domain: "硬核科普 · 微距奇观",
		archetype: "evidence",
		scene: "bili",
		src: "/showcase/bili-science.webp",
		variant: "bili-science",
		headline: "管子里的水",
		subline: "为啥螺旋下流？",
		why: "右侧发光圆框放大物理奇观，左侧纯暗区放白黄撞色直问，科普区点击率极稳。"
	},
	{
		id: "sc-bili-doc",
		platform: "B站 16:9",
		domain: "纪实人物 · 故事张力",
		archetype: "closeup",
		scene: "bili",
		src: "/showcase/bili-doc.webp",
		variant: "bili-doc",
		headline: "回村三天\n治好了我的\n精神内耗",
		why: "低饱和老屋背景配右侧真诚人物半身像，左侧明黄黑边故事标题代入感拉满。"
	},
	{
		id: "sc-bili-classic",
		platform: "B站 16:9",
		domain: "名著影视 · 竖排书脊",
		archetype: "spectacle",
		scene: "bili",
		src: "/showcase/bili-classic.webp",
		variant: "bili-classic",
		headline: "红楼深读",
		why: "最左侧 18% 纯黑垂直书脊排白色竖排片名，右侧 82% 柔光电影静帧绝不遮脸。"
	},
	{
		id: "sc-bili-pol",
		platform: "B站 16:9",
		domain: "时政商业 · 档案月刊",
		archetype: "split50",
		scene: "bili",
		src: "/showcase/bili-politics.webp",
		variant: "bili-politics",
		headline: "全球新变局",
		subline: "深度观察 · 月刊",
		why: "红黑压迫底 + 几何红线 + 黑白历史档案照，一眼建立专业深度观察频道气质。"
	},
	{
		id: "sc-xhs-ai",
		platform: "小红书 3:4",
		domain: "AI 干货 · 杂志静物",
		archetype: "typography",
		scene: "xhs",
		src: "/showcase/xhs-ai-24m.webp",
		variant: "xhs",
		headline: "普通人用 AI\n只剩 24 个月",
		subline: "AI 观察 · 必看",
		why: "上方 45% 米白纸感留白排清晰大字，下方玻璃沙漏直观隐喻时间窗口，高明度极吸睛。"
	},
	{
		id: "sc-dy-effort",
		platform: "抖音 3:4",
		domain: "商业认知 · 暗黑隐喻",
		archetype: "typography",
		scene: "douyin34",
		src: "/showcase/douyin-effort.webp",
		variant: "douyin",
		headline: "你的努力\n正在加速贬值",
		subline: "别用战术勤奋掩盖方向懒惰",
		why: "深海蓝黑压暗底 + 碎裂金色齿轮时钟，中上部排高对比大字，底部 20% 纯黑避让文案区。"
	}
];
function ViralCoverHome() {
	const [platformFilter, setPlatformFilter] = (0, import_react.useState)("video");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const s = useStudio();
	const isVideoTab = platformFilter === "video" || platformFilter === "YouTube" || platformFilter === "B站";
	const shownCases = viralCases.filter((c) => {
		const matchPlatform = platformFilter === "video" ? c.platform === "YouTube" || c.platform === "B站" : c.platform === platformFilter;
		const matchArchetype = !isVideoTab || filter === "all" || c.archetype === filter;
		return matchPlatform && matchArchetype;
	});
	const galleryAspectClass = platformFilter === "公众号" ? "vh-gallery vh-gallery-wide" : platformFilter === "小红书" ? "vh-gallery vh-gallery-portrait" : "vh-gallery";
	/** 一键带入试玩：完整覆写标题/副标题/栏目与原型预设，绝不残留默认旧文案，且默认不勾角色参考图。 */
	function tryExample(ex) {
		const arch = archetypeById(ex.archetype);
		s.setScene(ex.scene);
		s.setArchetype(ex.archetype);
		s.setTemplate(arch.studioPreset.template);
		s.setPreset({
			...arch.studioPreset.palette,
			titleFont: arch.studioPreset.titleFont
		});
		s.setStyleSource("library");
		s.setLibraryNo(ex.libraryNo);
		s.setSubject(ex.subject);
		s.setContent({
			title: ex.coverTitle,
			subtitle: ex.coverSubtitle,
			tag: ex.coverTag,
			issue: ""
		});
		s.setHasCharRef(false);
		s.setCharacterNote("");
		s.setPromptTarget("base");
		window.location.href = "/studio";
	}
	/** 从原型卡片或案例拆解卡直接带入对应原型、尺寸与配色进入 /studio。 */
	function applyArchetypeInStudio(archId, sceneOverride) {
		const arch = archetypeById(archId);
		if (sceneOverride) s.setScene(sceneOverride);
		s.setArchetype(archId);
		s.setTemplate(arch.studioPreset.template);
		s.setPreset({
			...arch.studioPreset.palette,
			titleFont: arch.studioPreset.titleFont
		});
		s.setPromptTarget("base");
		window.location.href = "/studio";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "vh",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "vh-nav",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "vh-brand",
					href: "/",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: brand.mark,
							alt: "",
							width: 26,
							height: 26
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "FOLIO" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "vh-brand-tag",
							children: ["COVER · ", brand.version]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "vh-links",
					"aria-label": "主导航",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#cases",
							children: "全平台爆款拆解"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#truth",
							children: "为什么没流量"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#examples",
							children: "一键试玩"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#gallery",
							children: "实测成品"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#archetypes",
							children: "5 大原型"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/atlas",
							children: "583 画风库"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "vh-btn vh-btn-accent",
					href: "/studio",
					children: ["开始做封面", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "vh-main",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "vh-hero",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-hero-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "vh-pill",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "vh-dot" }), "拆解 217 条百万播放视频的封面"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
								"做出 ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "0.5 秒" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"让人想点的爆款封面"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "vh-sub",
								children: "不会设计也能做。告诉你封面该放什么、字写几个、放在哪； 发之前先看它在手机小图里清不清楚；做一次，B站、小红书、抖音、视频号、公众号的尺寸一起出。"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "vh-hero-btns",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "vh-btn vh-btn-accent vh-btn-lg",
									href: "/studio",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "打开封面工坊"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "vh-btn vh-btn-ghost vh-btn-lg",
									href: "#examples",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), "点个例子试玩"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "vh-metrics",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "217 条" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "百万播放封面拆解" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "98%" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "头部封面空出右下角" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "6 平台" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "做一次，全尺寸一起出" })] })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-hero-stage",
						"aria-label": "全平台真实爆款封面成品展示",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-stage-main",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
									src: "/showcase/bili-yueyanglou.webp",
									alt: "B站电影奇观大片封面案例",
									headline: "跌落谷底",
									variant: "cinema"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "vh-chip-dark",
									children: "B站 16:9 · 电影奇观大片"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "vh-chip-red",
									children: "右下角留空 · 2K 实测"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-stage-sub-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-stage-sub",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
										src: "/showcase/wechat-cli.webp",
										alt: "公众号左文右图实拍封面案例",
										headline: "抖音开放 CLI",
										subline: "AI 实战",
										variant: "wechat-split",
										compact: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-chip-dark",
										children: "公众号 · 左文右图"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-stage-sub",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
										src: "/showcase/bili-tech.webp",
										alt: "B站数码影棚居中封面案例",
										headline: "能跑 AI",
										variant: "bili-tech",
										compact: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-chip-dark",
										children: "数码 · 影棚居中"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-stage-sub",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
										src: "/showcase/bili-science.webp",
										alt: "B站硬核科普微距封面案例",
										headline: "管子里的水",
										subline: "为啥螺旋下流？",
										variant: "bili-science",
										compact: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-chip-dark",
										children: "科普 · 微距奇观"
									})]
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "cases",
					className: "vh-sec",
					"aria-label": "全平台真实爆款封面拆解参考",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-sec-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "vh-kicker",
								children: "REAL VIRAL BREAKDOWN · YOUTUBE / B站 / 公众号 10W+ / 小红书万赞"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "全平台真实爆款封面拆解参考" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "vh-tabs",
								role: "tablist",
								"aria-label": "按平台筛选爆款",
								children: [
									"video",
									"YouTube",
									"B站",
									"公众号",
									"小红书"
								].map((pf) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									role: "tab",
									"aria-selected": platformFilter === pf,
									className: platformFilter === pf ? "is-on" : "",
									onClick: () => {
										setPlatformFilter(pf);
										if (pf === "公众号" || pf === "小红书") setFilter("all");
									},
									children: pf === "video" ? `视频爆款精选（${viralCases.filter((x) => x.platform === "YouTube" || x.platform === "B站").length}）` : pf === "YouTube" ? `YouTube 百万爆款（${viralCases.filter((x) => x.platform === "YouTube").length}）` : pf === "B站" ? `B站千万爆款（${viralCases.filter((x) => x.platform === "B站").length}）` : pf === "公众号" ? `公众号 10w+（${viralCases.filter((x) => x.platform === "公众号").length}）` : `小红书 万赞（${viralCases.filter((x) => x.platform === "小红书").length}）`
								}, pf))
							})]
						}),
						isVideoTab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-tabs",
							role: "tablist",
							"aria-label": "按原型筛选爆款",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								role: "tab",
								"aria-selected": filter === "all",
								className: filter === "all" ? "is-on" : "",
								onClick: () => setFilter("all"),
								children: "全部原型"
							}), viralArchetypes.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								role: "tab",
								"aria-selected": filter === a.id,
								className: filter === a.id ? "is-on" : "",
								onClick: () => setFilter(a.id),
								children: a.name
							}, a.id))]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: galleryAspectClass,
							children: shownCases.map((c) => {
								const arch = archetypeById(c.archetype);
								const targetScene = c.scene ?? (c.platform === "B站" ? "bili" : c.platform === "YouTube" ? "youtube" : c.platform === "公众号" ? "wechat" : "xhs");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "vh-case",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "vh-case-media",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: c.coverSrc,
												alt: c.title,
												loading: "lazy",
												decoding: "async",
												className: "vh-case-real-img"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "vh-chip-dark",
												children: [
													c.platform,
													" · ",
													c.category,
													" · ",
													c.viewsLabel
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "vh-chip-red",
												children: c.outlierLabel
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "vh-case-content",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "vh-case-meta",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: arch.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.textTag })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "vh-case-why",
												children: c.whyItClicks
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "vh-case-actions",
												children: [c.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: c.videoUrl,
													target: "_blank",
													rel: "noreferrer",
													title: c.title,
													children: [
														c.channel,
														" · 看原片 ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vh-compare-meta",
													children: c.channel
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													className: "vh-btn vh-btn-ghost vh-btn-sm",
													onClick: () => applyArchetypeInStudio(c.archetype, targetScene),
													children: ["用此原型 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
												})]
											})
										]
									})]
								}, c.id);
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "vh-flow",
					"aria-label": "使用流程",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-flow-item",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "不知道封面放什么" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "选一种头部封面常用构图，主体多大、字几个、放哪都给你定好" })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-flow-item",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "不会 PS，AI 出图又带乱码字" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "复制提示词去即梦、豆包或 GPT 出无字底图，回来自动排中文大字" })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-flow-item",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanEye, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "做完不知道好不好" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "200px 手机小图体检，字数、遮挡、对比度亮红绿灯" })] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "truth",
					className: "vh-section vh-truth",
					"aria-label": "为什么封面决定点击率",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-truth-head",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "vh-truth-kicker",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "vh-dot vh-dot-red" }), "发出去没人看？先看看封面"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"花 10 小时剪的片，发出去只有 ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "200 播放" }),
									"？",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"很可能是封面没让人点开"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"在手机信息流里，观众先看到的是封面和标题，而且只有",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "拇指那么大" }),
									"。 看不清、看不懂，就直接划走了；点开的人少，平台也就不愿意继续推。内容再用心，也得先让人点进来。"
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-truth-stats",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "vh-stat-card is-danger",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "200px" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "手机里封面只有拇指大" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "双列信息流里，一张封面大约只有 200 像素宽。电脑上看着清楚的字和人脸，缩到这么小常常糊成一片。" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "vh-stat-card is-accent",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "98%" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "头部封面都空出右下角" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "我们拆的 217 条百万播放视频里，213 条没在右下角放字或人脸。那里会被时长角标挡住。" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "vh-stat-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "14%" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "百万播放封面一个字都没写" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "217 条里有 31 条封面零文字，把悬念交给画面和标题。封面上的字往往越少越好，别把整句标题搬上去。" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "vh-truth-source",
							children: "数据来源：FOLIO 拆解的 217 条近 24 个月播放过百万的长视频封面（YouTube 212 条、B站 5 条），B站、小红书样本持续补充中。 它说明的是头部封面的共同做法，不代表照着做就一定爆。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-compare-grid",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "vh-compare-card is-bad",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "vh-compare-top",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "vh-badge-bad",
											children: "× 新手随手截帧"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "vh-compare-meta",
											children: "常见问题：字多、图乱、被挡住"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "vh-compare-visual",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 320 180",
											className: "arch-svg",
											role: "img",
											"aria-label": "随手截帧导致封面翻车示意图",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "320",
													height: "180",
													fill: "#2b2f36"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "14",
													y: "14",
													width: "292",
													height: "152",
													fill: "#3a3f47",
													opacity: "0.65"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "26",
													y: "24",
													width: "90",
													height: "58",
													rx: "4",
													fill: "#4b525d"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "128",
													y: "20",
													width: "76",
													height: "44",
													rx: "4",
													fill: "#525965"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "218",
													y: "34",
													width: "74",
													height: "62",
													rx: "4",
													fill: "#474e59"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: "158",
													cy: "108",
													r: "14",
													fill: "#636b78"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M138 158 C142 132, 174 132, 178 158 Z",
													fill: "#58606d"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
													x: "20",
													y: "54",
													fill: "#d0d4dc",
													fontSize: "11",
													fontWeight: "600",
													children: "深度解析为什么很多人努力了很久"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
													x: "20",
													y: "72",
													fill: "#c7ccd6",
													fontSize: "11",
													fontWeight: "600",
													children: "却依然没有拿到想要的结果的底层"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
													x: "20",
													y: "156",
													fill: "#d8dce3",
													fontSize: "13",
													fontWeight: "700",
													children: "干货满满建议收藏慢慢看！！"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "242",
													y: "140",
													width: "66",
													height: "28",
													rx: "5",
													fill: "#ff2e43"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
													x: "275",
													y: "158",
													textAnchor: "middle",
													fill: "#ffffff",
													fontSize: "12",
													fontWeight: "800",
													children: "08:42 挡死"
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "vh-compare-list",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "整句 15 字标题搬上封面，缩到手机小图就看不清了" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "人物太小、背景又杂又灰，一眼找不到重点" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "大字正好压在右下角，被时长角标挡住" })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "vh-compare-card is-good",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "vh-compare-top",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "vh-badge-good",
											children: "✓ 套用 FOLIO 爆款骨架"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "vh-compare-meta",
											children: "2K 实测成品 · 0.5 秒一眼看懂"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "vh-compare-visual",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
											src: "/showcase/bili-doc.webp",
											alt: "套用 FOLIO 爆款骨架的人物纪实封面实测成品",
											headline: "回村三天\n治好了我的\n精神内耗",
											variant: "bili-doc"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "vh-compare-list",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "右侧真实人物占 40% 画面，左侧压暗背景一眼抓重点" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "只放高对比大字故事钩子，缩到 200px 手机小图依然清晰" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "右下角自然留空；换平台尺寸时代码自动重排，绝不被挡" })
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "vh-truth-cta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "不用学 PS，发片前花几分钟检查一下" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "套一个头部封面常用的构图，看看它在手机小图里是什么样，再决定发不发。" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "vh-truth-cta-btns",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "vh-btn vh-btn-accent vh-btn-lg",
									href: "/studio",
									children: ["测测我的下条封面", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "vh-btn vh-btn-ghost",
									href: "#examples",
									children: "先点个例子试玩"
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "why",
					className: "vh-section vh-why",
					"aria-label": "为什么用 FOLIO",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-truth-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "vh-truth-kicker",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "vh-dot" }), "为什么用 FOLIO"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "模板网站给你一个空框，FOLIO 帮你把封面做对" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-why-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "vh-why-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "告诉你封面放什么" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "5 种头部封面常用构图，主体占多大、字写几个、放在哪都定好。写一句话说视频讲什么，就能拿到发给即梦、豆包、GPT 的出图提示词。" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "对比：模板网站给你空框，字和画面还得自己想。" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "vh-why-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanEye, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "发之前就知道清不清楚" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "200px 手机小图体检：字数超没超、有没有被角标挡住、字和背景的对比够不够，每项亮红绿灯，按提示改就行。" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "对比：一般设计工具只管做图，不管它在手机里看不看得清。" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "vh-why-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "做一次，全平台一起出" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "一张底图自动排出 B站 16:9 / 4:3 / 3:4、小红书、抖音、视频号、公众号各个尺寸，每个尺寸还能单独调位置。" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "对比：换一个平台就得从头再做一张。" })
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "archetypes",
					className: "vh-sec",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-sec-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "vh-kicker",
							children: "DATA-BACKED ARCHETYPES"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "5 大百万播放构图原型" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "vh-link-more",
							href: "/studio",
							children: ["进入工坊自由组合 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "vh-arch-grid",
						children: viralArchetypes.map((a) => {
							const real = ARCHETYPE_REAL_COVER[a.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "vh-arch-card",
								onClick: () => applyArchetypeInStudio(a.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-arch-media",
									children: [real ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
										src: real.src,
										alt: a.name,
										headline: real.headline,
										subline: real.subline,
										variant: real.variant,
										compact: true
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchetypeDiagram, { archetype: a.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-arch-stat",
										children: a.outlier
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-arch-info",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "vh-arch-title",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: a.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: a.share })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: a.bestFor }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "vh-arch-go",
											children: ["套用此原型 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
										})
									]
								})]
							}, a.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "examples",
					className: "vh-sec",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "vh-sec-head",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "vh-kicker",
							children: "INTERACTIVE DEMOS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "点一个例子，10 秒体验完整流程" })] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "vh-demo-grid",
						children: guidedExamples.map((ex) => {
							const exCover = EXAMPLE_REAL_COVER[ex.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "vh-demo-card",
								onClick: () => tryExample(ex),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-demo-media",
									children: [exCover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
										src: exCover.src,
										alt: ex.title,
										headline: ex.coverTitle,
										subline: exCover.subline,
										variant: exCover.variant,
										compact: true
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchetypeDiagram, {
										archetype: ex.archetype,
										headline: ex.coverTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "vh-demo-ratios",
										children: ex.ratios.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r }, r))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-demo-body",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "vh-demo-badge",
											children: ex.badge
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: ex.title }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ex.desc }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "vh-btn vh-btn-accent vh-demo-cta",
											children: ["一键带入工坊试玩 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
										})
									]
								})]
							}, ex.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "gallery",
					className: "vh-sec",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-sec-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "vh-kicker",
							children: "REAL 2K SHOWCASE · 公众号 / B站 / 小红书 / 抖音"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "用这套规则实测做出的全平台爆款封面" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "vh-link-more",
							href: "/studio",
							children: ["去做你的同款封面 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "vh-gallery",
						children: REAL_SHOWCASE_WALL.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "vh-case",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "vh-case-media",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowcaseCover, {
										src: item.src,
										alt: item.domain,
										headline: item.headline,
										subline: item.subline,
										variant: item.variant,
										compact: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-chip-dark",
										children: item.platform
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-chip-red",
										children: item.domain
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "vh-case-content",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "vh-case-why",
									children: item.why
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vh-case-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "vh-compare-meta",
										children: "100% 原创 2K 实测成品"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "vh-btn vh-btn-ghost vh-btn-sm",
										onClick: () => {
											s.setScene(item.scene);
											applyArchetypeInStudio(item.archetype);
										},
										children: ["套用同款骨架 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})]
								})]
							})]
						}, item.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "vh-cta-banner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "下一期，换一张 0.5 秒让人停下来的封面" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "基础原型、提示词复制、代码排字与单张导出免费开放；多尺寸全套打包与 Agent Skill 专业版即将上线。" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vh-hero-btns",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "vh-btn vh-btn-accent vh-btn-lg",
							href: "/studio",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "免费开始做图"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "vh-btn vh-btn-ghost vh-btn-lg",
							href: "/atlas",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}), "浏览 583 画风库"]
						})]
					})]
				})
			]
		})]
	});
}
var SplitComponent = ViralCoverHome;
export { SplitComponent as component };
