/**
 * 小白封面方案推荐引擎（纯本地规则，不调用任何模型，不花钱）。
 *
 * 输入：视频标题、领域、平台、是否露脸。
 * 输出：2–3 套封面方案，每套包含构图原型、3 条短封面字和一句推荐理由。
 *
 * 领域与构图的对应来自 docs/viral-cover-report.md 里各原型的「高频赛道」统计；
 * 娱乐、生活等样本里几乎没有的领域，标为「通用推荐」，不假装有数据。
 */
import { archetypeById, type ArchetypeId } from "./archetypes.ts";
import type { SceneId } from "./model.ts";

export type DomainId = "history" | "politics" | "finance" | "tech" | "science" | "entertainment" | "general";

export interface DomainMeta {
  id: DomainId;
  label: string;
  /** 样本里是否有足够数据支撑这个领域的推荐。 */
  hasData: boolean;
  /** 按推荐顺序排列的构图原型。 */
  archetypes: ArchetypeId[];
  /** 猜领域用的关键词。 */
  keywords: string[];
  /** 每种原型在这个领域里的推荐理由。 */
  reasons: Partial<Record<ArchetypeId, string>>;
}

export const domains: DomainMeta[] = [
  {
    id: "history",
    label: "历史人文",
    hasData: true,
    archetypes: ["spectacle", "closeup", "split50"],
    keywords: ["历史", "古代", "朝", "皇帝", "王朝", "三国", "唐", "宋", "明", "清", "秦", "汉", "诗", "词", "帝", "将军", "古人", "文物", "考古", "战争", "二战", "一战", "传", "名篇", "史", "被贬", "记》", "赋》", "诗人", "古"],
    reasons: {
      spectacle: "历史类头部封面最常用：大场景加一个很小的人物，靠尺度感制造史诗感",
      closeup: "讲一个人的故事时，用他的脸和表情最容易让人代入",
      split50: "古今对比、两个人物对比时，左右分屏一眼看出反差",
    },
  },
  {
    id: "politics",
    label: "时政国际",
    hasData: true,
    archetypes: ["closeup", "evidence", "split50"],
    keywords: ["美国", "俄罗斯", "乌克兰", "中东", "以色列", "日本", "欧洲", "总统", "选举", "外交", "制裁", "关税", "战", "国际", "地缘", "局势", "冲突", "政策", "峰会"],
    reasons: {
      closeup: "时政头部封面最常见：关键人物近景加凝重表情，压迫感强",
      evidence: "讲局势、讲变化时，一张地图或一条红线比文字更直观",
      split50: "两国、两方对峙时，左右分屏把冲突摆在眼前",
    },
  },
  {
    id: "finance",
    label: "商业财经",
    hasData: true,
    archetypes: ["evidence", "depth3d", "closeup"],
    keywords: ["钱", "经济", "股", "基金", "房价", "房子", "工资", "收入", "赚", "亏", "破产", "公司", "老板", "创业", "商业", "财经", "投资", "理财", "消费", "降薪", "裁员", "贬值", "通胀", "利率", "副业"],
    reasons: {
      evidence: "财经类头部封面的第一选择：一条暴跌或暴涨的红线，200px 也能看懂",
      depth3d: "IMAX 级 3D 景深遮字大片：发光主体居中遮挡背后巨型数字/短词，高级感直接拉满",
      closeup: "讲人物、讲老板时，人物近景加一个红色数字很抓眼",
      typography: "反常识观点直接用大字说出来，黑底白字最醒目",
    },
  },
  {
    id: "tech",
    label: "科技数码 / AI",
    hasData: true,
    archetypes: ["depth3d", "split50", "closeup"],
    keywords: ["AI", "ai", "人工智能", "GPT", "大模型", "手机", "电脑", "芯片", "苹果", "华为", "小米", "特斯拉", "机器人", "科技", "数码", "评测", "软件", "工具", "App", "app", "编程", "代码", "智能"],
    reasons: {
      depth3d: "科技/AI 爆款王牌：人物或核心硬件居中自然遮挡背后巨型立体字，3D 层次感一眼炸裂",
      split50: "评测、对比、新旧换代时，左右分屏让人一眼看出差别",
      closeup: "讲行业变化时，人物近景加凝重表情更有代入感",
      typography: "AI 热点、反常识观点，用一句大字直接说出来",
    },
  },
  {
    id: "science",
    label: "科普知识",
    hasData: true,
    archetypes: ["spectacle", "typography", "evidence"],
    keywords: ["为什么", "科学", "宇宙", "地球", "黑洞", "太空", "物理", "化学", "生物", "动物", "人体", "大脑", "医学", "健康", "知识", "原理", "真相", "科普", "揭秘"],
    reasons: {
      spectacle: "宇宙、自然、巨物这类题材，靠震撼画面就能让人停下来",
      typography: "反常识的知识点，用一句大字提问最直接",
      evidence: "讲原理、讲数据时，一张简洁的图解比文字好懂",
    },
  },
  {
    id: "entertainment",
    label: "娱乐影视",
    hasData: false,
    archetypes: ["closeup", "split50", "typography"],
    keywords: ["电影", "电视剧", "剧", "明星", "综艺", "演员", "导演", "动漫", "番", "游戏", "影视", "解说", "八卦", "歌手", "音乐"],
    reasons: {
      closeup: "通用推荐：人物表情是娱乐内容最直接的钩子",
      split50: "通用推荐：前后反差、角色对比一眼看懂",
      typography: "通用推荐：一句有梗的大字",
    },
  },
  {
    id: "general",
    label: "生活 / 其他",
    hasData: false,
    archetypes: ["closeup", "typography", "split50"],
    keywords: [],
    reasons: {
      closeup: "通用推荐：露脸加一个真实表情，最容易建立信任",
      typography: "通用推荐：把最想说的一句话做成大字",
      split50: "通用推荐：前后对比、好坏对比一眼看懂",
    },
  },
];

