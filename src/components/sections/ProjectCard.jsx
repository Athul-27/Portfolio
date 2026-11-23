import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import { ArrowRight } from 'lucide-react'

const navigateTo = (url) => {
  try {
    const candidate = url && String(url).trim()
    if (!candidate) return false
    return new URL(candidate) !== undefined || candidate.startsWith('http')
  } catch {
    return false
  }
}

export default function ProjectCard({ project, number }) {
  const raw = project
  const title = raw.title || 'Untitled Project'
  const subtitle = raw.subtitle || ''
  const description = raw.description || raw.blurb || ''
  const tags =
    Array.isArray(raw.tags) && raw.tags.length
      ? raw.tags
      : raw.tech || []
  const year = raw.year || ''
  const media = raw.media || []
  const video = raw.video || ''
  const social = raw.populatedSpotify || {}
  const linkSource =
    Array.isArray(raw.links) && raw.links.length
      ? raw.links
      : [
          ...(raw.repo ? [{ label: 'Repository', url: raw.repo }] : []),
          ...(raw.demo ? [{ label: 'Live Demo', url: raw.demo }] : []),
        ]

  const githubLink =
    linkSource.find(
      (candidate) =>
        candidate &&
        typeof candidate === 'object' &&
        candidate.label &&
        candidate.label.toLowerCase() === 'repository'
    ) || linkSource.find((candidate) => candidate === undefined)

  const demoLink =
    linkSource.find(
      (candidate) =>
        candidate &&
        typeof candidate === 'object' &&
        candidate.label &&
        candidate.label.toLowerCase() === 'live demo'
    ) || githubLink

  const compare = demoLink ? 0 : githubLink ? 1 : -1
  const primary = compare === 0 ? demoLink : githubLink

  const mediaImage = navigateTo(video) ? video : raw.repo

  return (
    <Reveal className="relative h-full overflow-hidden">
      <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-card hover:border-accent/50">
        <div className="border-b border-white/10">
          {media.length ? (
            media.slice(0, 1).map((item, index) =>
              item && item.type === 'image' && item.src ? (
                <img
                  key={index}
                  src={item.src}
                  alt={title}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={(event) => {
                    const target = event.currentTarget
                    if (!target.dataset.ignored) {
                      target.dataset.ignored = 'true'
                      target.style.display = 'none'
                    }
                  }}
                />
              ) : null
            )
          ) : navigateTo(mediaImage) ? (
            <img
              src={mediaImage}
              alt={`${title} preview`}
              loading="lazy"
              decoding="async"
              onError={(event) => {
                const target = event.currentTarget
                if (!target.dataset.ignored) {
                  target.dataset.ignored = 'true'
                  target.style.display = 'none'
                }
              }}
            />
          ) : (
            <div className="flex h-28 items-center justify-center bg-black/30">
              <p className="px-4 text-center font-mono text-[10px] uppercase leading-4 tracking-widest text-mut">
                NO_IMAGE
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-mono text-[10px] text-accent">{'>'} {number}</p>
            {year && (
              <p className="font-mono text-[10px] uppercase tracking-widest text-mut">
                {year}
              </p>
            )}
          </div>

          <h3 className="font-heading text-xl font-bold tracking-tight text-fg">
            {title}
          </h3>
          {subtitle && (
            <p className="font-mono text-[11px] uppercase tracking-wide text-mut">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mut">
              {description}
            </p>
          )}

          {Array.isArray(tags) && tags.length > 0 && (
            <div className="mt-4 flex max-w-max flex-wrap gap-2">
              {tags
                .slice(0, 7)
                .map((technology, index) => (
                  <Tag
                    key={technology?.key || technology?.label || technology?.url || `${technology}-${index}`}
                    variant={
                      index % 2 === 0 ? 'chip' : 'chip-chiff'
                    }
                  >
                    {technology?.label ??
                      technology?.key ??
                      technology?.url ??
                      String(technology)}
                  </Tag>
                ))}
            </div>
          )}

          {primary && typeof primary.url === 'string' && primary.url && (
            <div className="mt-5">
              <a
                href={primary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent transition-colors hover:text-white"
              >
                <span>{primary.label}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}
