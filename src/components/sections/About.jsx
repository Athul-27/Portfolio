import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import { siteConfig } from '../../data/siteConfig'

const focus = ['Software Engineering', 'Full-Stack', 'AI / ML', 'Backend APIs']
const bootChars = [
  { k: 'name', v: siteConfig.name },
  { k: 'role', v: siteConfig.designation },
  { k: 'education', v: 'MCA — VIT (2024–2026)' },
  { k: 'location', v: 'Bengaluru, India' },
  { k: 'focus', v: focus.slice(0, 2).join(', ') },
]

export default function About() {
  return (
    <section id="about" className="border-t border-white/10">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="01"
          title="About"
          subtitle="A quick look at who I am and how I work."
        />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="font-mono text-sm text-mut leading-relaxed">
              <p className="text-fg text-base">
              I&apos;m an <strong className="text-accent">Associate Software Engineer</strong> and MCA graduate with
              experience across software development, machine learning, deep learning, and
              full-stack application development.
              </p>
              <p className="mt-3">
              My interests sit at the intersection of building practical software and developing
              AI-driven applications. I like taking ambiguous, real-world problems and turning them
              into clean, reliable systems — from the database and API up to the interface.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {focus.map((f) => (
                  <Tag key={f} variant="chip-chiff">{f}</Tag>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-panel p-5">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-widest text-mut">
                <span>boot.config</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  RUNNING
                </span>
              </div>
              <div className="space-y-3">
                {bootChars.map((d) => (
                  <div key={d.k} className="flex items-baseline justify-between gap-2 border-b border-white/5 pb-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-mut">{d.k}</span>
                    <span className="font-mono text-xs text-fg">{d.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}