import { useRef } from 'react'
import { animate, createDrawable, onScroll } from 'animejs'
import { useAnimeScope } from '../../lib/motion'

export default function SectionHeading({ index, title, subtitle }) {
  const svgRef = useRef(null)

  const root = useAnimeScope(() => {
    const [drawable] = createDrawable(svgRef.current, 0, 0)
    if (!drawable) return
    animate(drawable, {
      draw: ['0 0', '0 1'],
      duration: 700,
      ease: 'out(4)',
      autoplay: onScroll({ target: svgRef.current, repeat: false }),
    })
  })

  return (
    <div ref={root} className="mb-10 sm:mb-14 relative">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-sm tracking-wide text-accent sm:text-base">
          {'//'} {index}.md
        </span>
        <span className="h-px w-12 bg-white/30" aria-hidden="true" />
      </div>
      <h2 className="font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm text-mut sm:text-base">{subtitle}</p>
      )}
      <svg
        ref={svgRef}
        className="absolute bottom-0 left-0 h-0.5 w-full"
        viewBox="0 0 100 2"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="1"
          x2="100"
          y2="1"
          strokeWidth="2"
          style={{ stroke: 'rgb(var(--hex-accent))' }}
        />
      </svg>
    </div>
  )
}