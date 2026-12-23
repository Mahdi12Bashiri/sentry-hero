// ====================================================================
//  EVERY CLICKABLE DESTINATION IN THE SITE LIVES IN THIS FILE
//
//  How to use it:
//   • Internal page  → start with "/"        e.g. '/pricing'
//   • External site  → start with "https://" e.g. 'https://docs.example.com'
//   • '#'            → NOT SET YET. The element is clickable but does nothing.
//                      (In development, hovering it shows a "link not set" tooltip.)
//
//  The comment next to each line says where that link appears on the page.
//  To make a new page: add a <Route> in src/App.jsx, then point a link here.
// ====================================================================

export const LINKS = {
  // ---- Pages that already exist -------------------------------------
  home: '/', //          Logo (navbar + auth pages) and "Back to site"
  login: '/login', //    Navbar "Sign in" button, and links on the sign-up page
  signup: '/signup', //  "Create account" link on the login page

  // ---- Navbar (home page) -------------------------------------------
  navPlatform: '#', //      "Platform" menu item
  navIntegrations: '#', //  "Integrations" menu item
  navSecurity: '#', //      "Security" menu item
  navCompany: '#', //       "Company" menu item
  demo: '#', //             "Get demo" button (white button, top right)

  // ---- Hero section (blue, top of the home page) --------------------
  earlyAccess: '/signup', //  "Get Early Access" button + its arrow button

  // ---- Features section (four cards) --------------------------------
  learnMore: '#', //  "Learn more →" link under the cards

  // ---- Closing section (dashboard preview) --------------------------
  signalReceived: '#', //  "Signal received →" link under the headline

  // ---- Login / Sign-up pages ----------------------------------------
  forgotPassword: '#', //  "Forgot password?" link on the login page
  terms: '#', //           "Terms" link in the sign-up checkbox
  privacy: '#', //         "Privacy Policy" link in the sign-up checkbox

  // ---- Where to go after the form succeeds --------------------------
  afterLogin: '/', //   after a successful login   (e.g. '/dashboard')
  afterSignup: '/', //  after a successful sign-up (e.g. '/welcome')
}
