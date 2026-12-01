'use client'

import { useState, useEffect } from 'react'
import { Download, Menu, X, Terminal } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { LanguageToggle } from '@/components/language-toggle'
import { profileMeta, type Language, type PortfolioContent } from '@/lib/portfolio-data'

interface NavbarProps {
  lang: Language
  onToggleLang: (lang: Language) => void
  nav: PortfolioContent['nav']
}

const SECTION_IDS = ['about', 'projects', 'stack', 'trajectory', 'contact'] as const

export function Navbar({ lang, onToggleLang, nav }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const links = [
    { id: 'about', label: nav.about },
    { id: 'projects', label: nav.projects },
    { id: 'stack', label: nav.stack },
    { id: 'trajectory', label: nav.trajectory },
    { id: 'contact', label: nav.contact },
  ]

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border/80 shadow-sm'
          : 'bg-background/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-accent-foreground focus:font-semibold"
      >
        {nav.skipToContent}
      </a>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg py-1"
        >
          <span className="h-9 w-9 rounded-lg bg-accent/15 border border-accent/30 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-foreground">
              {profileMeta.name}
            </span>
            <span className="text-[11px] font-mono text-muted-foreground mt-0.5">
              eduardo.dev
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
          {links.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? 'text-accent bg-accent/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/70'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <LanguageToggle currentLang={lang} onToggle={onToggleLang} />
          <ThemeToggle />
          <a
            href={profileMeta.cvPath}
            download={profileMeta.cvDownloadName}
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="w-4 h-4" />
            <span>{nav.downloadCV}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden h-10 w-10 rounded-lg border border-border bg-card/80 text-foreground hover:border-accent/60 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1" aria-label="Menú móvil">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-accent bg-accent/10'
                    : 'text-foreground hover:bg-secondary'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={profileMeta.cvPath}
              download={profileMeta.cvDownloadName}
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-accent text-accent-foreground text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>{nav.downloadCV}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
