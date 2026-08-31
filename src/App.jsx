import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useLenis from './hooks/useLenis'
import Preloader from './components/ui/Preloader'
import Cursor from './components/ui/Cursor'
import ScrollProgress from './components/layout/ScrollProgress'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Ticker from './components/sections/Ticker'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Skills from './components/sections/Skills'
import AIToolkit from './components/sections/AIToolkit'
import Projects from './components/sections/Projects'
import Achievements from './components/sections/Achievements'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  // Lock scroll while the preloader runs
  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [loading])

  return (
    <div className="grain relative min-h-screen bg-ink text-slate-300">
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero ready={!loading} />
        <Ticker />
        <About />
        <Experience />
        <Skills />
        <AIToolkit />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
