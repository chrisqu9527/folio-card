import { a as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { A as CircleHelp, E as Film, F as ArrowUpRight, I as ArrowRight, M as ChevronRight, N as ChevronLeft, O as Copy, P as Check, T as Github, c as SlidersHorizontal, d as Search, l as Shuffle, p as RotateCcw, t as X, w as Heart, x as Image, y as LayoutGrid } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { a as filterPrompts, c as promptByNo, d as useName, i as creationTasks, l as scenarioNames, n as composeStylePrompt, o as folio, r as countMedium, s as parseNo, t as categoryName, u as styleKits } from "./style-kits-3J2Ta_9W.mjs";
import { a as brand } from "./router-CTD_n_Nb.mjs";
// node_modules/.nitro/vite/services/ssr/assets/atlas-CX2ZCyP9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
function DialogOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
		className: cn("fixed inset-0 z-50 bg-scrim data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
		...props
	});
}
function DialogContent({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
		className: cn("fixed top-1/2 left-1/2 z-50 grid w-[min(1120px,calc(100vw-1.5rem))] max-h-[min(92vh,920px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border-hover)] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
			className: "absolute top-3 right-3 z-20 flex size-11 items-center justify-center rounded-full bg-bg/92 text-fg shadow-[var(--shadow-border)] transition-opacity hover:bg-bg focus-visible:ring-2 focus-visible:ring-ring/40",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "关闭"
			})]
		})]
	})] });
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
		className: cn("font-serif text-2xl leading-tight tracking-tight", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
		className: cn("text-sm text-muted", className),
		...props
	});
}
var useFavorites = create()(persist((set, get) => ({
	ids: [],
	toggle: (id) => set((state) => ({ ids: state.ids.includes(id) ? state.ids.filter((x) => x !== id) : [...state.ids, id] })),
	has: (id) => get().ids.includes(id)
}), { name: "folio-favorites" }));
var discovery_previews_default = {
	"036": {
		"source": "/covers/vox-daily.jpg",
		"preview": "/discovery-previews/036.webp"
	},
	"174": {
		"source": "/covers/handraw-012.webp",
		"preview": "/discovery-previews/174.webp"
	},
	"604": {
		"source": "/covers/x-2053094793123946657-4.jpg",
		"preview": "/discovery-previews/604.webp"
	},
	"608": {
		"source": "/covers/x-2029299086512537753.jpg",
		"preview": "/discovery-previews/608.webp"
	},
	"612": {
		"source": "/covers/x-2082459938757181949.jpg",
		"preview": "/discovery-previews/612.webp"
	},
	"619": {
		"source": "/covers/x-2004131253751369939.jpg",
		"preview": "/discovery-previews/619.webp"
	},
	"640": {
		"source": "/covers/x-1999327332100915615.jpg",
		"preview": "/discovery-previews/640.webp"
	},
	"643": {
		"source": "/covers/x-1997283261064925190.jpg",
		"preview": "/discovery-previews/643.webp"
	},
	"646": {
		"source": "/covers/x-2108175696531198084.jpg",
		"preview": "/discovery-previews/646.webp"
	}
};
function previewCover(prompt) {
	const item = discovery_previews_default[prompt.no];
	return item?.source === prompt.covers[0] ? item.preview : prompt.covers[0];
}
function StyleDiscovery({ saved, favorites, onFavorite, onLibrary, onPrompt, materialCount }) {
	const [task, setTask] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [selectedTopic, setSelectedTopic] = (0, import_react.useState)("");
	const [compareOpen, setCompareOpen] = (0, import_react.useState)(false);
	const [comparison, setComparison] = (0, import_react.useState)([]);
	const [comparisonTopic, setComparisonTopic] = (0, import_react.useState)("为什么冰会浮在水面上");
	const kits = (0, import_react.useMemo)(() => styleKits.filter((k) => saved ? favorites.includes(`kit:${k.id}`) : task === "all" || k.tasks.includes(task)), [
		saved,
		favorites,
		task
	]);
	const savedMaterials = favorites.filter((id) => !id.startsWith("kit:")).length;
	function toggleCompare(id) {
		setComparison((ids) => ids.includes(id) ? ids.filter((x) => x !== id) : ids.length < 3 ? [...ids, id] : ids);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "discovery",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: `discovery-intro ${saved ? "discovery-intro-saved" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "discovery-eyebrow",
						children: "FOLIO · 画风灵感库"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: saved ? "你的常用画风，下次接着用。" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "好画风，" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "也要用得上。" })] }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: saved ? "把适合自己的方案留在这里，换一个主题，延续同一种表达。" : "给文章配图，把知识画成漫画。找到喜欢的风格，看看它能做什么，再换上你的内容。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "discovery-intro-actions",
						children: [!saved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "solid-button",
							href: "#style-choices",
							children: ["按用途选画风 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "discovery-link",
							onClick: () => onLibrary(saved),
							children: [saved ? `收藏的素材 · ${savedMaterials}` : `浏览 ${materialCount} 个素材`, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})]
					})
				] }), !saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "discovery-showcase",
					"aria-label": "库内画风精选",
					children: [{
						no: "036",
						label: "把日常画成故事",
						kind: "叙事插画"
					}, {
						no: "604",
						label: "让知识值得细看",
						kind: "自然图鉴"
					}].map(({ no, label, kind }) => {
						const original = promptByNo(no);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: `showcase-piece showcase-${no}`,
							onClick: () => onPrompt(original),
							"aria-label": `查看 ${no} ${original.title}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "showcase-image",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: previewCover(original),
									alt: original.title,
									fetchPriority: no === "036" ? "high" : "auto",
									width: no === "036" ? 941 : 1024,
									height: no === "036" ? 1672 : 1024
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "showcase-caption",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
									kind,
									" · #",
									no
								] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { "aria-hidden": "true" })]
							})]
						}, no);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "discovery-section-heading",
				id: "style-choices",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "discovery-eyebrow",
					children: saved ? "YOUR COLLECTION" : "FIND YOUR STYLE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: saved ? "已收藏的方案" : "这次，你想做什么？" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: saved ? "收藏仅保存在当前浏览器。" : "从用途出发，找到适合你的表达。" })]
			}),
			!saved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "creation-tasks",
				"aria-label": "想完成的创作",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-pressed": task === "all",
					className: task === "all" ? "is-active" : "",
					onClick: () => setTask("all"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "全部画风" })
				}), creationTasks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-pressed": task === t.id,
					className: task === t.id ? "is-active" : "",
					onClick: () => setTask(task === t.id ? "all" : t.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t.name })
				}, t.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "discovery-results-heading",
				"aria-live": "polite",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: saved ? "已收藏的方案" : task === "all" ? "8 种精选方案 · 看示例，学用法" : `适合「${creationTasks.find((t) => t.id === task)?.name}」的画风` }) }), !saved && task !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "discovery-link",
					onClick: () => setTask("all"),
					children: "看全部 8 种"
				})]
			}),
			kits.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "kit-grid",
				children: kits.map((kit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KitCard, {
					kit,
					favorite: favorites.includes(`kit:${kit.id}`),
					onFavorite: () => onFavorite(`kit:${kit.id}`),
					onOpen: () => {
						setSelectedTopic("");
						setSelected(kit);
					},
					compared: comparison.includes(kit.id),
					compareDisabled: comparison.length === 3 && !comparison.includes(kit.id),
					onCompare: () => toggleCompare(kit.id)
				}, kit.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "folio-empty",
				role: "status",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "把喜欢的画风留在这里" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "在画风卡片上点一下爱心，下次直接打开方案，换上新主题。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "solid-button",
						onClick: () => {
							setSelectedTopic("");
							setSelected(styleKits[0]);
						},
						children: "先看看角色讲解漫画"
					})
				]
			}),
			!saved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "discovery-library-note",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "想探索更多？" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "全部素材保留图像、视频、作者来源与原始提示词。" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "outline-button",
					onClick: () => onLibrary(),
					children: ["浏览全部素材", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})]
			}),
			comparison.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "compare-tray",
				"aria-label": "画风对比选择",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
						"已选 ",
						comparison.length,
						" / 3 种"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "同一个选题，看看不同的表达方式" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "discovery-link",
						onClick: () => setComparison([]),
						children: "清空"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "solid-button",
						disabled: comparison.length < 2,
						onClick: () => setCompareOpen(true),
						children: ["比较画风", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: selected !== null,
				onOpenChange: (open) => {
					if (!open) setSelected(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "kit-dialog",
					children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KitDetail, {
						kit: selected,
						initialTopic: selectedTopic,
						favorite: favorites.includes(`kit:${selected.id}`),
						onFavorite: () => onFavorite(`kit:${selected.id}`)
					}, selected.id)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: compareOpen,
				onOpenChange: setCompareOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "compare-dialog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "同一选题，可以怎么画？" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "下面是表达方案对比。配图为库内原作，尚未按你的选题重新生成。" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "brief-field",
							children: ["用一个选题来比较", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: comparisonTopic,
								maxLength: 120,
								onChange: (e) => setComparisonTopic(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "comparison-grid",
							children: comparison.map((id) => styleKits.find((k) => k.id === id)).map((kit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: promptByNo(kit.sources[0]).covers[0],
									alt: `${kit.name}的原作风格参考`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sample-caption",
									children: "原作风格参考 · 非本选题成品"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: kit.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: comparisonTopic.trim() || "你的选题" }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kit.layout }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "适合产出" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: kit.outputs.join(" / ") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "要准备" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: kit.inputs })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "solid-button",
									onClick: () => {
										setCompareOpen(false);
										setSelectedTopic(comparisonTopic);
										setSelected(kit);
									},
									children: ["选这个方案", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							] }, kit.id))
						})
					]
				})
			})
		]
	});
}
function KitCard({ kit, favorite, onFavorite, onOpen, compared, compareDisabled, onCompare }) {
	const original = promptByNo(kit.sources[0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "kit-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "kit-cover",
				onClick: onOpen,
				"aria-label": `查看${kit.name}的应用示例`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: previewCover(original),
					alt: `${original.title}，${kit.name}原作示例`,
					loading: "lazy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "kit-cover-label",
					children: ["原作参考 · #", original.no]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "kit-card-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "kit-title",
					onClick: onOpen,
					children: kit.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: kit.tone })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: `folio-favorite ${favorite ? "is-active" : ""}`,
					onClick: onFavorite,
					"aria-pressed": favorite,
					"aria-label": `${favorite ? "取消收藏" : "收藏"}${kit.name}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "kit-card-body",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kit.summary }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "kit-outputs",
						children: kit.outputs.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: o }, o))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kit-card-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: onOpen,
							children: ["看示例与使用方法 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { "aria-hidden": "true" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							"aria-pressed": compared,
							"aria-label": `${compared ? "移出对比" : "加入对比"}${kit.name}`,
							disabled: compareDisabled,
							onClick: onCompare,
							children: [compared ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : null, compared ? "已选" : "对比"]
						})]
					})
				]
			})
		]
	});
}
function KitDetail({ kit, favorite, onFavorite, initialTopic }) {
	const [sourceNo, setSourceNo] = (0, import_react.useState)(kit.sources[0]);
	const [frame, setFrame] = (0, import_react.useState)(0);
	const [brief, setBrief] = (0, import_react.useState)({
		topic: initialTopic,
		content: "",
		character: "",
		audience: "普通读者",
		ratio: "3:4 竖版"
	});
	const [draft, setDraft] = (0, import_react.useState)("");
	const [edited, setEdited] = (0, import_react.useState)(false);
	const formRef = (0, import_react.useRef)(null);
	const topicRef = (0, import_react.useRef)(null);
	const source = promptByNo(sourceNo);
	function update(key, value) {
		setBrief((prev) => ({
			...prev,
			[key]: value
		}));
		setEdited(true);
	}
	function goToForm() {
		formRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		topicRef.current?.focus({ preventScroll: true });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "kit-detail-scroll",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "kit-detail-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "kit-original-gallery",
					"aria-label": "原作示例",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: source.covers[frame],
							target: "_blank",
							rel: "noreferrer",
							"aria-label": "查看这张原作大图",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								className: "kit-original-image",
								src: source.covers[frame],
								alt: source.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "sample-caption",
							children: [
								"原作者示例 · ",
								source.title,
								" · ",
								frame + 1,
								"/",
								source.covers.length,
								" · 点图放大"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "kit-source-tabs",
							children: kit.sources.map((no) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"aria-pressed": no === sourceNo,
								onClick: () => {
									setSourceNo(no);
									setFrame(0);
								},
								children: ["参考 #", no]
							}, no))
						}),
						source.covers.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "folio-thumbnails",
							children: source.covers.map((cover, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: i === frame ? "is-active" : "",
								"aria-pressed": i === frame,
								"aria-label": `查看第${i + 1}张原作`,
								onClick: () => setFrame(i),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: cover,
									alt: ""
								})
							}, cover))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "discovery-link",
							href: source.sourceUrl,
							target: "_blank",
							rel: "noreferrer",
							children: [
								"@",
								source.creator.handle,
								" · 查看原始来源",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "kit-overview",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "discovery-eyebrow",
							children: ["精选画风方案 / ", kit.tone]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: kit.name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: kit.summary }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "kit-facts",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "能做什么" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: kit.outputs.join(" · ") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "需要准备" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: kit.inputs }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "使用建议" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: kit.caution })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "kit-primary-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "solid-button",
								onClick: goToForm,
								children: ["用我的内容", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "outline-button",
								"aria-pressed": favorite,
								onClick: onFavorite,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { fill: favorite ? "currentColor" : "none" }), favorite ? "已存为常用" : "存为常用"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "kit-ideas",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "换个主题，还能这样用" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sample-caption",
									children: "以下是选题与画面建议，未生成对应成品。"
								}),
								kit.ideas.map((idea) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setBrief((b) => ({
											...b,
											topic: idea.topic,
											content: idea.content
										}));
										setEdited(true);
										goToForm();
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: idea.topic }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["填入示例", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})] })]
								}, idea.topic))
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "kit-adapt-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kit-adapt-heading",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "discovery-eyebrow",
								children: "把画风带到你的内容里"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "只需写清你想讲什么。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "整理成可复制的提示词后，粘贴到你使用的生图工具；有角色参考图时一起上传。" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						ref: formRef,
						className: "kit-brief",
						onSubmit: (e) => {
							e.preventDefault();
							if (!brief.topic.trim() || !brief.content.trim()) return;
							setDraft(composeStylePrompt(kit, brief));
							setEdited(false);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "brief-field",
								children: [
									"主题 ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "必填" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "主题 必填",
										ref: topicRef,
										value: brief.topic,
										maxLength: 120,
										required: true,
										placeholder: `例如：${kit.ideas[0].topic}`,
										onChange: (e) => update("topic", e.target.value)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "brief-field",
								children: [
									"要讲的内容 ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "必填" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										"aria-label": "要讲的内容 必填",
										rows: 4,
										maxLength: 6e3,
										required: true,
										value: brief.content,
										placeholder: "写下已确认的要点、步骤或故事片段。你提供得越具体，画面安排就越明确。",
										onChange: (e) => update("content", e.target.value)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "brief-options",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "brief-field",
									children: ["给谁看", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "给谁看",
										value: brief.audience,
										onChange: (e) => update("audience", e.target.value),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "普通读者" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "儿童与家长" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "中学生" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "有基础的专业读者" })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "brief-field",
									children: ["画幅", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "画幅",
										value: brief.ratio,
										onChange: (e) => update("ratio", e.target.value),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "3:4 竖版" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "9:16 竖版" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "1:1 方图" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "16:9 横版" })
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "brief-field",
								children: [
									"固定人物或栏目设定 ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "选填" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "固定人物或栏目设定 选填",
										value: brief.character,
										maxLength: 500,
										placeholder: "例如：戴圆眼镜的讲解员，蓝色上衣；沿用上传的角色参考图",
										onChange: (e) => update("character", e.target.value)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "solid-button",
								disabled: !brief.topic.trim() || !brief.content.trim(),
								type: "submit",
								children: [draft ? "更新适配提示词" : "生成适配提示词", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						]
					}),
					draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "adapted-result",
						"aria-live": "polite",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "folio-prompt-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "你的适配提示词" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FOLIO 改编稿" })]
							}),
							edited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "draft-notice",
								children: "内容已修改，请先点击“更新适配提示词”，再复制。"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "folio-prompt-text",
								tabIndex: 0,
								children: draft
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyText, {
								text: draft,
								disabled: edited,
								label: "复制适配提示词"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "kit-source-details",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: ["查看原始提示词与来源 · #", source.no] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "以下保留原作者原文，与上方 FOLIO 改编稿分开。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "folio-prompt-text",
						tabIndex: 0,
						children: source.prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyText, {
						text: source.prompt,
						label: "复制原始提示词"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: source.notes }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "discovery-link",
						href: source.sourceUrl,
						target: "_blank",
						rel: "noreferrer",
						children: [
							source.creator.name,
							" · 查看原帖",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						]
					})
				]
			})
		]
	});
}
function CopyText({ text, label, disabled = false }) {
	const [copiedText, setCopiedText] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(false);
	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			setCopiedText(text);
			setError(false);
		} catch {
			setError(true);
		}
	}
	const copied = copiedText === text;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "solid-button",
		disabled,
		onClick: () => void copy(),
		children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), copied ? "已复制" : label]
	}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		children: "浏览器未允许复制，请选中上方文本后手动复制。"
	})] });
}
var REPO_URL = "https://github.com/chrisqu9527/folio-card";
function Atlas() {
	const [view, setView] = (0, import_react.useState)("discover");
	const [query, setQuery] = (0, import_react.useState)("");
	const [medium, setMedium] = (0, import_react.useState)("image");
	const [category, setCategory] = (0, import_react.useState)("all");
	const [scene, setScene] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [sort, setSort] = (0, import_react.useState)("collected");
	const [onlyFavorites, setOnlyFavorites] = (0, import_react.useState)(false);
	const [compact, setCompact] = (0, import_react.useState)(true);
	const [helpOpen, setHelpOpen] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const copyTimer = (0, import_react.useRef)(void 0);
	const copyRequest = (0, import_react.useRef)(0);
	const [missing, setMissing] = (0, import_react.useState)(null);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const savedIds = useFavorites((state) => state.ids);
	const toggleFavorite = useFavorites((state) => state.toggle);
	const favoriteIds = (0, import_react.useMemo)(() => hydrated ? savedIds : [], [hydrated, savedIds]);
	const columns = useColumnCount(compact);
	const results = (0, import_react.useMemo)(() => {
		const matches = filterPrompts(query, category, medium, scene).filter((p) => !onlyFavorites || favoriteIds.includes(p.id));
		if (sort === "collected") matches.sort((a, b) => Number(b.no) - Number(a.no));
		if (sort === "latest") matches.sort((a, b) => b.date.localeCompare(a.date) || Number(b.no) - Number(a.no));
		if (sort === "number") matches.sort((a, b) => Number(a.no) - Number(b.no));
		return matches;
	}, [
		query,
		category,
		medium,
		scene,
		sort,
		onlyFavorites,
		favoriteIds
	]);
	const masonry = (0, import_react.useMemo)(() => {
		const groups = Array.from({ length: columns }, () => []);
		results.forEach((p, index) => groups[index % columns].push(p));
		return groups;
	}, [results, columns]);
	(0, import_react.useEffect)(() => {
		setHydrated(true);
		const fromHash = () => {
			let no;
			try {
				no = parseNo(decodeURIComponent(window.location.hash.slice(1)));
			} catch {
				return;
			}
			if (!no) return;
			setView("library");
			const hit = promptByNo(no);
			setQuery(no);
			setMissing(hit ? null : no);
			if (hit) {
				setMedium(hit.medium);
				setCategory("all");
				setScene("all");
				setOnlyFavorites(false);
				setSelected(hit);
			}
		};
		fromHash();
		window.addEventListener("hashchange", fromHash);
		return () => window.removeEventListener("hashchange", fromHash);
	}, []);
	(0, import_react.useEffect)(() => {
		setCopied(false);
		return () => {
			window.clearTimeout(copyTimer.current);
			copyTimer.current = void 0;
			copyRequest.current += 1;
		};
	}, [selected?.no]);
	function choose(p) {
		setSelected(p);
		window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${p.no}`);
	}
	function closeDetail() {
		setSelected(null);
		window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
	}
	function resetFilters() {
		setQuery("");
		setCategory("all");
		setScene("all");
		setOnlyFavorites(false);
		setMissing(null);
	}
	function pickMedium(next) {
		setView("library");
		setMedium(next);
		resetFilters();
	}
	function openLibrary(savedOnly = false) {
		resetFilters();
		setOnlyFavorites(savedOnly);
		setView("library");
	}
	function onQuery(value) {
		setQuery(value);
		const no = parseNo(value);
		const hit = no ? promptByNo(no) : void 0;
		setMissing(no && !hit ? no : null);
		if (hit) {
			setMedium(hit.medium);
			setCategory("all");
			setScene("all");
			setOnlyFavorites(false);
		}
	}
	async function copyPrompt(p) {
		const request = ++copyRequest.current;
		try {
			await navigator.clipboard.writeText(p.prompt);
		} catch {
			const area = document.createElement("textarea");
			area.value = p.prompt;
			area.setAttribute("readonly", "");
			document.body.appendChild(area);
			area.select();
			const success = document.execCommand("copy");
			area.remove();
			if (!success) return;
		}
		if (request !== copyRequest.current) return;
		window.clearTimeout(copyTimer.current);
		setCopied(true);
		copyTimer.current = window.setTimeout(() => {
			setCopied(false);
			copyTimer.current = void 0;
		}, 1800);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `folio-app folio-editorial ${view !== "library" ? "has-discovery" : ""}`,
		children: [
			view === "library" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "sr-only",
				children: [brand.name, "全部素材"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "folio-skip-link",
				href: "#folio-content",
				children: "跳到内容"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "folio-workspace",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "folio-topbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "folio-wordmark",
								"aria-label": `${brand.name}首页`,
								onClick: () => {
									setView("discover");
									closeDetail();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: brand.mark,
									alt: "",
									width: 32,
									height: 32
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["FOLIO", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "画风灵感库" })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "folio-categories",
								"aria-label": "浏览方式",
								children: [[
									["discover", "找画风"],
									["library", "全部素材"],
									["saved", "我的常用"]
								].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: view === id ? "is-active" : "",
									"aria-pressed": view === id,
									onClick: () => {
										if (id === "library") openLibrary();
										else setView(id);
									},
									children: label
								}, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/studio",
									className: "folio-nav-link",
									children: "封面工坊"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "folio-header-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "icon-button",
									href: REPO_URL,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": "GitHub 开源仓库",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "icon-button",
									"aria-label": "使用指南",
									title: "使用指南",
									onClick: () => setHelpOpen(true),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleHelp, {})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "folio-main",
						id: "folio-content",
						tabIndex: -1,
						children: [view !== "library" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleDiscovery, {
							saved: view === "saved",
							favorites: favoriteIds,
							onFavorite: toggleFavorite,
							onLibrary: openLibrary,
							onPrompt: choose,
							materialCount: folio.prompts.length
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "folio-toolbar",
								"aria-label": "搜索与筛选",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "folio-medium-tabs",
										"aria-label": "媒体类型",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: medium === "image" ? "is-active" : "",
											"aria-pressed": medium === "image",
											onClick: () => pickMedium("image"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {}), "图像风格"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: medium === "video" ? "is-active" : "",
											"aria-pressed": medium === "video",
											onClick: () => pickMedium("video"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {}), "视频风格"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										className: "folio-search",
										onSubmit: (e) => {
											e.preventDefault();
											if (results[0]) choose(results[0]);
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { "aria-hidden": "true" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "sr-only",
												htmlFor: "folio-q",
												children: "搜索场景、编号、风格或作者"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "folio-q",
												value: query,
												onChange: (e) => onQuery(e.target.value),
												placeholder: "搜索场景、编号、风格或作者",
												inputMode: "search",
												autoComplete: "off"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "folio-result-count",
												"aria-live": "polite",
												children: [
													"共 ",
													results.length,
													" 个"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "folio-controls",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: `icon-button ${onlyFavorites ? "is-active" : ""}`,
												"aria-label": onlyFavorites ? "查看全部风格" : "只看收藏",
												"aria-pressed": onlyFavorites,
												title: onlyFavorites ? "查看全部风格" : "只看收藏",
												onClick: () => setOnlyFavorites((v) => !v),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "folio-sort",
												"aria-label": "排序方式",
												children: [
													["collected", "收录"],
													["latest", "最新"],
													["number", "编号"]
												].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													className: sort === value ? "is-active" : "",
													"aria-pressed": sort === value,
													onClick: () => setSort(value),
													children: label
												}, value))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "icon-button",
												"aria-label": "重置筛选",
												title: "重置筛选",
												onClick: resetFilters,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: `icon-button ${compact ? "is-active" : ""}`,
												"aria-label": compact ? "切换宽松布局" : "切换紧凑布局",
												"aria-pressed": compact,
												title: compact ? "切换宽松布局" : "切换紧凑布局",
												onClick: () => setCompact((v) => !v),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {})
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "library-category",
								children: ["按用途筛选", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: category,
									onChange: (e) => setCategory(e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "全部用途"
									}), folio.categories.filter((c) => c.id === category || countMedium(medium, c.id, scene) > 0).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c.id,
										children: c.name
									}, c.id))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "folio-scenario-note",
								children: category === "all" ? "按关键词或编号检索原始素材。还没想好用哪一种？从「找画风」里的精选方案开始。" : folio.categories.find((c) => c.id === category)?.blurb
							}),
							medium === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "folio-scenes",
								"aria-label": "视频形式",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: scene === "all" ? "is-active" : "",
									onClick: () => {
										setScene("all");
										setQuery("");
										setMissing(null);
									},
									children: "全部形式"
								}), folio.uses.filter((u) => u.id === scene || countMedium(medium, category, u.id) > 0).map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: scene === u.id ? "is-active" : "",
									onClick: () => {
										setScene(u.id);
										setQuery("");
										setMissing(null);
									},
									children: u.name
								}, u.id))]
							})
						] }), view === "library" && (results.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "folio-masonry",
							style: { "--folio-columns": columns },
							"aria-label": "风格图鉴",
							children: masonry.map((group, column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "folio-column",
								children: group.map((p, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleCard, {
									prompt: p,
									eager: index < 2,
									favorite: favoriteIds.includes(p.id),
									onOpen: () => choose(p),
									onFavorite: () => toggleFavorite(p.id)
								}, p.no))
							}, column))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "folio-empty",
							role: "status",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: missing ? `没有编号 ${missing}` : onlyFavorites ? "这里还没有收藏" : "没有找到匹配的风格" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: missing ? `已有编号为 001–${String(folio.count).padStart(3, "0")}。试试其他编号。` : onlyFavorites ? "点击图片旁的爱心，把喜欢的风格留在这里。" : "换一个关键词，或清除筛选再看看。" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "solid-button",
									onClick: resetFilters,
									children: "查看全部风格"
								})
							]
						}))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "folio-bottom-bar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "folio-footer-brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: brand.mark,
								alt: "",
								width: 40,
								height: 40
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								brand.name,
								" · ",
								folio.count,
								" 条素材"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "原始提示词与作者来源，一起保留。" })] })]
						}), view === "library" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "solid-button",
							disabled: !results.length,
							onClick: () => choose(results[Math.floor(Math.random() * results.length)]),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, {}), "随机看一条"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: selected !== null,
				onOpenChange: (open) => {
					if (!open) closeDetail();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "folio-detail-dialog",
					children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptSheet, {
						prompt: selected,
						favorite: favoriteIds.includes(selected.id),
						onFavorite: () => toggleFavorite(selected.id),
						copied,
						onCopy: () => void copyPrompt(selected)
					}, selected.no)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: helpOpen,
				onOpenChange: setHelpOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "folio-help-dialog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "把喜欢的风格，带到你的创作里" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [brand.name, " · 图像与视频提示词编号库"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "先选用途。" }), "在「找画风」选择想完成的创作，查看精选方案的原作示例和适用场景。"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "换上你的内容。" }), "打开方案，填写主题与要点，复制适配提示词到生图工具。原作和改编稿分别保留。"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "留下常用画风。" }), "点击爱心收藏方案；「全部素材」仍可按 016、#16 或“风格16”查找并复制原始提示词。"] })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "提示词和预览图归原作者。每条保留来源链接。收藏保存在当前浏览器。" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "solid-button",
							href: `${REPO_URL}/tree/main/skills/folio-style`,
							target: "_blank",
							rel: "noreferrer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {}),
								"获取 FOLIO Skill",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
							]
						})
					]
				})
			})
		]
	});
}
function useColumnCount(compact) {
	const [count, setCount] = (0, import_react.useState)(4);
	(0, import_react.useEffect)(() => {
		const update = () => {
			const width = window.innerWidth;
			const base = width >= 1500 ? 5 : width >= 1100 ? 4 : width >= 760 ? 3 : 2;
			setCount(compact ? base : Math.max(2, base - 1));
		};
		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, [compact]);
	return count;
}
function StyleCard({ prompt: p, eager, favorite, onOpen, onFavorite }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "folio-card",
		"data-no": p.no,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "folio-card-cover",
			onClick: onOpen,
			"aria-label": `查看 ${p.no} ${p.title}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: p.covers[0],
					alt: p.title,
					loading: eager ? "eager" : "lazy",
					decoding: "async"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "folio-card-number",
					children: p.no
				}),
				p.medium === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "folio-video-marker",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {}), "视频"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "folio-card-info",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "folio-card-meta",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [categoryName[p.category], p.use ? ` · ${useName[p.use]}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [p.covers.length, " 张"] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "folio-card-title",
					onClick: onOpen,
					children: p.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "folio-card-credit",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["@", p.creator.handle] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: `folio-favorite ${favorite ? "is-active" : ""}`,
						"aria-label": `${favorite ? "取消收藏" : "收藏"} ${p.no}`,
						"aria-pressed": favorite,
						onClick: onFavorite,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {})
					})]
				})
			]
		})]
	});
}
function PromptSheet({ prompt: p, favorite, onFavorite, copied, onCopy }) {
	const [frame, setFrame] = (0, import_react.useState)(0);
	const [previewOpen, setPreviewOpen] = (0, import_react.useState)(false);
	const src = p.covers[frame] ?? p.covers[0];
	function next(delta) {
		setFrame((n) => (n + delta + p.covers.length) % p.covers.length);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "folio-detail-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "folio-detail-gallery",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: previewOpen,
				onOpenChange: setPreviewOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "folio-detail-image",
						"aria-label": "放大图片",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src,
							alt: p.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"查看原图 · ",
							frame + 1,
							"/",
							p.covers.length
						] })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "folio-lightbox",
					onKeyDown: (e) => {
						if (e.key === "ArrowRight") next(1);
						if (e.key === "ArrowLeft") next(-1);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
							className: "sr-only",
							children: [p.title, " 图片预览"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "sr-only",
							children: "使用左右方向键切换图片，按 Escape 关闭。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src,
							alt: p.title
						}),
						p.covers.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "lightbox-prev icon-button",
							"aria-label": "上一张",
							onClick: () => next(-1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "lightbox-next icon-button",
							"aria-label": "下一张",
							onClick: () => next(1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
						})] })
					]
				})]
			}), p.covers.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "folio-thumbnails",
				children: p.covers.map((cover, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: i === frame ? "is-active" : "",
					"aria-label": `查看样张 ${i + 1}`,
					"aria-pressed": i === frame,
					onClick: () => setFrame(i),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: cover,
						alt: `${p.title} 样张 ${i + 1}`
					})
				}, cover))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "folio-detail-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "folio-detail-kicker",
					children: [
						p.no,
						" / ",
						categoryName[p.category],
						" · ",
						p.medium === "image" ? "图像" : "视频",
						p.use ? ` · ${useName[p.use]}` : ""
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: p.title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: p.style }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "folio-detail-excerpt",
					children: ["适用场景：", scenarioNames(p)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "folio-detail-excerpt",
					children: p.excerpt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "folio-detail-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "solid-button",
						onClick: onCopy,
						children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), copied ? "已复制提示词" : "复制提示词"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: `icon-button ${favorite ? "is-active" : ""}`,
						"aria-label": favorite ? "取消收藏" : "收藏风格",
						"aria-pressed": favorite,
						onClick: onFavorite,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "folio-prompt-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "原始提示词" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.model ?? "原帖原文" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "folio-prompt-text",
					children: p.prompt
				}),
				p.slots.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "folio-detail-note",
					children: [
						"可替换：",
						p.slots.map((s) => `【${s}】`).join("、"),
						"。只换槽位，其余句子保留。"
					]
				}),
				p.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "folio-detail-note",
					children: p.notes
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "folio-detail-source",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.creator.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"@",
						p.creator.handle,
						" · ",
						p.date
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: p.sourceUrl,
						target: "_blank",
						rel: "noreferrer",
						children: ["查看原帖", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})]
				})
			]
		})]
	});
}
var SplitComponent = Atlas;
export { SplitComponent as component };
