import Reveal from './Reveal'
import DashboardMock from './DashboardMock'
import SiteLink from './SiteLink'
import { LINKS } from '../config/links'

// The last section: a closing headline and a product dashboard preview.
export default function Closing() {
  return (
    <section className="relative z-10 px-6 pb-28 pt-20 text-[#262838] md:px-11 lg:pt-28">
      <Reveal>
        <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-normal leading-[1] tracking-[-0.04em]">
          <span className="block text-[#2b2d3b]">Your team already knows</span>
          {/* pb + negative mb: extends the gradient box downward so descenders (g, y, p) aren't clipped, without moving anything */}
          <span className="-mb-[0.2em] block bg-gradient-to-r from-[#6f9cff] to-[#3f6bff] bg-clip-text pb-[0.2em] text-transparent">
            something&apos;s wrong
          </span>
        </h2>
        <p className="mt-6 max-w-xl text-[14px] text-[#6b6f86]">
          Sentry turns that instinct into an investigation — automatically, the moment it&apos;s mentioned
        </p>
        {/* LINK: links.js → signalReceived */}
        <SiteLink
          to={LINKS.signalReceived}
          className="mt-7 inline-flex items-center gap-2 text-[13px] text-[#262838] transition-opacity hover:opacity-70"
        >
          Signal received
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </SiteLink>
      </Reveal>

      <Reveal delay={120} className="mt-24 lg:mt-28">
        <DashboardMock />
      </Reveal>
    </section>
  )
}
