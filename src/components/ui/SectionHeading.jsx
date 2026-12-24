import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeading({ index, title, subtitle }) {
  const reduce = useReducedMotion()
  const underlineClasses =
    'absolute bottom-0 left-0 right-0 h-0.5 bg-[rgb(var(--hex-accent))] origin-left'

  return (
    <div className="mb-10 sm:mb-14 relative">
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
      {reduce ? (
        <span className={underlineClasses} aria-hidden="true" />
      ) : (
        <motion.span
          className={underlineClasses}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
      )}
    </div>
  )
}