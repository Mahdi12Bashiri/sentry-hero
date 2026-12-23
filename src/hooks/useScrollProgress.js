import { useEffect, useState } from 'react'

// Returns a number from 0 to 1: how far the user has scrolled through
// the first screen (ratio = fraction of the viewport height).
export default function useScrollProgress(ratio = 0.85) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0

    const update = () => {
      raf = 0
      const distance = window.innerHeight * ratio
      const value = window.scrollY / distance
      setProgress(Math.min(1, Math.max(0, value)))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ratio])

  return progress
}
