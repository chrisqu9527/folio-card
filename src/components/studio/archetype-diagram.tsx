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

      {archetype === "wx-editorial" && (
        <>
          {/* 左侧 58% 纯白杂志留白区 */}
          <rect x="0" y="0" width="186" height="180" fill="#f7f6f2" />
          {/* 右侧 42% 1:1 自然光实拍主体区 */}
          <rect x="186" y="0" width="134" height="180" fill="#e6dfd5" />
          <rect x="206" y="42" width="94" height="62" rx="6" fill="#2c333f" />
          <rect x="212" y="48" width="82" height="46" rx="3" fill="#dce6f2" />
          <ellipse cx="253" cy="134" rx="42" ry="16" fill="#ffffff" fillOpacity="0.88" />
          <circle cx="282" cy="128" r="10" fill="#a45a2a" fillOpacity="0.82" />
          {/* 右侧 1:1 次条安全区标注 */}
          <rect x="188" y="4" width="128" height="172" rx="4" fill="none" stroke="#a45a2a" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="252" y="168" textAnchor="middle" fill="#7c3f1d" fontSize="9" fontWeight="700">
            右侧 1:1 实拍安全区
          </text>
          {/* 左侧账号名 + 2~3 行深蓝+暖棕重点色标题 */}
          <text x="16" y="34" fill="#6b7280" fontSize="9.5" fontWeight="700">
            账号名 · 专栏
          </text>
          <text x="16" y="68" fill="#182b49" fontSize="15.5" fontWeight="900">
            {(headline || "3篇10万+后，").slice(0, 10)}
          </text>
          <text x="16" y="94" fill="#a45a2a" fontSize="15.5" fontWeight="900">
            爆款封面重点色
          </text>
          <text x="16" y="120" fill="#182b49" fontSize="15.5" fontWeight="900">
            左对齐 2–3 行
          </text>
          <text x="16" y="158" fill="#787f8a" fontSize="9">
            左 58% 留白排字 · 右 42% 实拍防限流
          </text>
        </>
      )}

      {archetype === "wx-interact" && (
        <>
          <rect width="320" height="180" fill="#e8f3ee" />
          {/* 顶部人物背后渐变超大产品名 */}
          <text x="160" y="54" textAnchor="middle" fill="#2f6653" fillOpacity="0.72" fontSize="24" fontWeight="900">
            {(headline || "Douyin CLI").slice(0, 14)}
          </text>
          {/* 前景人物/IP 剪影轻轻遮挡文字 */}
          <ellipse cx="222" cy="86" rx="28" ry="32" fill="#24473b" fillOpacity="0.88" />
          <path d="M174 180 C180 128, 264 128, 270 180 Z" fill="#356857" />
          {/* 破次元实物隐喻道具 */}
          <rect x="64" y="84" width="104" height="66" rx="10" fill="#151c24" stroke="#4e8c72" strokeWidth="2" />
          <rect x="76" y="100" width="58" height="7" rx="3" fill="#4ade80" />
          <rect x="76" y="114" width="76" height="6" rx="3" fill="#ffffff" fillOpacity="0.5" />
          <rect x="76" y="127" width="44" height="6" rx="3" fill="#ccff00" />
          <text x="16" y="166" fill="#2c5949" fontSize="9.5" fontWeight="700">
            浅色柔光 + 人物压字 + 实物互动隐喻
          </text>
        </>
      )}

      {archetype === "wx-polaroid" && (
        <>
          <rect width="320" height="180" fill="#1d4ed8" />
          {/* 拍立得纯色相框 + 顶角定位圆点 */}
          <circle cx="24" cy="18" r="3.5" fill="#ffffff" fillOpacity="0.75" />
          <circle cx="296" cy="18" r="3.5" fill="#ffffff" fillOpacity="0.75" />
          <rect x="34" y="24" width="252" height="114" rx="10" fill="#eff6ff" />
          {/* 中央 3D 图标 / Q版吉祥物 */}
          <circle cx="160" cy="78" r="32" fill="#3b82f6" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2.5" />
          <rect x="142" y="60" width="36" height="36" rx="9" fill="#2563eb" />
          <text x="160" y="83" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">
            3D
          </text>
          {/* 底部 2~4 字斜体白字栏目词 */}
          <text x="160" y="166" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontStyle="italic">
            {(headline || "干货").slice(0, 6)}
          </text>
        </>
      )}

      {/* 右下角 22% 时长安全区标注（仅视频原型显示） */}
      {showSafe && !archetype.startsWith("wx-") && (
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
