import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CrosshairMark } from '@/components/ui/CrosshairMark'

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center py-24 drafting-grid">
      <div className="container-editorial">
        <div className="relative max-w-2xl border border-rule bg-paper p-8 sm:p-12 space-y-6">
          <CrosshairMark className="absolute -top-[7px] -left-[7px]" />
          <CrosshairMark className="absolute -top-[7px] -right-[7px]" />
          <CrosshairMark className="absolute -bottom-[7px] -left-[7px]" />
          <CrosshairMark className="absolute -bottom-[7px] -right-[7px]" />

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            ERR // 404 — ROUTE NOT FOUND
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-ink">
            Requested coordinate does not exist.
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            The page or document path you requested is unavailable or has moved.
            Return to the main portfolio index to inspect projects, research, and credentials.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] bg-ink text-paper font-mono text-xs uppercase tracking-[0.14em] hover:bg-accent transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Return to Portfolio</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
