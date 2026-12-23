import Reveal from './Reveal'
import SiteLink from './SiteLink'
import { LINKS } from '../config/links'
import {
  StackIllustration,
  TraceIllustration,
  FunnelIllustration,
  LoopIllustration,
} from './Illustrations'

const cards = [
  {
    log: 'LOG 01',
    title: 'Every layer, accounted for',
    text: 'Built from patterns seen across thousands of real security incidents — not a generic rule',
    Art: StackIllustration,
  },
  {
    log: 'LOG 02',
    title: 'Investigates, not just flags',
    text: "Sentry doesn't stop at detection — it traces the alert back to its root cause automatically",
    Art: TraceIllustration,
  },
  {
    log: 'LOG 03',
    title: 'From thousands down to one',
    text: 'Thousands of signals come in. What reaches your team is only what genuinely needs their judgment',
    Art: FunnelIllustration,
  },
  {
    log: 'LOG 04',
    title: 'Gets sharper with every case',
    text: "Every investigation feeds back into the model — tomorrow's triage is faster than today's",
    Art: LoopIllustration,
  },
]

// `progress` (0 → 1) fades the heading in while the background turns light.
export default function Features({ progress = 0 }) {
  const headingOpacity = Math.min(1, Math.max(0, (progress - 0.5) / 0.4))

  return (
    <section className="relative z-10 flex min-h-screen flex-col px-6 pb-16 pt-28 text-[#262838] md:px-11 lg:pt-32">
      <div style={{ opacity: headingOpacity }} className="transition-opacity duration-150">
        <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-normal leading-[1] tracking-[-0.04em]">
          <span className="block text-[#2b2d3b]">Built for the alerts</span>
          {/* pb + negative mb: extends the gradient box downward so descenders (g, y, p) aren't clipped, without moving anything */}
          <span className="-mb-[0.2em] block bg-gradient-to-r from-[#7fb0ff] to-[#4f74ff] bg-clip-text pb-[0.2em] text-transparent">
            that actually matter
          </span>
        </h2>
        <p className="mt-6 max-w-xl text-[14px] text-[#6b6f86]">
          Sentry clears the noise so your team can focus on real threats
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 pl-px pt-px sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ log, title, text, Art }, i) => (
          <Reveal key={log} delay={i * 90} className="-ml-px -mt-px">
            <article className="group h-full border border-[#cdd3ec]/60 bg-white/20 p-6 transition-colors duration-300 hover:bg-white/45">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#9fb5ff]">{log}</p>
              <div className="mt-1 w-full transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                <Art />
              </div>
              <h3 className="mt-6 text-[14px] font-normal text-[#262838]">{title}</h3>
              <p className="mt-3 max-w-[230px] text-[11.5px] leading-relaxed text-[#7a7e95]">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* LINK: links.js → learnMore */}
      <SiteLink
        to={LINKS.learnMore}
        className="mt-10 inline-flex w-fit items-center gap-2 text-[13px] text-[#262838] transition-opacity hover:opacity-70"
      >
        Learn more
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </SiteLink>
    </section>
  )
}