export function domainById(id: DomainId): DomainMeta {
  return domains.find((d) => d.id === id) ?? domains[domains.length - 1];
}

/** 按关键词命中数猜领域；一个都没命中返回 null，让用户自己选。 */
export function guessDomain(text: string): DomainId | null {
  const t = text.trim();
  if (!t) return null;
  let best: { id: DomainId; hits: number } | null = null;
  for (const d of domains) {
    let hits = 0;
    for (const k of d.keywords) if (t.includes(k)) hits += k.length >= 2 ? 2 : 1;
    if (hits > 0 && (!best || hits > best.hits)) best = { id: d.id, hits };
  }
  return best?.id ?? null;
}

const charLen = (s: string) => [...s.replace(/\s+/g, "")].length;
/** 视觉长度：英文字母和数字大约半个汉字宽。 */
const visLen = (s: string) => [...s.replace(/\s+/g, "")].reduce((n, ch) => n + (ch.charCodeAt(0) < 128 ? 0.5 : 1), 0);

/** 去掉标签、表情、成串感叹号和常见的“水词”前缀。 */
function cleanTitle(title: string): string {
  return title
    .replace(/[【[][^】\]]*[】\]]/g, " ")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/[!！]{2,}/g, "！")
    .replace(/\s+/g, " ")
    .trim();
}

const FILLER_PREFIX = /^(深度解析|深度|干货|揭秘|盘点|一口气看完|一口气了解|带你了解|带你看|聊聊|说说|讲讲|解读|细说|看完|关于)+/;
const FILLER_SUFFIX = /(建议收藏|收藏|慢慢看|一定要看|必看|系列|合集|完整版|上集|下集|对比评测|评测|测评|对比)$/;
const HOOK_WORDS = ["竟然", "真相", "终于", "只剩", "别再", "最后", "崩", "完了", "赢", "输", "窗口", "危机", "没人", "其实", "居然", "原来", "千万", "为什么", "到底", "悄悄", "贬值", "暴跌", "暴涨", "晚了", "失意", "谷底", "末日", "消失", "真的"];
/** 长句按这些虚词再切一刀，切出来的片段语义比“从头硬截”完整得多。 */
const SOFT_BREAKS = /(?:的|了|却|但是|但|就是|就|还是|正在|已经|依然|没有|因为|所以|之后|以后|后来|被|把|让|给|在)/;

