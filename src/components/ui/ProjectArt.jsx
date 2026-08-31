import { cn } from '../../lib/utils'

/**
 * Original generative SVG artwork for each project card.
 * Every composition is hand-built for this portfolio — no stock imagery.
 * Palette and motif are driven by the project's accent and `art` type.
 */
export default function ProjectArt({ type, accent = 'primary', seed = 0 }) {
  const stroke = accent === 'accent' ? '#22d3ee' : '#8b5cf6'
  const strokeSoft = accent === 'accent' ? 'rgba(34,211,238,0.35)' : 'rgba(139,92,246,0.35)'
  const fill = accent === 'accent' ? 'rgba(34,211,238,0.12)' : 'rgba(139,92,246,0.12)'

  return (
    <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
      {/* base: dark panel + faint grid */}
      <div className="absolute inset-0 bg-[#07080f]" />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(circle at 65% 30%, ${fill}, transparent 60%)` }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id={`g-${type}-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {ART[type]?.({ stroke, strokeSoft, fill, gradId: `g-${type}-${seed}` })}

        {/* universal corner brackets — viewfinder motif */}
        <g stroke={stroke} strokeWidth="1.5" opacity="0.65" fill="none">
          <path d="M24 40 V24 H40" />
          <path d="M360 40 V24 H344" />
          <path d="M24 260 V276 H40" />
          <path d="M360 260 V276 H344" />
        </g>
      </svg>

      {/* shine sweep */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.05] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Motif compositions                                                 */
/* ------------------------------------------------------------------ */
const ART = {
  orbit: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <circle cx="200" cy="150" r="95" stroke={strokeSoft} strokeWidth="1" />
      <circle cx="200" cy="150" r="64" stroke={strokeSoft} strokeWidth="1" />
      <circle cx="200" cy="150" r="34" stroke={`url(#${gradId})`} strokeWidth="2" />
      <circle cx="200" cy="150" r="10" fill={stroke} opacity="0.9" className="animate-pulse-soft" />
      <circle cx="295" cy="150" r="5" fill="#22d3ee" />
      <circle cx="136" cy="150" r="4" fill="#8b5cf6" />
      <ellipse cx="200" cy="150" rx="95" ry="34" stroke={strokeSoft} strokeWidth="1" transform="rotate(-24 200 150)" />
    </g>
  ),
  wave: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none" strokeLinecap="round">
      <path d="M40 150 Q 90 80 140 150 T 240 150 T 340 150" stroke={strokeSoft} strokeWidth="1.5" />
      <path d="M40 150 Q 90 210 140 150 T 240 150 T 340 150" stroke={strokeSoft} strokeWidth="1.5" />
      <path d="M40 150 Q 100 60 160 150 T 280 150 T 400 150" stroke={`url(#${gradId})`} strokeWidth="2.5" />
      <path d="M40 150 Q 100 240 160 150 T 280 150 T 400 150" stroke={stroke} strokeWidth="1" opacity="0.5" />
      <circle cx="160" cy="150" r="4" fill="#22d3ee" />
      <circle cx="280" cy="150" r="4" fill="#8b5cf6" />
    </g>
  ),
  chat: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="70" y="70" width="150" height="60" rx="14" stroke={`url(#${gradId})`} strokeWidth="2" />
      <path d="M100 130 L94 152 L122 130" stroke={`url(#${gradId})`} strokeWidth="2" fill="#07080f" />
      <rect x="190" y="160" width="150" height="60" rx="14" stroke={strokeSoft} strokeWidth="1.5" />
      <path d="M300 220 L306 242 L278 220" stroke={strokeSoft} strokeWidth="1.5" fill="#07080f" />
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.85">
        <path d="M90 92 H190" />
        <path d="M90 106 H160" />
        <path d="M210 182 H310" />
        <path d="M210 196 H260" />
      </g>
      <circle cx="252" cy="150" r="3.5" fill="#22d3ee" className="animate-pulse-soft" />
      <circle cx="266" cy="150" r="3.5" fill="#8b5cf6" opacity="0.7" />
      <circle cx="280" cy="150" r="3.5" fill="#22d3ee" opacity="0.4" />
    </g>
  ),
  scan: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="60" y="60" width="120" height="90" rx="6" stroke={`url(#${gradId})`} strokeWidth="2" />
      <rect x="220" y="140" width="120" height="90" rx="6" stroke={stroke} strokeWidth="1.5" opacity="0.8" />
      <rect x="230" y="150" width="100" height="70" rx="4" stroke={strokeSoft} strokeWidth="1" strokeDasharray="4 4" />
      <path d="M60 105 H320" stroke="#22d3ee" strokeWidth="1.5" className="animate-pulse-soft" opacity="0.8" />
      <g fill={stroke} opacity="0.9">
        <circle cx="120" cy="90" r="5" />
        <circle cx="280" cy="175" r="5" />
      </g>
      <text x="66" y="52" fill="#8b5cf6" fontSize="11" fontFamily="monospace" opacity="0.9">track · 0.98</text>
      <text x="224" y="252" fill="#22d3ee" fontSize="11" fontFamily="monospace" opacity="0.9">present ✓</text>
    </g>
  ),
  grid: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="50" y="55" width="300" height="190" rx="10" stroke={strokeSoft} strokeWidth="1.5" />
      <path d="M50 95 H350" stroke={strokeSoft} strokeWidth="1" />
      <rect x="70" y="115" width="80" height="52" rx="6" stroke={`url(#${gradId})`} strokeWidth="2" />
      <rect x="165" y="115" width="80" height="52" rx="6" stroke={strokeSoft} strokeWidth="1.5" />
      <rect x="260" y="115" width="70" height="52" rx="6" stroke={strokeSoft} strokeWidth="1.5" />
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round">
        <path d="M75 215 V190" />
        <path d="M105 215 V175" />
        <path d="M135 215 V198" />
        <path d="M165 215 V160" className="animate-pulse-soft" />
        <path d="M195 215 V182" />
        <path d="M225 215 V170" />
        <path d="M255 215 V188" />
      </g>
      <circle cx="330" cy="78" r="4" fill="#22d3ee" />
    </g>
  ),
  route: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <path
        d="M60 230 C 120 230 110 120 180 120 S 240 210 300 160 340 90 345 70"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />
      <circle cx="60" cy="230" r="7" fill="#8b5cf6" />
      <circle cx="180" cy="120" r="5" fill="#22d3ee" />
      <circle cx="300" cy="160" r="5" fill="#8b5cf6" />
      <circle cx="345" cy="70" r="7" fill="#22d3ee" className="animate-pulse-soft" />
      <rect x="40" y="245" width="40" height="24" rx="5" stroke={strokeSoft} strokeWidth="1.5" />
      <rect x="90" y="245" width="40" height="24" rx="5" stroke={strokeSoft} strokeWidth="1.5" />
      <path d="M20 40 H120 M20 54 H90" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ),
  doc: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="70" y="55" width="110" height="150" rx="8" stroke={strokeSoft} strokeWidth="1.5" />
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <path d="M86 80 H164" />
        <path d="M86 98 H150" />
        <path d="M86 116 H158" />
        <path d="M86 134 H140" />
      </g>
      <path d="M150 130 h24 l8 10 -8 10 h-24" stroke={`url(#${gradId})`} strokeWidth="2" />
      <path d="M224 90 h-24 l-8 10 8 10 h24" stroke={`url(#${gradId})`} strokeWidth="2" />
      <path d="M196 105 h16" stroke="#22d3ee" strokeWidth="2" />
      <rect x="230" y="70" width="110" height="130" rx="8" stroke={`url(#${gradId})`} strokeWidth="2" />
      <g stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M246 96 H326" />
        <path d="M246 114 H310" />
        <path d="M246 132 H318" />
      </g>
      <path d="M246 160 l10 10 18 -20" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="230" y="225" fill="#6b6e7c" fontSize="11" fontFamily="monospace">DOCX → JATS XML</text>
    </g>
  ),
  flow: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="55" y="120" width="86" height="50" rx="10" stroke={`url(#${gradId})`} strokeWidth="2" />
      <rect x="165" y="55" width="86" height="50" rx="10" stroke={strokeSoft} strokeWidth="1.5" />
      <rect x="165" y="185" width="86" height="50" rx="10" stroke={strokeSoft} strokeWidth="1.5" />
      <rect x="280" y="120" width="80" height="50" rx="10" stroke={`url(#${gradId})`} strokeWidth="2" />
      <path d="M141 145 H165 M208 105 V185 M251 210 C 275 210 265 165 280 155 M251 80 C 275 80 265 130 280 140" stroke={stroke} strokeWidth="1.5" opacity="0.75" />
      <circle cx="153" cy="145" r="3" fill="#22d3ee" className="animate-pulse-soft" />
      <circle cx="266" cy="145" r="3" fill="#8b5cf6" className="animate-pulse-soft" />
      <path d="M75 138 H120 M75 152 H108" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M300 138 H340 M300 152 H328" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ),
  flip: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="110" y="90" width="180" height="120" rx="8" stroke={strokeSoft} strokeWidth="1.5" transform="rotate(-6 200 150)" />
      <rect x="110" y="90" width="180" height="120" rx="8" stroke={stroke} strokeWidth="1.5" transform="rotate(-2 200 150)" opacity="0.8" />
      <rect x="110" y="90" width="180" height="120" rx="8" stroke={`url(#${gradId})`} strokeWidth="2" />
      <path d="M130 115 H270 M130 132 H240 M130 149 H255" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <circle cx="200" cy="180" r="14" stroke={strokeSoft} strokeWidth="1.5" />
      <path d="M200 173 v14 M193 180 h14" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M92 150 H70 M308 150 H330" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ),
  list: ({ stroke, strokeSoft, gradId }) => (
    <g fill="none">
      <rect x="55" y="55" width="150" height="190" rx="10" stroke={strokeSoft} strokeWidth="1.5" />
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round">
        <path d="M72 85 H180" />
        <path d="M72 110 H165" />
        <path d="M72 135 H172" />
        <path d="M72 160 H158" />
      </g>
      <circle cx="66" cy="85" r="3" fill="#8b5cf6" />
      <circle cx="66" cy="110" r="3" fill="#22d3ee" />
      <circle cx="66" cy="135" r="3" fill="#8b5cf6" />
      <circle cx="66" cy="160" r="3" fill="#22d3ee" />
      <rect x="235" y="70" width="115" height="160" rx="12" stroke={`url(#${gradId})`} strokeWidth="2" />
      <g fontFamily="monospace" fontSize="13" fill="#22d3ee">
        <text x="252" y="102">CGPA</text>
        <text x="300" y="102" fill="#8b5cf6">9.0</text>
      </g>
      <g stroke={strokeSoft} strokeWidth="1.5">
        <path d="M252 122 H333" />
        <circle cx="260" cy="145" r="8" />
        <circle cx="286" cy="145" r="8" />
        <circle cx="312" cy="145" r="8" />
        <circle cx="260" cy="170" r="8" />
        <circle cx="286" cy="170" r="8" />
        <circle cx="312" cy="170" r="8" />
        <rect x="252" y="190" width="80" height="18" rx="6" />
      </g>
    </g>
  ),
}
