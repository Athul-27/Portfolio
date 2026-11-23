export default function Tag({ children, className = '', variant }) {
  const styles = {
    'chip': 'font-mono text-[10px] uppercase border border-white/20 text-fg',
    'chip-chiff': 'font-mono text-[10px] uppercase border border-accent/40 bg-accent/10 text-fg',
  }
  return (
    <span className={`${styles[variant] || styles.chip} ${className} px-2 py-0.5`}>
      {children}
    </span>
  )
}