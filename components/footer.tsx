import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profileMeta, type PortfolioContent } from '@/lib/portfolio-data'

interface FooterProps {
  data: PortfolioContent['footer']
}

export function Footer({ data }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/80 bg-card/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left space-y-1">
          <p className="text-sm font-semibold text-foreground">
            {profileMeta.name}
          </p>
          <p className="text-xs text-muted-foreground">{data.tagline}</p>
          <p className="text-xs text-muted-foreground/80">
            © {year} {profileMeta.name}. {data.rights}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profileMeta.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:border-accent hover:text-accent transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profileMeta.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:border-accent hover:text-accent transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profileMeta.email}`}
            aria-label="Email"
            className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:border-accent hover:text-accent transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#top"
            aria-label={data.backToTop}
            title={data.backToTop}
            className="h-10 px-3 rounded-lg border border-border bg-card inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:border-accent hover:text-accent transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{data.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
