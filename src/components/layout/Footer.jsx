import { Github, Linkedin, Mail } from 'lucide-react'
import Container from './Container'
import { siteConfig } from '../../data/siteConfig'

function Social({ href, label, icon }) {
  if (!href) {
    return (
      <span
        title={`${label} — coming soon`}
        className="inline-flex cursor-not-allowed items-center opacity-40"
      >
        {icon}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="transition-transform hover:-translate-y-0.5"
    >
      {icon}
    </a>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-sm font-bold text-fg">
              {'//'}ATHUL_S<span className="text-accent">.01</span>
            </p>
            <p className="mt-2 font-mono text-xs text-mut">{siteConfig.designation}</p>
          </div>

          <div className="flex items-center gap-5 text-fg">
            <Social href={siteConfig.links.email || `mailto:${siteConfig.email}`} label="Email" icon={<Mail size={16} />} />
            <Social href={siteConfig.links.github} label="GitHub" icon={<Github size={16} />} />
            <Social href={siteConfig.links.linkedin} label="LinkedIn" icon={<Linkedin size={16} className="text-[#0A66C2]" />} />
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 font-mono text-[10px] uppercase tracking-widest text-mut sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name} — ALL_RIGHTS_RESERVED</p>
          <p>RUNNING ON_REACT_VITE_TAILWIND</p>
        </div>
      </Container>
    </footer>
  )
}