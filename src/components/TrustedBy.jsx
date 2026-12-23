// Customer logos row.
// Drop the official logo files into  src/assets/logos/  (vercel.svg, cursor.svg, coinbase.svg –
// SVG or PNG). They are loaded automatically, turned white and sized to the reference.
// Until a file exists, the neutral placeholder below is shown in that slot.

// every file in src/assets/logos → its URL
const files = import.meta.glob('../assets/logos/*.{svg,png}', { eager: true, query: '?url', import: 'default' })
const logoUrl = (key) =>
  Object.entries(files).find(([path]) => path.split('/').pop().replace(/\.\w+$/, '') === key)?.[1]


const clients = [
  {
    key: 'vercel',
    name: 'Vertex',
    mark: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 2.500 19 17.500H1L10 2.500Z" />
      </svg>
    ),
  },
  {
    key: 'cursor',
    name: 'CUBIC',
    mark: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true">
        <path d="M11 1.500 19.500 6.500v9.500L11 21 2.500 16V6.500L11 1.500Z" />
        <path d="M11 11 19.500 6.500M11 11 2.500 6.500M11 11v10" stroke="#3b5bff" strokeWidth="1.600" fill="none" />
      </svg>
    ),
  },
  {
    key: 'coinbase',
    name: 'coinbase', // plain-text stand-in until coinbase.svg is added to src/assets/logos/
    mark: null,
  },
]

export default function TrustedBy({ className = '' }) {
  return (
    <div className={className}>
      <p className="hx-trust-label mb-5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
        Trusted by security teams at
      </p>
      <ul className="hx-trust-list flex flex-wrap items-center gap-x-10 gap-y-4 text-white">
        {clients.map((c) => {
          const url = logoUrl(c.key)
          return (
            <li key={c.key} className="hx-trust-li flex items-center gap-2 font-semibold">
              {url ? (
                <img src={url} alt="" className="hx-logo-img h-5 w-auto brightness-0 invert" />
              ) : (
                <>
                  {c.mark}
                  <span className="text-[19px]">{c.name}</span>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
