'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink } from 'lucide-react'

type Experience = {
  role: string
  company: string
  period: string
  location: string
  type: string | string[]
  description: string
  stack: string[]
  links: { label: string; href: string }[]
}

const EXPERIENCES: Experience[] = [
  {
    role: 'Founding Software Engineer',
    company: 'Lotari',
    period: 'NOV 2025 – JUN 2026',
    location: 'Remote',
    type: ['Startup', 'Engineering'],
    description: 'At Lotari, an early-stage legal-tech startup, I built a FastAPI/React legal-request triage product solo from PRD to MVP on AWS, classifying matters and routing them through an explainable, admin-configurable rules engine. I also restored its document extraction pipeline, moved deploys to GitHub Actions, and helped consolidate over 10 apps into a monorepo.',
    stack: ['Python', 'FastAPI', 'TypeScript', 'React', 'AWS', 'Amazon Textract', 'GitHub Actions'],
    links: [
      { label: 'Lotari', href: 'https://www.lotari.ai' },
    ],
  },
  {
    role: 'Backend Software Engineer',
    company: 'Public Invention',
    period: 'OCT 2026 – Present',
    location: 'Remote',
    type: ['Open Source', 'Engineering'],
    description: 'I’m a backend and AWS engineer on Librecorder, an open-source medical screening platform run by a 10-person volunteer team. I harden the Flask backend, recover unversioned production code, and stabilize the AWS deployment while cutting costs and simplifying volunteer setup.',
    stack: ['Python', 'Flask', 'pytest', 'GitHub Actions', 'AWS', 'Linux'],
    links: [
      { label: 'Project Page', href: 'https://pubinv.org/project/librecorder-project' },
      { label: 'Repo', href: 'https://github.com/PubInv/librecorder' },
    ],
  },
  {
    role: 'Java Developer & Tutor',
    company: 'Quakerbridge Learning Center',
    period: 'MAY 2026 – NOV 2026',
    location: 'Mercerville, NJ',
    type: ['Tutoring', 'Engineering'],
    description: 'I built and maintain AutoTA, an open-source Spring Boot autograder that tests submissions in resource-limited Docker containers and cut grading from hours to minutes across 3 classes. I also co-led Java and OOP classes for a 45-student cohort, which reached a 91% pass rate on the district exam.',
    stack: ['Java', 'Spring Boot', 'JUnit', 'Docker', 'GitHub Actions', 'Google Classroom API'],
    links: [
      {
        label: 'YouTube Lectures',
        href: 'https://youtube.com/playlist?list=PLgCHRLIJOoVP-1b6pCCB1T3BPJgvVKglc&si=W5ZZiiYg2XSJhXRZ',
      },
      { label: 'AutoTA repo', href: 'https://github.com/htoor01/auto-ta' },
    ],
  },
  {
    role: 'AI Fellow (Contract)',
    company: 'Handshake AI',
    period: 'JAN 2026 – MAY 2026',
    location: 'Remote',
    type: 'Contract',
    description: 'I created training and evaluation data for multimodal AI models, judging AI-generated images, writing adversarial prompts, and annotating videos with timestamped captions and visual-reasoning Q&A pairs.',
    stack: ['Multimodal AI', 'Prompt Engineering', 'Computer Vision', 'Data Labeling', 'Evaluation Pipelines'],
    links: [],
  },
  {
    role: 'Laboratory Technician',
    company: 'SGS EHS',
    period: 'OCT 2025 – JUN 2026',
    location: 'Dayton, NJ',
    type: 'Lab',
    description: 'I prepared sample batches for chemical analysis through preservation, spiking, reagent addition, digestion, and filtration, and documented the process in Excel, LIMS, and Clinisys.',
    stack: ['LIMS', 'Clinisys', 'Microsoft Excel', 'Chemical Analysis', 'Lab Documentation'],
    links: [],
  },
]

function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Experience() {
  const [showAll, setShowAll] = useState(false)
  const orderedExperiences = [
    'Backend Software Engineer',
    'Founding Software Engineer',
    'Java Developer & Tutor',
    'AI Fellow (Contract)',
    'Laboratory Technician',
  ].map((role) => EXPERIENCES.find((experience) => experience.role === role)!).filter(Boolean)
  const visibleExperiences = showAll ? orderedExperiences : orderedExperiences.slice(0, 2)

  return (
    <>
      <section id="experience" className="py-28 px-6 sm:px-12 lg:px-24 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="font-mono text-xs text-cyan mb-3 uppercase tracking-widest text-center">
            02 / Experience
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-16 text-balance text-center">
            Work I&apos;ve done.
          </h2>
        </FadeIn>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {visibleExperiences.map((exp, i) => (
              <FadeIn key={exp.role + exp.company} delay={0.1 + i * 0.1}>
                <div className="md:pl-10 relative group">
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute -left-[calc(10px-1px)] top-1.5 w-2 h-2 rounded-full bg-border group-hover:bg-cyan transition-colors" />

                  <div className="p-6 rounded-lg border border-border bg-card hover:border-cyan/25 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground leading-tight">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-cyan text-sm font-medium">{exp.company}</span>
                          <span className="text-muted-foreground text-xs">·</span>
                          <span className="text-muted-foreground text-xs">{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {(Array.isArray(exp.type) ? exp.type : [exp.type]).map((type) => (
                            <span key={type} className="px-2 py-0.5 rounded-full border border-border text-xs font-mono text-muted-foreground">
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {exp.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {exp.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-border text-xs font-mono text-foreground hover:text-cyan hover:border-cyan/40 transition-colors"
                          >
                            <ExternalLink size={12} />
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-muted-foreground leading-relaxed mb-5 text-pretty">
                      {exp.description}
                    </p>

                    <div>
                      <p className="mb-2 font-mono text-xs text-muted-foreground">Technologies:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded text-xs font-mono bg-secondary text-muted-foreground"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {EXPERIENCES.length > 2 && (
          <button type="button" onClick={() => setShowAll((current) => !current)} className="mt-8 mx-auto flex items-center gap-2 text-sm font-mono text-foreground hover:text-cyan transition-colors">
            {showAll ? 'Show less' : 'Show more'}
            <span aria-hidden="true" className={`transition-transform ${showAll ? 'rotate-180' : ''}`}>⌄</span>
          </button>
        )}
      </div>
    </section>


    </>
  )
}
