import { useState, useMemo } from 'react'
import { Menu, X, Download, Github, Linkedin } from 'lucide-react'
import Container from '../layout/Container'
import Button from '../ui/Button'
import { siteConfig } from '../../data/siteConfig'
import { useActiveSection } from '../../lib/useActiveSection'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const ids = useMemo(() => siteConfig.nav.map((n) => n.id), [])
  const active = useActiveSection(ids)

  const go = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur">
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
                  className={`font-mono text-xs uppercase tracking-wider transition-colors ${
                    active === item.id ? 'text-accent' : 'text-mut hover:text-fg'
                  }`}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {'::'}{item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button
              as={siteConfig.links.resume ? 'a' : 'button'}
              href={siteConfig.links.resume || undefined}
              variant="secondary"
              disabled={!siteConfig.links.resume}
              {...(siteConfig.links.resume
                ? { download: true, external: true }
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
            </ul>
          </Container>
        </div>
      )}
    </header>
  )
}