import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'
import { skills } from '../../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 bg-[#050505] relative">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="02"
          title="Skills"
          subtitle="Tools and technologies I use to build things — no fake progress bars, just the stack."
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
      </Container>
    </section>
  )
}