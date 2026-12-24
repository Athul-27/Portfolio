import { Mail, Github, Linkedin } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import SocialLink from '../ui/SocialLink'
import { siteConfig } from '../../data/siteConfig'

export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 bg-void">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="07"
          title="Contact"
          subtitle="Open to software engineering and AI/ML opportunities and interesting conversations."
        />

        <Reveal>
          <div className="relative overflow-hidden border border-white/10 bg-panel p-6 sm:p-10">
            <div className="absolute inset-0 grid-row opacity-30" aria-hidden="true" />

            <p className="relative mb-4 font-mono text-xs uppercase tracking-widest text-mut">
              {'//'} 07.contact — CONNECTION_ESTABLISHED
            </p>

            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <h3 className="font-mono text-2xl font-bold text-fg sm:text-3xl">
                  Let&apos;s build something <span className="text-accent">unbreakable</span>.
                </h3>
                <p className="mt-3 max-w-xl text-sm text-mut sm:text-base">
                  Whether it&apos;s a full-stack role, an AI/ML project, or just a question about
                  something on this page — I&apos;d love to hear from you. Drop me a line any time.
                </p>
                <div className="mt-6">
                  <Button as="a" href={`mailto:${siteConfig.email}`} variant="primary">
                    <Mail size={14} />
                    {siteConfig.email}
                  </Button>
                </div>
              </div>

              <div className="border border-white/10 bg-card p-5">
                <p className="mb-4 font-mono text-xs uppercase tracking-widest text-mut">{'//'} ELSEWHERE</p>
                <div className="flex flex-col gap-3">
                  <SocialLink
                    href={siteConfig.links.github}
                    label="GitHub"
                    variant="github"
                    icon={<Github size={14} />}
                  />
                  <SocialLink
                    href={siteConfig.links.linkedin}
                    label="LinkedIn"
                    variant="linkedin"
                    icon={<Linkedin size={14} />}
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}