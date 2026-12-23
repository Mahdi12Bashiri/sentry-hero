const clamp = (v) => Math.min(1, Math.max(0, v))
const smooth = (v) => {
  const x = clamp(v)
  return x * x * (3 - 2 * x)
}

// Three fixed layers (bottom → top): the light page, a vivid blue wash, and
// the dark hero. Scrolling goes black → blue → light, so the middle of the
// transition stays blue instead of turning muddy grey.
export default function PageBackground({ progress }) {
  const hero = 1 - smooth(progress / 0.5)
  const blue = Math.min(smooth(progress / 0.3), 1 - smooth((progress - 0.55) / 0.45))

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="light-bg absolute inset-0" />
      <div className="mid-bg absolute inset-0" style={{ opacity: blue }} />
      <div className="hero-bg absolute inset-0" style={{ opacity: hero }} />
    </div>
  )
}
