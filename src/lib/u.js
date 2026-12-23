// "u" = one pixel of the 912 px-wide reference design, scaled to the current window.
// u(8.5) → calc(var(--u) * 8.5)   (--u is defined in index.css)
export const u = (n) => `calc(var(--u) * ${n})`
