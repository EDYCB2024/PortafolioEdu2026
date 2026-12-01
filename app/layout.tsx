import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Eduardo Castillo | Desarrollador Full-Stack & Especialista en Sistemas',
  description:
    'Portafolio profesional de Eduardo Castillo — Desarrollador Full-Stack y Especialista en Electrónica y Sistemas POS. Aplicaciones web modernas, automatización, bases de datos y soluciones técnicas.',
  keywords: [
    'Eduardo Castillo',
    'Ingeniería Informática',
    'Desarrollador Full-Stack',
    'Next.js',
    'TypeScript',
    'React',
    'PostgreSQL',
    'Electrónica',
    'Portafolio',
  ],
  authors: [{ name: 'Eduardo Castillo', url: 'https://github.com/EDYCB2024' }],
  openGraph: {
    title: 'Eduardo Castillo | Desarrollador Full-Stack & Especialista en Sistemas',
    description:
      'Desarrollador Full-Stack y Especialista en Electrónica. Construyendo aplicaciones web modernas, bases de datos y herramientas de automatización.',
    type: 'website',
    locale: 'es_VE',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#090d16' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground selection:bg-accent/25 selection:text-foreground`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
