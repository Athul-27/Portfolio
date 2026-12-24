import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'
import { skills } from '../../data/skills'
import { siteConfig } from '../../data/siteConfig'
import { ExternalLink } from 'lucide-react'
import githubStats from '../../data/github-stats.json'
import { motion, useReducedMotion } from 'framer-motion'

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
  const reduce = useReducedMotion()
  const { repoCount, sourceRepoCount, login, languages } = githubStats
  const topLanguages = languages.slice(0, 6)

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

        <div className="mt-4 border border-white/10 bg-card transition-colors hover:border-accent/60">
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
              <span className="font-semibold text-fg">{repoCount} public repositories</span>
              <span className="text-dim">·</span>
              <span className="text-mut">{sourceRepoCount} with source</span>
            </div>

            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-dim">
              languages across my public repositories
            </div>
            <div className="flex h-2.5 w-full overflow-hidden bg-white/10">
{languages.map((lang, i) => (
                  reduce ? (
                    <div
                      key={lang.name}
                      className={`${LANG_COLORS[i % LANG_COLORS.length]} h-full`}
                      style={{ width: `${lang.percent}%`, minWidth: '3px' }}
                      title={`${lang.name}: ${lang.percent}%`}
                    />
                  ) : (
                    <motion.div
                      key={lang.name}
                      className={`${LANG_COLORS[i % LANG_COLORS.length]} h-full`}
                      style={{ width: 0, minWidth: '3px' }}
                      title={`${lang.name}: ${lang.percent}%`}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.5,
                        ease: 'power1.out',
                        delay: i * 0.08,
                      }}
                    />
                  )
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