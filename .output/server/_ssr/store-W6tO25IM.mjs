import { n as create, t as persist } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/store-W6tO25IM.js
var viralArchetypes = [
	{
		id: "closeup",
		name: "贴脸情绪特写",
		enName: "Tight Face Close-Up",
		share: "41.9%",
		outlier: "均 21.2x",
		bestFor: "人物深读、AI与科技、商业财经、时政",
		maxTitleChars: 8,
		shotRule: "人物近景或贴脸特写占画面 45%（居左或居右），表情凝重、震惊或直视镜头",
		textRule: "4–8 个汉字（1–2 行），放人物对侧中上或正中，仅对 1 个核心词用正红或明黄高亮",
		gapRule: "用悬念倒计时或情绪冲突与原标题形成信息差，不复读长标题",
		colorRule: "背景深黑或深海蓝压暗，面部暖光提亮，右下角留深色衣领或暗部",
		safeRule: "右下角 22% 区域严禁放文字或关键道具",
		modelPrompt: "电影级特写构图，人物近景面孔占画面一侧约45%，神情专注凝重直视镜头，面部有清晰的暖色主光与真实皮肤质感，背景深度虚化并压暗为深黑或深海蓝色，另一侧留出干净的暗色负空间，右下角保持深色暗部留白",
		titlePosLabel: "标题：左中 / 对侧中上",
		subjectPosLabel: "主体：贴脸特写 45%",
		studioPreset: {
			template: "fullbleed",
			palette: {
				paper: "#12151a",
				ink: "#f5f5f7",
				accent: "#e63946"
			},
			titleFont: "huangyou"
		},
		references: [{
			label: "CNN AI 访谈",
			views: "1078万 · 89.6x",
			note: "双人凝重特写，0字压迫感",
			url: "https://www.youtube.com/watch?v=i30jVPqQeOM"
		}, {
			label: "罗翔：为何读书",
			views: "B站 2366万",
			note: "高信任感人物近景配极简短问",
			url: "https://www.bilibili.com/video/BV1BK411L7DJ"
		}]
	},
	{
		id: "spectacle",
		name: "电影奇观大片",
		enName: "Cinematic Spectacle",
		share: "28.1%",
		outlier: "均 28.0x",
		bestFor: "历史人文、科学科普、纪录片",
		maxTitleChars: 6,
		shotRule: "单一宏大场景或极端微距占画面 80%–95%，用微小人物作比例尺放大震撼感",
		textRule: "0–6 个汉字（可 0 字纯视觉冲击），最多 1 行置顶或居中偏上，不与主体争焦点",
		gapRule: "用稀缺奇观停住手指，把解释与悬念交给视频标题",
		colorRule: "电影级自然冷暖高对比光影，克制高级，拒绝廉价高饱和滤镜",
		safeRule: "画面底部与右下角保持自然环境暗部，无关键信息",
		modelPrompt: "广角对称电影级史诗奇观画面，宏大主体占画面85%以上，画面中放入一个极小的人物剪影形成强烈尺度对比，采用克制的电影冷暖自然光影与真实空气透视，顶部或一侧保留干净的天空或暗部留白空间，右下角保持自然暗部",
		titlePosLabel: "标题：0字 或 顶部极简",
		subjectPosLabel: "主体：全幅奇观 85%",
		studioPreset: {
			template: "fullbleed",
			palette: {
				paper: "#141618",
				ink: "#f6f3eb",
				accent: "#d9b66b"
			},
			titleFont: "serif"
		},
		references: [{
			label: "The Thinking Game",
			views: "4.43亿 · 250.5x",
			note: "冷青对称大片配极简 3 词",
			url: "https://www.youtube.com/watch?v=d95J8yzvjbQ"
		}, {
			label: "黑神话：悟空实机",
			views: "B站 6591万",
			note: "0字纯东方史诗奇观构图",
			url: "https://www.bilibili.com/video/BV1x54y1e7zf"
		}]
	},
	{
		id: "evidence",
		name: "证据图表地图",
		enName: "Evidence & Whiteboard",
		share: "16.1%",
		outlier: "均 19.5x",
		bestFor: "商业财经、地缘历史、硬核科普、小红书干货",
		maxTitleChars: 8,
		shotRule: "核心视觉证据（红线拐点曲线、红蓝地缘地图、手绘白板隐喻）占画面 70%–85%",
		textRule: "4–8 个汉字聚焦核心拐点或数字，放左上角，图表与箭头占中右视觉中心",
		gapRule: "用一根刺眼红线或粗箭头把复杂逻辑压缩成 1 秒图形",
		colorRule: "90% 纯白/暖纸白板底配黑线简笔与单根正红曲线，在暗黑信息流穿透力翻倍",
		safeRule: "图表终点控制在画面中右偏上，右下角留白",
		modelPrompt: "极简暖白纸面与手绘编辑插画风格，90%干净浅色留白背景，画面中右侧绘制极清晰的黑色简笔视觉隐喻与一条醒目的绯红色折线或粗箭头指向核心拐点，左上角留出充足空白，全图不超过三种主色，简洁锐利",
		titlePosLabel: "标题：左上角 4–8 字",
		subjectPosLabel: "主体：中右红线/地图 75%",
		studioPreset: {
			template: "notes",
			palette: {
				paper: "#f6f3eb",
				ink: "#1b1d1f",
				accent: "#c1121f"
			},
			titleFont: "sans"
		},
		references: [{
			label: "Bloomberg 日元危机",
			views: "140万 · 53.5x",
			note: "90% 浅底配血红坠落隐喻",
			url: "https://www.youtube.com/watch?v=R_LlRX299fQ"
		}, {
			label: "Casual Finance 白板",
			views: "160万 · 9.9x",
			note: "纯白手绘白板在财经区辨识度极高",
			url: "https://www.youtube.com/watch?v=xtqbRt94TTw"
		}]
	},
	{
		id: "split50",
		name: "50-50 对比分屏",
		enName: "50-50 Split Contrast",
		share: "8.3%",
		outlier: "均 20.8x",
		bestFor: "科技评测、古今对比、工具红黑榜、反差叙事",
		maxTitleChars: 8,
		shotRule: "画面严格按 50-50 左右一分为二，两侧主体各占 45%，形成年代/材质/强弱极端反差",
		textRule: "4–8 个汉字或 2 组短标签放顶部居中或中腰线，绝不贴右下角",
		gapRule: "用肉眼可见的左右极端反差一秒可视化结论",
		colorRule: "强制左暖橙金黄 vs 右冷蓝暗黑撞色，确保 200px 缩略图分界线依然清晰",
		safeRule: "右侧标签抬高至垂直居中偏上，底部留出 22% 安全区",
		modelPrompt: "清晰的50比50左右垂直分屏对比构图，左侧采用温暖橙黄色调呈现旧状态或对比甲方，右侧采用冷蓝暗色调呈现新状态或对比乙方，两侧主体大小相当形成强烈的视觉反差，中间分界利落清晰，顶部留出简洁空间，底部保持干净",
		titlePosLabel: "标题：顶部居中 / 中腰",
		subjectPosLabel: "主体：左暖 45% vs 右冷 45%",
		studioPreset: {
			template: "split",
			palette: {
				paper: "#14161a",
				ink: "#f4f5f7",
				accent: "#ff8c42"
			},
			titleFont: "huangyou"
		},
		references: [{
			label: "人类为何比动物弱",
			views: "110万 · 101.5x",
			note: "左弱右强 50-50 卡通反差",
			url: "https://www.youtube.com/watch?v=oLWGs2WtMZY"
		}, {
			label: "何同学 80年代麦金塔",
			views: "B站 1641万",
			note: "跨年代复古物件强烈材质对比",
			url: "https://www.bilibili.com/video/BV1cy4y1k7A2"
		}]
	},
	{
		id: "typography",
		name: "极简大字报",
		enName: "Bold Typography Hook",
		share: "5.5%",
		outlier: "中位 10.3M",
		bestFor: "AI热梗、小红书干货、反常识观点、科技科普",
		maxTitleChars: 10,
		shotRule: "超大粗体文字占画面 40%–50%，搭配单一极简高反差物件或场景占 50%–60%",
		textRule: "4–10 个中文大字（1–3 行），字号大到 200px 手机小图 0.3 秒读完",
		gapRule: "强悬念、强利益或黑色幽默反差直击痛点",
		colorRule: "纯黑或深暗底压暗 80% 以上，纯白大字加 1 个正红或明黄高亮词",
		safeRule: "大字锁在左侧或正中偏上，右下角完全留暗",
		modelPrompt: "极简高对比杂志海报底图，纯黑或深暗压暗背景，画面一侧放置单个极具辨识度与质感的核心物件或发光几何隐喻，另一侧保留50%以上极度干净的纯暗色负空间用于排版超大粗体标题，光影锐利克制",
		titlePosLabel: "标题：左侧大字 45%",
		subjectPosLabel: "主体：单一高反差物件 55%",
		studioPreset: {
			template: "editorial",
			palette: {
				paper: "#0f1115",
				ink: "#ffffff",
				accent: "#ccff00"
			},
			titleFont: "sans"
		},
		references: [{
			label: "BBC AI2027 警示",
			views: "1170万 · 93.9x",
			note: "左侧 55% 超大提问白字配红条",
			url: "https://www.youtube.com/watch?v=1UufaK3pQMg"
		}, {
			label: "Veritasium 超光速",
			views: "1790万",
			note: "纯黑底双发光箭头配 2 词极简钩子",
			url: "https://www.youtube.com/watch?v=NIk_0AW5hFU"
		}]
	}
];
/**
* 基于 21 篇头部微信公众号实战封面样本沉淀的 3 大公众号专属实证流派（完全去名化，只保留通用版式规律）。
*/
var wechatArchetypes = [
	{
		id: "wx-editorial",
		name: "左文右图杂志实拍",
		enName: "WeChat Editorial Split",
		share: "新号主力",
		outlier: "3篇10万+实证",
		bestFor: "公众号新号/中小号、深度干货、AI与职场观察（防 AI 限流）",
		maxTitleChars: 19,
		shotRule: "右侧 42%（刚好 1:1 正方形）放真实摄影照片或产品实拍，左侧 58% 向左延展纯白/浅灰干净留白排版区",
		textRule: "12–19 个字分 2–3 行左对齐粗体无衬线，各行同字号，用 1 个和右侧画面呼应的重点色高亮关键词；顶部放极小账号名",
		gapRule: "大号可不写字，新号/中小号必须靠清晰标题+重点色在推荐流抢点击率，同时右侧 1:1 裁切零裁字",
		colorRule: "高明度自然光实拍风，严格 1 个深基础色（如深藏青）+ 1 个画面取色重点色（如暖棕/砖橙/钴蓝）",
		safeRule: "头条发 900×383 图文并茂，次条/合集裁右侧 1:1 完整保留实拍主体、文字零侵入",
		modelPrompt: "高级编辑杂志摄影与电影级视觉隐喻构图，画面右侧45%为100%紧扣主题核心意象的极具质感与戏剧光影的真实主体特写（绝不画无关的办公桌或空房间），左侧55%自然延展为与主体同色系的干净高级留白背景用于杂志级大字排版，构图克制、光影通透、高级编辑美学",
		titlePosLabel: "标题：左侧 58% 左对齐",
		subjectPosLabel: "主体：右侧 42%（1:1 区）",
		studioPreset: {
			template: "split",
			palette: {
				paper: "#f8f7f4",
				ink: "#182b49",
				accent: "#a45a2a"
			},
			titleFont: "sans"
		},
		references: [{
			label: "杂志实拍左文右图范例",
			views: "多篇 10万+ 验证",
			note: "左侧纯白留白排3行深蓝暖棕标题，右侧1:1自然光实拍主体",
			url: ""
		}]
	},
	{
		id: "wx-interact",
		name: "破次元互动杂志风",
		enName: "WeChat IP Interaction",
		share: "个人IP主力",
		outlier: "高辨识审美",
		bestFor: "强个人IP号、AI工具实测、设计审美与评测头条",
		maxTitleChars: 12,
		shotRule: "高明度柔光工作室底，真人或专属 IP 形象居中偏右出镜，并与画面里的概念实物/插画道具产生真实物理互动",
		textRule: "只写 1 个极简产品/模型名或核心词（如 Douyin CLI / 角色设定模板），绝不写长句情绪口号；文字放人物后方做杂志遮挡景深",
		gapRule: "把抽象卖点做成一眼看懂的实物隐喻（拍立得墙、对比滑块、终端玻璃屏），靠高级审美拉高信任感",
		colorRule: "浅薄荷绿、奶油白或浅紫白清新柔光为主，大字用同色系垂直渐变融入背景",
		safeRule: "主体集中在正中，2.35:1 用单行大字，1:1 转发/合集重排为双行居中不切头切字",
		modelPrompt: "高辨识度现代编辑杂志大片构图，画面中右侧呈现100%紧扣主题的核心概念装置、真实场景或人物破次元动态互动，光影层次饱满富有纵深感，背景干净通透并与主体色彩形成高级对比，顶部或一侧留出精致的杂志级主标题排版空间",
		titlePosLabel: "标题：顶部居中产品短词",
		subjectPosLabel: "主体：居中偏右破次元互动",
		studioPreset: {
			template: "fullbleed",
			palette: {
				paper: "#eef6f2",
				ink: "#24473b",
				accent: "#4e8c72"
			},
			titleFont: "sans"
		},
		references: [{
			label: "柔光破次元互动范例",
			views: "高辨识个人IP",
			note: "浅薄荷柔光+人物与概念实物互动+背后渐变产品名",
			url: ""
		}]
	},
	{
		id: "wx-polaroid",
		name: "拍立得栏目框 / 3D 品牌风",
		enName: "WeChat Polaroid & 3D Brand",
		share: "日更效率主力",
		outlier: "系列化强识别",
		bestFor: "日更干货号、职场效率、工具合集、矩阵次条批量出图",
		maxTitleChars: 6,
		shotRule: "高饱和纯色拍立得相框配中央 3D 图标/Q版吉祥物，或青蓝科技渐变横幅配左上角品牌双拼角标",
		textRule: "仅放 2–4 字极简栏目词（干货 / 实测 / AI / CLI）或单个英文工具名，白色粗斜体压底，绝不堆长句",
		gapRule: "靠高度统一的系列化边框和 3D 符号建立账号肌肉记忆，老读者刷订阅号一眼认出",
		colorRule: "高饱和橙/钴蓝/正红相框或冷调青蓝科技渐变，干净明亮、商业效率感强",
		safeRule: "1:1 拍立得构图天然 100% 适配转发和次条，零裁切风险",
		modelPrompt: "现代品牌视觉海报与高端3D概念艺术构图，画面中央呈现100%紧扣主题核心隐喻的单个高质感3D雕塑、科技装置或概念符号主体（材质细腻、光影锐利），周围环绕高级纯色或柔和渐变光影空间与精致视觉边框，聚焦度极强",
		titlePosLabel: "标题：2–4 字栏目词 / 工具名",
		subjectPosLabel: "主体：居中 3D 图标/吉祥物",
		studioPreset: {
			template: "series",
			palette: {
				paper: "#f6f8fc",
				ink: "#0f2942",
				accent: "#2563eb"
			},
			titleFont: "huangyou"
		},
		references: [{
			label: "拍立得与 3D 品牌横幅范例",
			views: "日更效率号主力",
			note: "青蓝科技渐变+3D吉祥物+单产品词 / 1:1纯色拍立得2字栏目框",
			url: ""
		}]
	}
];
var allArchetypes = [...viralArchetypes, ...wechatArchetypes];
function archetypeById(id) {
	return allArchetypes.find((a) => a.id === id) ?? viralArchetypes[0];
}
var guidedExamples = [
	{
		id: "bili-history",
		badge: "B站 · 历史人文",
		ratios: [
			"16:9",
			"4:3",
			"3:4"
		],
		title: "岳阳楼记：跌落谷底的千古绝唱",
		desc: "选「电影奇观大片」，一次排版后可用代码直接导出 B站 16:9 / 4:3 / 3:4 全套尺寸。",
		scene: "bili",
		archetype: "spectacle",
		libraryNo: "370",
		subject: "风雨欲来的宋代孤楼矗立在翻涌洞庭湖畔，画面中仅有一个极小的青衫书生背影，衬托苍茫天地与沉郁心境",
		coverTitle: "跌落谷底",
		coverSubtitle: "",
		coverTag: "历史人文"
	},
	{
		id: "ai-closeup",
		badge: "小红书 / B站 · AI 深度",
		ratios: ["3:4", "16:9"],
		title: "普通人用 AI 的 24 个月窗口期",
		desc: "极简静物留白或贴脸特写，用高对比数字钩子 0.5 秒抓住手机小图注意力。",
		scene: "xhs",
		archetype: "typography",
		libraryNo: "092",
		subject: "极简高级杂志编辑静物摄影风，透明玻璃沙漏流淌金沙与微发光笔记本边角，上方保留干净浅米白纸感留白",
		coverTitle: "只剩 24 个月",
		coverSubtitle: "",
		coverTag: "AI 观察"
	},
	{
		id: "xhs-finance",
		badge: "抖音 / 视频号 · 商业认知",
		ratios: ["3:4", "4:3"],
		title: "为什么你的努力正在贬值？",
		desc: "深海蓝黑压暗背景配碎裂金色时钟隐喻，中上部高对比大字，底部自然避让平台文案区。",
		scene: "douyin34",
		archetype: "typography",
		libraryNo: "113",
		subject: "深海蓝与纯黑压暗背景，画面中下方是一个正在碎裂并化作金色光粒的复古黄铜齿轮时钟，中上部留干净暗部",
		coverTitle: "努力正在贬值",
		coverSubtitle: "只靠堆时长没护城河；把经验做成可复用资产；用工具放大单人杠杆",
		coverTag: "商业思维"
	}
];
var viralCases = [
	{
		id: "d95J8yzvjbQ",
		platform: "YouTube",
		category: "AI 纪录片",
		archetype: "spectacle",
		title: "The Thinking Game | Full documentary",
		channel: "Google DeepMind",
		viewsLabel: "4.43亿播放",
		outlierLabel: "250.5x",
		videoUrl: "https://www.youtube.com/watch?v=d95J8yzvjbQ",
		coverSrc: "/viral-cases/yt-d95J8yzvjbQ.webp",
		textTag: "极简 3 词",
		whyItClicks: "冷青对称电影大片质感，把严肃 AI 纪录片拍出科幻悬疑电影海报的宏大吸引力。",
		diagramHeadline: "Thinking Game"
	},
	{
		id: "0e3GPea1Tyg",
		platform: "YouTube",
		category: "娱乐挑战",
		archetype: "spectacle",
		title: "$456,000 Squid Game In Real Life!",
		channel: "MrBeast",
		viewsLabel: "近 10 亿播放",
		outlierLabel: "全球顶流",
		videoUrl: "https://www.youtube.com/watch?v=0e3GPea1Tyg",
		coverSrc: "/viral-cases/yt-0e3GPea1Tyg.webp",
		textTag: "0 字纯视觉",
		whyItClicks: "0 字纯画面！高饱和巨型实景舞台 + 标志性红绿撞色人物，0.3 秒不看标题就知道要干嘛。",
		diagramHeadline: "0字实景奇观"
	},
	{
		id: "MiUHjLxm3V0",
		platform: "YouTube",
		category: "硬核科技",
		archetype: "spectacle",
		title: "The Closest Thing We Have to Alien Technology",
		channel: "Veritasium",
		viewsLabel: "6885万播放",
		outlierLabel: "8.0x",
		videoUrl: "https://www.youtube.com/watch?v=MiUHjLxm3V0",
		coverSrc: "/viral-cases/yt-MiUHjLxm3V0.webp",
		textTag: "0 字奇观",
		whyItClicks: "精密光刻机巨构 + 微小人物比例尺，零文字直接制造“外星科技”既视感。",
		diagramHeadline: "Alien Tech"
	},
	{
		id: "xoxhDk-hwuo",
		platform: "YouTube",
		category: "极客工程",
		archetype: "closeup",
		title: "Glitter Bomb 1.0 vs Porch Pirates",
		channel: "Mark Rober",
		viewsLabel: "9000万+播放",
		outlierLabel: "工程爆款",
		videoUrl: "https://www.youtube.com/watch?v=xoxhDk-hwuo",
		coverSrc: "/viral-cases/yt-xoxhDk-hwuo.webp",
		textTag: "动作定格",
		whyItClicks: "偷包裹瞬间亮粉爆炸的动态定格 + 夸张人物反应，把整期视频最高潮浓缩进 1 帧。",
		diagramHeadline: "Glitter Bomb"
	},
	{
		id: "ujkD4SxPKOI",
		platform: "YouTube",
		category: "动画科普",
		archetype: "spectacle",
		title: "AI Just Crossed the Terrifying Line - Now What?",
		channel: "Kurzgesagt",
		viewsLabel: "2462万播放",
		outlierLabel: "2.5x",
		videoUrl: "https://www.youtube.com/watch?v=ujkD4SxPKOI",
		coverSrc: "/viral-cases/yt-ujkD4SxPKOI.webp",
		textTag: "扁平高饱和",
		whyItClicks: "标志性矢量扁平撞色奇观，画面中心单一视觉符号，缩到 200px 辨识度极高。",
		diagramHeadline: "AI Crossed Line"
	},
	{
		id: "_g4l7YkDQwA",
		platform: "YouTube",
		category: "深度访谈",
		archetype: "closeup",
		title: "ChatGPT Whistleblower: They Offered Me $2m To Keep Quiet",
		channel: "The Diary Of A CEO",
		viewsLabel: "2392万播放",
		outlierLabel: "10.9x",
		videoUrl: "https://www.youtube.com/watch?v=_g4l7YkDQwA",
		coverSrc: "/viral-cases/yt-_g4l7YkDQwA.webp",
		textTag: "正红高亮块",
		whyItClicks: "暗调贴脸凝重特写 + 正红块高亮核心悬念词，是访谈与播客赛道的绝对统治模板。",
		diagramHeadline: "$2M SILENCE"
	},
	{
		id: "XkOlaRV-tuU",
		platform: "YouTube",
		category: "历史战争",
		archetype: "spectacle",
		title: "The greatest battle of all time - June 6, 1944",
		channel: "Best Documentary",
		viewsLabel: "2250万播放",
		outlierLabel: "34.6x",
		videoUrl: "https://www.youtube.com/watch?v=XkOlaRV-tuU",
		coverSrc: "/viral-cases/yt-XkOlaRV-tuU.webp",
		textTag: "史诗实景",
		whyItClicks: "满屏压迫感的历史大战实景广角，无需大字解释，画面本身就是史诗级钩子。",
		diagramHeadline: "June 6, 1944"
	},
	{
		id: "0PrUr3bQdwM",
		platform: "YouTube",
		category: "数码评测",
		archetype: "typography",
		title: "OnePlus 6 Review: Right On the Money!",
		channel: "Marques Brownlee",
		viewsLabel: "2200万+播放",
		outlierLabel: "评测标杆",
		videoUrl: "https://www.youtube.com/watch?v=0PrUr3bQdwM",
		coverSrc: "/viral-cases/yt-0PrUr3bQdwM.webp",
		textTag: "极简产品+评语",
		whyItClicks: "极干净的纯色影棚产品微距 + 简短直给评级，树立顶级数码频道的专业信任感。",
		diagramHeadline: "OnePlus 6"
	},
	{
		id: "qJZ1Ez28C-A",
		platform: "YouTube",
		category: "硬核物理",
		archetype: "evidence",
		title: "The Strangest Implication of Quantum Mechanics",
		channel: "Veritasium",
		viewsLabel: "2097万播放",
		outlierLabel: "2.4x",
		videoUrl: "https://www.youtube.com/watch?v=qJZ1Ez28C-A",
		coverSrc: "/viral-cases/yt-qJZ1Ez28C-A.webp",
		textTag: "视觉隐喻",
		whyItClicks: "把极其抽象的量子力学压缩成一个一眼看懂的高对比空间奇观，勾起好奇心。",
		diagramHeadline: "Quantum"
	},
	{
		id: "BTJGr78-zyw",
		platform: "YouTube",
		category: "地缘时政",
		archetype: "closeup",
		title: "Professor Jiang: Is World War 3 About To Begin?",
		channel: "The Diary Of A CEO",
		viewsLabel: "1831万播放",
		outlierLabel: "8.3x",
		videoUrl: "https://www.youtube.com/watch?v=BTJGr78-zyw",
		coverSrc: "/viral-cases/yt-BTJGr78-zyw.webp",
		textTag: "人物+危机词",
		whyItClicks: "权威学者近景凝视 + 极简危机关键词，直击地缘焦虑，点击率极高。",
		diagramHeadline: "WW3?"
	},
	{
		id: "NIk_0AW5hFU",
		platform: "YouTube",
		category: "科学奇观",
		archetype: "typography",
		title: "There Is Something Faster Than Light",
		channel: "Veritasium",
		viewsLabel: "1791万播放",
		outlierLabel: "2.1x",
		videoUrl: "https://www.youtube.com/watch?v=NIk_0AW5hFU",
		coverSrc: "/viral-cases/yt-NIk_0AW5hFU.webp",
		textTag: "纯黑+极简图解",
		whyItClicks: "纯黑压暗底 + 极简发光方向箭头与反常识短词，200px 缩略图 0.2 秒就能读完。",
		diagramHeadline: "Faster Light"
	},
	{
		id: "Bu0xNDLNORU",
		platform: "YouTube",
		category: "商业财经",
		archetype: "closeup",
		title: "Ray Dalio: I Predicted 2008, Here's The Move I'd Make Right Now",
		channel: "The Diary Of A CEO",
		viewsLabel: "831万播放",
		outlierLabel: "3.8x",
		videoUrl: "https://www.youtube.com/watch?v=Bu0xNDLNORU",
		coverSrc: "/viral-cases/yt-Bu0xNDLNORU.webp",
		textTag: "大佬背书",
		whyItClicks: "金融传奇人物贴脸特写 + 极短预言钩子，完美结合人物权威与利益焦虑。",
		diagramHeadline: "2008 Move"
	},
	{
		id: "JW5s9Md4U2U",
		platform: "YouTube",
		category: "商业人物",
		archetype: "closeup",
		title: "The Rise and Reckoning of Jensen Huang",
		channel: "Bloomberg Originals",
		viewsLabel: "662万播放",
		outlierLabel: "258.0x",
		videoUrl: "https://www.youtube.com/watch?v=JW5s9Md4U2U",
		coverSrc: "/viral-cases/yt-JW5s9Md4U2U.webp",
		textTag: "杂志人像",
		whyItClicks: "彭博社标志性高质感商业人物肖像 + 强烈冷暖科技光效，单条跑出日常 258 倍播放。",
		diagramHeadline: "Jensen Huang"
	},
	{
		id: "9eWJISlh0fw",
		platform: "YouTube",
		category: "深度调查",
		archetype: "evidence",
		title: "I Investigated $100 Billion in Healthcare Fraud",
		channel: "Coffeezilla",
		viewsLabel: "547万播放",
		outlierLabel: "4.7x",
		videoUrl: "https://www.youtube.com/watch?v=9eWJISlh0fw",
		coverSrc: "/viral-cases/yt-9eWJISlh0fw.webp",
		textTag: "巨额数字+调查",
		whyItClicks: "暗调霓虹侦探光影 + 震撼金额数字，瞬间建立“硬核打假调查纪录片”预期。",
		diagramHeadline: "$100B Fraud"
	},
	{
		id: "BV1MN4y177PB",
		platform: "B站",
		category: "纪实人物",
		archetype: "closeup",
		title: "回村三天，二舅治好了我的精神内耗",
		channel: "衣戈猜想",
		viewsLabel: "5913万播放",
		outlierLabel: "B站现象级",
		videoUrl: "https://www.bilibili.com/video/BV1MN4y177PB",
		coverSrc: "/viral-cases/bili-BV1MN4y177PB.webp",
		textTag: "右破框+左黄字",
		whyItClicks: "低饱和灰调老屋背景 + 右侧白边破框真诚微笑人物 + 左侧明黄黑边故事标题，情绪代入极强。",
		diagramHeadline: "治好精神内耗"
	},
	{
		id: "BV1CC4y1a7ee",
		platform: "B站",
		category: "影视名著",
		archetype: "spectacle",
		title: "【木鱼微剧场】《红楼梦》（全集）",
		channel: "木鱼水心",
		viewsLabel: "2488万播放",
		outlierLabel: "名著标杆",
		videoUrl: "https://www.bilibili.com/video/BV1CC4y1a7ee",
		coverSrc: "/viral-cases/bili-BV1CC4y1a7ee.webp",
		textTag: "左黑书脊竖排",
		whyItClicks: "最左侧纯黑竖排书脊带建立强烈系列收藏感，右侧 82% 经典柔光剧照不遮脸。",
		diagramHeadline: "《红楼梦》"
	},
	{
		id: "BV1BK411L7DJ",
		platform: "B站",
		category: "社科知识",
		archetype: "closeup",
		title: "【罗翔】我们为什么要读书？",
		channel: "罗翔说刑法",
		viewsLabel: "2366万播放",
		outlierLabel: "知识顶流",
		videoUrl: "https://www.bilibili.com/video/BV1BK411L7DJ",
		coverSrc: "/viral-cases/bili-BV1BK411L7DJ.webp",
		textTag: "居中2字超大标",
		whyItClicks: "高信任度人物居中出镜，左右对称只放「读」「书」两个红边超大字，零多余干扰。",
		diagramHeadline: "读书"
	},
	{
		id: "BV1cy4y1k7A2",
		platform: "B站",
		category: "数码科技",
		archetype: "typography",
		title: "【何同学】80年代的电脑能做什么？苹果麦金塔深度体验",
		channel: "老师好我叫何同学",
		viewsLabel: "1641万播放",
		outlierLabel: "数码标杆",
		videoUrl: "https://www.bilibili.com/video/BV1cy4y1k7A2",
		coverSrc: "/viral-cases/bili-BV1cy4y1k7A2.webp",
		textTag: "居中硬件+左右字",
		whyItClicks: "纯黑影棚居中摆放 80 年代复古电脑，左右对称像素大字「能上」「B站」，极客反差拉满。",
		diagramHeadline: "能上B站"
	},
	{
		id: "BV1Cv1vzNEVA",
		platform: "B站",
		category: "硬核科普",
		archetype: "evidence",
		title: "我都被@爆了！这道水流为啥自己扭成了螺旋？",
		channel: "科普实验",
		viewsLabel: "241万播放",
		outlierLabel: "科普高CTR",
		videoUrl: "https://www.bilibili.com/video/BV1Cv1vzNEVA",
		coverSrc: "/viral-cases/bili-BV1Cv1vzNEVA.webp",
		textTag: "发光圆框微距",
		whyItClicks: "右侧发光圆形放大镜直击水流螺旋奇观，左侧白黄撞色直问 + 疑惑表情，好奇心拉满。",
		diagramHeadline: "为啥螺旋下流"
	},
	{
		id: "BV1181vzBEPD",
		platform: "B站",
		category: "时政商业",
		archetype: "split50",
		title: "一条视频看11月：黄仁勋失业又上岗，欧洲掀桌难独立",
		channel: "地球村月刊",
		viewsLabel: "159万播放",
		outlierLabel: "月刊范式",
		videoUrl: "https://www.bilibili.com/video/BV1181vzBEPD",
		coverSrc: "/viral-cases/bili-BV1181vzBEPD.webp",
		textTag: "红黑斜线+档案",
		whyItClicks: "红黑压迫底配几何红线与黑白新闻档案照片，专业深度国际观察质感扑面而来。",
		diagramHeadline: "地球村月刊"
	},
	{
		id: "wx-health-mystery",
		platform: "公众号",
		category: "生活干货",
		archetype: "wx-interact",
		scene: "wechat",
		title: "最被低估的抗炎高手，一斤不到 2 块钱，冬天给家人吃正好",
		channel: "健康生活 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "问号遮挡悬念",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-health-mystery.webp",
		textTag: "实拍+大问号贴纸",
		whyItClicks: "真实菜摊绿叶菜实拍中，把主角食材抠成高饱和蓝紫剪影并打上巨大「?」，信息差拉满必点。",
		diagramHeadline: "抗炎高手?"
	},
	{
		id: "wx-health-liver",
		platform: "公众号",
		category: "医疗科普",
		archetype: "split50",
		scene: "wechat",
		title: "与脂肪肝风险暴涨相关！很多人每天都在超量吃",
		channel: "医疗科普 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "实物强对比",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-health-liver.webp",
		textTag: "A→B对比+2字巨标",
		whyItClicks: "浅灰纯底并列正常与病变实物，中间粗红箭头配超大红橙黑边 2 字警示词，视觉冲击极强。",
		diagramHeadline: "健康→肥肝"
	},
	{
		id: "wx-tech-hardware",
		platform: "公众号",
		category: "数码测评",
		archetype: "wx-polaroid",
		scene: "wechat",
		title: "真正把头戴设备玩明白的新一代空间硬件深度体验",
		channel: "科技数码 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "硬件压字纵深",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-tech-hardware.webp",
		textTag: "精修产品+空心英文字",
		whyItClicks: "深黑霓虹流光底 + 居中产品特写压住背后大号空心英文词，零中文废话，数码质感直接拉满。",
		diagramHeadline: "硬件精修"
	},
	{
		id: "wx-tech-commute",
		platform: "公众号",
		category: "科技商业",
		archetype: "wx-editorial",
		scene: "wechat",
		title: "40 年了，终于不必再迁就传统输入法",
		channel: "商业观察 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "0字纪实实拍",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-tech-commute.webp",
		textTag: "0字·地铁实拍",
		whyItClicks: "真实地铁通勤举手机语音输入纪实照片，无 AI 塑料感不降权，日常场景代入感极强。",
		diagramHeadline: "通勤实拍"
	},
	{
		id: "wx-finance-gold",
		platform: "公众号",
		category: "宏观财经",
		archetype: "spectacle",
		scene: "wechat",
		title: "国际金价突破历史关口，背后藏着什么信号？",
		channel: "财经资讯 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "高饱和财富符号",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-finance-gold.webp",
		textTag: "0字·实物特写",
		whyItClicks: "白手套斜俯拍成排高反光金砖，不写一个字，靠黄金金属光泽本身在信息流里瞬间抢眼。",
		diagramHeadline: "金砖特写"
	},
	{
		id: "wx-startup-scifi",
		platform: "公众号",
		category: "深度特稿",
		archetype: "spectacle",
		scene: "wechat",
		title: "硬件赛道逆行四年：一场关于下一代计算平台的豪赌",
		channel: "创业深度 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "电影级概念大片",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-startup-scifi.webp",
		textTag: "0字·广角沉浸",
		whyItClicks: "暗室人物背影仰望金色星云巨幕，强明暗反差与宏大叙事感，完美匹配深度商业特稿调性。",
		diagramHeadline: "星云巨幕"
	},
	{
		id: "wx-tech-ai",
		platform: "公众号",
		category: "AI 科普人文",
		archetype: "wx-interact",
		scene: "wechat",
		title: "用 AI 生成亲人数字投影：当算法走进老年人的客厅",
		channel: "科普人文 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "暖调叙事插画",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-tech-ai.webp",
		textTag: "0字·情感插画",
		whyItClicks: "暖金居家光影里实人与粒子光影呼应，画面主体零正文大字，靠温情反差钩住读者情绪。",
		diagramHeadline: "光影叙事"
	},
	{
		id: "wx-culture-couple",
		platform: "公众号",
		category: "文化情感",
		archetype: "closeup",
		scene: "wechat",
		title: "当代亲密关系的边界感：为什么越来越多人选择松弛相处",
		channel: "文化阅读 · 10w+ 样本",
		viewsLabel: "10万+阅读",
		outlierLabel: "剧照情绪切面",
		videoUrl: "",
		coverSrc: "/viral-cases/wx-culture-couple.webp",
		textTag: "0字·影视剧照感",
		whyItClicks: "冷灰夜色俯拍同床背向而卧的剧照氛围，一眼读懂婚姻疏离与边界感，情感类 10w+ 经典手法。",
		diagramHeadline: "情绪剧照"
	},
	{
		id: "xhs-film-62k",
		platform: "小红书",
		category: "影视氛围",
		archetype: "closeup",
		scene: "xhs",
		title: "复古 CCD 暗夜双人氛围感合影",
		channel: "小红书 · 万赞样本",
		viewsLabel: "6.2万赞",
		outlierLabel: "CCD 电影字幕流",
		videoUrl: "",
		coverSrc: "/viral-cases/xhs-film-62k.webp",
		textTag: "底部1行小字幕",
		whyItClicks: "暗夜暖红复古胶片质感双人近景，零花哨贴纸，仅底部居中一行台词式小白字，高级感拉满。",
		diagramHeadline: "复古氛围"
	},
	{
		id: "xhs-travel-12k",
		platform: "小红书",
		category: "旅行探秘",
		archetype: "typography",
		scene: "xhs",
		title: "探秘庐山西海：水下实拍发现明代古墓",
		channel: "小红书 · 万赞样本",
		viewsLabel: "1.2万赞",
		outlierLabel: "奇观+左上粗体钩",
		videoUrl: "",
		coverSrc: "/viral-cases/xhs-travel-12k.webp",
		textTag: "左上3行白字黑边",
		whyItClicks: "罕见深青水下实拍占满画面，左上角三行白字黑描边粗体大字直接抛悬念，双列小图一眼停住。",
		diagramHeadline: "水下古墓"
	},
	{
		id: "xhs-fashion-12k",
		platform: "小红书",
		category: "穿搭摄影",
		archetype: "spectacle",
		scene: "xhs",
		title: "古建廊柱户外红蓝撞色国风穿搭全身照",
		channel: "小红书 · 万赞样本",
		viewsLabel: "1.2万赞",
		outlierLabel: "暖金撞色全身构图",
		videoUrl: "",
		coverSrc: "/viral-cases/xhs-fashion-12k.webp",
		textTag: "顶部居中轻标题",
		whyItClicks: "暖米金建筑纵深廊柱衬托红蓝高饱和服饰，顶部居中极简描边题字不遮主体，出片率极高。",
		diagramHeadline: "古建撞色"
	},
	{
		id: "xhs-beauty-12k",
		platform: "小红书",
		category: "美妆人像",
		archetype: "closeup",
		scene: "xhs",
		title: "阳光逆光水光蜜桃妆容近景特写",
		channel: "小红书 · 万赞样本",
		viewsLabel: "1.2万赞",
		outlierLabel: "0字逆光特写",
		videoUrl: "",
		coverSrc: "/viral-cases/xhs-beauty-12k.webp",
		textTag: "0字·纯人像质感",
		whyItClicks: "零文字、零贴纸、零拼图，纯粹靠阳光逆光通透肤质与高饱和蜜桃妆容近景在瀑布流里出挑。",
		diagramHeadline: "逆光特写"
	}
];
var palettes = [
	{
		id: "folio",
		name: "纸墨",
		colors: {
			paper: "#f6f3eb",
			ink: "#26312d",
			accent: "#b8995b"
		}
	},
	{
		id: "cinnabar",
		name: "朱砂",
		colors: {
			paper: "#f4efe6",
			ink: "#1f1d1a",
			accent: "#b23a2b"
		}
	},
	{
		id: "indigo",
		name: "靛青",
		colors: {
			paper: "#eef1f2",
			ink: "#1d2a35",
			accent: "#2f5d8a"
		}
	},
	{
		id: "moss",
		name: "苔绿",
		colors: {
			paper: "#f1f0e6",
			ink: "#283126",
			accent: "#5f7a3a"
		}
	},
	{
		id: "night",
		name: "夜读",
		colors: {
			paper: "#1d211f",
			ink: "#f1ede2",
			accent: "#d9b66b"
		}
	}
];
var defaultPreset = {
	...palettes[0].colors,
	titleFont: "serif",
	bodyFont: "sans",
	author: "",
	logo: null,
	aiLabel: false
};
var defaultContent = {
	title: "只剩 24 个月",
	subtitle: "",
	tag: "深度观察",
	issue: ""
};
var templateList = [
	{
		id: "editorial",
		name: "编辑大字",
		summary: "纸面大字，像杂志和书封。不需要底图，最快。",
		needsImage: "optional",
		titleFont: "serif"
	},
	{
		id: "split",
		name: "半幅插画",
		summary: "一半插画一半标题，文章和视频封面都适用。",
		needsImage: "yes",
		titleFont: "serif"
	},
	{
		id: "fullbleed",
		name: "全幅留白",
		summary: "底图铺满，标题压在留白处，适合氛围和文化类。",
		needsImage: "yes",
		titleFont: "xiaowei"
	},
	{
		id: "notes",
		name: "手绘知识卡",
		summary: "标题加三条要点，适合干货和科普。",
		needsImage: "optional",
		titleFont: "sans"
	},
	{
		id: "series",
		name: "系列栏目",
		summary: "固定栏目色块加期数，适合连载和系列视频。",
		needsImage: "optional",
		titleFont: "huangyou"
	}
];
/** 首次进入工坊默认选中的原型；画布的模板、配色、字体从它派生，保证第一眼看到的就是这个原型。 */
var DEFAULT_ARCHETYPE = "closeup";
function presetForArchetype(id, base) {
	const arch = archetypeById(id);
	return {
		...base,
		...arch.studioPreset.palette,
		titleFont: arch.studioPreset.titleFont
	};
}
var useStudio = create()(persist((set) => ({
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
	setContent: (patch) => set((s) => ({ content: {
		...s.content,
		...patch
	} })),
	setPreset: (patch) => set((s) => ({ preset: {
		...s.preset,
		...patch
	} })),
	replacePreset: (preset) => set({ preset: {
		...defaultPreset,
		...preset
	} }),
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
	setAllPlatformSizes: (allPlatformSizes) => set({ allPlatformSizes })
}), {
	name: "folio-studio",
	version: 5,
	migrate: (persisted, version) => {
		const st = persisted && typeof persisted === "object" ? { ...persisted } : {};
		if (version < 4) {
			const c = st.content;
			if (!c || c.title === "为什么冰会浮在水面上" || c.tag === "科学小课堂") st.content = { ...defaultContent };
			st.promptTarget = "base";
		}
		if (version < 5) {
			const p = st.preset;
			if (!p || p.paper === defaultPreset.paper && p.ink === defaultPreset.ink && p.accent === defaultPreset.accent) {
				const id = st.archetype ?? DEFAULT_ARCHETYPE;
				st.preset = presetForArchetype(id, {
					...defaultPreset,
					...p ?? {}
				});
				st.template = archetypeById(id).studioPreset.template;
			}
		}
		return st;
	}
}));
function presetToJson(p) {
	return JSON.stringify({
		app: "folio-studio",
		version: 1,
		preset: p
	}, null, 2);
}
function presetFromJson(text) {
	const data = JSON.parse(text);
	const p = data?.preset ?? data;
	if (!p || typeof p !== "object" || typeof p.ink !== "string") throw new Error("不是有效的 FOLIO 预设文件");
	return {
		...defaultPreset,
		...p
	};
}
export { presetFromJson as a, useStudio as c, palettes as i, viralArchetypes as l, defaultContent as n, presetToJson as o, guidedExamples as r, templateList as s, archetypeById as t, viralCases as u };
