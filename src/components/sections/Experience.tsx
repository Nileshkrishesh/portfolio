import { ExternalLink, FileText } from 'lucide-react'
import { Experience as ExperienceType, Research } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/MotionPrimitives'
import { formatDate, isCurrentRole } from '@/lib/utils'

interface ExperienceProps {
  experiences: ExperienceType[]
  research?: Research[]
  sectionNumber?: string
}

export function Experience({
  experiences,
  research = [],
  sectionNumber = '04',
}: ExperienceProps) {
  if ((!experiences || experiences.length === 0) && research.length === 0) {
    return null
  }

  return (
    <section
      id="experience"
      className="py-16 md:py-24 bg-paper-alt/45 border-b border-rule"
    >
      <div className="container-editorial">
        <SectionHeading
          index={sectionNumber}
          title="Experience & Research"
          subtitle="Laboratory appointments, supervised research focus, and documented outcomes."
        />

        {experiences && experiences.length > 0 && (
          <div className="mt-10 md:mt-12 border border-rule bg-paper divide-y divide-rule">
            {experiences.map((exp, idx) => {
              const current = isCurrentRole(exp.endDate)

              return (
                <Reveal key={exp.id} delay={idx * 0.06}>
                  <article className="p-6 sm:p-8 lg:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left Column: Duration, Location, Status */}
                      <div className="lg:col-span-4 space-y-4 lg:border-r lg:border-rule lg:pr-8">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                            {exp.shortOrg}
                          </span>
                          {current && (
                            <span className="px-2 py-0.5 border border-accent bg-accent-tint font-mono text-[10px] uppercase tracking-wider text-accent-hover">
                              Active
                            </span>
                          )}
                        </div>

                        <div className="space-y-1 text-sm">
                          <p className="font-mono text-ink">
                            {formatDate(exp.startDate)} —{' '}
                            {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                          </p>
                          <p className="text-ink-muted">{exp.location}</p>
                        </div>

                        {exp.supervision && (
                          <div className="pt-3 border-t border-rule">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                              Supervision &amp; Mentorship
                            </p>
                            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                              {exp.supervision}
                            </p>
                          </div>
                        )}

                        {exp.offerLetterUrl && (
                          <div className="pt-2">
                            <a
                              href={exp.offerLetterUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] border border-rule-strong bg-paper-elevated font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ink hover:text-accent transition-colors"
                            >
                              <ExternalLink size={13} aria-hidden="true" />
                              <span>Appointment Letter</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Right Column: Role, Focus, Contributions, Outcomes */}
                      <div className="lg:col-span-8 space-y-6">
                        <div className="space-y-1.5">
                          <h3 className="font-display text-2xl sm:text-3xl font-medium text-ink leading-tight">
                            {exp.position}
                          </h3>
                          <p className="text-base sm:text-lg text-ink-muted font-medium">
                            {exp.company}
                          </p>
                          <p className="font-mono text-xs text-ink-subtle pt-1">
                            Focus: {exp.focus}
                          </p>
                        </div>

                        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                          {exp.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-rule">
                          {exp.achievements && exp.achievements.length > 0 && (
                            <div className="space-y-2.5">
                              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                                Contributions &amp; Scope
                              </h4>
                              <ul className="space-y-2 text-sm text-ink-muted">
                                {exp.achievements.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2.5">
                                    <span className="font-mono text-xs text-accent mt-0.5">
                                      —
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.outcomes && exp.outcomes.length > 0 && (
                            <div className="space-y-2.5">
                              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                                Outcomes &amp; Record
                              </h4>
                              <ul className="space-y-2 text-sm text-ink-muted">
                                {exp.outcomes.map((outcome, i) => (
                                  <li key={i} className="flex items-start gap-2.5">
                                    <span className="font-mono text-xs text-ink mt-0.5">
                                      +
                                    </span>
                                    <span>{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {exp.tags && exp.tags.length > 0 && (
                          <ul
                            className="flex flex-wrap gap-1.5 pt-2"
                            aria-label="Research domains"
                          >
                            {exp.tags.map((tag) => (
                              <li
                                key={tag}
                                className="px-2.5 py-1 border border-rule bg-paper-elevated font-mono text-[11px] text-ink-muted"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        )}

        {/* Publications / Papers (renders automatically when entries exist) */}
        {research.length > 0 && (
          <div className="mt-12 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
              Publications &amp; Technical Reports
            </h3>
            <div className="border border-rule bg-paper divide-y divide-rule">
              {research.map((paper) => (
                <article key={paper.id} className="p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
                    <FileText size={14} className="text-accent" aria-hidden="true" />
                    <span>{formatDate(paper.date)}</span>
                    {paper.publication && <span>· {paper.publication}</span>}
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-medium text-ink">
                    {paper.title}
                  </h4>
                  <p className="text-sm text-ink-muted">{paper.authors.join(', ')}</p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {paper.abstract}
                  </p>
                  {paper.paperUrl && (
                    <a
                      href={paper.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline pt-1"
                    >
                      <span>Read Paper</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
