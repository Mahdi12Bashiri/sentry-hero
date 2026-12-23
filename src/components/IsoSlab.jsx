import { useId } from 'react'

// Glass "benchmark" slab, drawn as inline SVG.
//
// Everything is measured from the reference screenshot (912 × 627) and the SVG uses
// that screenshot's own pixel space as its coordinate system – so Hero.jsx can place
// it by simply multiplying with the page scale (`--u`).
//
//   top face   T(650.6,248.2)  R(813.5,342)  B(641,441)  L(479.5,346.9)
//   thickness  43   (the side faces fade from a bright rim to the dark under-plate)
//   inner plate = top face scaled to 77.5 %
//   under-plate = darker diamond, centre (647.5,383.4)
//
// The slab is translucent glass: its look comes from white / dark overlays on top of
// the hero background, not from solid colours.

const C = [646.2, 344.5] // centre of the top face
const T = [650.6, 248.2]
const R = [813.5, 342]
const B = [641, 441]
const L = [479.5, 346.9]
const THICK = 43

const scale = (p, f) => [C[0] + (p[0] - C[0]) * f, C[1] + (p[1] - C[1]) * f]
const pts = (...ps) => ps.map((p) => p.join(',')).join(' ')
const down = (p, d = THICK) => [p[0], p[1] + d]

const INNER = [T, R, B, L].map((p) => scale(p, 0.775))

// Dots sit a little inside each corner
const DOTS = [
  [650.5, 255],
  [803, 341.5],
  [488.5, 348],
  [641.5, 436],
]

