import { useState } from 'react'
import Logo from './Logo'
import SiteLink from './SiteLink'
import { LINKS } from '../config/links'
import { u } from '../lib/u'

// Each item's destination comes from src/config/links.js
const links = [
  { label: 'Platform', to: LINKS.navPlatform, dropdown: true },
  { label: 'Integrations', to: LINKS.navIntegrations, dropdown: true },
  { label: 'Security', to: LINKS.navSecurity },
  { label: 'Company', to: LINKS.navCompany },
]

function Chevron({ className = 'ml-1 opacity-70', size = 8, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M1.5 3 4 5.5 6.5 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// `light` switches the navbar from the dark hero look to the light look
export default function Navbar({ light = false }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <DesktopNav light={light} />
      <MobileNav light={light} open={open} setOpen={setOpen} />
    </>
  )
}

/* ───────────────────────── Desktop (lg and up) ─────────────────────────
   One hairline-bordered bar split into three cells by vertical dividers:
   [ logo ] | [ links ] | [ Sign in · Get demo ]
   All sizes are in reference pixels (see u()). */
function DesktopNav({ light }) {
  const line = light ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.1)'
  const barBg = light ? 'rgba(255,255,255,0.3)' : 'transparent'
  const text = light ? 'text-slate-900' : 'text-white'
  const linkColor = light ? 'text-slate-600 hover:text-slate-900' : 'text-white/60 hover:text-white'
  const divider = { borderRight: `1px solid ${line}` }

  return (
    <header
      className="fixed z-30 hidden lg:block"
      style={{ top: u(6), left: u(8), right: u(2) }}
    >
      <nav
        className={`grid items-stretch backdrop-blur-[2px] transition-colors duration-500 ${text}`}
        style={{
          height: u(40),
          gridTemplateColumns: `${u(291)} ${u(311)} minmax(0,1fr)`,
          border: `1px solid ${line}`,
          background: barBg,
        }}
      >
        {/* cell 1: logo */}
        <div style={divider} className="flex items-center">
          {/* LINK: links.js → home (logo) */}
          <SiteLink to={LINKS.home} className="flex items-center" style={{ paddingLeft: u(7.5), gap: u(4) }}>
            <Logo size={24} className="shrink-0" style={{ width: u(24), height: u(24) }} />
            <span style={{ fontSize: u(17.5), letterSpacing: '-0.015em' }}>Sentry</span>
          </SiteLink>
        </div>

        {/* cell 2: links */}
        <ul style={{ ...divider, paddingLeft: u(35), gap: u(24) }} className="flex items-center">
          {links.map((l) => (
            <li key={l.label}>
              {/* LINK: links.js → navPlatform / navIntegrations / navSecurity / navCompany */}
              <SiteLink
                to={l.to}
                className={`flex items-center transition-colors ${linkColor}`}
                style={{ fontSize: u(9.3) }}
              >
                {l.label}
                {l.dropdown && (
                  <Chevron className="opacity-70" style={{ width: u(4.5), height: u(4.5), marginLeft: u(1.5) }} />
                )}
              </SiteLink>
            </li>
          ))}
        </ul>

        {/* cell 3: auth buttons */}
        <div className="flex items-center justify-end" style={{ paddingRight: u(4), gap: u(4) }}>
          {/* LINK: links.js → login ("Sign in") */}
          <SiteLink
            to={LINKS.login}
            className="flex items-center justify-center text-white transition-colors hover:bg-black"
            style={{
              width: u(51),
              height: u(30),
              borderRadius: u(2.5),
              fontSize: u(8.6),
              letterSpacing: '-0.03em',
              background: light ? '#262626' : '#2b2b2b',
            }}
          >
            Sign in
          </SiteLink>
          {/* LINK: links.js → demo ("Get demo") */}
          <SiteLink
            to={LINKS.demo}
            className="flex items-center justify-center bg-white text-black transition-colors hover:bg-white/85"
            style={{ width: u(64), height: u(30), borderRadius: u(2.5), fontSize: u(8.6), letterSpacing: '-0.03em' }}
          >
            Get demo
          </SiteLink>
        </div>
      </nav>
    </header>
  )
}

/* ───────────────────────── Mobile / tablet (below lg) ───────────────────────── */
function MobileNav({ light, open, setOpen }) {
  const cell = light
    ? 'border-white/70 bg-white/30 text-slate-900'
    : 'border-white/10 bg-black/60 text-white'
  const linkColor = light ? 'text-slate-600 hover:text-slate-900' : 'text-white/60 hover:text-white'

  return (
    <header className="fixed inset-x-0 top-0 z-30 px-1.5 pt-1.5 lg:hidden">
      <nav className="relative flex items-stretch justify-between">
        <div className="flex items-stretch">
          <SiteLink
            to={LINKS.home}
            className={`flex items-center gap-2 border px-3.5 py-2.5 backdrop-blur transition-colors duration-500 ${cell}`}
          >
            <Logo size={22} />
            <span className="text-[17px] font-medium tracking-tight">Sentry</span>
          </SiteLink>

          <ul
            className={`ml-1.5 hidden items-center gap-8 border border-l-0 px-8 backdrop-blur transition-colors duration-500 md:flex ${cell}`}
          >
            {links.map((l) => (
              <li key={l.label}>
                <SiteLink to={l.to} className={`flex items-center text-[13px] transition-colors ${linkColor}`}>
                  {l.label}
                  {l.dropdown && <Chevron />}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2 pr-px">
          <SiteLink
            to={LINKS.login}
            className="hidden h-[39px] items-center rounded-md bg-[#262626] px-4 text-[13px] text-white transition-colors hover:bg-black sm:flex"
          >
            Sign in
          </SiteLink>
          <SiteLink
            to={LINKS.demo}
            className="flex h-[39px] items-center rounded-md bg-white px-4 text-[13px] font-medium text-black transition-colors hover:bg-white/85"
          >
            Get demo
          </SiteLink>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`ml-1 rounded-md border p-2.5 transition-colors duration-500 md:hidden ${
              light ? 'border-slate-400/50 text-slate-900' : 'border-white/15 text-white'
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu (also holds "Sign in", which is hidden in the bar on small screens) */}
      {open && (
        <ul
          className={`mt-2 border p-4 backdrop-blur-md md:hidden ${
            light ? 'border-white/70 bg-white/70' : 'border-white/10 bg-black/85'
          }`}
        >
          {links.map((l) => (
            <li key={l.label}>
              <SiteLink
                to={l.to}
                className={`flex items-center py-2.5 text-sm ${light ? 'text-slate-700' : 'text-white/70'}`}
              >
                {l.label}
                {l.dropdown && <Chevron />}
              </SiteLink>
            </li>
          ))}
          <li className="sm:hidden">
            <SiteLink
              to={LINKS.login}
              className={`flex items-center py-2.5 text-sm font-medium ${light ? 'text-slate-900' : 'text-white'}`}
            >
              Sign in
            </SiteLink>
          </li>
        </ul>
      )}
    </header>
  )
}
