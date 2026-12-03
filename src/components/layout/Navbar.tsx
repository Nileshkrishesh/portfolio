'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { m, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NavLink } from '@/data/portfolio'
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives'

interface NavbarProps {
  links: NavLink[]
  personalName: string
  monogram: string
  resumePath: string
}

export function Navbar({ links, personalName, monogram, resumePath }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
      if (window.scrollY < 160) {
        setActiveSection('')
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as Element[]

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [links])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-200',
        isScrolled
          ? 'bg-paper border-b border-rule'
          : 'bg-paper/95 border-b border-transparent'
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-ink focus:text-paper focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className="container-editorial h-16 flex items-center justify-between gap-4"
      >
        {/* Brand Identity */}
        <Link
          href="#hero"
          className="inline-flex items-center gap-3 group min-h-[44px]"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 border border-ink bg-paper-elevated font-mono text-xs font-medium tracking-wider text-ink group-hover:bg-ink group-hover:text-paper transition-colors duration-200">
            {monogram}
          </span>
          <span className="font-display text-lg font-medium tracking-tight text-ink">
            {personalName}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {links.map((link) => {
              const isActive = activeSection === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'relative py-2 inline-flex items-baseline gap-1.5 text-sm transition-colors duration-200',
                      isActive
                        ? 'text-ink font-medium'
                        : 'text-ink-muted hover:text-ink'
                    )}
                  >
                    <span className="font-mono text-[11px] text-ink-subtle">
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                    {isActive && (
                      <m.span
                        layoutId="nav-active-rule"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <a
            href={resumePath}
            download
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-rule-strong bg-paper-elevated text-xs font-mono uppercase tracking-[0.12em] text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
          >
            <Download size={13} aria-hidden="true" />
            <span>CV / PDF</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-rule bg-paper-elevated text-ink hover:border-ink transition-colors"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="lg:hidden border-t border-b border-rule bg-paper"
          >
            <div className="container-editorial py-4">
              <ul className="divide-y divide-rule">
                {links.map((link) => {
                  const isActive = activeSection === link.href
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          'flex items-center justify-between py-3.5 min-h-[44px] text-base transition-colors',
                          isActive ? 'text-accent font-medium' : 'text-ink'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-ink-subtle">
                            {link.index}
                          </span>
                          <span>{link.label}</span>
                        </span>
                        <span className="font-mono text-xs text-ink-subtle">
                          →
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <div className="pt-4 mt-2 border-t border-rule">
                <a
                  href={resumePath}
                  download
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-ink text-paper font-mono text-xs uppercase tracking-[0.14em]"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
