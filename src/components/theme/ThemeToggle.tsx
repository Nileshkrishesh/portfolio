'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/theme/ThemeProvider'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme()

  const ariaLabel = !mounted
    ? 'Toggle color theme'
    : theme === 'dark'
      ? 'Switch to light theme'
      : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ariaLabel}
      aria-pressed={mounted ? theme === 'dark' : undefined}
      title={ariaLabel}
      className={cn(
        'inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] border border-border bg-surface-2 text-text hover:border-text hover:text-accent transition-colors',
        showLabel ? 'px-4 py-2.5 w-full justify-between' : 'w-11 h-11',
        className
      )}
    >
      {showLabel && (
        <span className="font-mono text-xs uppercase tracking-[0.14em]">
          {mounted ? (theme === 'dark' ? 'Dark Mode' : 'Light Mode') : 'Theme'}
        </span>
      )}
      <span className="relative inline-flex items-center justify-center w-4 h-4">
        <Sun
          size={16}
          aria-hidden="true"
          className="theme-icon-sun absolute inset-0 transition-[opacity,transform] duration-200 ease-out"
        />
        <Moon
          size={16}
          aria-hidden="true"
          className="theme-icon-moon absolute inset-0 transition-[opacity,transform] duration-200 ease-out"
        />
      </span>
    </button>
  )
}
