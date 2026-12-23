import { lazy, Suspense, useCallback, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import ShortcutsHelp from './components/ui/ShortcutsHelp'
import { useTheme } from './lib/useTheme'
import { useHotkeys } from './lib/useHotkeys'
import { siteConfig } from './data/siteConfig'

const About = lazy(() => import('./components/sections/About'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Experience = lazy(() => import('./components/sections/Experience'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Education = lazy(() => import('./components/sections/Education'))
const Certifications = lazy(() => import('./components/sections/Certifications'))
const Contact = lazy(() => import('./components/sections/Contact'))

function SectionFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <span className="font-mono text-xs uppercase tracking-widest text-mut">
        loading...
      </span>
    </div>
  )
}

export default function App() {
  const [wallMode, setWallMode] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const { theme, setTheme, themes } = useTheme()

  const goSection = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }, [])

  const bindings = {}
  siteConfig.nav.forEach((item, i) => {
    bindings[String(i + 1)] = () => goSection(item.id)
  })
  bindings.t = () => setTheme(themes[(themes.indexOf(theme) + 1) % themes.length])
  bindings.w = () => setWallMode((v) => !v)
  bindings['?'] = () => setHelpOpen((v) => !v)
  bindings.Escape = () => setHelpOpen(false)
  useHotkeys(bindings)

  return (
    <div className="min-h-screen bg-void font-sans text-fg">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:border border-accent focus:bg-accent focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero wallMode={wallMode} onToggleWall={() => setWallMode((v) => !v)} />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </Suspense>
      </main>

      <Footer />

      {helpOpen && <ShortcutsHelp onClose={() => setHelpOpen(false)} />}
    </div>
  )
}