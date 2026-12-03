import { Skill, SkillCategory } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/MotionPrimitives'

interface SkillsProps {
  skills: Skill[]
  categories: SkillCategory[]
  sectionNumber?: string
}

export function Skills({
  skills,
  categories,
  sectionNumber = '03',
}: SkillsProps) {
  if (!skills || skills.length === 0) return null

  const grouped = categories
    .map((category) => ({
      category,
      items: skills.filter((s) => s.category === category),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-rule">
      <div className="container-editorial">
        <SectionHeading
          index={sectionNumber}
          title="Technical Skills"
          subtitle="Core languages, hardware platforms, machine learning frameworks, and engineering tooling."
        />

        <Reveal className="mt-10 md:mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule bg-paper-elevated">
            {grouped.map((group, idx) => (
              <div
                key={group.category}
                className="border-r border-b border-rule p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-rule">
                  <h3 className="font-display text-xl font-medium text-ink">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[11px] text-accent">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={`${group.category}-${skill.name}`}
                      className="px-3 py-1.5 border border-rule bg-paper font-mono text-xs text-ink"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
