export default function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-10 sm:mb-14">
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
      <motion.span
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--hex-accent)] transition-transform duration-700 ease-out transform-origin-0_0"
        style={{ transform: 'scaleX(0)' }}
        whileInView={{ transform: 'scaleX(1)' }}
        viewport={{ once: true, amount: 0.2 }}
        role="presentation"
      />
    </div>
  )
}