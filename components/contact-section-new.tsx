'use client'

import { useState } from 'react'
import { Mail, Copy, Check, ExternalLink } from 'lucide-react'

interface ContactSectionProps {
  data: any
}

export function ContactSection({ data }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)
  const isSpanish = data.title === 'Contacto'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const titleText = isSpanish ? 'Contacto' : 'Contact'
  const subtext = isSpanish 
    ? '¿Tienes alguna propuesta o pregunta? Siéntete libre de escribirme a mi correo electrónico. ¡Te responderé lo antes posible!'
    : 'Have a proposal or a question? Feel free to write to my email address. I will get back to you as soon as possible!'
  
  const emailLabel = isSpanish ? 'Correo Electrónico' : 'Email Address'
  const copyLabel = isSpanish ? 'Copiar correo' : 'Copy email'
  const copiedLabel = isSpanish ? '¡Copiado!' : 'Copied!'
  const sendLabel = isSpanish ? 'Enviar correo' : 'Send email'

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{titleText}</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      <div className="max-w-2xl mx-auto py-8 md:py-12 px-4 flex flex-col items-center text-center">
        {/* Animated Mail Icon with Glowing Pulse */}
        <div className="relative mb-6 md:mb-8 group">
          <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl group-hover:bg-accent/30 transition-all duration-500 scale-125 animate-pulse-slow" />
          <div className="relative w-20 h-20 md:w-24 md:h-24 bg-secondary rounded-full border border-border flex items-center justify-center text-accent group-hover:scale-105 transition-all duration-300 shadow-inner">
            <Mail className="w-8 h-8 md:w-10 md:h-10" />
          </div>
        </div>

        {/* Text descriptions */}
        <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 tracking-tight">
          {isSpanish ? '¡Hablemos!' : "Let's Talk!"}
        </h3>
        <p className="text-sm md:text-base text-muted-foreground max-w-md mb-8 leading-relaxed">
          {subtext}
        </p>

        {/* The Email Display & Interactive Buttons */}
        <div className="w-full max-w-md bg-secondary/50 backdrop-blur-sm border border-border hover:border-accent/40 rounded-2xl p-6 md:p-8 space-y-6 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              {emailLabel}
            </span>
            <a
              href={`mailto:${data.email}`}
              className="block text-lg md:text-xl font-bold text-foreground hover:text-accent transition-colors break-all select-all py-1"
            >
              {data.email}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className={`flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-medium text-sm border transition-all duration-300 active:scale-[0.98] ${
                copied
                  ? 'bg-green-500/10 border-green-500/30 text-green-500'
                  : 'bg-secondary hover:bg-accent/10 border-border hover:border-accent/30 text-foreground'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-muted-foreground" />
                  <span>{copyLabel}</span>
                </>
              )}
            </button>

            {/* Direct Send Button */}
            <a
              href={`mailto:${data.email}`}
              className="flex items-center justify-center gap-2 py-3 px-5 bg-accent text-accent-foreground rounded-xl font-medium text-sm hover:bg-accent/90 hover:shadow-md hover:shadow-accent/10 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{sendLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

