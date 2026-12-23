# Sentry Hero

A React landing page recreated from a cybersecurity SaaS design. Built with Vite, React 19, Tailwind CSS 4 and React Router.

## Getting started

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

To build and preview the production version:

```bash
npm run build
npm run preview
```

## Project structure

- `src/components/Hero.jsx`: the main hero section
- `src/components/Navbar.jsx`: the top navigation bar
- `src/components/IsoSlab.jsx`: the isometric glass slab, drawn as inline SVG
- `src/components/TrustedBy.jsx`: the customer logo row
- `src/config/links.js`: all site links in one place
- `src/index.css`: styles, including the desktop sizing rules

## Customer logos

Place the logo files in `src/assets/logos/` using these exact names:

- `vercel.svg`
- `cursor.svg`
- `coinbase.svg`

If a file is missing, a plain-text placeholder is shown in its slot. Logos are turned white automatically.

> Note: these logos belong to their respective companies. They are used here for demonstration purposes only.
