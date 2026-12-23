// Four line-art isometric illustrations for the Features cards.
//
// They are drawn in the coordinate space of the reference design enlarged 4×
// (every drawing lives in the same 760 × 720 box), so measurements taken from
// the reference can be used directly. Because all four share one box, they all
// render at the same scale and line up with each other automatically.
//
// Reading guide:
//   Slab   – a flat isometric plate (top face + two side faces)
//   Grid   – a square grid of dots lying on a plate
//   Guide  – faint dotted vertical line
//   Floor  – faint diamond drawn on the ground under everything

const R = 0.568 // isometric height-to-width ratio of a diamond

const FACE = '#edeef8' // plates are filled with (almost) the page colour
const INK = '#6a6d84' // outline colour
const SW = 1.9 // outline width
const BLUE = '#4f73f6'
const BLUE_SOFT = '#dbe2f7'
const GUIDE = '#b4b8ce'
const FLOOR = '#c4c8dd'
const SHADOW = '#c9cbd4'
const GREY_DOT = '#d0d3e3'

const P = (...pts) => pts.map((p) => p.join(',')).join(' ')

/* ---------- building blocks ---------- */

function Slab({ cx, cy, w, t, sw = SW }) {
  const h = w * R
  const T = [cx, cy - h]
  const Rt = [cx + w, cy]
  const B = [cx, cy + h]
  const L = [cx - w, cy]
  return (
    <g fill={FACE} stroke={INK} strokeWidth={sw} strokeLinejoin="round">
      <polygon points={P(L, B, [B[0], B[1] + t], [L[0], L[1] + t])} />
      <polygon points={P(B, Rt, [Rt[0], Rt[1] + t], [B[0], B[1] + t])} />
      <polygon points={P(T, Rt, B, L)} />
    </g>
  )
}

// A flat "puddle" of colour on a plate's top face
function Spot({ cx, cy, w, k = 0.431, fill = BLUE_SOFT }) {
  return <ellipse cx={cx} cy={cy} rx={w * k} ry={w * k * R} fill={fill} />
}

// n × n dots laid out on the isometric plane
function Grid({ cx, cy, n = 5, sx, r, fill }) {
  const dots = []
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      dots.push(
        <circle
          key={`${i}-${j}`}
          cx={cx + (i - j) * sx}
          cy={cy + (i + j - (n - 1)) * sx * R}
          r={r}
          fill={fill}
        />,
      )
    }
  }
  return <g>{dots}</g>
}

// Five little blue dots running along a plate's front-right edge
function EdgeDots({ bx, by }) {
  return (
    <g fill="#3f63f0">
      {[0, 1, 2, 3, 4].map((k) => {
        const dx = -6 + 12.5 * k
        return <circle key={k} cx={bx + dx} cy={by - 12 - R * (dx + 6)} r={3.3} />
      })}
    </g>
  )
}

function Guide({ x, y1, y2 }) {
  return (
    <line
      x1={x}
      y1={y1}
      x2={x}
      y2={y2}
      stroke={GUIDE}
      strokeWidth="1.5"
      strokeDasharray="1.5 5.5"
      strokeLinecap="round"
    />
  )
}

// Faint ground diamond; only the parts outside the objects end up visible.
function Floor({ L, B, Rt }) {
  // the back corner is hidden behind the objects, so it only needs to be roughly right
  const T = [B[0] + 3, (L[1] + Rt[1]) / 2 - (B[1] - (L[1] + Rt[1]) / 2)]
  return (
    <polygon
      points={P(L, T, Rt, B)}
      fill="none"
      stroke={FLOOR}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  )
}

const Svg = ({ children, label, shift = 0 }) => (
  <svg viewBox="0 0 760 720" className="h-auto w-full" role="img" aria-label={label}>
    <g transform={`translate(${shift} 0)`}>{children}</g>
  </svg>
)

/* ---------- 1. Every layer, accounted for ---------- */

export function StackIllustration() {
  const x = 360
  const w = 225
  const t = 28
  const centers = [168, 288, 356, 444, 520] // top → bottom

  return (
    <Svg label="Five stacked layers" shift={50}>
      {/* ground */}
      <Floor L={[80, 578]} B={[352, 716]} Rt={[640, 553]} />
      <polygon
        points={P([x - w - 6, 560], [x - 6, 560 + w * R], [x + w - 6, 560], [x - 6, 560 - w * R])}
        fill={SHADOW}
        opacity="0.6"
      />

      {/* dotted guides at the left and right corners */}
      <Guide x={x - w} y1={190} y2={540} />
      <Guide x={x + w} y1={190} y2={540} />

      {/* plates, from the bottom one up */}
      {[...centers].reverse().map((cy, k) => {
        const idx = centers.length - 1 - k
        return (
          <g key={cy}>
            <Slab cx={x} cy={cy} w={w} t={t} />
            <EdgeDots bx={x} by={cy + w * R} />
            {idx === 1 && (
              // ring left on the second plate by the top one
              <ellipse cx={x + 2} cy={283} rx={97} ry={55} fill="none" stroke="#d4d7e7" strokeWidth="1.6" />
            )}
          </g>
        )
      })}

      {/* highlight on the top plate */}
      <Spot cx={x + 2} cy={166} w={w} />
      <Grid cx={x} cy={165} n={5} sx={9.6} r={2.4} fill={BLUE} />
    </Svg>
  )
}

/* ---------- 2. Investigates, not just flags ---------- */

