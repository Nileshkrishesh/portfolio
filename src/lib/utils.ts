import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes safely.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format year-only ("2025") or month-year ("August 2026") date strings accurately
 * without inflating year-only dates into "January YYYY".
 */
export function formatDate(date: string | Date): string {
  if (date instanceof Date) {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  }

  const trimmed = date.trim()
  if (/^\d{4}$/.test(trimmed)) {
    return trimmed
  }

  const monthYearMatch = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/)
  if (monthYearMatch) {
    const parsed = new Date(`${monthYearMatch[1]} 1, ${monthYearMatch[2]}`)
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    }
  }

  return trimmed
}

/**
 * Determine whether a role end date represents an active / upcoming engagement.
 */
export function isCurrentRole(endDate: string | null | undefined): boolean {
  if (!endDate || endDate.toLowerCase() === 'present') return true
  const monthYearMatch = endDate.trim().match(/^([A-Za-z]+)\s+(\d{4})$/)
  if (monthYearMatch) {
    const startOfMonth = new Date(`${monthYearMatch[1]} 1, ${monthYearMatch[2]}`)
    if (!Number.isNaN(startOfMonth.getTime())) {
      const endOfMonth = new Date(startOfMonth.getFullYear(), startOfMonth.getMonth() + 1, 0, 23, 59, 59)
      return endOfMonth >= new Date()
    }
  }
  const parsed = new Date(endDate)
  if (Number.isNaN(parsed.getTime())) return false
  return parsed >= new Date()
}
