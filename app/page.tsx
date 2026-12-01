'use client'

import { useEffect, useState } from 'react'
import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { SkillsSection } from '@/components/skills-section'
import { ResumeSection } from '@/components/resume-section'
import { ContactSection } from '@/components/contact-section-new'
import { Footer } from '@/components/footer'
import { portfolioContent, type Language } from '@/lib/portfolio-data'

export default function Home() {
  const [lang, setLang] = useState<Language>('es')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const content = portfolioContent[lang]

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <Navbar lang={lang} onToggleLang={setLang} nav={content.nav} />

      <main id="main-content" className="flex-1">
        <HeroSection data={content.hero} />
        <AboutSection data={content.about} />
        <PortfolioSection data={content.projects} />
        <SkillsSection data={content.stack} />
        <ResumeSection data={content.trajectory} />
        <ContactSection data={content.contact} />
      </main>

      <Footer data={content.footer} />
    </div>
  )
}
