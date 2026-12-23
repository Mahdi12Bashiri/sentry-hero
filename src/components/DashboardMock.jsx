// A decorative dashboard: two data cards plus a floating "Weekly Threat Digest" panel.
// All the sample numbers and copy live in the constants below so they're easy to change.

const STATS = {
  heatmap: {
    title: 'Investigation time by alert type',
    totals: [
      { value: '142,029', label: 'Alerts processed this year' },
      { value: '42,562', label: 'Auto-resolved without escalation' },
    ],
    rowLabels: { 0: 'Sun', 3: 'Wed', 6: 'Sat' },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  },
  report: {
    title: 'Sales Report',
    totals: [
      { label: 'Escalated', value: '$20,010', change: '19%' },
      { label: 'Contained', value: '$20,010', change: '19%' },
    ],
    stages: ['Detected', 'Escalated', 'Contained', 'Investigated'],
  },
  digest: {
    title: 'Weekly Threat Digest',
    date: 'Jul 24',
    items: [
      {
        title: 'Credential stuffing — admin panel',
        status: 'Escalated',
        lines: ['6 failed login attempts from a single IP range', 'Account isolated, MFA reset forced automatically'],
      },
      {
        title: 'Phishing campaign — finance team',
        status: 'Contained',
        lines: ['3 employees reported the same link independently', 'Domain blocked before anyone entered credentials'],
      },
      {
        title: 'Unusual data export — storage bucket',
        status: 'Escalated',
        lines: ['4.2 GB copied to an unrecognized external account', 'Access keys rotated, transfer halted automatically'],
      },
    ],
  },
}

/* ---------- small pieces ---------- */

function DocIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="text-[#4a4f6a]">
      <rect x="2" y="1.5" width="10" height="11" rx="2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M4.5 5h5M4.5 7.5h5M4.5 10h2.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function IconButton({ children, label }) {
  return (
    <span
      aria-label={label}
      className="flex h-[22px] w-[22px] items-center justify-center rounded-md bg-[#eef0f8] text-[#7b7f98]"
    >
      {children}
    </span>
  )
}

