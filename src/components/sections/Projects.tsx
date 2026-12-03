'use client'

import { useState } from 'react'
import Image from 'next/image'
import { m, AnimatePresence } from 'framer-motion'
import { ChevronDown, ExternalLink, Github } from 'lucide-react'
import { Project } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectSchematic } from '@/components/sections/ProjectSchematics'
import { EDITORIAL_EASE, Reveal } from '@/components/ui/MotionPrimitives'
import { cn } from '@/lib/utils'

interface ProjectsProps {
  projects: Project[]
  sectionNumber?: string
}

export function Projects({ projects, sectionNumber = '02' }: ProjectsProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})

  if (!projects || projects.length === 0) return null

  const featuredProjects = projects.filter((p) => p.featured)
  const indexProjects = projects.filter((p) => !p.featured)

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-paper-alt/45 border-b border-rule"
    >
      <div className="container-editorial">
        <SectionHeading
          index={sectionNumber}
          title="Selected Projects"
          subtitle="Hardware-software prototypes and machine learning pipelines built from first principles."
        />

        {/* Featured Editorial Spreads */}
        <div className="mt-10 md:mt-14 space-y-12 md:space-y-16">
          {featuredProjects.map((project, idx) => {
            const flipLayout = idx % 2 === 1
            const isExpanded = Boolean(expandedIds[project.id])

            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="border border-rule bg-paper group">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Visual Plate (Real screenshot if provided, otherwise technical schematic) */}
                    <div
                      className={cn(
                        'lg:col-span-6 border-b lg:border-b-0 border-rule bg-paper-elevated p-4 sm:p-6 flex flex-col justify-between',
                        flipLayout
                          ? 'lg:order-2 lg:border-l'
                          : 'lg:border-r'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-rule font-mono text-[11px] uppercase tracking-[0.15em] text-ink-subtle">
                        <span>{`${project.code} // SYSTEM PLATE`}</span>
                        <span>{project.year}</span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-rule bg-paper">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 560px"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                            <ProjectSchematic
                              diagramId={project.diagramId}
                              title={project.title}
                            />
                          </div>
                        )}
                      </div>

                      <div className="pt-3 flex items-center justify-between gap-2 font-mono text-[11px] text-ink-subtle">
                        <span>{project.context}</span>
                        <span className="text-accent">{project.category}</span>
                      </div>
                    </div>

                    {/* Narrative & Technical Specs */}
                    <div
                      className={cn(
                        'lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6',
                        flipLayout && 'lg:order-1'
                      )}
                    >
                      <div className="space-y-5">
                        <div className="space-y-2">
                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                            {project.code} · {project.category}
                          </p>
                          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink leading-[1.15]">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                          {project.description}
                        </p>

                        <dl className="space-y-3 pt-2 border-t border-rule text-sm">
                          <div>
                            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                              Problem
                            </dt>
                            <dd className="mt-1 text-ink-muted leading-relaxed">
                              {project.problem}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                              My Contribution
                            </dt>
                            <dd className="mt-1 text-ink-muted leading-relaxed">
                              {project.contribution}
                            </dd>
                          </div>
                        </dl>

                        {/* Expandable Technical Implementation Panel */}
                        <div>
                          <button
                            type="button"
                            onClick={() => toggleExpand(project.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`impl-${project.id}`}
                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink hover:text-accent transition-colors py-1.5 min-h-[36px]"
                          >
                            <span>
                              {isExpanded
                                ? 'Hide Implementation Spec'
                                : 'Inspect Technical Implementation'}
                            </span>
                            <ChevronDown
                              size={14}
                              aria-hidden="true"
                              className={cn(
                                'transition-transform duration-200',
                                isExpanded && 'rotate-180'
                              )}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <m.div
                                id={`impl-${project.id}`}
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                                className="mt-2 border-l-2 border-accent bg-paper-elevated px-4 py-3 text-sm text-ink-muted leading-relaxed"
                              >
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                                  Key Technical Implementation
                                </p>
                                <p>{project.implementation}</p>
                              </m.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Stack + Links */}
                      <div className="space-y-4 pt-4 border-t border-rule">
                        <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="px-2.5 py-1 border border-rule bg-paper-elevated font-mono text-[11px] text-ink-muted"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>

                        {(project.githubUrl || project.demoUrl) && (
                          <div className="flex flex-wrap gap-3">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] border border-ink bg-ink text-paper font-mono text-xs uppercase tracking-[0.12em] hover:bg-accent hover:border-accent transition-colors"
                              >
                                <Github size={14} aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] border border-rule-strong bg-paper-elevated text-ink font-mono text-xs uppercase tracking-[0.12em] hover:border-ink transition-colors"
                              >
                                <ExternalLink size={14} aria-hidden="true" />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Compact Project Index */}
        {indexProjects.length > 0 && (
          <Reveal className="mt-14 md:mt-16">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
                Additional Research &amp; Competition Projects
              </h3>
              <span className="font-mono text-xs text-ink-subtle">
                {indexProjects.length} ENTRIES
              </span>
            </div>

            <div className="divide-y divide-rule border-b border-rule bg-paper">
              {indexProjects.map((project) => {
                const isExpanded = Boolean(expandedIds[project.id])

                return (
                  <article key={project.id} className="p-5 sm:p-7">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                      <div className="lg:col-span-4 space-y-1">
                        <div className="flex items-center gap-3 font-mono text-xs text-ink-subtle">
                          <span className="text-accent">{project.code}</span>
                          <span>/</span>
                          <span>{project.year}</span>
                        </div>
                        <h4 className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                          {project.title}
                        </h4>
                        <p className="font-mono text-[11px] text-ink-subtle">
                          {project.context}
                        </p>
                      </div>

                      <div className="lg:col-span-5 space-y-3">
                        <p className="text-sm text-ink-muted leading-relaxed">
                          {project.description}
                        </p>
                        <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="px-2 py-0.5 border border-rule bg-paper-elevated font-mono text-[11px] text-ink-muted"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-rule bg-paper-elevated font-mono text-xs text-ink hover:border-ink transition-colors"
                          >
                            <Github size={13} aria-hidden="true" />
                            <span>Code</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-rule bg-paper-elevated font-mono text-xs text-ink hover:border-ink transition-colors"
                          >
                            <ExternalLink size={13} aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`details-${project.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] border border-rule-strong bg-paper-elevated font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ink hover:text-accent transition-colors"
                        >
                          <span>{isExpanded ? 'Close' : 'Case Details'}</span>
                          <ChevronDown
                            size={13}
                            aria-hidden="true"
                            className={cn(
                              'transition-transform duration-200',
                              isExpanded && 'rotate-180'
                            )}
                          />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <m.div
                          id={`details-${project.id}`}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                          className="mt-5 pt-5 border-t border-rule grid grid-cols-1 md:grid-cols-3 gap-5 text-sm"
                        >
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                              Problem
                            </p>
                            <p className="text-ink-muted leading-relaxed">
                              {project.problem}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                              My Contribution
                            </p>
                            <p className="text-ink-muted leading-relaxed">
                              {project.contribution}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                              Technical Implementation
                            </p>
                            <p className="text-ink-muted leading-relaxed">
                              {project.implementation}
                            </p>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </article>
                )
              })}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
