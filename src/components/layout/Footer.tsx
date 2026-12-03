import Link from 'next/link'
import { NavLink, SocialLink } from '@/data/portfolio'

interface FooterProps {
  personalName: string
  positioning: string
  location: string
  navLinks: NavLink[]
  socialLinks: SocialLink[]
}

export function Footer({
  personalName,
  positioning,
  location,
  navLinks,
  socialLinks,
}: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="container-editorial py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border">
          <div className="md:col-span-4 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              COLOPHON // PORTFOLIO
            </p>
            <p className="font-display text-2xl font-medium text-text">
              {personalName}
            </p>
            <p className="text-sm text-muted">
              {positioning} · {location}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              Index
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href.startsWith('#') ? `/${link.href}` : link.href}
                    className="text-muted hover:text-accent transition-colors inline-flex items-center gap-1.5 py-0.5"
                  >
                    <span className="font-mono text-[11px] text-subtle">
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              Channels
            </p>
            <ul className="space-y-2 text-sm">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="text-muted hover:text-accent transition-colors inline-flex items-center justify-between gap-4 w-full py-0.5"
                  >
                    <span>{social.name}</span>
                    {social.handle && (
                      <span className="font-mono text-xs text-subtle break-all text-right">
                        {social.handle}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-mono text-subtle">
          <p>© {year} {personalName}. Built with Next.js &amp; TypeScript.</p>
          <Link
            href="/#hero"
            className="hover:text-text transition-colors uppercase tracking-wider"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
