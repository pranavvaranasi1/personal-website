import type { ReactNode } from 'react'
import replitMark from '../assets/replit.svg'

export type BayKey = 'willie' | 'switchboard' | 'variant-labs' | 'medicast' | 'adapt' | 'acting'

interface Bay {
  key: BayKey
  name: string
  line: string
  /** CSS colour used for the object's accent and the hover light. */
  accent: string
  badge?: ReactNode
  art: ReactNode
}

const ink = 'oklch(0.16 0.012 280)'
const steel = 'oklch(0.62 0.012 280)'
const steelDark = 'oklch(0.38 0.014 280)'
const bone = 'oklch(0.94 0.01 80)'
const green = 'oklch(0.7 0.17 150)'
const violet = 'oklch(0.62 0.2 300)'
const violetDeep = 'oklch(0.4 0.17 300)'
const lime = 'oklch(0.93 0.17 120)'
const plum = 'oklch(0.55 0.13 350)'

const stroke = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const BAYS: Bay[] = [
  {
    key: 'willie',
    name: 'W.I.L.L.I.E.',
    line: 'AI race director',
    accent: violet,
    badge: (
      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-bone-mute">
        <img src={replitMark} alt="Replit" className="w-3.5 h-3.5" />
        1st place
      </span>
    ),
    art: (
      <>
        <path d="M18 142 L40 112 L98 104 L128 82 L168 82 L182 100 L182 130 L168 142 Z" fill={violet} />
        <path d="M98 104 L112 78 L128 78 L128 82 Z" fill={violetDeep} />
        <path d="M52 114 L150 100" stroke={bone} strokeWidth="3" {...stroke} />
        <path d="M10 150 H190" stroke={violetDeep} strokeWidth="2" {...stroke} />
        <path d="M170 82 L186 70 L196 70" stroke={violetDeep} strokeWidth="4" {...stroke} />
        <path d="M6 128 L22 128 L22 140" stroke={violetDeep} strokeWidth="4" {...stroke} />
        <circle cx="52" cy="136" r="20" fill={ink} stroke={steelDark} strokeWidth="3" />
        <circle cx="52" cy="136" r="7" fill={violet} />
        <circle cx="152" cy="136" r="20" fill={ink} stroke={steelDark} strokeWidth="3" />
        <circle cx="152" cy="136" r="7" fill={violet} />
        <text x="100" y="128" textAnchor="middle" fontSize="20" fill={bone} fontFamily="Fraunces, serif" fontWeight="600">N</text>
        <path d="M150 40 v28 M150 40 h22 v10 h-22 M150 50 h22 v10 h-22" stroke={bone} strokeWidth="2" {...stroke} opacity="0.7" />
      </>
    ),
  },
  {
    key: 'switchboard',
    name: 'Switchboard',
    line: 'AI governance for Per Scholas',
    accent: lime,
    badge: (
      <span className="text-[10px] uppercase tracking-[0.16em] text-bone-mute">Nonprofit capstone</span>
    ),
    art: (
      <>
        <rect x="22" y="34" width="156" height="132" rx="10" fill="oklch(0.24 0.06 350)" stroke={plum} strokeWidth="3" />
        <g transform="translate(0 -6)">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle cx="52" cy={58 + i * 24} r="7" fill={ink} stroke={lime} strokeWidth="3" />
            <circle cx="148" cy={58 + i * 24} r="7" fill={ink} stroke={lime} strokeWidth="3" />
          </g>
        ))}
        <path d="M59 58 C100 58 100 106 141 106" stroke={lime} strokeWidth="4" {...stroke} />
        <path d="M59 82 C100 82 100 58 141 58" stroke="oklch(0.85 0.06 330)" strokeWidth="4" {...stroke} />
        <path d="M59 106 C100 106 100 154 141 154" stroke={lime} strokeWidth="4" {...stroke} />
        <path d="M59 130 C100 130 100 82 141 82" stroke="oklch(0.85 0.06 330)" strokeWidth="4" {...stroke} />
        <path d="M59 154 C100 154 100 130 141 130" stroke={lime} strokeWidth="4" {...stroke} />
        </g>
      </>
    ),
  },
  {
    key: 'variant-labs',
    name: 'Variant Labs',
    line: 'Protein AI copilot',
    accent: green,
    art: (
      <>
        <path d="M70 34 q60 28 0 56 t0 56 M130 34 q-60 28 0 56 t0 56" stroke={green} strokeWidth="3.5" {...stroke} />
        {[44, 62, 90, 118, 136].map((y) => <path key={y} d={`M${76} ${y} H${124}`} stroke={green} strokeWidth="2" opacity="0.5" {...stroke} />)}
        {[[76, 44], [124, 62], [76, 90], [124, 118], [76, 136]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.5" fill={bone} />)}
        {[[124, 44], [76, 62], [124, 90], [76, 118], [124, 136]].map(([x, y]) => <circle key={`${x}${y}b`} cx={x} cy={y} r="5.5" fill={green} />)}
        <rect x="56" y="150" width="88" height="8" rx="2" fill={steelDark} />
        <rect x="72" y="158" width="56" height="6" rx="2" fill={steel} />
        <rect x="54" y="26" width="92" height="8" rx="3" fill={steelDark} />
      </>
    ),
  },
  {
    key: 'medicast',
    name: 'Medicast',
    line: 'Podcasts for doctors',
    accent: green,
    badge: (
      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-bone-mute">
        <span aria-hidden style={{ color: green }}>★</span>
        1st place
      </span>
    ),
    art: (
      <>
        <path d="M70 26 H130" stroke={steel} strokeWidth="4" {...stroke} />
        <path d="M100 26 v10" stroke={steel} strokeWidth="4" {...stroke} />
        <path d="M100 36 q-12 4 -26 8 l-14 20 l12 8 l4 -8 l-4 80 h56 l-4 -80 l4 8 l12 -8 l-14 -20 q-14 -4 -26 -8 z" fill={bone} />
        <path d="M100 44 v96" stroke={steel} strokeWidth="2" opacity="0.5" {...stroke} />
        <path d="M86 44 l14 18 l14 -18" stroke={steel} strokeWidth="2" opacity="0.7" {...stroke} />
        <rect x="108" y="92" width="14" height="14" rx="2" fill="none" stroke={green} strokeWidth="2" />
        <path d="M146 50 C146 82 164 90 164 104 C164 118 156 124 156 140" stroke={green} strokeWidth="3.5" {...stroke} />
        <path d="M182 50 C182 82 164 90 164 104" stroke={green} strokeWidth="3.5" {...stroke} />
        <circle cx="146" cy="46" r="4.5" fill={green} />
        <circle cx="182" cy="46" r="4.5" fill={green} />
        <circle cx="156" cy="152" r="12" fill={ink} stroke={green} strokeWidth="3.5" />
        <circle cx="156" cy="152" r="4.5" fill={green} />
      </>
    ),
  },
  {
    key: 'adapt',
    name: 'Adapt',
    line: 'Train with friends',
    accent: green,
    art: (
      <>
        <rect x="14" y="146" width="172" height="10" rx="3" fill={steelDark} />
        <path d="M26 156 v22 M174 156 v22" stroke={steelDark} strokeWidth="6" {...stroke} />
        <rect x="22" y="104" width="16" height="42" rx="4" fill={steel} />
        <rect x="38" y="116" width="10" height="18" rx="2" fill={steelDark} />
        <rect x="48" y="122" width="52" height="6" rx="3" fill={steel} />
        <rect x="100" y="116" width="10" height="18" rx="2" fill={steelDark} />
        <rect x="110" y="104" width="16" height="42" rx="4" fill={steel} />
        <rect x="128" y="40" width="58" height="106" rx="10" fill={ink} stroke={green} strokeWidth="3" />
        <rect x="136" y="56" width="42" height="26" rx="4" fill="none" stroke={green} strokeWidth="2" opacity="0.8" />
        <path d="M140 74 l8 -6 l8 3 l9 -9 l8 6" stroke={green} strokeWidth="2" {...stroke} />
        <circle cx="157" cy="104" r="11" fill="none" stroke={green} strokeWidth="3" />
        <path d="M152 104 l4 4 l7 -8" stroke={green} strokeWidth="3" {...stroke} />
        <path d="M148 130 h18" stroke={steel} strokeWidth="2.5" {...stroke} />
      </>
    ),
  },
  {
    key: 'acting',
    name: 'Acting',
    line: "Don't Look Up",
    accent: green,
    art: (
      <>
        <path d="M70 176 L100 110 L130 176 M100 110 V176" stroke={steelDark} strokeWidth="5" {...stroke} />
        <g transform="rotate(-10 100 70)">
          <rect x="44" y="64" width="112" height="70" rx="4" fill={ink} stroke={bone} strokeWidth="3" />
          <path d="M44 84 H156" stroke={bone} strokeWidth="2" opacity="0.6" />
          <path d="M60 104 h40 M60 118 h60" stroke={steel} strokeWidth="3" {...stroke} />
        </g>
        <g transform="rotate(-24 50 62)">
          <rect x="44" y="40" width="112" height="22" rx="3" fill={bone} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${56 + i * 24} 40 l-12 22 h12 l12 -22 z`} fill={ink} />
          ))}
        </g>
        <path d="M168 40 l10 -10 M176 56 h14 M168 72 l10 10" stroke={green} strokeWidth="3" {...stroke} />
      </>
    ),
  },
]

export function Garage({ onOpen }: { onOpen: (key: BayKey) => void }) {
  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-ink-3"
      style={{
        background:
          'repeating-linear-gradient(to bottom, oklch(0.2 0.013 280) 0 46px, oklch(0.17 0.012 280) 46px 48px)',
      }}
    >
      <ul className="relative flex flex-wrap justify-center">
        {BAYS.map((b) => (
          <li key={b.key} className="basis-1/2 md:basis-1/3 border-ink-3 border-r border-b last:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 md:[&:nth-last-child(-n+3)]:border-b-0">
            <button
              onClick={() => onOpen(b.key)}
              className="group relative flex flex-col w-full aspect-[4/5] md:aspect-[5/6] text-left outline-none"
              aria-label={`${b.name}: ${b.line}`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-3/4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse 70% 100% at 50% 0%, color-mix(in oklch, ${b.accent} 28%, transparent), transparent 75%)`,
                }}
              />
              <span aria-hidden className="absolute left-1/2 top-0 h-4 w-px bg-ink-4" />
              <span aria-hidden className="absolute left-1/2 top-4 -translate-x-1/2 h-2 w-8 rounded-b-full" style={{ background: 'oklch(0.36 0.014 280)' }} />
              <span className="relative mt-9 h-5 flex justify-center items-center">{b.badge}</span>
              <span className="relative flex-1 min-h-0 px-[10%] pt-2 pb-2 flex items-center">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.05]"
                  aria-hidden
                >
                  {b.art}
                </svg>
              </span>
              <span className="relative block px-4 pb-5 pt-1">
                <span className="block font-display text-[19px] md:text-[21px] leading-tight transition-colors duration-300 group-hover:text-ember">
                  {b.name}
                </span>
                <span className="mt-0.5 block text-[12px] text-bone-faint">{b.line}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
