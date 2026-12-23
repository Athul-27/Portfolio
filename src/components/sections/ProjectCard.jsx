import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import ProjectVisual from '../ui/ProjectVisual'
import { ArrowRight } from 'lucide-react'

function ProjectLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent transition-colors hover:text-fg"
    >
      <span>{label}</span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
        aria-hidden="true"
      />
    </a>
  )
}

export default function ProjectCard({ project, number }) {
  const title = project.title || 'Untitled Project'
  const subtitle = project.subtitle || ''
  const description = project.blurb || project.description || ''
  const tags = Array.isArray(project.tech) ? project.tech : []
  const category = project.category || ''

  return (
    <Reveal className="relative h-full overflow-hidden">
      <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-card transition-colors hover:border-accent/50">
        <div className="aspect-[5/2] border-b border-white/10">
          <ProjectVisual id={project.id} />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest">
            <span className="text-accent">PROJECT_{number}</span>
            {category && <span className="text-dim"> / {category}</span>}
          </p>

          <h3 className="font-heading text-xl font-bold tracking-tight text-fg">{title}</h3>
          {subtitle && (
            <p className="font-mono text-[11px] uppercase tracking-wide text-mut">{subtitle}</p>
          )}

          {description && (
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mut">{description}</p>
          )}

          {tags.length > 0 && (
            <div className="mt-4 flex max-w-max flex-wrap gap-2">
              {tags.map((tag, i) => (
                <Tag key={tag} variant={i % 2 === 0 ? 'chip' : 'chip-chiff'}>
                  {tag}
                </Tag>
              ))}
            </div>
          )}

          {(project.repo || project.demo) && (
            <div className="mt-5 flex flex-wrap gap-5">
              {project.repo && <ProjectLink href={project.repo} label="Repository" />}
              {project.demo && <ProjectLink href={project.demo} label="Live Demo" />}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}