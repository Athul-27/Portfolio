import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import { experience } from '../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-white/10 relative">
      <Container className="py-16 sm:py-24">
        <div className="mb-10 sm:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-sm tracking-wide text-accent">{'//'} 03.experience.jsx</span>
            <span className="h-px w-12 bg-white/30" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">Experience</h2>
          <p className="mt-3 max-w-2xl text-sm text-mut sm:text-base">What I've been working on professionally.</p>
        </div>

        <div className="relative pl-8">
          <span
            className="absolute bottom-2 left-[3px] top-2 w-[2px] bg-white/40"
            aria-hidden="true"
          />

          {experience.map((item, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="relative pb-10 last:pb-0">
                <div
                  className={`absolute left-[-33px] top-1 h-4 w-4 border border-accent ${
                    item.current ? 'bg-accent' : 'bg-void'
                  }`}
                  aria-hidden="true"
                />
                {item.current && (
                  <span
                    className="absolute left-[-38px] top-[-4px] h-7 w-7 border border-accent/30"
                    aria-hidden="true"
                  />
                )}

                <div className="border border-white/10 bg-card p-5 sm:p-6 hover:border-accent/40 transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="flex flex-wrap items-center gap-2 font-mono text-base font-semibold text-fg">
                      {item.role}
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-normal uppercase tracking-widest text-accent">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          Current
                        </span>
                      )}
                    </h3>
                    {(item.org || item.period) && (
                      <p className="font-mono text-[11px] uppercase tracking-wider text-mut">
                        {item.org || item.period}
                        {item.org && item.period ? ' · ' : ''}
                        {item.period}
                      </p>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-mut line-clamp-3">{item.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-xs text-fg sm:text-sm">
                        <span
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-accent"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex max-w-max flex-wrap gap-2">
                    {item.tech.map((t, idx) => (
                      <Tag key={t} variant={idx % 2 === 0 ? 'chip' : 'chip-chiff'}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}