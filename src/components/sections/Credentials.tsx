'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ExternalLink, ChevronDown } from 'lucide-react'
import {
  Education,
  Achievement,
  Certification,
  CompetitiveProgramming,
} from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/MotionPrimitives'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface CredentialsProps {
  education: Education[]
  achievements: Achievement[]
  certifications: Certification[]
  competitiveProgramming: CompetitiveProgramming[]
  sectionNumber?: string
}

export function Credentials({
  education,
  achievements,
  certifications,
  competitiveProgramming,
  sectionNumber = '05',
}: CredentialsProps) {
  const [showAllCerts, setShowAllCerts] = useState(false)

  const featuredCerts = certifications.filter((c) => c.featured)
  const remainingCerts = certifications.filter((c) => !c.featured)
  const visibleCerts = showAllCerts
    ? [...featuredCerts, ...remainingCerts]
    : featuredCerts.length > 0
      ? featuredCerts
      : certifications.slice(0, 6)

  return (
    <section id="credentials" className="py-16 md:py-24 border-b border-rule">
      <div className="container-editorial space-y-14 md:space-y-16">
        <SectionHeading
          index={sectionNumber}
          title="Education & Credentials"
          subtitle="Academic standing, competitive honors, and verified technical certifications."
        />

        {/* 1. Education Ledger */}
        {education.length > 0 && (
          <Reveal>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-rule">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
                  A // Academic Education
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {education.length} INSTITUTIONS
                </span>
              </div>

              <div className="border border-rule bg-paper-elevated divide-y divide-rule">
                {education.map((edu) => (
                  <article
                    key={edu.id}
                    className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
                  >
                    <div className="lg:col-span-4 space-y-1">
                      <p className="font-mono text-xs text-accent">
                        {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                      </p>
                      <p className="text-sm text-ink-muted">{edu.location}</p>
                      {edu.gpa && (
                        <p className="font-mono text-xs text-ink pt-1">
                          Standing: <span className="font-medium">{edu.gpa}</span>
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-8 space-y-2.5">
                      <div>
                        <h4 className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                          {edu.degree} in {edu.field}
                        </h4>
                        <p className="text-sm sm:text-base text-ink-muted font-medium mt-0.5">
                          {edu.institution}
                        </p>
                      </div>

                      {edu.achievements && edu.achievements.length > 0 && (
                        <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-ink-muted pt-1">
                          {edu.achievements.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <span className="text-accent font-mono text-xs">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 2. Honors & Competitive Programming */}
        {(achievements.length > 0 || competitiveProgramming.length > 0) && (
          <Reveal>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-rule">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
                  B // Honors, Competitions &amp; Problem Solving
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  VERIFIED RESULTS
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Achievements List */}
                <div className="lg:col-span-8 border border-rule bg-paper-elevated divide-y divide-rule">
                  {achievements.map((item) => (
                    <article
                      key={item.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                          <span className="text-accent">{item.category}</span>
                          <span>·</span>
                          <span>{formatDate(item.date)}</span>
                        </div>
                        <h4 className="font-display text-lg sm:text-xl font-medium text-ink">
                          {item.title}
                        </h4>
                        <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
                          {item.description}
                        </p>
                        {item.url && (
                          <div className="pt-1">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover transition-colors"
                            >
                              <span>View Record</span>
                              <ExternalLink size={12} aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>

                      {item.metric && (
                        <div className="sm:text-right flex-shrink-0">
                          <span className="inline-block px-2.5 py-1 border border-rule bg-paper font-mono text-xs text-ink whitespace-nowrap">
                            {item.metric}
                          </span>
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                {/* Competitive Programming Side Column */}
                {competitiveProgramming.length > 0 && (
                  <div className="lg:col-span-4 space-y-4">
                    {competitiveProgramming.map((cp) => (
                      <article
                        key={cp.id}
                        className="border border-rule bg-paper-elevated p-6 space-y-4 h-full flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-rule pb-3">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                              Algorithmic Practice
                            </span>
                            <span className="font-mono text-xs text-accent">
                              C++
                            </span>
                          </div>

                          <div>
                            <h4 className="font-display text-2xl font-medium text-ink">
                              {cp.platform}
                            </h4>
                            <p className="font-mono text-xs text-ink-muted mt-0.5">
                              @{cp.username}
                            </p>
                          </div>

                          <ul className="space-y-2 text-sm text-ink-muted pt-1">
                            {cp.achievements.map((a, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="font-mono text-xs text-accent mt-0.5">
                                  —
                                </span>
                                <span>{a}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href={cp.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] border border-rule-strong bg-paper font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-ink hover:text-accent transition-colors"
                        >
                          <span>View Profile</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {/* 3. Certifications */}
        {certifications.length > 0 && (
          <Reveal>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-rule">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
                  C // Certifications &amp; Technical Programs
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {visibleCerts.length} OF {certifications.length} SHOWN
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-rule bg-paper-elevated">
                {visibleCerts.map((cert) => (
                  <article
                    key={cert.id}
                    className="border-r border-b border-rule p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-ink-subtle">
                        <span className="truncate">{cert.issuer}</span>
                        <span className="flex-shrink-0 text-ink">
                          {formatDate(cert.date)}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-medium text-ink leading-snug">
                        {cert.name}
                      </h4>

                      {cert.credentialId && (
                        <p className="font-mono text-[11px] text-ink-subtle">
                          REF // {cert.credentialId}
                        </p>
                      )}

                      {cert.image && (
                        <div className="pt-2">
                          <div className="relative aspect-[16/10] w-full overflow-hidden border border-rule bg-paper">
                            <Image
                              src={cert.image}
                              alt={`${cert.name} certificate`}
                              fill
                              sizes="(max-width: 768px) 100vw, 520px"
                              className="object-contain p-2"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {cert.credentialUrl && (
                      <div>
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover transition-colors py-1"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {remainingCerts.length > 0 && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllCerts((prev) => !prev)}
                    aria-expanded={showAllCerts}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] border border-rule-strong bg-paper-elevated font-mono text-xs uppercase tracking-[0.14em] text-ink hover:border-ink transition-colors"
                  >
                    <span>
                      {showAllCerts
                        ? 'Collapse Participation Archive'
                        : `Show All ${certifications.length} Credentials (+${remainingCerts.length} Workshops & Events)`}
                    </span>
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={cn(
                        'transition-transform duration-200',
                        showAllCerts && 'rotate-180'
                      )}
                    />
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
