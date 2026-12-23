import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react'
import Container from '../layout/Container'
import Button from '../ui/Button'
import SocialLink from '../ui/SocialLink'
import CodeWall from '../ui/CodeWall'
import { siteConfig } from '../../data/siteConfig'

export default function Hero() {
  const reduce = useReducedMotion()

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  const fade = (delay = 0) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } }

  return (
    <section id="home" className="relative overflow-hidden">
      <CodeWall />
      <div className="pointer-events-none absolute inset-0 bg-void/55" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="flex min-h-[70vh] flex-col justify-center py-24 sm:py-28">
          <div className="max-w-2xl">
            <motion.p {...fade(0)} className="font-mono text-[11px] uppercase tracking-widest text-mut">
              {'//'} Athul.S — SYSTEM.OUT
              <span className="ml-2 inline-block h-[10px] w-[10px] animate-pulse bg-accent align-middle" />
            </motion.p>

            <motion.h1 {...fade(0.08)} className="mt-4 font-heading text-6xl leading-[0.9] tracking-wide text-fg sm:text-7xl lg:text-8xl">
              {siteConfig.name.replace(' ', ' ').toUpperCase()}
            </motion.h1>

            <motion.p {...fade(0.16)} className="mt-3 max-w-lg font-mono text-xs text-mut sm:text-sm">
              {siteConfig.tagline}
            </motion.p>

            <motion.div {...fade(0.32)} className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={() => go('projects')}>
                <ArrowRight size={16} />
                View Projects
              </Button>

              <Button
                as={siteConfig.links.resume ? 'a' : 'button'}
                href={siteConfig.links.resume || undefined}
                variant="secondary"
                disabled={!siteConfig.links.resume}
                {...(siteConfig.links.resume ? { download: true, external: true } : { title: 'Resume — coming soon' })}
              >
                <Download size={16} />
                Resume
              </Button>

              <SocialLink href={siteConfig.links.github} label="GitHub" variant="github" icon={<Github size={14} />} />
              <SocialLink href={siteConfig.links.linkedin} label="LinkedIn" variant="linkedin" icon={<Linkedin size={14} />} />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}