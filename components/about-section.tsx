import { Code2, Cpu, Database, Zap } from 'lucide-react'
import type { PortfolioContent, ServiceItem } from '@/lib/portfolio-data'

interface AboutSectionProps {
  data: PortfolioContent['about']
}

const iconMap: Record<ServiceItem['icon'], typeof Code2> = {
  Code: Code2,
  Cpu,
  Database,
  Zap,
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-accent">
              {data.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
              {data.title}
            </h2>
            <p className="text-base font-medium text-foreground/80 leading-relaxed pt-1">
              {data.lead}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {data.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Core Pillars Bento Grid */}
        <div className="space-y-6">
          <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-muted-foreground">
            {data.pillarsTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {data.services.map((service, idx) => {
              const Icon = iconMap[service.icon] || Code2
              return (
                <article
                  key={idx}
                  className="group rounded-2xl border border-border bg-card p-6 hover:border-accent/50 transition-colors flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-lg font-semibold text-foreground">
                        {service.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-secondary/80 border border-border/80 text-xs font-mono text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
