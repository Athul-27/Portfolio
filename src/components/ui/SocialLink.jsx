import Button from './Button'

export default function SocialLink({
  href,
  label,
  icon,
  variant = 'secondary',
  className = '',
}) {
  if (!href) {
    return (
      <Button
        variant={variant}
        disabled
        title={`${label} — link coming soon`}
        className={className}
      >
        {icon}
        <span>{label}</span>
        <span className="font-mono text-[8px] text-white/40">sleeping</span>
      </Button>
    )
  }

  return (
    <Button as="a" href={href} external variant={variant} className={className}>
      {icon}
      <span>{label}</span>
    </Button>
  )
}