// Thin wavy "signal" line on the plate
const CURVE_POINTS = [
  [583, 313], [578, 320], [573, 326], [577, 331], [587, 332], [600, 329], [615, 324],
  [630, 318], [645, 314], [655, 312], [662, 313], [666, 317], [664, 323], [660, 328], [657, 334],
  [659, 339], [655, 344], [649, 350], [643, 357], [638, 365], [633, 372], [633, 377], [637, 381],
  [646, 382], [656, 380], [666, 377], [676, 374], [682, 374], [685, 378], [683, 384], [679, 389],
  [679, 392],
]
// Catmull-Rom → cubic Bézier so the line is perfectly smooth
const curvePath = (() => {
  const P = CURVE_POINTS
  let d = `M${P[0][0]} ${P[0][1]}`
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)]
    const p1 = P[i]
    const p2 = P[i + 1]
    const p3 = P[Math.min(i + 2, P.length - 1)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`
  }
  return d
})()

// Faint floating "planes" around the slab: hairline edges + tiny captions
const SLOPE_DEG = 30
const GUIDE_STROKE = 'rgba(255,255,255,'

export default function IsoSlab({ className = '', viewBox = '330 140 700 520' }) {
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${n}-${uid}`

  return (
    <svg
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label="Isometric security benchmarks platform"
      style={{ overflow: 'visible' }}
    >
      <defs>
        {/* top face: sky-blue at the front corner → deep blue at the back corner (fitted to the reference) */}
        <linearGradient id={id('top')} gradientUnits="userSpaceOnUse" x1="614" y1="262" x2="678" y2="427">
          <stop offset="0" stopColor="#2547ff" />
          <stop offset="1" stopColor="#81b2fe" />
        </linearGradient>
        {/* side faces: bright rim that fades into a dark base. Vectors run perpendicular to each top edge. */}
        <linearGradient id={id('left')} gradientUnits="userSpaceOnUse" x1={L[0]} y1={L[1]} x2={L[0] - 18.6} y2={L[1] + 32}>
          <SideStops />
        </linearGradient>
        <linearGradient id={id('right')} gradientUnits="userSpaceOnUse" x1={B[0]} y1={B[1]} x2={B[0] + 18.6} y2={B[1] + 32.3}>
          <SideStops />
        </linearGradient>
        {/* rim highlight fading downwards along the vertical corner edges */}
        <linearGradient id={id('edge')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* captions that fade out at one end */}
        <linearGradient id={id('fade')} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={id('fadeMask')} maskUnits="userSpaceOnUse" x="330" y="400" width="100" height="80">
          <rect x="330" y="400" width="100" height="80" fill={`url(#${id('fade')})`} />
        </mask>
      </defs>

      {/* ───────────── floor: faint planes (stay still while the slab floats) ───────────── */}
      <g fill="none" strokeWidth="0.8" strokeLinejoin="round">
        {/* near diamond right under the slab */}
        <polygon points="645.5,254 869.3,380 637.3,513.3 421.7,388.3" stroke={`${GUIDE_STROKE}0.20)`} />
        {/* plane behind the slab ("ALERT TRENDS") */}
        <polyline points="510,306.7 648.3,230.7 775,301.7" stroke={`${GUIDE_STROKE}0.12)`} />
        {/* plane to the upper-left ("COVERAGE BENCHMARKS") */}
        <polyline points="436,242 475,262 565,314" stroke={`${GUIDE_STROKE}0.12)`} />
        <polyline points="510,253 601.7,200 690,149" stroke={`${GUIDE_STROKE}0.12)`} />
        {/* long edge running off to the top-right */}
        <polyline points="741.7,200 880,280 1010,355" stroke={`${GUIDE_STROKE}0.16)`} />
        <polyline points="770,316.7 883,253 1010,180" stroke={`${GUIDE_STROKE}0.12)`} />
        {/* lower-left planes */}
        <polyline points="400,528 550,443" stroke={`${GUIDE_STROKE}0.18)`} />
        <polyline points="400,458 461,495 543,540 650,602" stroke={`${GUIDE_STROKE}0.16)`} />
        {/* lower-right plane */}
        <polyline points="745,430 815,470 900,520" stroke={`${GUIDE_STROKE}0.14)`} />
      </g>

      {/* tiny captions along the plane edges */}
      <g
        fontFamily="Inter, ui-sans-serif, sans-serif"
        fontSize="6.4"
        fontWeight="500"
        letterSpacing="0.9"
        fill="#fff"
        fillOpacity="0.1"
      >
        <text transform={`translate(648 240) rotate(${SLOPE_DEG})`}>ALERT TRENDS</text>
        <text transform={`translate(484 274) rotate(${SLOPE_DEG})`}>COVERAGE BENCHMARKS</text>
        <text transform={`translate(779 441) rotate(${SLOPE_DEG})`}>MTTR TRENDS</text>
        <text transform={`translate(582 553) rotate(${SLOPE_DEG})`}>PIPELINE HEALTH</text>
        <g mask={`url(#${id('fadeMask')})`}>
          <text transform={`translate(346 426) rotate(${SLOPE_DEG})`}>RESPONSE BENCHMARKS</text>
        </g>
      </g>

      {/* ───────────── dark under-plate: the slab's shadow ───────────── */}
      <polygon points="647.5,271.8 838.3,383.4 647.5,495 456.7,383.4" fill="#000096" fillOpacity="0.17" />

      {/* ───────────── the slab ───────────── */}
      <g className="animate-float-slab">
        {/* side faces */}
        <polygon points={pts(L, B, down(B), down(L))} fill={`url(#${id('left')})`} />
        <polygon points={pts(B, R, down(R), down(B))} fill={`url(#${id('right')})`} />

        {/* top face */}
        <polygon points={pts(T, R, B, L)} fill={`url(#${id('top')})`} />

        {/* bright rim along the two front edges + corner edges */}
        <polyline points={pts(L, B, R)} fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.3" strokeLinejoin="round" />
        {[L, B, R].map((p, i) => (
          <rect key={i} x={p[0] - 0.55} y={p[1]} width="1.1" height="26" fill={`url(#${id('edge')})`} />
        ))}

        {/* inner plate outline */}
        <polygon points={pts(...INNER)} fill="none" stroke="#fff" strokeOpacity="0.36" strokeWidth="0.8" strokeLinejoin="round" />

        {/* signal line */}
        <path d={curvePath} fill="none" stroke="#fff" strokeOpacity="0.34" strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round" />

        {/* label lying on the plate's front-left edge */}
        <g transform="translate(578 379.3) rotate(30)">
          <rect x="-45.5" y="-6.4" width="91" height="12.8" rx="2" fill="#fff" fillOpacity="0.2" />
          <text
            textAnchor="middle"
            y="2.3"
            fontFamily="Inter, ui-sans-serif, sans-serif"
            fontSize="6"
            fontWeight="500"
            letterSpacing="0.2"
            fill="#fff"
            fillOpacity="0.9"
          >
            SECURITY BENCHMARKS
          </text>
        </g>

        {/* corner dots */}
        {DOTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" />
        ))}
      </g>
    </svg>
  )
}

function SideStops() {
  return (
    <>
      <stop offset="0" stopColor="#c3deff" stopOpacity="0.62" />
      <stop offset="0.07" stopColor="#bedcff" stopOpacity="0.48" />
      <stop offset="0.21" stopColor="#bedcff" stopOpacity="0.32" />
      <stop offset="0.35" stopColor="#bedcff" stopOpacity="0.2" />
      <stop offset="0.49" stopColor="#bedcff" stopOpacity="0.12" />
      <stop offset="0.63" stopColor="#78a0ff" stopOpacity="0.07" />
      <stop offset="0.77" stopColor="#3c5ac8" stopOpacity="0.1" />
      <stop offset="0.9" stopColor="#2846a0" stopOpacity="0.14" />
      <stop offset="1" stopColor="#284696" stopOpacity="0.15" />
    </>
  )
}
