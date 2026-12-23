import { lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Code2, Download, Github, Linkedin, Cpu, Bot, Database, Server } from 'lucide-react'
import Container from '../layout/Container'
import Button from '../ui/Button'
import SocialLink from '../ui/SocialLink'
import { siteConfig } from '../../data/siteConfig'

const CodeWall = lazy(() => import('../ui/CodeWall'))

const animeTile = [
  { icon: Cpu, label: 'CPU', val: 65, className: 'border-accent/40 bg-accent/10' },
  { icon: Bot, label: 'MODEL', val: 98, className: 'border-skill/40 bg-skill/10' },
  { icon: Database, label: 'SQL', val: 72, className: 'border-accent/40 bg-accent/10' },
  { icon: Server, label: 'API', val: 89, className: 'border-skill/40 bg-skill/10' },
]

export default function Hero({ wallMode = false, onToggleWall }) {
  const reduce = useReducedMotion()

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  const fade = (delay = 0) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } }

  const wallToggle = onToggleWall && (
    <button
      type="button"
      onClick={onToggleWall}
      aria-pressed={wallMode}
      title={wallMode ? 'Switch to classic hero' : 'Switch to code wall hero'}
      className="absolute right-5 top-6 z-20 inline-flex items-center gap-2 border border-white/15 bg-panel/80 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-mut backdrop-blur transition-colors hover:border-accent hover:text-accent sm:right-8"
    >
      <Code2 size={13} aria-hidden="true" />
      {wallMode ? 'classic' : 'code wall'}
    </button>
  )

  return (
    <section id="home" className="relative overflow-hidden">
      {wallMode ? (
        <>
          <Suspense fallback={null}>
            <CodeWall />
          </Suspense>
          <div className="pointer-events-none absolute inset-0 bg-void/55" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" aria-hidden="true" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 module-grid opacity-50" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent" aria-hidden="true" />
        </>
      )}

      {wallToggle}

      <Container className="relative z-10">
        <div className={wallMode ? 'flex min-h-[70vh] flex-col justify-center py-24 sm:py-28' : 'py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center'}>
          {/* LEFT: hero copy & controls */}
          <div className={wallMode ? 'max-w-2xl' : ''}>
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

            {!wallMode && (
              <motion.div {...fade(0.24)} className="mt-6 border border-white/10 bg-white/[0.02] p-4 font-mono text-xs text-mut">
                <p className="text-[11px] uppercase tracking-widest text-mut">{'//'} PROFILE_RADIUS: THE_CO</p>
                <p className="mt-1">{siteConfig.intro}</p>
              </motion.div>
            )}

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

          {/* RIGHT: render panel (classic mode only) */}
          {!wallMode && (
            <motion.div {...fade(0.16)} className="mt-10 lg:mt-0">
              <div className="border border-white/10 bg-panel p-4">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-widest text-mut">
                  <span>render_canvas.jsx</span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/40" />
                    <span className="h-2 w-2 rounded-full bg-white/40" />
                    <span className="h-2 w-2 rounded-full bg-accent/80" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {animeTile.map((t, i) => (
                    <motion.div
                      key={t.label}
                      {...fade(0.4 + i * 0.08)}
                      className={`flex flex-col gap-2 border p-3 ${t.className}`}
                    >
                      <t.icon size={16} className="text-fg/90" />
                      <span className="font-mono text-[10px] uppercase text-fg/70">{t.label}</span>
                      <span className="font-mono text-sm font-bold text-fg">{t.val}%</span>
                      <div className="h-1 w-full overflow-hidden bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${t.val}%` }}
                          transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                          className="h-full bg-accent"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Log ticker */}
                <div className="mt-4 border border-white/10 bg-black/40 p-3 font-mono text-[10px] leading-5 text-mut">
                  {`> renderSystem.start();\n> loading module: hero.jsx...\n> > style: "dark_anime_engine"\n> > tag: "AI_ML titan"`}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}