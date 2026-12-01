import { Briefcase, GraduationCap } from 'lucide-react'
import type { PortfolioContent } from '@/lib/portfolio-data'

interface ResumeSectionProps {
  data: PortfolioContent['trajectory']
}

export function ResumeSection({ data }: ResumeSectionProps) {
  return (
    <section
      id="trajectory"
      className="py-16 sm:py-20 lg:py-24 border-b border-border/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {data.educationLabel}
              </h3>
            </div>

            <div className="space-y-4">
              {data.education.map((item, idx) => (
                <article
                  key={idx}
                  className={`rounded-2xl border p-5 space-y-2.5 transition-colors ${
                    item.status
                      ? 'border-accent/50 bg-accent/5'
                      : 'border-border bg-card'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-bold text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-sm font-medium text-muted-foreground mt-0.5">
                        {item.institution}
                      </p>
                    </div>
                    {item.status && (
                      <span className="px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-[11px] font-semibold flex-shrink-0">
                        {item.status}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-mono text-accent">{item.period}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {data.experienceLabel}
              </h3>
            </div>

            <div className="relative space-y-5 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-border">
              {data.experience.map((item, idx) => (
                <article
                  key={idx}
                  className="relative pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-3 top-5 h-3.5 w-3.5 rounded-full border-2 border-background ${
                      idx === 0 ? 'bg-accent ring-4 ring-accent/20' : 'bg-muted-foreground/60'
                    }`}
                  />

                  <div className="rounded-2xl border border-border bg-card p-5 space-y-3 hover:border-accent/40 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.logo && (
                          <img
                            src={item.logo}
                            alt={item.company}
                            width={40}
                            height={40}
                            loading="lazy"
                            className="h-10 w-10 rounded-xl object-cover border border-border bg-secondary flex-shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <h4 className="text-base font-bold text-foreground leading-snug">
                            {item.role}
                          </h4>
                          <p className="text-sm font-medium text-accent">
                            {item.company}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground whitespace-nowrap flex-shrink-0 pt-0.5">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>

                    {item.highlights.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {item.highlights.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className="text-xs sm:text-sm text-muted-foreground/90 flex items-start gap-2"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/80 flex-shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
