import Container from '../layout/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { education } from '../../data/education'

export default function Education() {
  return (
    <section id="education" className="border-t border-white/10 bg-panel/30">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="05"
          title="Education"
          subtitle="Where I built my foundations in computing."
        />

        <div className="relative pl-8">
          <span
            className="absolute bottom-2 left-[3px] top-2 w-[2px] bg-white/40"
            aria-hidden="true"
          />

          {education.map((ed, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="relative pb-10 last:pb-0">
                <div
                  className="absolute left-[-33px] top-1 h-4 w-4 border border-accent bg-void"
                  aria-hidden="true"
                />

                <div className="border border-white/10 bg-card p-5 sm:p-6 hover:border-accent/40 transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-fg sm:text-xl">
                      {ed.degree}
                    </h3>
                    <span className="border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-fg">
                      {ed.result}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-mut">{ed.institution}</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-mut">
                    {ed.period}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
