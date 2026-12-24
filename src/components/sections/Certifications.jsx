import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'
import { certifications } from '../../data/certifications'

export default function Certifications() {
  return (
    <section id="certifications" className="border-t border-white/10 bg-panel/40">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="06"
          title="Certifications"
          subtitle="Focused, hands-on credentials."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c) => (
            <div key={c.title} className="border border-white/10 bg-card p-5 hover:border-accent/40 transition-colors">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">{'//'}CERTIFIED</p>
                {c.period && (
                  <span className="font-mono text-[10px] text-mut">{c.period}</span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-bold text-fg">{c.title}</h3>
              {c.issuer && <p className="mt-1 font-mono text-xs text-mut">{c.issuer}</p>}
              <p className="mt-2 text-sm leading-relaxed text-mut">{c.detail}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {c.tech.map((t) => (
                  <Tag key={t} variant="chip">{t}</Tag>
                ))}
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto font-mono text-[10px] uppercase tracking-widest text-accent hover:text-accent/80"
                  >
                    verify →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}