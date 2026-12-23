import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Closing from '../components/Closing'
import PageBackground from '../components/PageBackground'
import useScrollProgress from '../hooks/useScrollProgress'

export default function HomePage() {
  // 0 at the top of the page → 1 once the hero has scrolled away
  const progress = useScrollProgress()

  useEffect(() => {
    document.title = "Sentry — Investigated before it's a problem"
  }, [])

  return (
    <main className="relative overflow-x-clip">
      <PageBackground progress={progress} />
      <Navbar light={progress > 0.65} />
      <Hero progress={progress} />
      <Features progress={progress} />
      <Closing />
    </main>
  )
}
