'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

const linkClass = 'inline-flex items-center gap-1.5 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-cyan'

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 sm:px-12 lg:px-24 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <FadeIn><p className="font-mono text-xs text-cyan mb-3 uppercase tracking-widest text-center">01 / Education</p></FadeIn>
        <FadeIn delay={0.1}><h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance text-center">What I&apos;ve learned.</h2></FadeIn>
        <FadeIn delay={0.2}>
          <div className="p-6 rounded-lg border border-border bg-card flex flex-col items-stretch justify-between gap-8 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-foreground">Rutgers University, New Brunswick</h3>
              <p className="text-sm text-muted-foreground mt-0.5">Bachelor&apos;s Degree in Computer Science</p>
              <div className="mt-6">
                <p className="text-xs font-mono text-cyan uppercase tracking-wider mb-2">Activities</p>
                <ul className="flex flex-col gap-4 list-disc pl-4 text-xs leading-relaxed text-muted-foreground marker:text-cyan">
                  <li>
                    <div className="flex flex-col gap-1">
                      <p className="font-mono text-foreground">Muslim Tech Collaborative (MTC)</p>
                      <p><span className="font-medium text-foreground">Hackathons:</span> Participated in the first two MTC hackathons of the Rutgers (New Brunswick) chapter.</p>
                      <p><span className="font-medium text-foreground">Community:</span> Connected with the larger MTC community across the USA.</p>
                      <p className="flex flex-wrap gap-x-4 gap-y-2">
                        <a href="https://mtcrutgers.com" target="_blank" rel="noopener noreferrer" className={linkClass}><ExternalLink size={12} aria-hidden="true" />MTC Rutgers official page</a>
                        <a href="https://www.linkedin.com/company/muslimtechcollab/home" target="_blank" rel="noopener noreferrer" className={linkClass}><ExternalLink size={12} aria-hidden="true" />MTC national LinkedIn</a>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="flex flex-col gap-1">
                      <a href="https://rumad.club" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 self-start font-mono text-foreground transition-colors hover:text-cyan">
                        <ExternalLink size={12} aria-hidden="true" />
                        <span>Mobile App Development (RUMAD)</span>
                        <span className="font-sans text-muted-foreground">· General Member</span>
                      </a>
                    </div>
                  </li>
                  <li>
                    <div className="flex flex-col gap-1">
                      <p className="font-mono text-foreground">Blueprint Backend Fellow</p>
                      <p><span className="font-medium text-foreground">Curriculum:</span> Python, SQL, FastAPI, Postman, Git, HTTP, WebSockets, and Client-Server models.</p>
                      <p className="flex flex-wrap gap-x-4 gap-y-2">
                        <a href="https://rutgersblueprint.com" target="_blank" rel="noopener noreferrer" className={linkClass}><ExternalLink size={12} aria-hidden="true" />Blueprint official page</a>
                        <a href="https://github.com/htoor01/blueprint-f26" target="_blank" rel="noopener noreferrer" className={linkClass}><ExternalLink size={12} aria-hidden="true" />Capstone project repo</a>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="flex flex-col gap-1">
                      <p className="font-mono text-foreground">Creation of Games Society (COGS)</p>
                      <p><span className="font-medium text-foreground">Mini-Game:</span> Built a game with local multiplayer and a scoreboard feature for upload to the COGS official page.</p>
                      <p><span className="font-medium text-foreground">GitHub:</span> The repository is private for now; a public link is coming soon.</p>
                      <p>
                        <a href="https://cogs.club/home" target="_blank" rel="noopener noreferrer" className={linkClass}><ExternalLink size={12} aria-hidden="true" />COGS official page</a>
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full overflow-hidden border-2 border-cyan/30 ring-2 ring-border bg-white flex-shrink-0 flex items-center justify-center self-center sm:self-auto">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-10-24%20at%206.38.28%E2%80%AFPM-P9GXNhYcGXOcZbgND97KtOXbAs5S3I.png" alt="Rutgers University logo" className="h-full w-full object-contain" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
