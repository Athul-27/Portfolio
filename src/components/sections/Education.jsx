import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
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

        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((ed, i) => (
            <Reveal key={i} delay={i * 0.08} className="h-full">
              <div className="border border-white/10 bg-card p-6 hover:border-accent/40 transition-colors h-full">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-mut">
                    {'::'} {ed.period}
                  </span>
                  <span className="border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-fg">
                    CGPA: {ed.result}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-fg">
                  {ed.degree}
                </h3>
                <p className="mt-1 text-sm text-mut">{ed.institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}