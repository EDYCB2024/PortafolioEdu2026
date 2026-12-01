'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Eye, Github, Layers, X } from 'lucide-react'
import type {
  PortfolioContent,
  ProjectCategory,
  ProjectItem,
} from '@/lib/portfolio-data'

interface PortfolioSectionProps {
  data: PortfolioContent['projects']
}

const CATEGORIES: ProjectCategory[] = ['all', 'systems', 'fullstack', 'fintech']

export function PortfolioSection({ data }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    activeCategory === 'all'
      ? data.items
      : data.items.filter((project) => project.category === activeCategory)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrar proyectos por categoría"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`h-10 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? 'bg-accent text-accent-foreground font-semibold'
                      : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-accent/50'
                  }`}
                >
                  {data.categories[category]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const hasDistinctLiveUrl =
              project.liveUrl && project.liveUrl !== project.githubUrl
            return (
              <article
                key={project.id}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/50 transition-all flex flex-col"
              >
                {/* Preview Image */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-video w-full overflow-hidden bg-secondary text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  aria-label={`${data.detailsLabel}: ${project.title}`}
                >
                  <img
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-background/90 backdrop-blur-sm border border-border/80 text-[11px] font-mono font-semibold text-accent">
                    {data.categories[project.category]}
                  </span>
                  {project.inProgress && (
                    <span className="absolute bottom-0 inset-x-0 py-1 px-3 bg-amber-500/90 backdrop-blur-sm text-amber-950 text-[11px] font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-950/80" />
                      {data.inConstructionLabel}
                    </span>
                  )}
                </button>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-md bg-secondary/80 border border-border/70 text-xs font-mono text-foreground/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/70">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground text-foreground text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{data.detailsLabel}</span>
                      </button>

                      {hasDistinctLiveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-accent text-accent-foreground hover:opacity-90 text-xs font-semibold transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span>{data.liveLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-border bg-card hover:border-accent/60 hover:text-accent text-foreground text-xs font-semibold transition-colors ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{data.codeLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-card border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative aspect-video w-full bg-secondary overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={data.closeLabel}
                className="absolute top-3 right-3 h-10 w-10 rounded-xl bg-background/90 backdrop-blur-sm border border-border text-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md bg-accent/10 border border-accent/25 text-xs font-mono font-semibold text-accent mb-2">
                  {data.categories[selectedProject.category]}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-foreground"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                  {data.descriptionTitle}
                </h4>
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                  {data.highlightsTitle}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent" />
                  {data.techTitle}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-xs font-mono font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap justify-end gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border bg-secondary text-foreground text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{data.codeLabel}</span>
                </a>
                {selectedProject.liveUrl &&
                  selectedProject.liveUrl !== selectedProject.githubUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      <span>{data.liveLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
