'use client'

import { Globe } from 'lucide-react'
import type { Language } from '@/lib/portfolio-data'

interface LanguageToggleProps {
  currentLang: Language
  onToggle: (lang: Language) => void
}

export function LanguageToggle({ currentLang, onToggle }: LanguageToggleProps) {
  const nextLang: Language = currentLang === 'es' ? 'en' : 'es'

  return (
    <button
      type="button"
      onClick={() => onToggle(nextLang)}
      className="h-10 px-3 rounded-lg border border-border bg-card/80 text-foreground hover:border-accent/60 hover:text-accent transition-colors flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
      title={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <Globe className="w-3.5 h-3.5 text-accent" />
      <span>{currentLang}</span>
    </button>
  )
}
