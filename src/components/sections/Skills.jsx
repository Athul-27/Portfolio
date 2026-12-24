import { useRef } from 'react'
import { animate, onScroll, stagger } from 'animejs'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'
import { skills } from '../../data/skills'
import { siteConfig } from '../../data/siteConfig'
import { ExternalLink } from 'lucide-react'
import githubStats from '../../data/github-stats.json'
import { useAnimeScope } from '../../lib/motion'

// Ordered theme tokens for the language segments. accent-1 is a CSS variable
// (--hex-accent-1) but not a registered Tailwind color, so it is referenced
// via an arbitrary value — still theme-aware, no hardcoded hex.
const LANG_COLORS = [
  'bg-accent',
  'bg-skill',
  'bg-exp',
  'bg-proj',
  'bg-cert',
  'bg-edu',
  'bg-hero',
  'bg-[rgb(var(--hex-accent-1))]',
]

export default function Skills() {
  const { repoCount, sourceRepoCount, login, languages } = githubStats
  const topLanguages = languages.slice(0, 6)

  const barRef = useRef(null)

  const root = useAnimeScope(() => {
    animate('.skill-seg', {
      width: (el) => getComputedStyle(el).getPropertyValue('--seg-w').trim(),
      duration: 600,
      ease: 'out(4)',
      delay: stagger(80),
      autoplay: onScroll({ target: barRef.current, enter: 'bottom 15%', repeat: false }),
      onComplete: (self) => {
        self.animatables.forEach(({ target }) => {
          target.classList.remove('seg-init')
          target.style.width = ''
        })
      },
    })

    self.root.querySelectorAll('.stat-count').forEach((el, i) => {
      const final = parseFloat(el.dataset.value)
      if (isNaN(final)) return
      const state = { v: 0 }
      animate(state, {
        v: final,
        duration: 1200,
        ease: 'out(4)',
        delay: i * 150,
        autoplay: onScroll({ target: el, repeat: false }),
        onUpdate: () => {
          el.textContent = String(Math.round(state.v))
        },
      })
    })
  })

  return (
    <section id="skills" className="border-t border-white/10 bg-void relative">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="02"
          title="Skills"
          subtitle="Tools and technologies I use to build things — real language data from my public repos, not vanity progress bars."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <div key={group.category} className="border border-white/10 bg-card p-4 transition-colors hover:border-accent/60">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-fg">{group.category}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item} variant="chip-chiff">{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div ref={root} className="mt-4 border border-white/10 bg-card transition-colors hover:border-accent/60">
          <div className="flex items-center justify-between border-b border-white/10 bg-panel px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-accent/70" />
              </span>
              <span className="font-mono text-[11px] tracking-wide text-fg">github:{login}</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-dim">--stats</span>
          </div>

          <div className="p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
              <span className="font-semibold text-fg">
                <span className="stat-count" data-value={repoCount}>{repoCount}</span> public repositories
              </span>
              <span className="text-dim">·</span>
              <span className="text-mut">
                <span className="stat-count" data-value={sourceRepoCount}>{sourceRepoCount}</span> with source
              </span>
            </div>

            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-dim">
              languages across my public repositories
            </div>
            <div ref={barRef} className="flex h-2.5 w-full overflow-hidden bg-white/10">
              {languages.map((lang, i) => (
                <div
                  key={lang.name}
                  className={`${LANG_COLORS[i % LANG_COLORS.length]} skill-seg seg-init h-full`}
                  style={{ '--seg-w': `${lang.percent}%`, minWidth: '3px' }}
                  title={`${lang.name}: ${lang.percent}%`}
                />
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
              {topLanguages.map((lang, i) => (
                <span key={lang.name} className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${LANG_COLORS[i % LANG_COLORS.length]}`} />
                  <span className="font-mono text-[11px] text-fg">{lang.name}</span>
                  <span className="font-mono text-[11px] text-mut">{lang.percent}%</span>
                </span>
              ))}
            </div>

            <div className="mt-4">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:text-fg"
              >
                View profile
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}