function CardShell({ children, className = '' }) {
  return (
    <div
      className={`rounded-xl border border-white/80 bg-white/60 p-4 shadow-[0_10px_30px_-14px_rgba(60,70,140,0.25)] backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  )
}

function StatPill({ status }) {
  const escalated = status === 'Escalated'
  return (
    <span
      className={`flex items-center gap-1 rounded-full px-2 py-[2px] text-[9px] ${
        escalated ? 'bg-[#fdeaea] text-[#d9534f]' : 'bg-[#e2f6ea] text-[#2f9e63]'
      }`}
    >
      <span className={`h-1 w-1 rounded-full ${escalated ? 'bg-[#d9534f]' : 'bg-[#2f9e63]'}`} />
      {status}
    </span>
  )
}

/* ---------- card 1: heatmap ---------- */

// Deterministic pseudo-random numbers so the heatmap looks the same on every load
function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const COLS = 26
const ROWS = 7
const LEVEL_COLORS = ['#e4ecfb', '#bfd4f7', '#8fb3f1', '#5b8fe8', '#2f6bdc']

const rand = mulberry32(11)
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = Math.floor(i / ROWS)
  const bias = 0.35 + 0.65 * Math.sin((col / COLS) * Math.PI) // busier in the middle
  return Math.min(4, Math.floor(rand() * (1.4 + 3.8 * bias)))
})

function HeatmapCard() {
  const d = STATS.heatmap
  return (
    <CardShell>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[12px] text-[#2b2d3b]">
          <DocIcon />
          {d.title}
        </div>
        <div className="flex gap-1.5">
          <IconButton label="Expand">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M6 1h3v3M4 9H1V6M9 1 5.800 4.200M1 9l3.200-3.200" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </IconButton>
          <IconButton label="Edit">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1.500 8.500 2 6.300 7 1.300l1.700 1.700-5 5-2.200.5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
            </svg>
          </IconButton>
          <IconButton label="More">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <circle cx="2" cy="5" r="0.9" />
              <circle cx="5" cy="5" r="0.9" />
              <circle cx="8" cy="5" r="0.9" />
            </svg>
          </IconButton>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        {d.totals.map((t) => (
          <div key={t.label}>
            <p className="text-[22px] font-normal leading-none tracking-tight text-[#262838]">{t.value}</p>
            <p className="mt-1.5 text-[9.5px] text-[#8a8ea6]">{t.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-2">
        <div className="grid grid-rows-7 text-[9px] text-[#8a8ea6]">
          {Array.from({ length: ROWS }, (_, r) => (
            <span key={r} className="flex items-center pr-1">
              {d.rowLabels[r] ?? ''}
            </span>
          ))}
        </div>
        <div className="grid auto-cols-fr grid-flow-col grid-rows-7">
          {CELLS.map((level, i) => (
            <span key={i} className="flex items-center justify-center py-[1.5px]">
              <span
                className="aspect-square w-[68%] rounded-full"
                style={{ background: LEVEL_COLORS[level] }}
              />
            </span>
          ))}
        </div>
        <span />
        <div className="mt-1.5 flex justify-between text-[9px] text-[#8a8ea6]">
          {d.months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1 text-[9px] text-[#8a8ea6]">
        Less
        {LEVEL_COLORS.map((c) => (
          <span key={c} className="h-2 w-2 rounded-[2px]" style={{ background: c }} />
        ))}
        More
      </div>
    </CardShell>
  )
}

/* ---------- card 2: layered flow chart ---------- */

// Turn a list of [x, y] points into smooth cubic segments (Catmull-Rom → Bézier)
const f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`
function curve(points) {
  const out = []
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    out.push(`C ${f(c1)} ${f(c2)} ${f(p2)}`)
  }
  return out.join(' ')
}

const PROFILE = [
  [0, 1.5], [35, 1.5], [70, 9], [105, 22], [145, 26], [195, 42],
  [240, 38], [290, 27], [335, 21], [372, 18], [400, 16],
]
const LAYERS = [
  { scale: 1, fill: '#3a76e4' },
  { scale: 0.8, fill: '#5b92ee' },
  { scale: 0.6, fill: '#86b0f4' },
  { scale: 0.4, fill: '#b2cdf8' },
  { scale: 0.2, fill: '#dde9fc' },
]
const MARKERS = [
  { x: 105, label: '40%' },
  { x: 195, label: '90%' },
  { x: 290, label: '40%' },
]

function FlowChart() {
  const cy = 62
  return (
    <svg viewBox="0 0 400 124" className="h-auto w-full" role="img" aria-label="Alerts narrowing from detection to containment">
      {LAYERS.map(({ scale, fill }) => {
        const top = PROFILE.map(([x, a]) => [x, cy - a * scale])
        const bottom = PROFILE.map(([x, a]) => [x, cy + a * scale]).reverse()
        return (
          <path
            key={scale}
            d={`M ${f(top[0])} ${curve(top)} L ${f(bottom[0])} ${curve(bottom)} Z`}
            fill={fill}
          />
        )
      })}
      {MARKERS.map(({ x, label }, i) => (
        <g key={i}>
          <line x1={x} y1="8" x2={x} y2="118" stroke="#ffffff" strokeWidth="1.6" />
          <rect x={x - 15} y={cy - 8} width="30" height="16" rx="8" fill="#3a3f55" />
          <text x={x} y={cy + 3} textAnchor="middle" fontSize="8" fill="#fff" fontFamily="Inter, sans-serif">
            {label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function ReportCard() {
  const d = STATS.report
  return (
    <CardShell className="overflow-hidden">
      <div className="flex items-center gap-2 text-[12px] text-[#2b2d3b]">
        <DocIcon />
        {d.title}
      </div>

      <div className="mt-5 flex gap-10">
        {d.totals.map((t) => (
          <div key={t.label}>
            <p className="text-[10px] text-[#6b6f86]">{t.label}</p>
            <p className="mt-1 text-[19px] leading-none tracking-tight text-[#262838]">{t.value}</p>
            <p className="mt-1.5 text-[9.5px] text-[#8a8ea6]">
              <span className="text-[#2f9e63]">↑ {t.change}</span> this month
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <FlowChart />
      </div>

      <div className="mt-1 flex justify-between pr-[30%] text-[9px] text-[#8a8ea6]">
        {d.stages.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </CardShell>
  )
}

/* ---------- floating digest panel ---------- */

function DigestPanel() {
  const d = STATS.digest
  return (
    <div className="rounded-2xl border border-white/90 bg-white/80 p-5 shadow-[0_24px_60px_-20px_rgba(60,70,140,0.35)] backdrop-blur-md">
      <div className="flex items-center justify-between">
        <h3 className="text-[15px] font-normal text-[#262838]">{d.title}</h3>
        <span className="rounded-lg border border-[#dde1f0] bg-white/70 px-2.5 py-1 text-[10px] text-[#6b6f86]">
          {d.date}
        </span>
      </div>

      <p className="mt-5 text-[9.5px] text-[#9a9eb4]">Active Investigations</p>

      <ul className="mt-3 space-y-0">
        {d.items.map((item, i) => (
          <li key={i} className="border-b border-[#e3e6f3] py-3.5 first:pt-1 last:border-b-0 last:pb-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] text-[#262838]">{item.title}</p>
              <StatPill status={item.status} />
            </div>
            <ul className="mt-2 space-y-0.5 text-[10px] leading-snug text-[#7a7e95]">
              {item.lines.map((l) => (
                <li key={l}>- {l}</li>
              ))}
            </ul>
            <p className="mt-2.5 text-[8.5px] text-[#a8abc0]">By Sentry AI · 2 hours ago</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- composition ---------- */

export default function DashboardMock() {
  return (
    <div className="relative mx-auto w-full max-w-[1180px] lg:pb-10">
      <div className="rounded-[22px] border border-white/80 bg-white/30 p-3 backdrop-blur-sm lg:pr-[31%]">
        <div className="grid gap-3 lg:grid-cols-2">
          <HeatmapCard />
          <ReportCard />
        </div>
      </div>

      {/* floats over the right side on desktop, stacks underneath on small screens */}
      <div className="mt-3 lg:absolute lg:-top-16 lg:right-3 lg:mt-0 lg:w-[32%]">
        <DigestPanel />
      </div>
    </div>
  )
}
