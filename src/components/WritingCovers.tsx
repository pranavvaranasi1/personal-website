import { useMemo, type ReactNode } from 'react'

const hueOf = (slug: string) => {
  let h = 0
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return 130 + (h % 70)
}

function Frame({ slug, hue, children }: { slug: string; hue: number; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden>
      <defs>
        <linearGradient id={`bg-${slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`oklch(0.27 0.07 ${hue})`} />
          <stop offset="1" stopColor="oklch(0.16 0.012 280)" />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill={`url(#bg-${slug})`} />
      {children}
    </svg>
  )
}

const line = (hue: number, a = 0.9) => `oklch(0.78 0.17 ${hue} / ${a})`
const soft = (hue: number, a = 0.18) => `oklch(0.74 0.17 ${hue} / ${a})`
const sw = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Bespoke illustrations, one per piece, drawn from what each piece is about. */
const bespoke: Record<string, (hue: number) => ReactNode> = {
  // Invoices go in, a golf flag marks the hole, payments get ticked off.
  'kellogg-golf-club-merch-agent': (h) => (
    <g transform="translate(-14 0)">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`rotate(${-8 + i * 7} ${96 + i * 8} 100)`}>
          <rect x={58 + i * 10} y={44 + i * 6} width="78" height="104" rx="5" fill={soft(h, 0.14 + i * 0.07)} stroke={line(h, 0.7)} strokeWidth="2" />
          <path d={`M${72 + i * 10} ${66 + i * 6} h46 M${72 + i * 10} ${80 + i * 6} h32`} stroke={line(h, 0.5)} strokeWidth="3" {...sw} />
        </g>
      ))}
      <path d="M156 100 L206 100 M194 88 L206 100 L194 112" stroke={line(h)} strokeWidth="3" {...sw} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="236" y={46 + i * 38} width="112" height="28" rx="14" fill={soft(h, 0.2)} stroke={line(h, 0.6)} strokeWidth="2" />
          <circle cx="256" cy={60 + i * 38} r="8" fill={line(h)} />
          <path d={`M252 ${60 + i * 38} l3 3 l6 -7`} stroke="oklch(0.16 0.012 280)" strokeWidth="2.2" {...sw} />
          <path d={`M274 ${60 + i * 38} h${60 - i * 10}`} stroke={line(h, 0.5)} strokeWidth="3" {...sw} />
        </g>
      ))}
      <path d="M364 170 L364 120 L384 128 L364 136" fill={line(h, 0.8)} stroke={line(h)} strokeWidth="2" strokeLinejoin="round" />
    </g>
  ),
  // A chat bubble whose pulse settles from jagged to calm.
  'where-does-ai-belong-in-mental-health': (h) => (
    <>
      <rect x="95" y="38" width="210" height="104" rx="26" fill={soft(h)} stroke={line(h, 0.6)} strokeWidth="2" />
      <path d="M150 142 L136 172 L184 142" fill={soft(h)} stroke={line(h, 0.6)} strokeWidth="2" strokeLinejoin="round" />
      <path d="M108 92 L140 92 L150 62 L164 118 L176 76 L188 98 L204 90 Q240 90 300 90" stroke={line(h)} strokeWidth="3" {...sw} />
      <circle cx="318" cy="90" r="4" fill={line(h)} />
    </>
  ),
  // Two identical waveforms: fraud and legit sound the same.
  'news-about-ai-is-designed-to-make-you-react': (h) => {
    const d = (y: number) => `M20 ${y} ` + Array.from({ length: 36 }, (_, i) => `L${20 + (i + 1) * 10.5} ${y + (Math.sin(i * 1.9) * 24 * Math.sin(i * 0.37 + 1) )}`).join(' ')
    return (
      <>
        <path d={d(62)} stroke={line(h, 0.9)} strokeWidth="2.5" {...sw} />
        <path d={d(138)} stroke={line(h, 0.45)} strokeWidth="2.5" {...sw} />
        <line x1="200" y1="14" x2="200" y2="186" stroke={line(h, 0.5)} strokeWidth="1.5" strokeDasharray="3 6" />
        <rect x="186" y="88" width="28" height="24" rx="6" fill="oklch(0.16 0.012 280)" stroke={line(h)} strokeWidth="2" />
        <path d="M195 94 v12 M205 94 v12" stroke={line(h)} strokeWidth="3" {...sw} />
      </>
    )
  },
  // A road that forks: one path heals, the other loops back on itself.
  'a-better-road-to-ai-for-mental-health': (h) => (
    <>
      <path d="M200 200 L200 130" stroke={line(h)} strokeWidth="4" {...sw} />
      <path d="M200 130 C200 95 120 100 100 55" stroke={line(h)} strokeWidth="4" {...sw} />
      <path d="M100 55 q-2 -18 14 -26 q4 18 -14 26 M100 55 q2 -18 -14 -26 q-4 18 14 26" fill={soft(h, 0.5)} stroke={line(h)} strokeWidth="2" strokeLinejoin="round" />
      <path d="M200 130 C200 100 270 105 285 78" stroke={line(h, 0.5)} strokeWidth="4" strokeDasharray="2 9" {...sw} />
      <circle cx="298" cy="58" r="24" stroke={line(h, 0.5)} strokeWidth="3.5" strokeDasharray="6 7" fill="none" />
      <path d="M312 40 l10 4 l-8 8" stroke={line(h, 0.7)} strokeWidth="3" {...sw} />
    </>
  ),
  // A heart that grew a circuit board.
  'pulse-fiction-when-hearts-develop-minds': (h) => (
    <>
      <path d="M200 160 C120 112 108 62 150 50 C174 44 192 58 200 74 C208 58 226 44 250 50 C292 62 280 112 200 160 Z" fill={soft(h, 0.22)} stroke={line(h)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 104 L120 104 L136 78 L156 134 L174 92 L188 104 L208 104" stroke={line(h)} strokeWidth="2.5" {...sw} />
      <path d="M208 104 L250 104 L270 84 L360 84 M250 104 L276 124 L360 124 M236 70 L236 40 L320 40" stroke={line(h, 0.55)} strokeWidth="2" {...sw} />
      {[[360, 84], [360, 124], [320, 40], [40, 104]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="oklch(0.16 0.012 280)" stroke={line(h)} strokeWidth="2" />)}
    </>
  ),
  // A streak calendar, but the habit is health.
  'from-language-learning-to-life-learning': (h) => (
    <>
      {Array.from({ length: 28 }, (_, i) => {
        const x = 78 + (i % 7) * 34, y = 28 + Math.floor(i / 7) * 34, on = i < 19
        return <rect key={i} x={x} y={y} width="26" height="26" rx="8" fill={on ? line(h, 0.25 + (i / 19) * 0.6) : soft(h, 0.08)} />
      })}
      <path d="M314 150 q-30 -4 -34 -34 q26 6 34 34 M314 150 q30 -4 34 -34 q-26 6 -34 34 M314 150 L314 178" stroke={line(h)} strokeWidth="3" {...sw} fill={soft(h, 0.3)} />
    </>
  ),
  // A temple gopuram under a chat bubble.
  'what-do-i-do-at-the-temple': (h) => (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${200 - 90 + i * 14} ${172 - i * 24} L${200 + 90 - i * 14} ${172 - i * 24} L${200 + 78 - i * 14} ${150 - i * 24} L${200 - 78 + i * 14} ${150 - i * 24} Z`} fill={soft(h, 0.12 + i * 0.05)} stroke={line(h, 0.8)} strokeWidth="2" strokeLinejoin="round" />
      ))}
      <path d="M200 52 L200 34 M192 40 Q200 28 208 40" stroke={line(h)} strokeWidth="3" {...sw} />
      <rect x="296" y="38" width="76" height="44" rx="14" fill={soft(h, 0.25)} stroke={line(h)} strokeWidth="2" />
      <path d="M312 82 L304 98 L330 82" fill={soft(h, 0.25)} stroke={line(h)} strokeWidth="2" strokeLinejoin="round" />
      {[322, 334, 346].map((x) => <circle key={x} cx={x} cy="60" r="3.5" fill={line(h)} />)}
      {[40, 62, 84].map((x) => <circle key={x} cx={x} cy="168" r="4" fill={line(h, 0.8)} />)}
    </>
  ),
  // A headset visor with a heartbeat running through it.
  'tech-powered-future-of-patient-care': (h) => (
    <>
      <path d="M70 76 Q70 54 94 54 L306 54 Q330 54 330 76 L330 120 Q330 146 304 146 L254 146 Q236 146 226 128 Q214 108 200 108 Q186 108 174 128 Q164 146 146 146 L96 146 Q70 146 70 120 Z" fill={soft(h, 0.2)} stroke={line(h)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M96 98 L146 98 L158 78 L176 124 L192 90 L204 98 L304 98" stroke={line(h)} strokeWidth="2.5" {...sw} />
      <path d="M70 90 L40 90 M330 90 L360 90" stroke={line(h, 0.5)} strokeWidth="3" {...sw} />
    </>
  ),
  // Two bubbles: the human, and the reply with a heart in it.
  'can-a-chatbot-say-im-here-for-you': (h) => (
    <>
      <rect x="50" y="34" width="170" height="64" rx="22" fill={soft(h, 0.12)} stroke={line(h, 0.55)} strokeWidth="2" />
      {[100, 135, 170].map((x) => <circle key={x} cx={x} cy="66" r="5" fill={line(h, 0.6)} />)}
      <rect x="180" y="108" width="170" height="64" rx="22" fill={soft(h, 0.3)} stroke={line(h)} strokeWidth="2.5" />
      <path d="M265 154 C240 136 244 120 256 120 C262 120 265 125 265 128 C265 125 268 120 274 120 C286 120 290 136 265 154 Z" fill={line(h)} />
    </>
  ),
  // Scales of justice, charged up.
  'from-suits-to-supercharged': (h) => (
    <>
      <path d="M200 40 L200 168 M150 168 L250 168 M90 62 L310 62" stroke={line(h)} strokeWidth="3.5" {...sw} />
      <path d="M90 62 L62 118 M90 62 L118 118 M310 62 L282 118 M310 62 L338 118" stroke={line(h, 0.7)} strokeWidth="2" {...sw} />
      <path d="M58 118 Q90 144 122 118 Z M278 118 Q310 144 342 118 Z" fill={soft(h, 0.35)} stroke={line(h)} strokeWidth="2" strokeLinejoin="round" />
      <path d="M310 22 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5 Z" fill={line(h)} />
      <path d="M356 84 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill={line(h, 0.7)} />
    </>
  ),
}

export function Cover({ slug }: { slug: string }) {
  const hue = hueOf(slug)
  const draw = bespoke[slug]
  if (!draw) return <GenerativeCover slug={slug} />
  return <Frame slug={slug} hue={hue}>{draw(hue)}</Frame>
}

/** Fallback: generative cover art, seeded by slug. */
function GenerativeCover({ slug }: { slug: string }) {
  const art = useMemo(() => {
    const st = { h: 2166136261 }
    for (const c of slug) st.h = Math.imul(st.h ^ c.charCodeAt(0), 16777619)
    const rand = () => {
      st.h = Math.imul(st.h ^ (st.h >>> 15), 2246822507)
      st.h = Math.imul(st.h ^ (st.h >>> 13), 3266489909)
      st.h ^= st.h >>> 16
      return (st.h >>> 0) / 4294967296
    }
    const hue = 120 + Math.floor(rand() * 90) // greens through teal
    const motif = Math.floor(rand() * 4)
    const shapes: React.ReactNode[] = []
    const fg = (a: number) => `oklch(0.74 0.17 ${hue} / ${a})`
    if (motif === 0) {
      const cx = 60 + rand() * 280, cy = 40 + rand() * 120
      for (let i = 1; i < 14; i++) shapes.push(<circle key={i} cx={cx} cy={cy} r={i * 16} fill="none" stroke={fg(0.5 - i * 0.03)} strokeWidth={1.5} />)
    } else if (motif === 1) {
      for (let i = 0; i < 28; i++) {
        const hgt = 20 + rand() * 150
        shapes.push(<rect key={i} x={10 + i * 14} y={200 - hgt} width={8} height={hgt} rx={2} fill={fg(0.25 + rand() * 0.5)} />)
      }
    } else if (motif === 2) {
      for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) {
        const r = rand() * 7
        shapes.push(<circle key={`${x}-${y}`} cx={20 + x * 24} cy={20 + y * 22} r={r} fill={fg(0.2 + r / 12)} />)
      }
    } else {
      for (let i = 0; i < 9; i++) {
        const amp = 10 + rand() * 30, ph = rand() * 6, y0 = 25 + i * 20
        let d = `M0 ${y0}`
        for (let x = 0; x <= 400; x += 10) d += ` L${x} ${(y0 + Math.sin(x / 38 + ph) * amp).toFixed(1)}`
        shapes.push(<path key={i} d={d} fill="none" stroke={fg(0.2 + i * 0.05)} strokeWidth={1.6} />)
      }
    }
    return { hue, shapes }
  }, [slug])

  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden>
      <defs>
        <linearGradient id={`g-${slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`oklch(0.26 0.06 ${art.hue})`} />
          <stop offset="1" stopColor="oklch(0.16 0.012 280)" />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill={`url(#g-${slug})`} />
      {art.shapes}
    </svg>
  )
}

