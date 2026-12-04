import type { ArchetypeId } from "@/lib/studio/archetypes";

/**
 * 原创矢量构图示意图组件（零外部图床依赖、国内秒开、零第三方版权风险）。
 * 每种原型直观呈现：主体占位与景别、标题摆放象限、冷暖对比关系、以及右下角 22% 时长安全区。
 */
export function ArchetypeDiagram({
  archetype,
  headline,
  showSafe = true,
  className = "",
}: {
  archetype: ArchetypeId;
  headline?: string;
  showSafe?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 180"
      className={`arch-svg ${className}`}
      role="img"
      aria-label={`${archetype} 爆款构图示意图`}
    >
      <defs>
        <linearGradient id="bg-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#12161f" />
          <stop offset="100%" stopColor="#090b0f" />
        </linearGradient>
        <radialGradient id="glow-warm" cx="75%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#ff9f43" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ff9f43" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="spec-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#162235" />
          <stop offset="65%" stopColor="#263952" />
          <stop offset="100%" stopColor="#0d1117" />
        </linearGradient>
        <linearGradient id="split-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a2e14" />
          <stop offset="100%" stopColor="#231209" />
        </linearGradient>
        <linearGradient id="split-cool" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#132942" />
          <stop offset="100%" stopColor="#09111c" />
        </linearGradient>
      </defs>

      {archetype === "closeup" && (
        <>
          <rect width="320" height="180" fill="url(#bg-dark)" />
          <rect width="320" height="180" fill="url(#glow-warm)" />
          {/* 右侧人物贴脸特写剪影（占画面 45%） */}
          <ellipse cx="236" cy="78" rx="44" ry="52" fill="#2a3140" stroke="#ffb36b" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M168 180 C174 134, 298 134, 304 180 Z" fill="#1b202b" />
          <circle cx="222" cy="74" r="4" fill="#f5f5f7" fillOpacity="0.85" />
          <circle cx="250" cy="74" r="4" fill="#f5f5f7" fillOpacity="0.85" />
          {/* 左侧主标题与正红高亮块 */}
          <rect x="20" y="34" width="132" height="24" rx="4" fill="#ffffff" fillOpacity="0.92" />
          <rect x="20" y="66" width="114" height="32" rx="5" fill="#e63946" />
          <text x="28" y="88" fill="#ffffff" fontSize="15" fontWeight="800">
            {headline || "只剩 24 个月"}
          </text>
          <text x="20" y="122" fill="#9aa4b2" fontSize="9.5">
            人物占右侧 45% · 背景压暗
          </text>
        </>
      )}

      {archetype === "spectacle" && (
        <>
          <rect width="320" height="180" fill="url(#spec-sky)" />
          {/* 宏大奇观山体/巨构（占 85%） */}
          <polygon points="0,180 78,62 152,180" fill="#182230" />
          <polygon points="96,180 184,36 286,180" fill="#223247" stroke="#7fb3ff" strokeOpacity="0.32" strokeWidth="1.2" />
          <polygon points="210,180 278,76 320,148 320,180" fill="#111824" />
          {/* 发光太阳/奇观焦点 */}
          <circle cx="184" cy="54" r="18" fill="#ffd166" fillOpacity="0.82" />
          {/* 微小人物比例尺 */}
          <rect x="157" y="138" width="5" height="14" rx="2" fill="#ff3b4e" />
          <circle cx="159.5" cy="134" r="3" fill="#ff3b4e" />
          {/* 顶部克制极简大字 */}
          <rect x="92" y="14" width="136" height="24" rx="5" fill="#0b0c0e" fillOpacity="0.58" stroke="#ccff00" strokeOpacity="0.65" strokeDasharray="3 2" />
          <text x="160" y="30" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">
            {headline || "0字 或 顶部极简"}
          </text>
          <text x="14" y="166" fill="#a8b8cc" fontSize="9.5">
            宏大奇观 85% + 微小人比例尺
          </text>
        </>
      )}

      {archetype === "evidence" && (
        <>
          <rect width="320" height="180" fill="#f5f1e8" />
          {/* 极简白板网格 */}
          <path d="M0 45 H320 M0 90 H320 M0 135 H320 M80 0 V180 M160 0 V180 M240 0 V180" stroke="#1f2328" strokeOpacity="0.06" strokeWidth="1" />
          {/* 绯红断崖/冲顶折线 */}
          <polyline points="24,132 108,118 168,62 214,70 286,144" fill="none" stroke="#c1121f" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="168" cy="62" r="6" fill="#c1121f" />
          <polygon points="292,150 276,146 286,134" fill="#c1121f" />
          {/* 左上角定性短句 */}
          <rect x="18" y="18" width="128" height="28" rx="5" fill="#181a1f" />
          <text x="28" y="37" fill="#ffffff" fontSize="13" fontWeight="800">
            {headline || "才刚开始"}
          </text>
          <text x="18" y="164" fill="#525866" fontSize="9.5" fontWeight="600">
            90% 暖白留白 + 单根血红拐点
          </text>
        </>
      )}

      {archetype === "split50" && (
        <>
          <rect x="0" y="0" width="160" height="180" fill="url(#split-warm)" />
          <rect x="160" y="0" width="160" height="180" fill="url(#split-cool)" />
          <line x1="160" y1="0" x2="160" y2="180" stroke="#ffffff" strokeWidth="2.5" />
          {/* 左右主体占位 */}
          <rect x="28" y="58" width="104" height="76" rx="10" fill="#ff9f43" fillOpacity="0.25" stroke="#ffb36b" strokeOpacity="0.6" />
          <rect x="188" y="58" width="104" height="76" rx="10" fill="#4dabf7" fillOpacity="0.22" stroke="#74c0fc" strokeOpacity="0.6" />
          <circle cx="160" cy="96" r="16" fill="#ff2e43" />
          <text x="160" y="101" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">
            VS
          </text>
          {/* 顶部居中标题 */}
          <rect x="82" y="14" width="156" height="24" rx="5" fill="#0b0c0e" fillOpacity="0.82" stroke="#ccff00" strokeOpacity="0.7" />
          <text x="160" y="30" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
            {headline || "左暖 45% vs 右冷 45%"}
          </text>
        </>
      )}

      {archetype === "typography" && (
        <>
          <rect width="320" height="180" fill="#0c0d10" />
          {/* 左侧超大粗体字区（占 48%） */}
          <text x="20" y="64" fill="#ffffff" fontSize="22" fontWeight="900">
            {(headline || "超大粗体字").slice(0, 10)}
          </text>
          <rect x="20" y="78" width="124" height="28" rx="5" fill="#ccff00" />
          <text x="28" y="97" fill="#0b0c0e" fontSize="13" fontWeight="900">
            高亮关键词
          </text>
          <rect x="20" y="118" width="96" height="8" rx="4" fill="#ffffff" fillOpacity="0.22" />
          {/* 右侧单一高反差几何/物件焦点 */}
          <circle cx="242" cy="84" r="44" fill="#ff2e43" fillOpacity="0.16" stroke="#ff2e43" strokeWidth="2.5" />
          <circle cx="242" cy="84" r="18" fill="#ff2e43" />
          <text x="20" y="164" fill="#8b949e" fontSize="9.5">
            纯黑压暗 80% + 单一高反差焦点
          </text>
        </>
      )}

      {/* 右下角 22% 时长安全区标注 */}
      {showSafe && (
        <g>
          <rect x="252" y="146" width="58" height="24" rx="5" fill="#0b0c0e" fillOpacity="0.88" stroke="#ccff00" strokeOpacity="0.75" strokeDasharray="3 2" />
          <text x="281" y="162" textAnchor="middle" fill="#ccff00" fontSize="10" fontWeight="700">
            12:34
          </text>
        </g>
      )}
    </svg>
  );
}
