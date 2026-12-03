import { AboutHighlight } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/MotionPrimitives'

interface AboutProps {
  bio: string[]
  focusAreas: string[]
  highlights: AboutHighlight[]
  sectionNumber?: string
}

export function About({
  bio,
  focusAreas,
  highlights,
  sectionNumber = '01',
}: AboutProps) {
  if (!bio || bio.length === 0) return null

  return (
    <section id="about" className="py-16 md:py-24 border-b border-rule">
      <div className="container-editorial">
        <SectionHeading
          index={sectionNumber}
          title="About"
          subtitle="Hardware-software integration, applied machine learning, and research foundations."
        />

        <div className="mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Editorial Prose + Focus Areas */}
          <Reveal className="lg:col-span-7 space-y-8">
            <div className="space-y-5 max-w-prose">
              {bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base md:text-lg text-ink-muted leading-[1.72]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {focusAreas.length > 0 && (
              <div className="pt-6 border-t border-rule space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-subtle">
                  Research &amp; Engineering Focus
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {focusAreas.map((area, idx) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 border border-rule bg-paper-elevated px-4 py-3 text-sm text-ink"
                    >
                      <span className="font-mono text-xs text-accent mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          {/* Factual Highlights Ledger */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border border-rule bg-paper-elevated divide-y divide-rule">
              <div className="px-5 py-3 bg-paper-alt/70 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                  Academic &amp; Lab Record
                </span>
                <span className="font-mono text-[11px] text-ink-subtle">
                  VERIFIED
                </span>
              </div>
              {highlights.map((item) => (
                <div key={item.label} className="p-5 space-y-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                      {item.label}
                    </span>
                    <span className="font-display text-xl font-medium text-ink text-right">
                      {item.value}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
