import { Code2, Cpu, Server, Wrench } from 'lucide-react'
import type { PortfolioContent, SkillGroup } from '@/lib/portfolio-data'

interface SkillsSectionProps {
  data: PortfolioContent['stack']
}

const groupIcons: Record<SkillGroup['icon'], typeof Code2> = {
  Code: Code2,
  Server,
  Cpu,
  Wrench,
}

export function SkillsSection({ data }: SkillsSectionProps) {
  return (
    <section id="stack" className="py-16 sm:py-20 lg:py-24 border-b border-border/70">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.groups.map((group) => {
            const Icon = groupIcons[group.icon] || Code2
            return (
              <div
                key={group.category}
                className="rounded-2xl border border-border bg-card p-6 space-y-5 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-xl bg-secondary/70 border border-border/80 text-xs sm:text-sm font-medium text-foreground hover:border-accent/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
