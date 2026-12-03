'use client'

import { useState } from 'react'
import { Check, Copy, Download, ExternalLink, Mail, Phone } from 'lucide-react'
import { ContactInfo, SocialLink } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CrosshairMark } from '@/components/ui/CrosshairMark'
import { Reveal } from '@/components/ui/MotionPrimitives'

interface ContactProps {
  contactInfo: ContactInfo
  email: string
  phone?: string
  socialLinks: SocialLink[]
  resumePath: string
  sectionNumber?: string
}

export function Contact({
  contactInfo,
  email,
  phone,
  socialLinks,
  resumePath,
  sectionNumber = '06',
}: ContactProps) {
  const [copied, setCopied] = useState(false)

  if (!email) return null

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const externalChannels = socialLinks.filter(
    (s) => !s.url.startsWith('mailto:')
  )

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-paper-alt/45"
    >
      <div className="container-editorial">
        <SectionHeading
          index={sectionNumber}
          title="Contact"
          subtitle={contactInfo.collaborationNote}
        />

        <Reveal className="mt-10 md:mt-12">
          <div className="relative border border-rule bg-paper p-6 sm:p-10 lg:p-12">
            <CrosshairMark className="absolute -top-[7px] -left-[7px]" />
            <CrosshairMark className="absolute -top-[7px] -right-[7px]" />
            <CrosshairMark className="absolute -bottom-[7px] -left-[7px]" />
            <CrosshairMark className="absolute -bottom-[7px] -right-[7px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {contactInfo.availability}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
                  {contactInfo.title}
                </h3>
                <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
                  {contactInfo.subtitle}
                </p>

                {/* Primary Email + Copy Action */}
                <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] bg-ink text-paper font-mono text-xs tracking-[0.06em] hover:bg-accent transition-colors"
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>{email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] border border-rule-strong bg-paper-elevated font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-ink transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-accent" aria-hidden="true" />
                        <span className="text-accent">Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  <span className="sr-only" aria-live="polite">
                    {copied ? `Email address ${email} copied to clipboard` : ''}
                  </span>
                </div>
              </div>

              {/* Right Channel Ledger */}
              <div className="lg:col-span-5 border border-rule bg-paper-elevated divide-y divide-rule">
                <div className="px-5 py-3 bg-paper-alt/70 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                  Direct Links &amp; Dossier
                </div>

                <a
                  href={resumePath}
                  download
                  className="flex items-center justify-between px-5 py-4 min-h-[48px] text-sm text-ink hover:bg-paper transition-colors group"
                >
                  <span className="font-medium">Download Curriculum Vitae (PDF)</span>
                  <Download
                    size={15}
                    aria-hidden="true"
                    className="text-ink-subtle group-hover:text-accent transition-colors"
                  />
                </a>

                {phone && (
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center justify-between px-5 py-4 min-h-[48px] text-sm text-ink hover:bg-paper transition-colors group"
                  >
                    <div>
                      <span className="font-medium block">Mobile</span>
                      <span className="font-mono text-xs text-ink-subtle">
                        {phone}
                      </span>
                    </div>
                    <Phone
                      size={14}
                      aria-hidden="true"
                      className="text-ink-subtle group-hover:text-accent transition-colors"
                    />
                  </a>
                )}

                {externalChannels.map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-5 py-4 min-h-[48px] text-sm text-ink hover:bg-paper transition-colors group"
                  >
                    <div>
                      <span className="font-medium block">{channel.name}</span>
                      {channel.handle && (
                        <span className="font-mono text-xs text-ink-subtle">
                          {channel.handle}
                        </span>
                      )}
                    </div>
                    <ExternalLink
                      size={14}
                      aria-hidden="true"
                      className="text-ink-subtle group-hover:text-accent transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