/** 按标点切句（不按空格切，标题里中英混排常带空格）。 */
function clauses(title: string): string[] {
  return title
    .split(/[，,。！!？?；;：:｜|、—…~～]+/)
    .map((c) => c.replace(/\s+/g, " ").trim().replace(FILLER_PREFIX, "").replace(FILLER_SUFFIX, "").trim())
    .filter(Boolean);
}

/** 数字要带单位或前缀才算钩子（“24 个月”“3 倍”），光秃秃的“17”不要。 */
function numberPhrases(text: string): string[] {
  const out: string[] = [];
  const re = /(只剩|仅剩|还剩|不到|超过|第|仅|近|只有|最后)?\s*(\d+(?:\.\d+)?)\s*(个月|年|天|小时|分钟|秒|万|亿|倍|%|岁|次|个|条|元|块|人|代|招|步)/g;
  for (const m of text.matchAll(re)) out.push(`${m[1] ?? ""}${m[2]} ${m[3]}`.trim());
  return out;
}

/** 含数字的长句：从数字（连同“只剩”之类前缀）开始往后取，常常正好是钩子，如“24 个月窗口期”。 */
function numberTail(clause: string, max: number): string | null {
  const m = clause.match(/(只剩|仅剩|还剩|不到|超过|第|仅|近|只有|最后)?\s*\d/);
  if (!m || m.index === undefined) return null;
  const tail = clause.slice(m.index).replace(/^\s+/, "");
  return charLen(tail) <= max ? tail : null;
}

/** 当作“实体”用的关键词：2 字以上，排除“为什么”“揭秘”这类问法词。 */
const ALL_KEYWORDS = (): string[] =>
  domains
    .flatMap((d) => d.keywords)
    .filter((k) => k.length >= 2 && !/[《》]/.test(k) && !HOOK_WORDS.includes(k) && !["揭秘", "知识", "原理", "科普", "评测", "解说"].includes(k));
/** 能拿来拼“A vs B”的实体词：只用国家、品牌、公司这类名词（时政、科技、财经的关键词）。 */
const ENTITY_KEYWORDS = (): string[] =>
  domains
    .filter((d) => d.id === "politics" || d.id === "tech" || d.id === "finance")
    .flatMap((d) => d.keywords)
    .filter((k) => k.length >= 2 && !HOOK_WORDS.includes(k) && !["评测", "国际", "地缘", "局势", "冲突", "政策", "经济", "商业", "财经", "投资", "理财", "科技", "数码", "软件", "工具", "编程", "代码", "智能", "选举", "外交"].includes(k));

/**
 * 长句按虚词切成片段。片段容易是半句话，所以只留“有料”的：
 * 3 字以上、带数字或钩子词或领域关键词，且不以“你/很/最”这类悬空字结尾。
 */
function softSegments(clause: string): string[] {
  const kws = ALL_KEYWORDS();
  return clause
    .split(SOFT_BREAKS)
    .map((x) => x.trim())
    .filter((x) => charLen(x) >= 3)
    .filter((x) => !/[你我他她它们很太最更都也又才]$/.test(x))
    .filter((x) => /\d/.test(x) || HOOK_WORDS.some((w) => x.includes(w)) || kws.some((k) => x.includes(k)));
}

