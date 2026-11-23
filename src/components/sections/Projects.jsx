import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/10 bg-[#050505]">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="04"
          title="Projects"
          subtitle="A mix of AI/ML research systems and full-stack engineering builds."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} number={String(i + 1).padStart(2, '0')} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}