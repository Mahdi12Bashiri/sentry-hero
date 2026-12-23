import Logo from '../Logo'
import IsoSlab from '../IsoSlab'
import SiteLink from '../SiteLink'
import { LINKS } from '../../config/links'

// Shared frame for the login and sign-up pages:
// form on the left, the blue "hero" panel on the right (large screens only).
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen bg-[#ececf8] text-[#262838] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Left: the form */}
      <div className="flex flex-col px-6 py-6 md:px-11">
        <header className="flex items-center justify-between">
          <SiteLink to={LINKS.home} className="flex items-center gap-2 text-[#262838]">
            <Logo size={22} />
            <span className="text-[17px] font-medium tracking-tight">Sentry</span>
          </SiteLink>
          <SiteLink
            to={LINKS.home}
            className="text-[13px] text-[#6b6f86] transition-colors hover:text-[#262838]"
          >
            ← Back to site
          </SiteLink>
        </header>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <h1 className="text-[34px] font-normal leading-[1.05] tracking-[-0.035em]">{title}</h1>
          <p className="mt-3 text-[14px] text-[#6b6f86]">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-8 text-[13px] text-[#6b6f86]">{footer}</p>
        </div>
      </div>

      {/* Right: brand panel */}
      <aside className="hero-bg relative hidden overflow-hidden lg:block" aria-hidden="true">
        <div className="relative z-10 px-12 pt-24">
          <span className="inline-block rounded-[3px] border border-white/10 bg-white/[0.08] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wide text-white/85">
            SOC 2 Type II Certified
          </span>
          <p className="mt-8 text-[clamp(2rem,3.4vw,3.25rem)] font-normal leading-[0.98] tracking-[-0.04em]">
            <span className="block text-[#8d8d8d]">Investigated before</span>
            <span className="block text-white">it&apos;s a problem</span>
          </p>
        </div>
        <div className="pointer-events-none absolute -bottom-[2%] -right-[14%] w-[118%]">
          <IsoSlab className="h-auto w-full" />
        </div>
      </aside>
    </div>
  )
}