function score(text: string, max: number): number {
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
function versusText(clean: string): string | null {
  const m = clean.match(/^(.*?)\s*(?:vs\.?|VS|PK|pk|对比|还是|和|与|跟)\s*(.+)$/);
  if (m) {
    const pick = (side: string) =>
      side
        .replace(FILLER_SUFFIX, "")
        .split(/[\s，,。！!？?]+/)
        .find((w) => w && !/^\d+$/.test(w) && charLen(w) <= 6) ?? "";
    const a = pick(m[1]);
    const b = pick(m[2]);
    if (a && b && a !== b) return `${a} vs ${b}`;
  }
  const hits = ENTITY_KEYWORDS()
    .filter((k) => clean.includes(k))
    .sort((x, y) => clean.indexOf(x) - clean.indexOf(y));
  const uniq = hits.filter((k, i) => !hits.some((o, j) => j !== i && o.includes(k) && o !== k));
  return uniq.length >= 2 && uniq[0] !== uniq[1] ? `${uniq[0]} vs ${uniq[1]}` : null;
}

/**
 * 从标题里提炼最多 3 条短封面字（规则提炼，不调用模型）。
 * 只留语义完整的片段：作品名、带单位的数字、够短的整句、按虚词切出来的片段；
 * 宁可少给，也不硬截出半句话。想要更多，界面上提供“让豆包帮你想”的免费提示词。
 */
export function suggestCoverTexts(title: string, archetype: ArchetypeId, subject = ""): string[] {
  const max = archetypeById(archetype).maxTitleChars;
  const clean = cleanTitle(title || subject);
  if (!clean) return [];

  // 公众号全垂类实证流派专属短字提取逻辑
  if (archetype === "wx-cinema") {
    // 电影级 0 字隐喻大片：默认推荐留空（0字纯大片），外加 2 个极简意象短词备选
    const out: string[] = [];
    const parts = clauses(clean.replace(/[《》]/g, ""));
    for (const c of parts) {
      if (charLen(c) >= 2 && charLen(c) <= 6 && !out.includes(c)) out.push(c);
      if (out.length === 2) break;
    }
    return out;
  }
  if (archetype === "wx-shadow") {
    // 暗黑影棚背后巨字：中文爆款短语优先（绝不再只蹦出孤零零几个英文字母），英文产品词仅作备选补充
    const out: string[] = [];
    for (const p of numberPhrases(clean)) {
      if (charLen(p) >= 2 && charLen(p) <= 10 && !out.includes(p)) out.push(p);
      if (out.length === 2) break;
    }
    const parts = clauses(clean.replace(/[《》]/g, ""));
    for (const c of parts) {
      if (charLen(c) >= 3 && charLen(c) <= 10 && !out.includes(c)) out.push(c);
      else {
        for (const seg of softSegments(c)) {
          if (charLen(seg) >= 3 && charLen(seg) <= 10 && !out.includes(seg)) out.push(seg);
          if (out.length >= 2) break;
        }
      }
      if (out.length >= 2) break;
    }
    const prod = clean.match(/[A-Za-z][A-Za-z0-9._-]*(?:\s+[A-Za-z0-9._-]+){0,2}/);
    if (prod && prod[0].trim().length >= 3 && !out.includes(prod[0].trim())) out.push(prod[0].trim());
    if (out.length === 0) out.push([...clean].slice(0, 8).join(""));
    return out.slice(0, 3);
  }
  if (archetype === "wx-compare") {
    const out: string[] = [];
    const vs = versusText(clean);
    if (vs) out.push(vs);
    const parts = clauses(clean.replace(/[《》]/g, ""));
    for (const c of parts) {
      if (charLen(c) >= 2 && charLen(c) <= 8 && !out.includes(c)) out.push(c);
      if (out.length === 3) break;
    }
    if (out.length === 0) out.push([...clean].slice(0, 8).join(""));
    return out.slice(0, 3);
  }
  if (archetype === "wx-mystery") {
    const out: string[] = [];
    const parts = clauses(clean.replace(/[《》]/g, ""));
    for (const c of parts) {
      if (charLen(c) >= 2 && charLen(c) <= 7 && !out.includes(c)) out.push(c.endsWith("？") ? c : `${c}？`);
      if (out.length === 2) break;
    }
    if (!out.includes("竟然是它？")) out.push("竟然是它？");
    return out.slice(0, 3);
  }
  if (archetype === "wx-collage") {
    const out: string[] = [];
    for (const m of clean.matchAll(/《([^》]{1,10})》/g)) out.push(`《${m[1]}》`);
    const parts = clauses(clean.replace(/[《》]/g, ""));
    for (const c of parts) {
      if (charLen(c) >= 3 && charLen(c) <= 10 && !out.includes(c)) out.push(c);
      if (out.length === 3) break;
    }
    if (out.length === 0) out.push([...clean].slice(0, 10).join(""));
    return out.slice(0, 3);
  }
  if (archetype === "wx-editorial") {
    const trimmed = clean.replace(/[！!？?]+$/, "");
    const out: string[] = [];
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
    const out: string[] = [];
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
    const out: string[] = [];
    const prod = clean.match(/[A-Za-z][A-Za-z0-9.-]{1,10}/);
    if (prod) out.push(prod[0].toUpperCase());
    if (/实测|评测|体验/.test(clean)) out.push("实测");
    if (/教程|指南|经验|方法|技巧/.test(clean)) out.push("干货");
    for (const fallback of ["AI", "干货", "实测"]) {
      if (!out.includes(fallback)) out.push(fallback);
      if (out.length === 3) break;
    }
    return out.slice(0, 3);
  }

  const pool = new Map<string, number>();
  const add = (t: string | null | undefined, bonus = 0) => {
    const v = (t ?? "").trim();
    if (!v) return;
    const sc = score(v, max) + bonus;
    if (sc <= -50) return;
    if (!pool.has(v) || pool.get(v)! < sc) pool.set(v, sc);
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
  const out: string[] = [];
  for (const t of ranked) {
    const norm = (x: string) => x.replace(/[\s《》？?]/g, "");
    const bare = norm(t);
    if (out.some((o) => norm(o).includes(bare) || bare.includes(norm(o)))) continue;
    out.push(t);
    if (out.length === 3) break;
  }
  return out;
}

/** 免费路线：让用户把这段话发给豆包 / DeepSeek / Kimi，帮他想 10 条封面字。 */
export function buildCoverTextAsk(title: string, archetype: ArchetypeId, platformName: string, domainLabel: string): string {
  const arch = archetypeById(archetype);
  return [
    `我要做一个${platformName}视频封面，领域是${domainLabel}。`,
    `视频标题：${title.trim() || "（还没想好）"}`,
    `封面构图是「${arch.name}」，${arch.textRule}`,
    `请帮我想 10 条封面上的大字，要求：`,
    `1. 每条不超过 ${arch.maxTitleChars} 个字，缩到手机小图也一眼看清；`,
    `2. 不要照抄标题，和标题互补、留悬念，可以用数字、反差或提问；`,
    `3. 不要夸大事实，不用“震惊”“必看”这类词；`,
    `4. 每条后面用一句话说明为什么能吸引人点开。`,
  ].join("\n");
}

export interface CoverPlan {
  archetype: ArchetypeId;
  name: string;
  reason: string;
  coverTexts: string[];
  /** 这套方案要不要用户上传自己的照片当人物参考。 */
  needsFace: boolean;
  /** 是否“通用推荐”（这个领域样本里没有数据）。 */
  generic: boolean;
}

export interface PlanInput {
  title: string;
  subject?: string;
  domain: DomainId;
  scene: SceneId;
  /** true 露脸，false 不露脸，null 没回答。 */
  onCamera: boolean | null;
}

/** 根据平台、领域和是否露脸，给出 3 套最对味的封面方案。公众号按垂类智能路由至 6+ 全场景爆款流派。 */
export function suggestPlans(input: PlanInput): CoverPlan[] {
  if (input.scene === "wechat") {
    const domainMap: Record<DomainId, ArchetypeId[]> = {
      tech: ["wx-shadow", "wx-editorial", "wx-cinema"],
      science: ["wx-compare", "wx-mystery", "wx-editorial"],
      history: ["wx-collage", "wx-cinema", "wx-editorial"],
      finance: ["wx-cinema", "wx-compare", "wx-editorial"],
      politics: ["wx-collage", "wx-cinema", "wx-compare"],
      entertainment: ["wx-mystery", "wx-cinema", "wx-editorial"],
      general: ["wx-cinema", "wx-editorial", "wx-shadow"],
    };
    let wxOrder: ArchetypeId[] = [...(domainMap[input.domain] ?? domainMap.general)];
    if (input.onCamera === true) {
      wxOrder = (["wx-interact", ...wxOrder.filter((id) => id !== "wx-interact")] as ArchetypeId[]).slice(0, 3);
    }
    const wxReasons: Record<string, string> = {
      "wx-cinema": "10万+ 爆款占比 62.5%：0 字电影级视觉隐喻大片，不与公众号标题复读，高级感与阅读信任感直接拉满。",
      "wx-editorial": "新号/干货最稳打法：左侧 55% 杂志留白排重点色大字，右侧 1:1 紧扣主题实拍主体，转发零切字。",
      "wx-shadow": "数码/AI 爆款必杀：纯黑影棚轮廓光 + 居中核心装置自然遮挡背后巨字，3D 空间高级感一眼跳出微信白底。",
      "wx-compare": "科普/避坑点击收割机：左右极端反差 + 醒目箭头 + 警示大字，0.2 秒看懂冲突逼人点开。",
      "wx-mystery": "生活/揭秘好奇心引擎：真实生活场景把谜底抠成高饱和荧光剪影 + 巨大问号 ?，天然制造信息差。",
      "wx-collage": "《经济学人》编辑拼贴质感：复古纸纹与黑白胶片局部朱砂红撞色，历史人文与读书拆书号收藏率极高。",
      "wx-interact":
        input.onCamera === true
          ? "你会露脸：高明度柔光底 + 真人破次元互动 + 背后景深大字，建立极强个人 IP 辨识度。"
          : "高明度柔光概念互动 + 背后景深产品短词，高级感与审美辨识度极强。",
      "wx-polaroid": "高饱和 1:1 拍立得栏目框 / 3D 品牌符号，只写 2–4 字栏目词，适合日更号建立肌肉记忆。",
    };
    return wxOrder.map((id) => {
      const arch = archetypeById(id);
      return {
        archetype: id,
        name: arch.name,
        reason: wxReasons[id] ?? arch.bestFor,
        coverTexts: suggestCoverTexts(input.title, id, input.subject),
        needsFace: id === "wx-interact" && input.onCamera === true,
        generic: false,
      };
    });
  }

  const d = domainById(input.domain);

  // 按不同平台的真实流量基因与画幅特征，制定差异化的流派优先级与平台专属推荐理由
  let order: ArchetypeId[];
  let platformReasons: Partial<Record<ArchetypeId, string>> = {};

  if (input.scene === "xhs") {
    // 小红书 3:4 双列瀑布流：高明度杂志留白、3D 竖版封面感、自然光情绪特写最吃香
    order =
      input.domain === "tech" || input.domain === "finance"
        ? ["typography", "depth3d", "evidence"]
        : input.domain === "history" || input.domain === "science"
          ? ["typography", "spectacle", "closeup"]
          : ["typography", "closeup", "depth3d"];
    platformReasons = {
      typography: "小红书 3:4 瀑布流王牌：上方高明度杂志留白排清晰大字，下方高质感静物，在双列信息流里极清爽抓眼。",
      depth3d: "小红书高收藏时尚杂志封面感：主体居中遮挡背后竖版巨字，高级感瞬间秒杀普通图文笔记。",
      closeup: "小红书真实人设最稳打法：3:4 自然光半身近景+真实情绪，第一眼建立强信任与亲切感。",
      evidence: "小红书干货收藏神器：3:4 竖版一图看懂核心证据/对比结论，天然拉高收藏与转发率。",
      spectacle: "小红书美学大片路线：3:4 竖构图视觉奇观，靠强烈审美氛围让人停滑点赞。",
      split50: "小红书前后对比必杀：上下或左右 50-50 反差图，0.3 秒看懂改造/评测结果。",
    };
  } else if (input.scene === "douyin34" || input.scene === "douyin43" || input.scene === "channels34" || input.scene === "channels43") {
    // 抖音 / 视频号：0.3 秒停滑冲击力 + 底部 20% 避让文案栏
    const isChannels = input.scene.startsWith("channels");
    const pfName = isChannels ? "视频号" : "抖音";
    order =
      input.domain === "finance" || input.domain === "politics"
        ? ["split50", "typography", "depth3d"]
        : input.domain === "tech"
          ? ["depth3d", "typography", "split50"]
          : ["typography", "split50", "closeup"];
    platformReasons = {
      typography: `${pfName} 3 秒停滑利器：深暗压底 + 中上部超大反差金句，底部自然留暗避开点赞与文案遮挡。`,
      split50: `${pfName}高完播反差钩子：强烈前后/好坏对比一眼制造认知冲突，逼着观众点进主页看完整版。`,
      depth3d: `${pfName}大片质感天花板：核心主体自然遮挡背后巨字，刷信息流时一眼区别于廉价口播封面。`,
      closeup: `${pfName}真人出镜最强信任感：强情绪特写锁在中上部安全区，眼神直击镜头拉高点击率。`,
      evidence: `${pfName}硬核实证路线：高对比数据/红框证据直给，适合干货测评与商业拆解。`,
      spectacle: `${pfName}史诗视觉钩子：震撼大场景构图，适合人文历史与深度故事号。`,
    };
  } else if (input.scene === "youtube") {
    // YouTube 16:9 国际长视频：大情绪特写、红框强证据、电影级奇观与 3D 海报最跑 Outlier
    order =
      input.domain === "science" || input.domain === "history"
        ? ["spectacle", "evidence", "closeup"]
        : input.domain === "tech" || input.domain === "finance"
          ? ["evidence", "depth3d", "closeup"]
          : ["closeup", "evidence", "spectacle"];
    platformReasons = {
      closeup: "YouTube 百万 Outlier 第一原型：强情绪人物近景 + 极简 2–4 词信息差钩子，全球通用高 CTR。",
      evidence: "YouTube 深度调查/财经必杀：红圈/红线视觉证据直击痛点，和标题形成黄金信息差。",
      spectacle: "YouTube 科普与历史长片王牌：电影级巨物奇观构图，零多余废话直接靠画面震住观众。",
      depth3d: "YouTube 科技/人物专访高级海报风：主体遮挡背后巨型标题，极高专业频道质感。",
      split50: "YouTube 评测与对决经典结构：左右 50-50 极限反差，一眼看懂核心冲突。",
      typography: "YouTube 极简大字冲击：纯暗底大字提问，配合单一核心符号直击好奇心。",
    };
  } else {
    // B站 16:9 / 4:3 / 3:4：知识含金量 + 叙事张力 + 右下角避让时长角标
    order = [...d.archetypes];
    platformReasons = {
      spectacle: "B站历史/科普百万播放常客：巨物大场景配小人物比例尺，右下角留暗完美避开时长角标。",
      depth3d: "B站科技/深度长片王牌：IMAX 级 3D 主体遮字层次，在 B站首页推荐流里一眼高级出圈。",
      evidence: "B站硬核科普/财经高点击打法：发光细节或红线趋势图一眼展现内容含金量。",
      closeup: "B站人物纪实与 UP 主个人频道主力：真实情绪半身近景，代入感与点开欲极强。",
      split50: "B站时政/评测对决结构：高对比双面反差，天然自带讨论度与弹幕话题感。",
      typography: "B站数码/观点类极简大字报：居中物件 + 对称巨字，0.5 秒制造强烈年代或认知反差。",
    };
  }

  if (input.onCamera === true) {
    order = ["closeup", ...order.filter((a) => a !== "closeup")];
  } else if (input.onCamera === false && order[0] === "closeup") {
    // 不露脸：贴脸特写往后放（仍可用插画或历史人物），先给不依赖真人的构图
    order = [...order.slice(1), "closeup"];
  }

  return order.slice(0, 3).map((id) => {
    const arch = archetypeById(id);
    const faceReason = id === "closeup" && input.onCamera === true ? "你会露脸：上传一张自己的照片当人物参考，用你的脸和表情做封面。" : "";
    return {
      archetype: id,
      name: arch.name,
      reason: [platformReasons[id] ?? d.reasons[id] ?? arch.bestFor, faceReason].filter(Boolean).join(" "),
      coverTexts: suggestCoverTexts(input.title, id, input.subject),
      needsFace: id === "closeup" && input.onCamera === true,
      generic: !d.hasData,
    };
  });
}
