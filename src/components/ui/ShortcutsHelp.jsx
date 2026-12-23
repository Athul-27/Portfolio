import { motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

function Key({ children }) {
  return (
    <kbd className="inline-flex min-w-[1.75rem] items-center justify-center border border-white/15 bg-card px-2 py-1 font-mono text-[11px] text-fg">
      {children}
    </kbd>
  )
}

const extraRows = [
  { keys: ['T'], desc: 'Cycle theme' },
  { keys: ['W'], desc: 'Toggle code wall' },
  { keys: ['?'], desc: 'Toggle this help' },
  { keys: ['Esc'], desc: 'Close' },
]

export default function ShortcutsHelp({ onClose }) {
  const reduce = useReducedMotion()

  const navRows = siteConfig.nav.map((item, i) => ({
    keys: [String(i + 1)],
    desc: `Jump to ${item.label.toLowerCase()}`,
  }))
  const rows = [...navRows, ...extraRows]

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 bg-void/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
        className="relative w-full max-w-md border border-white/10 bg-panel shadow-tech-lg"
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-panel px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-mut">
            <span className="text-accent">::</span>
            <span>keymap</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-accent/80" />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shortcuts help"
              className="text-mut transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul className="px-4 py-3">
          {rows.map((row) => (
            <li
              key={row.desc}
              className="flex items-center justify-between gap-4 border-b border-white/5 py-2.5 last:border-b-0"
            >
              <span className="flex items-center gap-1.5">
                {row.keys.map((k) => (
                  <Key key={k}>{k}</Key>
                ))}
              </span>
              <span className="font-mono text-xs text-mut">{row.desc}</span>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-dim">
          {'//'} press ? to toggle &middot; esc to close
        </div>
      </motion.div>
    </motion.div>
  )
}