import { lazy, Suspense } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'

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
        <Hero />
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
    </div>
  )
}