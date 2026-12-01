export type Language = 'es' | 'en'

export type ProjectCategory = 'all' | 'systems' | 'fullstack' | 'fintech'

export interface ServiceItem {
  icon: 'Code' | 'Cpu' | 'Database' | 'Zap'
  title: string
  description: string
  tags: string[]
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'all'>
  image: string
  description: string
  highlights: string[]
  tech: string[]
  liveUrl: string
  githubUrl: string
  featured?: boolean
  inProgress?: boolean
}

export interface EducationItem {
  title: string
  institution: string
  period: string
  status?: string
  description: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  logo?: string
  description: string
  highlights: string[]
}

export interface SkillGroup {
  category: string
  icon: 'Code' | 'Server' | 'Cpu' | 'Wrench'
  items: string[]
}

export interface StatItem {
  value: string
  label: string
}

export interface PortfolioContent {
  nav: {
    about: string
    projects: string
    stack: string
    trajectory: string
    contact: string
    downloadCV: string
    skipToContent: string
  }
  hero: {
    badge: string
    greeting: string
    rolePrimary: string
    roleSecondary: string
    summary: string
    ctaProjects: string
    ctaCV: string
    ctaContact: string
    locationLabel: string
    degreeBadge: string
    stats: StatItem[]
  }
  about: {
    eyebrow: string
    title: string
    lead: string
    paragraphs: string[]
    pillarsTitle: string
    services: ServiceItem[]
  }
  projects: {
    eyebrow: string
    title: string
    subtitle: string
    categories: Record<ProjectCategory, string>
    detailsLabel: string
    liveLabel: string
    codeLabel: string
    descriptionTitle: string
    highlightsTitle: string
    techTitle: string
    closeLabel: string
    inConstructionLabel: string
    items: ProjectItem[]
  }
  stack: {
    eyebrow: string
    title: string
    subtitle: string
    groups: SkillGroup[]
  }
  trajectory: {
    eyebrow: string
    title: string
    subtitle: string
    educationLabel: string
    experienceLabel: string
    education: EducationItem[]
    experience: ExperienceItem[]
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    cardTitle: string
    emailLabel: string
    copyLabel: string
    copiedLabel: string
    sendLabel: string
    availabilityTitle: string
    availabilityText: string
    locationLabel: string
    cvLabel: string
  }
  footer: {
    tagline: string
    rights: string
    backToTop: string
  }
}

export const profileMeta = {
  name: 'Eduardo Castillo',
  initials: 'EC',
  avatar: '/eduardo-photo.png',
  email: 'edcastilloblanco@gmail.com',
  age: '29',
  location: 'Caracas, Venezuela',
  cvPath: '/CV Eduardo 2026 (esp).pdf',
  cvDownloadName: 'Eduardo_Castillo_CV.pdf',
  social: {
    github: 'https://github.com/EDYCB2024',
    linkedin: 'https://linkedin.com/in/eduardo-castillo',
  },
}