export function TraceIllustration() {
  const w = 111
  const t = 25
  const S1 = [207, 126]
  const S2 = [425, 272]
  const S3 = [205, 478]
  const S4 = [317, 608]

  const faint = (c) => <Grid cx={c[0]} cy={c[1] - 4} n={5} sx={9} r={2.2} fill={GREY_DOT} />

  return (
    <Svg label="An alert traced back through connected plates" shift={24}>
      {/* ground */}
      <Floor L={[40, 572]} B={[318, 718]} Rt={[600, 555]} />
      <polygon points="100,574 192,522 292,548 292,566 205,626" fill={SHADOW} opacity="0.55" />

      {/* dotted guides */}
      <Guide x={97} y1={150} y2={470} />
      <Guide x={208} y1={215} y2={412} />
      <Guide x={316} y1={300} y2={545} />
      <Guide x={428} y1={362} y2={582} />
      <Guide x={540} y1={296} y2={535} />

      {/* plates */}
      <Slab cx={S4[0]} cy={S4[1]} w={w} t={t} />
      <Spot cx={S4[0]} cy={S4[1]} w={w} k={0.405} />
      <Grid cx={S4[0]} cy={S4[1]} n={3} sx={7} r={1.8} fill="#8fa5f3" />

      <Slab cx={S3[0]} cy={S3[1]} w={w} t={t} />
      {faint(S3)}
      <Slab cx={S2[0]} cy={S2[1]} w={w} t={t} />
      {faint(S2)}
      <Slab cx={S1[0]} cy={S1[1]} w={w} t={t} />
      {faint(S1)}

      {/* the trace: two isometric routes with a dot at each end */}
      <g fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <polyline points="268,170 294,183 294,208 358,246" />
        <polyline points="365,320 340,333 338,334 338,508 298,530 268,517" />
      </g>
      <g fill={BLUE}>
        <circle cx="268" cy="170" r="5" />
        <circle cx="365" cy="320" r="5" />
        <circle cx="268" cy="517" r="5" />
      </g>
    </Svg>
  )
}

/* ---------- 3. From thousands down to one ---------- */

// Top-face centres of the 16 small cubes (a 4×4 grid seen from the side)
const CUBES = [
  [337, 112],
  [272, 147], [400, 149],
  [210, 185], [337, 187], [463, 187],
  [145, 225], [272, 225], [400, 232], [527, 232],
  [210, 262], [337, 269], [463, 279],
  [272, 309], [400, 317],
  [337, 355],
]

export function FunnelIllustration() {
  const cx = 330
  const cy = 425
  const w = 224
  const height = 140
  const h = w * R
  const L = [cx - w, cy]
  const Rt = [cx + w, cy]
  const T = [cx, cy - h]
  const B = [cx, cy + h]

  return (
    <Svg label="Many signals reduced to one" shift={60}>
      {/* ground */}
      <Floor L={[58, 572]} B={[330, 715]} Rt={[618, 556]} />

      {/* dotted guides from the tile cloud down to the block */}
      <Guide x={L[0]} y1={240} y2={cy} />
      <Guide x={Rt[0]} y1={245} y2={cy - 6} />

      {/* the big block */}
      <g fill={FACE} stroke={INK} strokeWidth={SW} strokeLinejoin="round">
        <polygon points={P(L, B, [B[0], B[1] + height], [L[0], L[1] + height])} />
        <polygon points={P(B, Rt, [Rt[0], Rt[1] + height], [B[0], B[1] + height])} />
        <polygon points={P(T, Rt, B, L)} />
      </g>
      <Spot cx={cx - 4} cy={cy - 3} w={w} k={0.438} />
      <ellipse cx={cx - 4} cy={cy - 5} rx="9" ry="5" fill={BLUE} />
      <g fill={BLUE}>
        <circle cx="345" cy="672" r="3.2" />
        <circle cx="355" cy="666" r="3.2" />
        <circle cx="365" cy="661" r="3.2" />
      </g>

      {/* the small tiles (back to front) */}
      {[...CUBES]
        .sort((a, b) => a[1] - b[1])
        .map(([x, y]) => (
          <Slab key={`${x}-${y}`} cx={x} cy={y} w={33} t={17} sw={1.6} />
        ))}
    </Svg>
  )
}

/* ---------- 4. Gets sharper with every case ---------- */

export function LoopIllustration() {
  return (
    <Svg label="Plates feeding back into the model">
      {/* ground */}
      <Floor L={[128, 548]} B={[400, 695]} Rt={[688, 516]} />

      {/* the orbit: open at the top, tucked behind the plates at the bottom */}
      <path
        d="M290 218 A310 164 0 1 0 527 218"
        fill="none"
        stroke="#aeb2c8"
        strokeWidth="1.8"
      />
      <circle cx="290" cy="218" r="4.5" fill="#b9bccd" />
      <circle cx="527" cy="218" r="4.5" fill="#b9bccd" />
      <circle cx="98" cy="370" r="6.5" fill={BLUE} />
      <circle cx="718" cy="370" r="6.5" fill={BLUE} />

      {/* big plate */}
      <Slab cx={410} cy={475} w={225} t={55} />
      <Grid cx={402} cy={478} n={5} sx={18.4} r={3.2} fill={GREY_DOT} />
      <g fill={BLUE}>
        <circle cx="415" cy="632" r="3.2" />
        <circle cx="425" cy="628" r="3.2" />
        <circle cx="435" cy="622" r="3.2" />
      </g>

      {/* two small plates */}
      <Slab cx={402} cy={300} w={112} t={26} />
      <Grid cx={402} cy={300} n={5} sx={10} r={2.6} fill="#6a89f3" />
      <Slab cx={402} cy={82} w={112} t={26} />
      <Grid cx={402} cy={78} n={5} sx={10} r={2.6} fill="#6a89f3" />
    </Svg>
  )
}
