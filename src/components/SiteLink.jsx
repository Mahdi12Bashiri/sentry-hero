import { Link } from 'react-router-dom'

// One component for every link in the site. Give it a value from src/config/links.js:
//   <SiteLink to={LINKS.login}>Sign in</SiteLink>
//
//  "/page"          → in-app navigation (no page reload)
//  "https://..."    → normal external link
//  "#" (or empty)   → placeholder: clickable, does nothing yet
export default function SiteLink({ to, children, ...props }) {
  // Placeholder link, not configured yet
  if (!to || to === '#') {
    return (
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        title={import.meta.env.DEV ? 'Link not set yet — edit src/config/links.js' : undefined}
        data-link-unset=""
        {...props}
      >
        {children}
      </a>
    )
  }

  // External or special links
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }

  // Internal page
  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  )
}
