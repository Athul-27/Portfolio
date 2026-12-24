import { useState, useMemo, useRef, useEffect } from 'react'
import { Menu, X, Download, Github, Linkedin, Palette, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { animate, spring } from 'animejs'
import Container from '../layout/Container'
import Button from '../ui/Button'
import { siteConfig } from '../../data/siteConfig'
import { useActiveSection } from '../../lib/useActiveSection'
import { useTheme, THEME_OPTIONS } from '../../lib/useTheme'
import { prefersReduced } from '../../lib/motion'

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center justify-center border p-2 transition-colors ${
          open ? 'border-accent text-accent' : 'border-white/20 text-mut hover:border-accent hover:text-accent'
        }`}
      >
        <Palette size={14} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 w-44 border border-white/10 bg-panel shadow-tech-lg"
            role="menu"
            aria-label="Theme"
          >
            {THEME_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="menuitemradio"
                aria-checked={theme === t.id}
                onClick={() => { setTheme(t.id); setOpen(false) }}
                className={`flex w-full items-center gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                  theme === t.id ? 'bg-accent/10 text-accent' : 'text-mut hover:bg-white/5 hover:text-fg'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: t.swatch }}
                  aria-hidden="true"
                />
                <span className="flex-1 text-left">{'::'} {t.label}</span>
                {theme === t.id && <Check size={12} aria-hidden="true" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const ids = useMemo(() => siteConfig.nav.map((n) => n.id), [])
  const active = useActiveSection(ids)
  const { theme, setTheme } = useTheme()

  const go = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' })
  }

  const showLine = (e) => {
    if (prefersReduced()) return
    const line = e.currentTarget.querySelector('[data-nav-line]')
    if (line) animate(line, { scaleX: 1, duration: 500, ease: spring({ bounce: 0.4 }) })
  }

  const hideLine = (e) => {
    if (prefersReduced()) return
    const line = e.currentTarget.querySelector('[data-nav-line]')
    if (!line) return
    const isActive = e.currentTarget.getAttribute('aria-current') === 'true'
    animate(line, { scaleX: isActive ? 1 : 0, duration: 300, ease: 'out(4)' })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-void/80 backdrop-blur">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go('home') }}
            className="font-mono text-sm font-bold text-fg tracking-tight"
            aria-label="Athul S — home"
          >
            <span className="font-mono text-accent">{'//'}</span>
            {'ATHUL_S'}
            <span className="text-accent">_01</span>
          </a>

          <ul className="hidden items-center gap-6 md:flex">
            {siteConfig.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); go(item.id) }}
                  onMouseEnter={showLine}
                  onMouseLeave={hideLine}
                  onFocus={showLine}
                  onBlur={hideLine}
                  className={`relative font-mono text-xs uppercase tracking-wider transition-colors ${
                    active === item.id ? 'text-accent' : 'text-mut hover:text-fg'
                  }`}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  <span className="relative">{'::'}{item.label}</span>
                  <span
                    data-nav-line
                    className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-[rgb(var(--hex-accent))]"
                    style={{ transform: active === item.id ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeSwitcher />
            <Button
              as={siteConfig.links.resume ? 'a' : 'button'}
              href={siteConfig.links.resume || undefined}
              variant="secondary"
              disabled={!siteConfig.links.resume}
              {...(siteConfig.links.resume
                ? { download: true }
                : { title: 'Resume — coming soon' })}
            >
              <Download size={14} />
              Resume
            </Button>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 border border-white/10 bg-panel px-3 py-2 font-mono text-[10px] tracking-wider text-fg md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>
      </Container>

      {open && (
        <div className="border-t border-white/10 bg-panel/95 backdrop-blur md:hidden">
          <Container>
            <ul className="flex flex-col gap-2 p-4">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => { e.preventDefault(); go(item.id) }}
                    className={`block border-l-2 pl-3 font-mono text-xs uppercase tracking-wider ${active===item.id?'border-accent text-accent':'border-white/10 text-mut'}`}
                  >
                    {'::'}{item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-white/10 pt-3">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-dim">
                  {'::'} theme
                </span>
                <div className="flex gap-2">
                  {THEME_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      aria-label={`Switch to ${t.label} theme`}
                      aria-pressed={theme === t.id}
                      className={`flex h-8 w-8 items-center justify-center border transition-colors ${
                        theme === t.id ? 'border-accent' : 'border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: t.swatch }}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  )
}