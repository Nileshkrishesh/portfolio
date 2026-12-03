'use client'

import Image from 'next/image'
import Link from 'next/link'
import { m } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react'
import { PersonalInfo, SocialLink } from '@/data/portfolio'
import { CrosshairMark } from '@/components/ui/CrosshairMark'
import { HeroSchematic } from '@/components/sections/HeroSchematic'
import {
  EDITORIAL_EASE,
  fadeUpVariant,
  staggerContainerVariant,
} from '@/components/ui/MotionPrimitives'

interface HeroProps {
  personalInfo: PersonalInfo
  socialLinks: SocialLink[]
  resumePath: string
  degree?: string
  university?: string
}

export function Hero({
  personalInfo,
  socialLinks,
  resumePath,
  degree,
  university,
}: HeroProps) {
  const github = socialLinks.find((s) => s.name === 'GitHub')
  const linkedin = socialLinks.find((s) => s.name === 'LinkedIn')

  return (
    <section
      id="hero"
      className="relative pt-24 pb-16 md:pt-28 md:pb-24 lg:pt-32 lg:pb-24 drafting-grid border-b border-border"
    >
      <div className="container-editorial">
        <div className="relative border border-border bg-bg p-5 sm:p-8 lg:p-12">
          {/* Drafting Corner Crosshairs */}
          <CrosshairMark className="absolute -top-[7px] -left-[7px]" />
          <CrosshairMark className="absolute -top-[7px] -right-[7px]" />
          <CrosshairMark className="absolute -bottom-[7px] -left-[7px]" />
          <CrosshairMark className="absolute -bottom-[7px] -right-[7px]" />

          {/* Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-border">
            {personalInfo.openToOpportunities ? (
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 bg-accent"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text">
                  {personalInfo.availabilityLabel}
                </span>
              </div>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                PORTFOLIO // {personalInfo.monogram}
              </span>
            )}

            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              {personalInfo.location} · B.TECH CSE (ROBOTICS &amp; AI)
            </span>
          </div>

          {/* Main Asymmetric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Column */}
            <m.div
              variants={staggerContainerVariant}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 space-y-6 lg:pr-4"
            >
              <m.p
                variants={fadeUpVariant}
                className="font-mono text-xs uppercase tracking-[0.18em] text-accent"
              >
                {personalInfo.positioning} · CAIR, IIT Mandi Research Intern
              </m.p>

              <m.h1
                initial={{ opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium tracking-tight text-text leading-[1.03]"
              >
                {personalInfo.name}
              </m.h1>

              <m.p
                initial={{ opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.04, ease: EDITORIAL_EASE }}
                className="text-base sm:text-lg lg:text-xl text-muted leading-relaxed max-w-2xl"
              >
                {personalInfo.heroSummary}
              </m.p>

              {/* Primary & Secondary CTAs */}
              <m.div
                variants={fadeUpVariant}
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"
              >
                <Link
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] bg-text text-bg font-mono text-xs uppercase tracking-[0.14em] hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <a
                  href={resumePath}
                  download
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] border border-border-strong bg-surface-2 text-text font-mono text-xs uppercase tracking-[0.14em] hover:border-text hover:bg-surface transition-colors duration-200"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </m.div>

              {/* Direct Links & Academic Affiliation */}
              <m.div
                variants={fadeUpVariant}
                className="pt-6 border-t border-border flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4"
              >
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {github && (
                    <a
                      href={github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] border border-border bg-surface-2 text-xs font-mono text-text hover:border-text hover:text-accent transition-colors whitespace-nowrap"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {linkedin && (
                    <a
                      href={linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] border border-border bg-surface-2 text-xs font-mono text-text hover:border-text hover:text-accent transition-colors whitespace-nowrap"
                    >
                      <Linkedin size={14} aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>

                {degree && university && (
                  <div className="text-xs font-mono text-subtle leading-relaxed xl:text-right">
                    <span className="text-text block">{university}</span>
                    <span>{degree}</span>
                  </div>
                )}
              </m.div>
            </m.div>

            {/* Right Plate: Portrait + Kinematic Schematic */}
            <div className="lg:col-span-5 space-y-4">
              {personalInfo.image && (
                <div className="border border-border bg-surface-2 p-3">
                  <div className="relative aspect-[4/4.3] sm:aspect-[4/4.2] w-full overflow-hidden border border-border bg-surface">
                    <Image
                      src={personalInfo.image}
                      alt={`Portrait of ${personalInfo.name}, Robotics and AI Engineering student`}
                      fill
                      priority
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 440px"
                      className="object-cover object-top theme-media"
                    />
                  </div>
                  <div className="pt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle whitespace-nowrap">
                    <span>FIG. 00 // PORTRAIT</span>
                    <span>LPU · CAIR IIT MANDI</span>
                  </div>
                </div>
              )}

              <HeroSchematic />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
