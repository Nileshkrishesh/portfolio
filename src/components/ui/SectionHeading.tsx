import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  index: string
  title: string
  subtitle?: string
  className?: string
}

export function SectionHeading({
  index,
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('pb-8 border-b border-rule', className)}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {index} / {title}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-ink leading-[1.1]">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-sm md:text-base text-ink-muted max-w-md md:text-right leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
