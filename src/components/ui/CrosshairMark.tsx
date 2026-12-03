import { cn } from '@/lib/utils'

interface CrosshairMarkProps {
  className?: string
}

export function CrosshairMark({ className }: CrosshairMarkProps) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
      className={cn('text-border-strong pointer-events-none select-none', className)}
    >
      <path d="M6.5 0V13M0 6.5H13" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
