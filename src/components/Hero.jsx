import IsoSlab from './IsoSlab'
import TrustedBy from './TrustedBy'
import SiteLink from './SiteLink'
import { LINKS } from '../config/links'

function Badges() {
  return (
    <div className="hx-badges flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wide">
      <span className="hx-badge flex items-center rounded-[3px] border border-white/10 bg-white/[0.08] px-2.5 py-1.5 text-white/85">
        SOC 2 Type II Certified
      </span>
      <span className="hx-badge flex items-center gap-1.5 rounded-[3px] border border-white/10 bg-black/40 px-2.5 py-1.5 text-white/85">
        <span className="text-white/45">Status:</span>
        <span className="hx-dot animate-pulse-dot inline-block h-1.5 w-1.5 bg-[#7dff9b]" />
        Monitoring
      </span>
    </div>
  )
}

// Colours measured pixel-by-pixel from the reference design:
//  • left half  → diagonal gradient (113°): light sky-blue → blue → royal blue
//  • arrow half → one flat royal blue
//  • the two halves touch (no gap); each has its own rounded corners, which
//    creates the little notch you see between them
function CtaButton() {
  return (
    <div className="hx-cta flex h-12 items-stretch">
      {/* LINK: links.js → earlyAccess (both halves of the button) */}
      <SiteLink
        to={LINKS.earlyAccess}
        style={{ background: 'linear-gradient(113deg, #8cbefe 0%, #365cfe 65%, #203be5 100%)' }}
        className="hx-cta-l flex items-center rounded-[7px] px-5 text-[14px] text-white/90 transition-[filter] hover:brightness-110"
      >
        Get Early Access
      </SiteLink>
      <SiteLink
        to={LINKS.earlyAccess}
        aria-label="Get early access"
        className="hx-cta-r flex w-12 items-center justify-center rounded-[7px] bg-[#1f3be6] text-white/90 transition-[filter] hover:brightness-125"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </SiteLink>
    </div>
  )
}

// `progress` (0 → 1) is how far the page has scrolled away from the hero.
// The white hero text fades out faster than the background turns light,
// so it never sits unreadable on the pale background.
export default function Hero({ progress = 0 }) {
  const fade = Math.min(1, Math.max(0, 1 - progress * 1.8))

  return (
    <section className="relative flex min-h-screen flex-col overflow-x-clip">
      {/* Isometric slab. Desktop (lg+): placed in "reference pixels" (--u, see index.css) so it sits exactly
          where it does in the design – 140u from the top, its right edge 118u past the window's right edge.
          Below lg it floats under the text instead. */}
      <div
        style={{ opacity: fade }}
        className="pointer-events-none absolute bottom-[10%] left-[-35.5%] z-0 w-[190%] sm:left-[-10%] sm:w-[120%] lg:bottom-auto lg:left-auto lg:right-[calc(var(--u)*-118)] lg:top-[calc(var(--u)*140)] lg:w-[calc(var(--u)*700)]"
      >
        <IsoSlab className="h-auto w-full" />
      </div>

      <div
        style={{ opacity: fade, pointerEvents: fade < 0.1 ? 'none' : 'auto' }}
        className="relative z-10 flex flex-1 flex-col justify-between hx-wrap px-6 pb-8 pt-28 md:px-[42px]"
      >
        <div>
          <Badges />

          <h1 className="hx-h1 mt-10 text-[clamp(2.5rem,5.7vw,4.6rem)] font-normal leading-[0.95] tracking-[-0.045em]">
            <span className="block text-[#8d8d8d]">Investigated before</span>
            <span className="block text-white">it&apos;s a problem</span>
          </h1>

          <p className="hx-sub mt-6 max-w-md text-[14px] text-white/55">
            Navigate every incident with real-time, actionable detection
          </p>

          <div className="hx-cta-wrap mt-8">
            <CtaButton />
          </div>
        </div>

        <TrustedBy className="hx-trust mt-24" />
      </div>
    </section>
  )
}
