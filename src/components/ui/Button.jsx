
export default function Button({ as, href, variant = 'primary', disabled = false, external = false, className = '', children, ...rest }) {
  const variants = {
    primary: 'bg-accent text-void border-accent hover:border-accent/50',
    secondary: 'border-white/20 text-fg hover:border-white/50',
    yellow: 'bg-[#ffd033] text-void border-[#ffd033] hover:border-[#ffd033]/50',
  }

  const classes = `inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs font-semibold transition-colors ${variants[variant]} ${className}`

  const isLink = !disabled && !!href
  if (isLink) {
    const Tag = as || 'a'
    const linkProps =
      Tag === 'a'
        ? { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
        : {}
    return (
      <Tag className={classes} {...linkProps} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <button type="button" className={classes} disabled={disabled} aria-disabled={disabled} {...rest}>
      {children}
    </button>
  )
}