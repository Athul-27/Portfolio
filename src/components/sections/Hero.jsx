import { createTimeline, scrambleText } from 'animejs'
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react'
import Container from '../layout/Container'
import Button from '../ui/Button'
import SocialLink from '../ui/SocialLink'
import CodeWall from '../ui/CodeWall'
import { siteConfig } from '../../data/siteConfig'
import { prefersReduced, useAnimeScope } from '../../lib/motion'

const SCRAMBLE_CHARS = 'A-Z0-9#%&*+/<>_='
const ENTRY_STYLE = { '--anim-y': '20px' }

export default function Hero() {
  const root = useAnimeScope(() => {
    createTimeline({ defaults: { duration: 550, ease: 'out(4)' } })
      .add('.hero-label', { opacity: [0, 1], y: [20, 0] }, 0)
      .add(
        '.hero-name',
        {
          innerHTML: scrambleText({
            chars: SCRAMBLE_CHARS,
            duration: 1600,
            cursor: true,
          }),
          opacity: [0, 1],
          y: [20, 0],
          duration: 1600,
        },
        250
      )
      .add('.hero-tagline', { opacity: [0, 1], y: [20, 0] }, 700)
      .add('.hero-cta', { opacity: [0, 1], y: [20, 0] }, 950)
  })

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' })
  }

  return (
    <section id="home" ref={root} className="relative overflow-hidden">
      <CodeWall />
      <div className="pointer-events-none absolute inset-0 bg-void/55" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="flex min-h-[70vh] flex-col justify-center py-24 sm:py-28">
          <div className="max-w-2xl">
            <p
              className="hero-label anim-init font-mono text-[11px] uppercase tracking-widest text-mut"
              style={ENTRY_STYLE}
            >
              {'//'} Athul.S — SYSTEM.OUT
              <span className="ml-2 inline-block h-[10px] w-[10px] animate-pulse bg-accent align-middle" aria-hidden="true" />
            </p>

            <h1
              className="hero-name anim-init mt-4 font-heading text-6xl leading-[0.9] tracking-wide text-fg sm:text-7xl lg:text-8xl"
              style={ENTRY_STYLE}
            >
              {siteConfig.name.replace(' ', ' ').toUpperCase()}
            </h1>

            <p
              className="hero-tagline anim-init mt-3 max-w-lg font-mono text-xs text-mut sm:text-sm"
              style={ENTRY_STYLE}
            >
              {siteConfig.tagline}
            </p>

            <div className="hero-cta anim-init mt-8 flex flex-wrap items-center gap-3" style={ENTRY_STYLE}>
              <Button variant="primary" onClick={() => go('projects')}>
                <ArrowRight size={16} />
                View Projects
              </Button>

              <Button
                as={siteConfig.links.resume ? 'a' : 'button'}
                href={siteConfig.links.resume || undefined}
                variant="secondary"
                disabled={!siteConfig.links.resume}
                {...(siteConfig.links.resume ? { download: true } : { title: 'Resume — coming soon' })}
              >
                <Download size={16} />
                Resume
              </Button>

              <SocialLink href={siteConfig.links.github} label="GitHub" variant="github" icon={<Github size={14} />} />
              <SocialLink href={siteConfig.links.linkedin} label="LinkedIn" variant="linkedin" icon={<Linkedin size={14} />} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}