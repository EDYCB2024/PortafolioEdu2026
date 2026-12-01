'use client'

import { useState } from 'react'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react'
import { profileMeta, type PortfolioContent } from '@/lib/portfolio-data'

interface ContactSectionProps {
  data: PortfolioContent['contact']
}

export function ContactSection({ data }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileMeta.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-accent">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {data.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Direct Email Card */}
          <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 text-accent">
                <span className="h-10 w-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </span>
                <span className="text-sm font-semibold">{data.cardTitle}</span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {data.emailLabel}
                </p>
                <a
                  href={`mailto:${profileMeta.email}`}
                  className="block text-xl sm:text-2xl font-bold text-foreground hover:text-accent transition-colors break-all"
                >
                  {profileMeta.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl font-semibold text-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  copied
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                    : 'bg-secondary border-border text-foreground hover:border-accent/60 hover:text-accent'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{data.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{data.copyLabel}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profileMeta.email}`}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{data.sendLabel}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Secondary Info & Links */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-accent">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                  {data.availabilityTitle}
                </span>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {profileMeta.location}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {data.availabilityText}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profileMeta.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-border bg-secondary/70 text-foreground text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileMeta.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-border bg-secondary/70 text-foreground text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <a
                href={profileMeta.cvPath}
                download={profileMeta.cvDownloadName}
                className="flex items-center justify-center gap-2 h-11 w-full px-4 rounded-xl border border-accent/40 bg-accent/10 text-accent text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{data.cvLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
