'use client'

import {
  ArrowDownRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react'
import { profileMeta, type PortfolioContent } from '@/lib/portfolio-data'

interface HeroSectionProps {
  data: PortfolioContent['hero']
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70"
    >
      {/* Subtle Engineering Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[38rem] rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Identity & Value Proposition */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>{data.badge}</span>
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-mono text-muted-foreground">
                {data.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                {profileMeta.name}
              </h1>
              <div className="space-y-1 pt-1">
                <p className="text-xl sm:text-2xl font-bold text-accent">
                  {data.rolePrimary}
                </p>
                <p className="text-sm sm:text-base font-medium text-muted-foreground">
                  {data.roleSecondary}
                </p>
              </div>
            </div>

            {/* Summary */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
              {data.summary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-all shadow-lg shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{data.ctaProjects}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={profileMeta.cvPath}
                download={profileMeta.cvDownloadName}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-border bg-card text-foreground font-semibold text-sm hover:border-accent/60 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Download className="w-4 h-4" />
                <span>{data.ctaCV}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{data.ctaContact}</span>
              </a>
            </div>

            {/* Socials & Location */}
            <div className="flex flex-wrap items-center gap-4 pt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <a
                  href={profileMeta.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profileMeta.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileMeta.email}`}
                  aria-label="Email"
                  className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <span className="hidden sm:inline-block h-4 w-px bg-border" aria-hidden="true" />

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-accent" />
                {data.locationLabel}
              </span>
            </div>
          </div>

          {/* Right Column: Engineering Profile Card */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative rounded-2xl border border-border bg-card/90 backdrop-blur-sm p-5 sm:p-6 shadow-xl shadow-black/10">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border/80">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground">
                  ~/eduardo-castillo/profile.ts
                </span>
              </div>

              {/* Avatar & Degree Badge */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-2xl overflow-hidden border-2 border-accent/40 bg-secondary flex-shrink-0">
                  <img
                    src={profileMeta.avatar}
                    alt={profileMeta.name}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent/10 border border-accent/25 text-accent text-xs font-medium">
                    <GraduationCap className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{data.degreeBadge}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {profileMeta.name}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    {profileMeta.email}
                  </p>
                </div>
              </div>

              {/* Key Highlights Grid */}
              <div className="grid grid-cols-2 gap-3">
                {data.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/80 bg-secondary/50 p-3.5"
                  >
                    <p className="text-lg sm:text-xl font-bold font-mono text-foreground tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
