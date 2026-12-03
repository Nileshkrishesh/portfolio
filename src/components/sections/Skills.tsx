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
    <section id="skills" className="py-16 md:py-24 border-b border-border">
      <div className="container-editorial">
        <SectionHeading
          index={sectionNumber}
          title="Technical Skills"
          subtitle="Core languages, robotics hardware, CAD design, machine learning frameworks, and engineering tooling."
        />

        <Reveal className="mt-10 md:mt-12">
          <div className="border border-border bg-surface-2 divide-y divide-border">
            {grouped.map((group, idx) => (
              <div
                key={group.category}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-5 sm:p-6 items-center"
              >
                <div className="md:col-span-4 flex items-baseline justify-between md:justify-start gap-3">
                  <span className="font-mono text-xs text-accent">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-xl font-medium text-text">
                    {group.category}
                  </h3>
                </div>

                <div className="md:col-span-8">
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={`${group.category}-${skill.name}`}
                        className="px-3 py-1.5 border border-border bg-bg font-mono text-xs text-text"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