const sharedProjectBase = {
  currencyMonitor: {
    id: 'currency-monitor',
    category: 'fintech' as const,
    image: '/calculadora_divisas.png',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Vercel'],
    liveUrl: 'https://calculadora-de-diferencias.vercel.app/',
    githubUrl: 'https://github.com/EDYCB2024/CALCULADORA-DE-DIFERENCIAS',
    featured: true,
  },
  maravillaPeluches: {
    id: 'maravilla-peluches',
    category: 'fullstack' as const,
    image: '/maravilla_peluches_shot.png',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://maravillapeluches.vercel.app/',
    githubUrl: 'https://github.com/EDYCB2024/maravilla-peluches',
    featured: false,
  },
  psaVatc: {
    id: 'psa-vatc',
    category: 'systems' as const,
    image: '/psa_vatc_shot.png',
    tech: ['Next.js', 'TypeScript', 'Neon DB', 'PostgreSQL', 'Vercel'],
    liveUrl: 'https://psa-vatc.vercel.app',
    githubUrl: 'https://github.com/EDYCB2024/PSA-Vatc',
    featured: true,
    inProgress: true,
  },
  despachoVatc: {
    id: 'despacho-vatc',
    category: 'systems' as const,
    image: '/despacho_vatc_shot.png',
    tech: ['Next.js', 'TypeScript', 'Neon DB', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://despacho-vatc.vercel.app',
    githubUrl: 'https://github.com/EDYCB2024/Despacho-Vatc',
    featured: true,
    inProgress: true,
  },
  posCrmNeon: {
    id: 'pos-crm-neon',
    category: 'systems' as const,
    image: '/pos_crm_shot.png',
    tech: ['Next.js', 'TypeScript', 'Neon DB', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://poscrm-vatc.vercel.app',
    githubUrl: 'https://github.com/EDYCB2024/POS-CRM-NEONDB',
    featured: true,
    inProgress: true,
  },
  vati: {
    id: 'vati',
    category: 'systems' as const,
    image: '/vati_shot.png',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://vati-vatc.vercel.app',
    githubUrl: 'https://github.com/EDYCB2024/Vati',
    featured: false,
    inProgress: true,
  },
  mainPortal: {
    id: 'main-portal',
    category: 'systems' as const,
    image: '/main_portal_shot.png',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://mainportalvatc.vercel.app',
    githubUrl: 'https://github.com/EDYCB2024/Main-portal',
    featured: false,
    inProgress: true,
  },
  posTicket: {
    id: 'pos-ticket',
    category: 'systems' as const,
    image: '/pos_ticket_shot.png',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://posticket.vercel.app',
    githubUrl: 'https://github.com/EDYCB2024/Pos-ticket',
    featured: false,
    inProgress: true,
  },
}

export const portfolioContent: Record<Language, PortfolioContent> = {
  es: {
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      stack: 'Stack',
      trajectory: 'Trayectoria',
      contact: 'Contacto',
      downloadCV: 'Descargar CV',
      skipToContent: 'Saltar al contenido principal',
    },
    hero: {
      badge: 'Disponible para oportunidades en Software & Tech',
      greeting: 'Hola, soy',
      rolePrimary: 'Estudiante de Ingeniería Informática',
      roleSecondary: 'Desarrollador Full-Stack · Especialista en Electrónica & Sistemas',
      summary:
        'Estudiante de Ingeniería Informática con base práctica en diagnóstico de hardware y sistemas POS. Me enfoco en la resolución de problemas, el manejo de lenguajes de programación y bases de datos para construir aplicaciones web y herramientas de automatización útiles.',
      ctaProjects: 'Ver Proyectos',
      ctaCV: 'Descargar CV',
      ctaContact: 'Contactar',
      locationLabel: 'Caracas, Venezuela · Remoto',
      degreeBadge: 'Ing. Informática · En curso',
      stats: [
        { value: '5+', label: 'Años en soporte y hardware' },
        { value: '8', label: 'Proyectos desplegados' },
        { value: 'C1', label: 'Inglés avanzado' },
        { value: 'Full-Stack', label: 'Next.js · TS · SQL · IA' },
      ],
    },
    about: {
      eyebrow: '01 / PERFIL PROFESIONAL',
      title: 'Resolución de problemas y desarrollo práctico',
      lead: 'Experiencia técnica real aplicada al desarrollo de software, bases de datos y automatización.',
      paragraphs: [
        'Soy Eduardo Castillo, estudiante de Ingeniería Informática. Antes y durante mi carrera he trabajado directamente con hardware, electrónica y sistemas de puntos de venta (POS), lo que me dio una base sólida en análisis lógico, diagnóstico de fallas y resolución de problemas bajo presión.',
        'En el área de software trabajo con lenguajes y tecnologías como TypeScript, JavaScript, React, Next.js y SQL (PostgreSQL / Neon / Supabase), enfocándome en transformar procesos manuales —como hojas de cálculo— en aplicaciones web, sistemas CRM y herramientas funcionales.',
      ],
      pillarsTitle: 'Áreas de enfoque',
      services: [
        {
          icon: 'Code',
          title: 'Desarrollo Full-Stack',
          description:
            'Diseño e implementación de aplicaciones web modernas con arquitectura modular, APIs seguras e interfaces responsivas.',
          tags: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
        },
        {
          icon: 'Zap',
          title: 'IA y Automatización',
          description:
            'Construcción de asistentes virtuales y flujos automatizados que reducen tareas repetitivas y agilizan la operación.',
          tags: ['OpenAI API', 'Automatización', 'Scripts', 'Workflows'],
        },
        {
          icon: 'Database',
          title: 'Datos y Bases de Datos',
          description:
            'Modelado relacional, consultas SQL y tableros financieros para transformar datos operativos en decisiones claras.',
          tags: ['PostgreSQL', 'Supabase', 'SQL', 'Analytics'],
        },
        {
          icon: 'Cpu',
          title: 'Sistemas Electrónicos y POS',
          description:
            'Diagnóstico a nivel de componentes, reparación de tarjetas electrónicas (PCB) y mantenimiento de terminales POS.',
          tags: ['PCB', 'Terminales POS', 'Hardware', 'Diagnóstico'],
        },
      ],
    },
    projects: {
      eyebrow: '02 / PROYECTOS DESTACADOS',
      title: 'Software construido para problemas reales',
      subtitle:
        'Selección de aplicaciones web, herramientas financieras y soluciones con IA desarrolladas con foco en arquitectura, rendimiento y usabilidad.',
      categories: {
        all: 'Todos',
        systems: 'Sistemas & CRM',
        fullstack: 'Web & E-Commerce',
        fintech: 'Fintech & Datos',
      },
      detailsLabel: 'Ver detalles',
      liveLabel: 'Demo en vivo',
      codeLabel: 'Código',
      descriptionTitle: 'Resumen del proyecto',
      highlightsTitle: 'Puntos clave de ingeniería',
      techTitle: 'Stack utilizado',
      closeLabel: 'Cerrar modal',
      inConstructionLabel: 'En construcción',
      items: [
        {
          ...sharedProjectBase.currencyMonitor,
          title: 'Monitor de Divisas & Calculadora',
          subtitle: 'Tablero financiero multi-tasa en tiempo real',
          description:
            'Herramienta financiera de alta precisión que monitorea el valor del Bolívar frente a múltiples referencias cambiarias (BCV, Paralelo, Binance P2P), cálculo de brecha cambiaria y soporte para cuotas Cashea.',
          highlights: [
            'Cálculo instantáneo de conversiones y análisis de diferencial cambiario.',
            'Comparativa simultánea entre múltiples tasas de referencia del mercado.',
            'Diseño limpio y de rápida lectura pensado para uso diario desde móvil.',
          ],
        },
        {
          ...sharedProjectBase.maravillaPeluches,
          title: 'Maravilla Peluches',
          subtitle: 'Catálogo e-commerce moderno y responsivo',
          description:
            'Tienda en línea enfocada en conversión y experiencia de usuario, con catálogo visual ágil, navegación intuitiva y diseño adaptado a dispositivos móviles.',
          highlights: [
            'Catálogo responsivo con carga rápida desplegado en Vercel.',
            'Experiencia de compra clara con enfoque mobile-first.',
            'Componentes reutilizables en React y Tailwind CSS.',
          ],
        },
        {
          ...sharedProjectBase.psaVatc,
          title: 'PSA-VATC',
          subtitle: 'Migración de datos desde Google Sheets y plataforma operativa en NeonDB',
          description:
            'Sistema web Full-Stack nacido de la automatización y traslado estructurado de registros operativos desde hojas de cálculo de Google Sheets hacia una base de datos relacional en Neon PostgreSQL, eliminando errores manuales y centralizando la consulta técnica.',
          highlights: [
            'Migración, limpieza y normalización automatizada de datos históricos desde Google Sheets a PostgreSQL.',
            'Lógica de fallback y resiliencia de conexiones en Neon DB para continuidad operativa.',
            'Acceso web rápido y seguro desplegado en Vercel con Next.js.',
          ],
        },
        {
          ...sharedProjectBase.despachoVatc,
          title: 'Despacho-VATC',
          subtitle: 'CRM de Despacho, Logística ZOOM, Recepción y Base Maestro POS',
          description:
            'CRM integral que sustituyó flujos manuales en Google Sheets mediante la migración automatizada de información hacia Neon PostgreSQL. Centraliza el control de despacho, logística de envíos ZOOM, recepción de equipos y base maestra de terminales POS.',
          highlights: [
            'Traslado estructurado de bases de datos desde Google Sheets hacia un CRM relacional en Neon PostgreSQL.',
            'Módulos automatizados para despacho, recepción y trazabilidad logística ZOOM.',
            'Autenticación con reintentos automáticos y control centralizado de inventario POS.',
          ],
        },
        {
          ...sharedProjectBase.posCrmNeon,
          title: 'POS-CRM',
          subtitle: 'CRM relacional migrado desde Google Sheets con diseño móvil',
          description:
            'Plataforma CRM que automatiza la gestión de clientes y terminales POS tras migrar la data operativa desde Google Sheets a Neon PostgreSQL, ofreciendo consultas rápidas, integridad de datos y usabilidad adaptable en escritorio y móviles.',
          highlights: [
            'Automatización del traslado de datos desde hojas de cálculo de Google Sheets a base relacional.',
            'Diseño responsive con adaptación automática para consulta en campo desde móviles.',
            'Eliminación de duplicados e inconsistencias mediante esquema normalizado en PostgreSQL.',
          ],
        },
        {
          ...sharedProjectBase.vati,
          title: 'VATI',
          subtitle: 'Asistente virtual de autogestión y troubleshooting POS',
          description:
            'Plataforma de autogestión y soporte técnico 24/7 con asistente virtual guiado para diagnosticar fallas en terminales de pago Newland y gestionar solicitudes operativas sin esperas ni llamadas.',
          highlights: [
            'Diagnóstico guiado por modelo de equipo, conectividad APN/Wi-Fi, TMS y códigos de error.',
            'Gestión automatizada de reconexiones, retiros, traslados de sucursal y solicitudes de insumos.',
            'Panel administrativo (Backoffice) para agentes y edición dinámica de la base de conocimiento.',
          ],
        },
        {
          ...sharedProjectBase.mainPortal,
          title: 'Main Portal VATC',
          subtitle: 'Portal central unificado del ecosistema CRM VATC',
          description:
            'Punto de entrada unificado que conecta las distintas aplicaciones CRM y herramientas operativas nacidas de la migración de procesos desde Google Sheets (Despacho, PSA, POS-CRM y VATI).',
          highlights: [
            'Centralización del acceso a todos los módulos CRM y de automatización operativa.',
            'Navegación clara orientada a equipos técnicos, logística y atención.',
            'Despliegue ligero y de alta disponibilidad en Vercel.',
          ],
        },
        {
          ...sharedProjectBase.posTicket,
          title: 'POS-Ticket',
          subtitle: 'CRM de tickets y automatización de soporte POS',
          description:
            'Sistema CRM que centraliza el registro y seguimiento de incidencias técnicas de puntos de venta, transformando el control previo en hojas de cálculo en un flujo automatizado y trazable de tickets.',
          highlights: [
            'Digitalización y automatización del seguimiento de tickets de soporte POS.',
            'Interfaz unificada con paleta gris suave diseñada para jornadas operativas prolongadas.',
            'Trazabilidad estructurada de casos e historial técnico por equipo.',
          ],
        },
      ],
    },
    stack: {
      eyebrow: '03 / STACK TECNOLÓGICO',
      title: 'Herramientas y competencias técnicas',
      subtitle:
        'Base multidisciplinaria que une ingeniería de software moderna, manejo de datos y experiencia técnica en hardware.',
      groups: [
        {
          category: 'Frontend & Ingeniería Web',
          icon: 'Code',
          items: ['Next.js', 'React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
        },
        {
          category: 'Backend, Datos & IA',
          icon: 'Server',
          items: ['PostgreSQL', 'Supabase', 'Neon DB', 'SQL', 'OpenAI API', 'Análisis de Datos'],
        },
        {
          category: 'Electrónica & Hardware',
          icon: 'Cpu',
          items: [
            'Reparación de Tarjetas (PCB)',
            'Sistemas de Puntos de Venta (POS)',
            'Diagnóstico Electrónico',
            'Tecnología Eléctrica Industrial',
          ],
        },
        {
          category: 'Flujo de Trabajo & Idiomas',
          icon: 'Wrench',
          items: [
            'Git & GitHub',
            'Vercel',
            'Documentación Técnica',
            'Resolución de Problemas',
            'Inglés (C1 Avanzado)',
          ],
        },
      ],
    },
    trajectory: {
      eyebrow: '04 / FORMACIÓN Y EXPERIENCIA',
      title: 'Trayectoria académica y profesional',
      subtitle:
        'Formación universitaria en curso respaldada por años de experiencia operativa en entornos tecnológicos exigentes.',
      educationLabel: 'Educación',
      experienceLabel: 'Experiencia Laboral',
      education: [
        {
          title: 'Ingeniería Informática',
          institution: 'Formación Universitaria',
          period: 'En curso',
          status: 'Actual',
          description:
            'Formación en fundamentos de ciencias de la computación, estructuras de datos, algoritmos, ingeniería de software, bases de datos y arquitectura de sistemas.',
        },
        {
          title: 'Certificación de Electricista de Mantenimiento',
          institution: 'Instituto Nacional de Capacitación y Educación Socialista (INCES)',
          period: '2015 — 2016',
          description:
            'Formación técnica especializada en instalaciones eléctricas industriales, diagnóstico de fallas y mantenimiento preventivo.',
        },
        {
          title: 'Título de Bachiller',
          institution: 'U.E. Colegio Jardín Franciscano',
          period: '2010 — 2015',
          description: 'Educación media general con base en ciencias y matemáticas.',
        },
      ],
      experience: [
        {
          role: 'Analista de Servicio Técnico',
          company: 'VA & Technology',
          period: 'Dic 2023 — Presente',
          logo: '/vatech_logo.png',
          description:
            'Especialista en diagnóstico, reparación y mantenimiento preventivo de sistemas de puntos de venta (POS) y hardware electrónico.',
          highlights: [
            'Diagnóstico avanzado de fallas electrónicas y lógicas en terminales POS.',
            'Ejecución de mantenimiento preventivo y correctivo garantizando continuidad operativa.',
          ],
        },
        {
          role: 'Técnico en Reparación de Equipos de Minería',
          company: 'Cryptonica',
          period: 'Abr 2021 — May 2022',
          logo: '/cryptonica_logo.png',
          description:
            'Reparación a nivel de componentes, instalación y mantenimiento técnico de hardware de minería digital y sistemas de potencia.',
          highlights: [
            'Reparación electrónica en tarjetas de alto rendimiento y fuentes de poder.',
            'Puesta en marcha y monitoreo de estabilidad térmica y eléctrica.',
          ],
        },
        {
          role: 'Analista de Operaciones',
          company: 'Ubiipagos',
          period: 'Jul 2019 — Abr 2021',
          logo: '/ubii_logo.png',
          description:
            'Diagnóstico, configuración y optimización operativa de terminales de pago electrónicos para garantizar la continuidad del servicio.',
          highlights: [
            'Configuración lógica y validación técnica de flotas de puntos de venta.',
            'Soporte operativo orientado a minimizar tiempos fuera de servicio.',
          ],
        },
        {
          role: 'Técnico de Puntos de Venta (POS)',
          company: 'RPG Soluciones',
          period: 'Feb 2019 — Jun 2019',
          logo: '/rpg_logo.png',
          description:
            'Servicio técnico especializado en la reparación física y configuración de diversos modelos de terminales POS para clientes comerciales.',
          highlights: [
            'Atención técnica directa y recuperación de equipos en campo y laboratorio.',
          ],
        },
        {
          role: 'Electricista de Mantenimiento',
          company: 'Escuela Campo Alegre',
          period: 'Sep 2016 — Dic 2018',
          description:
            'Soporte técnico en mantenimiento de sistemas eléctricos, refrigeración y climatización institucional.',
          highlights: [
            'Mantenimiento preventivo de infraestructura eléctrica y equipos críticos.',
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05 / CONTACTO',
      title: '¿Construimos algo juntos?',
      subtitle:
        'Abierto a oportunidades como desarrollador junior/Full-Stack, pasantías de Ingeniería Informática, proyectos freelance y colaboraciones técnicas.',
      cardTitle: 'Contacto directo',
      emailLabel: 'Correo electrónico',
      copyLabel: 'Copiar correo',
      copiedLabel: '¡Copiado!',
      sendLabel: 'Enviar correo',
      availabilityTitle: 'Disponibilidad',
      availabilityText: 'Remoto o híbrido desde Caracas, Venezuela. Respuesta habitual en menos de 24 horas.',
      locationLabel: 'Ubicación',
      cvLabel: 'Currículum en PDF',
    },
    footer: {
      tagline: 'Ingeniería Informática · Desarrollo Full-Stack · Electrónica',
      rights: 'Todos los derechos reservados.',
      backToTop: 'Volver arriba',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      stack: 'Stack',
      trajectory: 'Background',
      contact: 'Contact',
      downloadCV: 'Download CV',
      skipToContent: 'Skip to main content',
    },
    hero: {
      badge: 'Open to Software Engineering & Tech opportunities',
      greeting: "Hi, I'm",
      rolePrimary: 'Computer Engineering Student',
      roleSecondary: 'Full-Stack Developer · Electronics & Systems Specialist',
      summary:
        'Computer Engineering student with a practical background in hardware diagnostics and POS systems. Focused on problem-solving, programming languages, and relational databases to build clean web applications and automation tools.',
      ctaProjects: 'View Projects',
      ctaCV: 'Download CV',
      ctaContact: 'Get in Touch',
      locationLabel: 'Caracas, Venezuela · Remote',
      degreeBadge: 'B.Sc. Computer Engineering · In Progress',
      stats: [
        { value: '5+', label: 'Years in tech support & POS' },
        { value: '8', label: 'Shipped projects' },
        { value: 'C1', label: 'Advanced English' },
        { value: 'Full-Stack', label: 'Next.js · TS · SQL · AI' },
      ],
    },
    about: {
      eyebrow: '01 / PROFESSIONAL PROFILE',
      title: 'Practical problem-solving & software development',
      lead: 'Real-world technical experience applied to web engineering, databases, and automation.',
      paragraphs: [
        'I am Eduardo Castillo, a Computer Engineering student. Throughout my technical career working with hardware, electronics, and point-of-sale (POS) systems, I developed a strong foundation in logical analysis, troubleshooting, and resolving issues under pressure.',
        'On the software side, I work with TypeScript, JavaScript, React, Next.js, and SQL (PostgreSQL / Neon / Supabase), focusing on turning manual workflows—such as spreadsheets—into structured web apps, CRM systems, and practical automation tools.',
      ],
      pillarsTitle: 'Core Focus Areas',
      services: [
        {
          icon: 'Code',
          title: 'Full-Stack Development',
          description:
            'Designing and shipping modern web applications with modular architecture, type-safe APIs, and responsive interfaces.',
          tags: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
        },
        {
          icon: 'Zap',
          title: 'AI & Process Automation',
          description:
            'Building virtual assistants and automated workflows that eliminate repetitive bottlenecks and improve efficiency.',
          tags: ['OpenAI API', 'Automation', 'Scripts', 'Workflows'],
        },
        {
          icon: 'Database',
          title: 'Data & Databases',
          description:
            'Relational data modeling, SQL querying, and financial dashboards that turn operational metrics into clear decisions.',
          tags: ['PostgreSQL', 'Supabase', 'SQL', 'Analytics'],
        },
        {
          icon: 'Cpu',
          title: 'Electronics & POS Systems',
          description:
            'Component-level troubleshooting, PCB repair, and preventive maintenance of commercial payment terminals.',
          tags: ['PCB', 'POS Terminals', 'Hardware', 'Diagnostics'],
        },
      ],
    },
    projects: {
      eyebrow: '02 / FEATURED PROJECTS',
      title: 'Software built for real-world problems',
      subtitle:
        'A curated selection of web applications, financial dashboards, and AI tools crafted with focus on architecture, speed, and usability.',
      categories: {
        all: 'All',
        systems: 'Systems & CRM',
        fullstack: 'Web & E-Commerce',
        fintech: 'Fintech & Data',
      },
      detailsLabel: 'View details',
      liveLabel: 'Live Demo',
      codeLabel: 'Source Code',
      descriptionTitle: 'Project Overview',
      highlightsTitle: 'Engineering Highlights',
      techTitle: 'Tech Stack',
      closeLabel: 'Close modal',
      inConstructionLabel: 'In Development',
      items: [
        {
          ...sharedProjectBase.currencyMonitor,
          title: 'Currency Monitor & Calculator',
          subtitle: 'Real-time multi-rate financial dashboard',
          description:
            'High-precision financial tool tracking the Venezuelan Bolívar across multiple exchange rates (BCV, Parallel, Binance P2P) with spread analysis and Cashea installment calculations.',
          highlights: [
            'Instant multi-currency conversion and real-time exchange gap analysis.',
            'Side-by-side comparison across key market reference rates.',
            'Clean, high-contrast interface tailored for quick daily mobile usage.',
          ],
        },
        {
          ...sharedProjectBase.maravillaPeluches,
          title: 'Maravilla Peluches',
          subtitle: 'Modern responsive e-commerce storefront',
          description:
            'Online storefront designed for clarity and conversion, featuring a fast visual catalog, intuitive navigation, and mobile-first shopping experience.',
          highlights: [
            'Fast-loading responsive catalog deployed on Vercel.',
            'Streamlined browsing and checkout flow built mobile-first.',
            'Reusable component architecture in React and Tailwind CSS.',
          ],
        },
        {
          ...sharedProjectBase.psaVatc,
          title: 'PSA-VATC',
          subtitle: 'Google Sheets data migration & NeonDB operational platform',
          description:
            'Full-Stack web system built by automating and migrating operational records from Google Sheets into a structured Neon PostgreSQL database, eliminating manual spreadsheet errors and centralizing technical lookups.',
          highlights: [
            'Automated migration, cleanup, and normalization of legacy Google Sheets data into PostgreSQL.',
            'Neon DB connection fallback and resilient query handling for uninterrupted operations.',
            'Fast, reliable Next.js deployment hosted on Vercel.',
          ],
        },
        {
          ...sharedProjectBase.despachoVatc,
          title: 'Despacho-VATC',
          subtitle: 'Dispatch CRM, ZOOM Logistics, Reception & Master POS DB',
          description:
            'End-to-end CRM that replaced manual Google Sheets workflows through automated data migration into Neon PostgreSQL. Centralizes dispatch tracking, ZOOM shipping logistics, hardware reception, and the master POS registry.',
          highlights: [
            'Structured database migration from Google Sheets into a relational Neon PostgreSQL CRM.',
            'Automated workflows for dispatch, reception, and ZOOM logistics traceability.',
            'Authentication with automatic retry handling and centralized POS inventory control.',
          ],
        },
        {
          ...sharedProjectBase.posCrmNeon,
          title: 'POS-CRM',
          subtitle: 'Relational CRM migrated from Google Sheets with mobile UX',
          description:
            'CRM platform automating merchant and POS terminal management after migrating operational data from Google Sheets to Neon PostgreSQL, ensuring data integrity and smooth desktop/mobile usability.',
          highlights: [
            'Automated data transfer from spreadsheets into a normalized relational schema.',
            'Responsive mobile-first layout adjustments for field usability.',
            'Eliminated duplicate records and manual sync bottlenecks.',
          ],
        },
        {
          ...sharedProjectBase.vati,
          title: 'VATI',
          subtitle: '24/7 POS self-service & technical troubleshooting assistant',
          description:
            '24/7 self-service and technical support platform featuring a guided virtual assistant that troubleshoots Newland payment terminals and streamlines operational requests without wait times.',
          highlights: [
            'Guided diagnostics by terminal model, APN/Wi-Fi connectivity, TMS, and error codes.',
            'Automated workflows for reconnections, deinstallations, branch transfers, and supply requests.',
            'Includes an agent Backoffice and dynamic knowledge base editor.',
          ],
        },
        {
          ...sharedProjectBase.mainPortal,
          title: 'Main Portal VATC',
          subtitle: 'Unified hub for the VATC CRM ecosystem',
          description:
            'Centralized entry portal connecting the CRM and operational automation apps born from migrating workflows out of Google Sheets (Dispatch, PSA, POS-CRM, and VATI).',
          highlights: [
            'Unified navigation across all deployed CRM and automation modules.',
            'Designed for fast access by technical, logistics, and support teams.',
            'Lightweight, high-availability deployment on Vercel.',
          ],
        },
        {
          ...sharedProjectBase.posTicket,
          title: 'POS-Ticket',
          subtitle: 'Support ticketing & automation CRM for POS',
          description:
            'CRM web application that centralizes POS technical support tickets and service cases, transforming prior spreadsheet tracking into a structured, automated, and traceable workflow.',
          highlights: [
            'Digitized and automated POS technical support ticket tracking.',
            'Soft-gray visual theme designed for reduced eye strain during long shifts.',
            'Structured case logging and per-terminal service history.',
          ],
        },
      ],
    },
    stack: {
      eyebrow: '03 / TECHNICAL STACK',
      title: 'Tools & engineering skills',
      subtitle:
        'A multidisciplinary toolkit uniting modern software engineering, data systems, and hands-on hardware expertise.',
      groups: [
        {
          category: 'Frontend & Web Engineering',
          icon: 'Code',
          items: ['Next.js', 'React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
        },
        {
          category: 'Backend, Data & AI',
          icon: 'Server',
          items: ['PostgreSQL', 'Supabase', 'Neon DB', 'SQL', 'OpenAI API', 'Data Analysis'],
        },
        {
          category: 'Electronics & Hardware',
          icon: 'Cpu',
          items: [
            'PCB & Electronic Board Repair',
            'Point-of-Sale (POS) Systems',
            'Hardware Diagnostics',
            'Industrial Electrical Technology',
          ],
        },
        {
          category: 'Workflow & Languages',
          icon: 'Wrench',
          items: [
            'Git & GitHub',
            'Vercel',
            'Technical Documentation',
            'Problem Solving',
            'English (C1 Advanced)',
          ],
        },
      ],
    },
    trajectory: {
      eyebrow: '04 / EDUCATION & EXPERIENCE',
      title: 'Academic & professional background',
      subtitle:
        'Ongoing Computer Engineering studies backed by years of operational experience in demanding technical environments.',
      educationLabel: 'Education',
      experienceLabel: 'Work Experience',
      education: [
        {
          title: 'Computer Engineering (Ingeniería Informática)',
          institution: 'University Degree',
          period: 'In Progress',
          status: 'Current',
          description:
            'Focused on computer science fundamentals, data structures, algorithms, software engineering, databases, and systems architecture.',
        },
        {
          title: 'Maintenance Electrician Certification',
          institution: 'National Institute of Socialist Training and Education (INCES)',
          period: '2015 — 2016',
          description:
            'Technical certification in industrial electrical systems, fault diagnostics, and preventive maintenance.',
        },
        {
          title: 'High School Diploma',
          institution: 'U.E. Colegio Jardín Franciscano',
          period: '2010 — 2015',
          description: 'Secondary education with a focus on sciences and mathematics.',
        },
      ],
      experience: [
        {
          role: 'Technical Service Analyst',
          company: 'VA & Technology',
          period: 'Dec 2023 — Present',
          logo: '/vatech_logo.png',
          description:
            'Specialized in diagnosing, repairing, and performing preventive maintenance on point-of-sale (POS) systems and electronic hardware.',
          highlights: [
            'Advanced hardware and firmware troubleshooting across diverse POS models.',
            'Preventive and corrective maintenance ensuring high merchant uptime.',
          ],
        },
        {
          role: 'Mining Equipment Repair Technician',
          company: 'Cryptonica',
          period: 'Apr 2021 — May 2022',
          logo: '/cryptonica_logo.png',
          description:
            'Component-level repair, installation, and technical maintenance of digital mining hardware and power supply systems.',
          highlights: [
            'Board-level diagnostics and repair on high-load hardware and power units.',
            'Deployment and thermal/electrical stability verification.',
          ],
        },
        {
          role: 'Operations Analyst',
          company: 'Ubiipagos',
          period: 'Jul 2019 — Apr 2021',
          logo: '/ubii_logo.png',
          description:
            'Diagnosis, configuration, and operational optimization of electronic payment terminals to ensure uninterrupted service.',
          highlights: [
            'Logical configuration and technical QA for commercial POS fleets.',
            'Operational support focused on minimizing terminal downtime.',
          ],
        },
        {
          role: 'Point of Sale (POS) Technician',
          company: 'RPG Soluciones',
          period: 'Feb 2019 — Jun 2019',
          logo: '/rpg_logo.png',
          description:
            'Specialized technical service in physical repair and configuration of commercial POS terminals.',
          highlights: [
            'Lab and field repair of commercial payment hardware.',
          ],
        },
        {
          role: 'Maintenance Electrician',
          company: 'Escuela Campo Alegre',
          period: 'Sep 2016 — Dec 2018',
          description:
            'Technical support in electrical systems, refrigeration, and air conditioning maintenance.',
          highlights: [
            'Preventive maintenance of institutional electrical infrastructure.',
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05 / CONTACT',
      title: "Let's build something together",
      subtitle:
        'Open to Full-Stack / Junior Software Engineer roles, Computer Engineering internships, freelance projects, and technical collaborations.',
      cardTitle: 'Direct Contact',
      emailLabel: 'Email Address',
      copyLabel: 'Copy email',
      copiedLabel: 'Copied!',
      sendLabel: 'Send email',
      availabilityTitle: 'Availability',
      availabilityText: 'Remote or hybrid from Caracas, Venezuela. Typical response within 24 hours.',
      locationLabel: 'Location',
      cvLabel: 'Resume (PDF)',
    },
    footer: {
      tagline: 'Computer Engineering · Full-Stack Development · Electronics',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },
}
