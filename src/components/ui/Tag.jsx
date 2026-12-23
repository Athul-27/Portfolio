export default function Tag({ children, className = '', variant }) {
  const styles = {
    'chip': 'font-mono text-[10px] uppercase border border-white/20 text-fg transition-colors hover:border-white/50',
    'chip-chiff': 'font-mono text-[10px] uppercase border border-accent/40 bg-accent/10 text-fg transition-colors hover:border-accent/70 hover:bg-accent/20',
  }
  return (
    <span className={`${styles[variant] || styles.chip} ${className} px-2 py-0.5`}>
      {children}
    </span>
  )
}