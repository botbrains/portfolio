import type {
  ExperienceSeed,
  ExperimentSeed,
  HeroSeed,
  ProfileSeed,
  SkillSeed,
} from "./types";

export const profile: ProfileSeed = {
  name: "Donovan Roberts",
  email: "donovan.roberts27@icloud.com",
  phone: "(606) 275-1569",
  location: "Louisville, KY",
  github: "https://github.com/botbrains",
  website: "https://one4.dev",
  translations: {
    en: {
      headline:
        "Technical support specialist, field service technician, software developer, and AI-training contributor.",
      summary:
        "Technology professional with 3+ years of enterprise technical support experience at Cengage Group, on-site field service and break/fix experience since 2024, and a B.S. in Computer Information Technology. Top-rated Quality Assurance performer skilled in troubleshooting hardware, Windows and Linux systems, networking, and web applications to root cause; documenting resolutions in JIRA; and escalating defects with clear reproduction steps. Builds and deploys full-stack web applications with Python, TypeScript, React, and Next.js. Recognized for clear client communication, thorough documentation, and calm problem-solving in regulated, mission-critical environments.",
      availability:
        "Open to technical support, field service, quality assurance, AI training, and software development roles where support experience and development depth meet.",
      aiSummary:
        "Independent Contractor with Mercor, training specialized computer-use agents on real, specialized actions for Project Odin in an expert domain area.",
      published: true,
    },
    es: {
      headline:
        "Especialista en soporte técnico, técnico de servicio de campo, desarrollador de software y colaborador en entrenamiento de IA.",
      summary:
        "Profesional de tecnología con más de 3 años de experiencia en soporte técnico empresarial en Cengage Group, experiencia en servicio de campo y reparación en sitio desde 2024 y una licenciatura en Tecnología de la Información Computacional. Desempeño destacado en control de calidad, con habilidad para diagnosticar hardware, sistemas Windows y Linux, redes y aplicaciones web hasta la causa raíz; documentar soluciones en JIRA y escalar defectos con pasos claros de reproducción. Construye y despliega aplicaciones web full-stack con Python, TypeScript, React y Next.js. Reconocido por una comunicación clara con el cliente, documentación rigurosa y resolución serena de problemas en entornos regulados y de misión crítica.",
      availability:
        "Abierto a roles de soporte técnico, servicio de campo, control de calidad, entrenamiento de IA y desarrollo de software donde se combinen la experiencia de soporte y la profundidad de desarrollo.",
      aiSummary:
        "Contratista independiente con Mercor, entrenando agentes especializados de uso de computadora en acciones reales y especializadas para Project Odin en un área de dominio experta.",
      published: true,
    },
  },
};

export const experiences: ExperienceSeed[] = [
  {
    key: "one4",
    company: "one4.dev",
    location: "Louisville, KY (Remote)",
    startDate: "2026",
    endDate: null,
    current: true,
    sortOrder: 1,
    published: true,
    translations: {
      en: {
        role: "Owner/Operator and Developer",
        summary:
          "Operate one4.dev, a developer platform featuring a regular expressions cheat sheet, live interactive playground, and developer guide.",
        highlights: [
          "Build and maintain the production application with Next.js, React, TypeScript, Prisma, and a Neon serverless database; deploy through Vercel.",
          "Ship changes through GitHub branches and pull requests with type checking and automated tests.",
          "Maintain authentication, tutorial content, and payment webhook signature verification.",
        ],
      },
      es: {
        role: "Propietario, operador y desarrollador",
        summary:
          "Opero one4.dev, una plataforma para desarrolladores con hoja de referencia de expresiones regulares, playground interactivo en vivo y guía de desarrollo.",
        highlights: [
          "Construyo y mantengo la aplicación de producción con Next.js, React, TypeScript, Prisma y una base de datos serverless Neon; despliego mediante Vercel.",
          "Publico cambios a través de ramas y pull requests en GitHub con comprobación de tipos y pruebas automatizadas.",
          "Mantengo la autenticación, el contenido de tutoriales y la verificación de firmas de webhooks de pago.",
        ],
      },
    },
  },
  {
    key: "field-nation",
    company: "Field Nation",
    location: "Various on-site locations",
    startDate: "2024",
    endDate: null,
    current: true,
    sortOrder: 2,
    published: true,
    translations: {
      en: {
        role: "Field Service Technician (Independent Contractor)",
        summary:
          "Complete on-site field service work orders for deployed kiosk systems, diagnosing hardware faults and restoring units to full working order.",
        highlights: [
          "Perform technical field repairs, kiosk maintenance and management, and break/fix tasks for KeyMe kiosks.",
          "Execute hardware upgrades for ARC Technologies kiosks following defined procedures and verify functionality after installation.",
          "Prioritize multiple work orders against client deadlines while communicating status clearly to stakeholders.",
        ],
      },
      es: {
        role: "Técnico de servicio de campo (contratista independiente)",
        summary:
          "Completo órdenes de servicio en sitio para sistemas de kioscos desplegados, diagnosticando fallas de hardware y restaurando las unidades a su funcionamiento completo.",
        highlights: [
          "Realizo reparaciones técnicas de campo, mantenimiento y gestión de kioscos, y tareas de reparación para kioscos KeyMe.",
          "Ejecuto actualizaciones de hardware para kioscos ARC Technologies siguiendo procedimientos definidos y verifico su funcionamiento después de la instalación.",
          "Priorizo múltiples órdenes de trabajo frente a los plazos del cliente y comunico el estado con claridad a las partes interesadas.",
        ],
      },
    },
  },
  {
    key: "mercor",
    company: "Mercor",
    location: "Remote",
    startDate: "",
    endDate: null,
    current: false,
    sortOrder: 3,
    published: true,
    translations: {
      en: {
        role: "Independent Contractor — AI Training (Project Odin)",
        summary:
          "Train specialized computer-use agents on real, specialized actions in an expert domain area.",
        highlights: [
          "Work as an independent contractor on Project Odin, training AI agents for specialized computer-use workflows.",
          "Bring domain expertise to real tasks rather than synthetic examples.",
        ],
      },
      es: {
        role: "Contratista independiente — entrenamiento de IA (Project Odin)",
        summary:
          "Entreno agentes especializados de uso de computadora en acciones reales y especializadas dentro de un área de dominio experta.",
        highlights: [
          "Trabajo como contratista independiente en Project Odin, entrenando agentes de IA para flujos especializados de uso de computadora.",
          "Aporto experiencia de dominio a tareas reales en lugar de ejemplos sintéticos.",
        ],
      },
    },
  },
  {
    key: "cengage",
    company: "Cengage Group",
    location: "Independence, KY",
    startDate: "Aug 2020",
    endDate: "Mar 2023",
    current: false,
    sortOrder: 4,
    published: true,
    translations: {
      en: {
        role: "Certified Technical Support Representative",
        summary:
          "Resolved customer support tickets spanning hardware, operating systems, and internally developed and third-party applications, driving each issue to resolution or escalation.",
        highlights: [
          "Troubleshot desktops, laptops, printers, drivers, monitors, Windows, Microsoft productivity tools, and web-based applications across multiple system layers.",
          "Analyzed system configurations and application behavior to identify root causes; reproduced issues and documented steps for efficient resolution.",
          "Served as liaison between clients and internal engineering teams, escalating complex defects with documented reproduction steps and supporting diagnostics.",
          "Documented root causes, troubleshooting steps, and resolutions in JIRA and contributed to team knowledge base resources.",
          "Supported customers by chat, phone, and ticketing system, translating technical findings into clear, actionable guidance while meeting response-time targets.",
          "Award: Top Metrics Award for Quality Assurance — highest-rated agent for QA points.",
        ],
      },
      es: {
        role: "Representante certificado de soporte técnico",
        summary:
          "Resolví tickets de soporte de clientes que abarcaban hardware, sistemas operativos y aplicaciones internas y de terceros, llevando cada caso a resolución o escalamiento.",
        highlights: [
          "Diagnostiqué escritorios, portátiles, impresoras, controladores, monitores, Windows, herramientas de productividad de Microsoft y aplicaciones web en varias capas del sistema.",
          "Analicé configuraciones de sistemas y comportamiento de aplicaciones para identificar causas raíz; reproduje problemas y documenté pasos para una resolución eficiente.",
          "Serví como enlace entre clientes y equipos internos de ingeniería, escalando defectos complejos con pasos de reproducción documentados y diagnósticos de apoyo.",
          "Documenté causas raíz, pasos de diagnóstico y soluciones en JIRA y contribuí a los recursos de la base de conocimiento del equipo.",
          "Atendí clientes por chat, teléfono y sistema de tickets, traduciendo hallazgos técnicos en orientación clara y accionable mientras cumplía los objetivos de tiempo de respuesta.",
          "Premio: Top Metrics Award de Control de Calidad, como agente mejor valorado en puntos de QA.",
        ],
      },
    },
  },
  {
    key: "fresenius",
    company: "Fresenius Medical Care",
    location: "Somerset, KY",
    startDate: "Mar 2019",
    endDate: "Aug 2019",
    current: false,
    sortOrder: 5,
    published: true,
    translations: {
      en: {
        role: "Dialysis Technician",
        summary:
          "Monitored patients and complex medical equipment in a regulated, mission-critical environment.",
        highlights: [
          "Responded to alarms and anomalies under pressure with strict attention to safety.",
        ],
      },
      es: {
        role: "Técnico de diálisis",
        summary:
          "Monitoreé pacientes y equipos médicos complejos en un entorno regulado y de misión crítica.",
        highlights: [
          "Respondí a alarmas y anomalías bajo presión con estricta atención a la seguridad.",
        ],
      },
    },
  },
  {
    key: "walgreens",
    company: "Walgreens Pharmacy",
    location: "Lexington, KY",
    startDate: "Mar 2016",
    endDate: "Aug 2016",
    current: false,
    sortOrder: 6,
    published: true,
    translations: {
      en: {
        role: "Pharmacy Technician",
        summary:
          "Processed prescriptions and insurance claims with strict attention to accuracy in a compliance-driven setting.",
        highlights: [
          "Worked accurately with prescriptions and insurance claims in a compliance-driven environment.",
        ],
      },
      es: {
        role: "Técnico de farmacia",
        summary:
          "Procesé recetas y reclamos de seguros con estricta atención a la precisión en un entorno orientado al cumplimiento.",
        highlights: [
          "Trabajé con precisión en recetas y reclamos de seguros en un entorno orientado al cumplimiento.",
        ],
      },
    },
  },
];

export const skills: SkillSeed[] = [
  {
    key: "helpdesk",
    category: "support",
    sortOrder: 1,
    translations: {
      en: {
        name: "Help desk & desktop support",
        description:
          "Troubleshooting desktops, laptops, printers, drivers, monitors, Windows, and Microsoft productivity tools for end users.",
      },
      es: {
        name: "Mesa de ayuda y soporte de escritorio",
        description:
          "Diagnóstico de escritorios, portátiles, impresoras, controladores, monitores, Windows y herramientas de productividad de Microsoft para usuarios finales.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Resolved multi-layer hardware, OS, and application tickets.",
        noteEs: "Resolví tickets de hardware, sistema operativo y aplicaciones en varias capas.",
      },
    ],
  },
  {
    key: "triage",
    category: "support",
    sortOrder: 2,
    translations: {
      en: {
        name: "Ticket triage & prioritization",
        description: "Sorting issues by impact, urgency, and ownership while keeping response targets visible.",
      },
      es: {
        name: "Triaje y priorización de tickets",
        description: "Clasificación de casos por impacto, urgencia y responsabilidad, manteniendo visibles los objetivos de respuesta.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Handled a ticket queue across chat, phone, and ticketing channels.",
        noteEs: "Gestioné una cola de tickets por chat, teléfono y sistema de tickets.",
      },
      {
        experienceKey: "field-nation",
        noteEn: "Prioritized multiple work orders against client deadlines.",
        noteEs: "Priorizo varias órdenes de trabajo según los plazos del cliente.",
      },
    ],
  },
  {
    key: "root-cause",
    category: "support",
    sortOrder: 3,
    translations: {
      en: {
        name: "Root-cause analysis",
        description: "Tracing symptoms through system layers to the condition that actually caused the failure.",
      },
      es: {
        name: "Análisis de causa raíz",
        description: "Seguimiento de síntomas a través de capas del sistema hasta la condición que realmente causó el fallo.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Analyzed configurations and application behavior to identify root causes.",
        noteEs: "Analicé configuraciones y comportamiento de aplicaciones para identificar causas raíz.",
      },
      {
        projectSlug: "one4-dev",
        noteEn: "Applied the same reproduce-first habit to production changes.",
        noteEs: "Apliqué el mismo hábito de reproducir primero a cambios de producción.",
      },
    ],
  },
  {
    key: "escalation",
    category: "support",
    sortOrder: 4,
    translations: {
      en: {
        name: "Issue reproduction & escalation",
        description: "Turning a customer report into a reproducible defect record that engineering can act on.",
      },
      es: {
        name: "Reproducción de problemas y escalamiento",
        description: "Convertir un reporte de cliente en un defecto reproducible sobre el que ingeniería pueda actuar.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Escalated complex defects with reproduction steps and supporting diagnostics.",
        noteEs: "Escalé defectos complejos con pasos de reproducción y diagnósticos de apoyo.",
      },
    ],
  },
  {
    key: "onsite",
    category: "support",
    sortOrder: 5,
    translations: {
      en: {
        name: "Remote & on-site support",
        description: "Supporting users and deployed equipment across remote and physical environments.",
      },
      es: {
        name: "Soporte remoto y en sitio",
        description: "Atención a usuarios y equipos desplegados en entornos remotos y físicos.",
      },
    },
    evidence: [
      {
        experienceKey: "field-nation",
        noteEn: "Completed on-site kiosk repair and upgrade work orders.",
        noteEs: "Completé órdenes de reparación y actualización de kioscos en sitio.",
      },
      {
        experienceKey: "cengage",
        noteEn: "Supported customers remotely by chat, phone, and ticket.",
        noteEs: "Atendí clientes de forma remota por chat, teléfono y ticket.",
      },
    ],
  },
  {
    key: "slas",
    category: "support",
    sortOrder: 6,
    translations: {
      en: {
        name: "SLA & response-time targets",
        description: "Working within measured response commitments without dropping communication.",
      },
      es: {
        name: "SLA y objetivos de tiempo de respuesta",
        description: "Trabajar dentro de compromisos medidos de respuesta sin perder la comunicación.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Met response-time targets while supporting three contact channels.",
        noteEs: "Cumplí objetivos de tiempo de respuesta atendiendo tres canales de contacto.",
      },
    ],
  },
  {
    key: "windows",
    category: "systems",
    sortOrder: 7,
    translations: {
      en: {
        name: "Windows",
        description: "Troubleshooting and supporting Windows desktops, laptops, and productivity software.",
      },
      es: {
        name: "Windows",
        description: "Diagnóstico y soporte de escritorios, portátiles y software de productividad en Windows.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Supported Windows desktops, laptops, and Microsoft productivity tools.",
        noteEs: "Di soporte a escritorios y portátiles Windows y a herramientas de productividad de Microsoft.",
      },
    ],
  },
  {
    key: "linux",
    category: "systems",
    sortOrder: 8,
    translations: {
      en: {
        name: "Linux administration",
        description: "Operating and troubleshooting Linux services, containers, and home-lab infrastructure.",
      },
      es: {
        name: "Administración de Linux",
        description: "Operación y diagnóstico de servicios Linux, contenedores e infraestructura de laboratorio doméstico.",
      },
    },
    evidence: [
      {
        projectSlug: "cat-rave-radio",
        noteEn: "Deployed and operated a Dockerized media service on a home NAS.",
        noteEs: "Desplegué y operé un servicio multimedia en Docker en un NAS doméstico.",
      },
    ],
  },
  {
    key: "networking",
    category: "systems",
    sortOrder: 9,
    translations: {
      en: {
        name: "Networking",
        description: "Connecting devices and services safely across local and remote networks.",
      },
      es: {
        name: "Redes",
        description: "Conectar dispositivos y servicios de forma segura en redes locales y remotas.",
      },
    },
    evidence: [
      {
        projectSlug: "cat-rave-radio",
        noteEn: "Exposed an HTTPS endpoint through Tailscale Funnel and verified LAN streaming.",
        noteEs: "Expuse un endpoint HTTPS mediante Tailscale Funnel y verifiqué la reproducción en la red local.",
      },
    ],
  },
  {
    key: "hardware",
    category: "systems",
    sortOrder: 10,
    translations: {
      en: {
        name: "Hardware diagnostics & break/fix",
        description: "Diagnosing physical faults and restoring equipment to working order.",
      },
      es: {
        name: "Diagnóstico de hardware y reparación",
        description: "Diagnóstico de fallas físicas y restauración del equipo a su funcionamiento.",
      },
    },
    evidence: [
      {
        experienceKey: "field-nation",
        noteEn: "Diagnosed hardware faults and completed break/fix repairs on kiosks.",
        noteEs: "Diagnostiqué fallas de hardware y completé reparaciones en kioscos.",
      },
    ],
  },
  {
    key: "kiosk",
    category: "systems",
    sortOrder: 11,
    translations: {
      en: {
        name: "Kiosk maintenance & upgrades",
        description: "Maintaining deployed kiosks and executing documented hardware upgrades.",
      },
      es: {
        name: "Mantenimiento y actualización de kioscos",
        description: "Mantenimiento de kioscos desplegados y ejecución de actualizaciones de hardware documentadas.",
      },
    },
    evidence: [
      {
        experienceKey: "field-nation",
        noteEn: "Maintained KeyMe kiosks and upgraded ARC Technologies units.",
        noteEs: "Mantuve kioscos KeyMe y actualicé unidades ARC Technologies.",
      },
    ],
  },
  {
    key: "docker",
    category: "systems",
    sortOrder: 12,
    translations: {
      en: {
        name: "Docker",
        description: "Packaging and running services in containers with repeatable deployment.",
      },
      es: {
        name: "Docker",
        description: "Empaquetar y ejecutar servicios en contenedores con despliegues repetibles.",
      },
    },
    evidence: [
      {
        projectSlug: "cat-rave-radio",
        noteEn: "Built and deployed a containerized Python media service.",
        noteEs: "Construí y desplegué un servicio multimedia en Python con contenedores.",
      },
    ],
  },
  {
    key: "jira",
    category: "tools",
    sortOrder: 13,
    translations: {
      en: {
        name: "JIRA",
        description: "Recording root causes, troubleshooting steps, and resolutions in a shared issue system.",
      },
      es: {
        name: "JIRA",
        description: "Registrar causas raíz, pasos de diagnóstico y soluciones en un sistema compartido de incidencias.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Documented root causes and resolutions in JIRA.",
        noteEs: "Documenté causas raíz y soluciones en JIRA.",
      },
    ],
  },
  {
    key: "azure-devops",
    category: "tools",
    sortOrder: 14,
    translations: {
      en: {
        name: "Azure DevOps",
        description: "Enterprise planning and delivery tooling listed in the resume skill inventory.",
      },
      es: {
        name: "Azure DevOps",
        description: "Herramientas empresariales de planificación y entrega incluidas en el inventario de habilidades del currículum.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Enterprise support and defect-tracking tooling context.",
        noteEs: "Contexto de soporte empresarial y seguimiento de defectos.",
      },
    ],
  },
  {
    key: "git-github",
    category: "tools",
    sortOrder: 15,
    translations: {
      en: {
        name: "Git & GitHub",
        description: "Branch-based development, pull requests, and reviewable changes.",
      },
      es: {
        name: "Git y GitHub",
        description: "Desarrollo basado en ramas, pull requests y cambios revisables.",
      },
    },
    evidence: [
      {
        projectSlug: "one4-dev",
        noteEn: "Shipped production changes through branches and pull requests.",
        noteEs: "Publiqué cambios de producción mediante ramas y pull requests.",
      },
      {
        projectSlug: "portfolio-platform",
        noteEn: "Versioned this portfolio and its CMS-driven content model.",
        noteEs: "Versioné este portafolio y su modelo de contenido gestionado por CMS.",
      },
    ],
  },
  {
    key: "vercel",
    category: "tools",
    sortOrder: 16,
    translations: {
      en: {
        name: "Vercel",
        description: "Deploying and operating Next.js applications in production.",
      },
      es: {
        name: "Vercel",
        description: "Despliegue y operación de aplicaciones Next.js en producción.",
      },
    },
    evidence: [
      {
        projectSlug: "one4-dev",
        noteEn: "Deploys the production platform through Vercel.",
        noteEs: "Despliega la plataforma de producción mediante Vercel.",
      },
      {
        projectSlug: "portfolio-platform",
        noteEn: "Targets Vercel for this bilingual portfolio.",
        noteEs: "Destino de despliegue para este portafolio bilingüe.",
      },
    ],
  },
  {
    key: "tailscale",
    category: "tools",
    sortOrder: 17,
    translations: {
      en: {
        name: "Tailscale",
        description: "Reaching home-lab services remotely without opening inbound ports.",
      },
      es: {
        name: "Tailscale",
        description: "Acceso remoto a servicios del laboratorio doméstico sin abrir puertos entrantes.",
      },
    },
    evidence: [
      {
        projectSlug: "cat-rave-radio",
        noteEn: "Used Tailscale Funnel for a token-guarded HTTPS endpoint.",
        noteEs: "Usé Tailscale Funnel para un endpoint HTTPS protegido por token.",
      },
    ],
  },
  {
    key: "python",
    category: "development",
    sortOrder: 18,
    translations: {
      en: {
        name: "Python",
        description: "Building services and data analysis workflows in Python.",
      },
      es: {
        name: "Python",
        description: "Construcción de servicios y flujos de análisis de datos en Python.",
      },
    },
    evidence: [
      {
        projectSlug: "cat-rave-radio",
        noteEn: "Built the containerized media service in Python.",
        noteEs: "Construí el servicio multimedia en contenedores con Python.",
      },
      {
        projectSlug: "bitcoin-data-analysis",
        noteEn: "Analyzed Bitcoin network signals in Python and Jupyter.",
        noteEs: "Analicé señales de la red Bitcoin en Python y Jupyter.",
      },
    ],
  },
  {
    key: "typescript",
    category: "development",
    sortOrder: 19,
    translations: {
      en: {
        name: "TypeScript",
        description: "Writing typed application code across full-stack Next.js projects.",
      },
      es: {
        name: "TypeScript",
        description: "Escritura de código tipado en proyectos full-stack con Next.js.",
      },
    },
    evidence: [
      {
        projectSlug: "one4-dev",
        noteEn: "Production application code in TypeScript.",
        noteEs: "Código de aplicación de producción en TypeScript.",
      },
      {
        projectSlug: "miner4",
        noteEn: "Marketplace, pricing, and admin dashboard built with TypeScript.",
        noteEs: "Mercado, precios y panel de administración construidos con TypeScript.",
      },
    ],
  },
  {
    key: "react-nextjs",
    category: "development",
    sortOrder: 20,
    translations: {
      en: {
        name: "React & Next.js",
        description: "Building and deploying interactive production interfaces with Next.js App Router.",
      },
      es: {
        name: "React y Next.js",
        description: "Construcción y despliegue de interfaces interactivas de producción con Next.js App Router.",
      },
    },
    evidence: [
      {
        projectSlug: "one4-dev",
        noteEn: "Production platform and live regex playground.",
        noteEs: "Plataforma de producción y playground de regex en vivo.",
      },
      {
        projectSlug: "portfolio-platform",
        noteEn: "Server-rendered, localized portfolio with MDX and admin tools.",
        noteEs: "Portafolio localizado renderizado en servidor con MDX y herramientas de administración.",
      },
    ],
  },
  {
    key: "rest-apis",
    category: "development",
    sortOrder: 21,
    translations: {
      en: {
        name: "REST APIs",
        description: "Integrating third-party services with attention to server-side validation and webhooks.",
      },
      es: {
        name: "API REST",
        description: "Integración de servicios de terceros con validación del lado del servidor y webhooks.",
      },
    },
    evidence: [
      {
        projectSlug: "miner4",
        noteEn: "Integrated payment and provisioning APIs with verified webhooks.",
        noteEs: "Integré API de pago y aprovisionamiento con webhooks verificados.",
      },
    ],
  },
  {
    key: "sql-prisma",
    category: "development",
    sortOrder: 22,
    translations: {
      en: {
        name: "SQL & Prisma",
        description: "Designing relational content and application data models with Prisma and SQL.",
      },
      es: {
        name: "SQL y Prisma",
        description: "Diseño de modelos relacionales de contenido y aplicación con Prisma y SQL.",
      },
    },
    evidence: [
      {
        projectSlug: "one4-dev",
        noteEn: "Production data model with Prisma and Neon.",
        noteEs: "Modelo de datos de producción con Prisma y Neon.",
      },
      {
        projectSlug: "portfolio-platform",
        noteEn: "Localized content, analytics, and experiment schema.",
        noteEs: "Esquema de contenido localizado, analítica y experimentos.",
      },
    ],
  },
  {
    key: "testing-qa",
    category: "development",
    sortOrder: 23,
    translations: {
      en: {
        name: "Testing & quality assurance",
        description: "Building confidence through automated tests, manual verification, and disciplined QA.",
      },
      es: {
        name: "Pruebas y control de calidad",
        description: "Generar confianza mediante pruebas automatizadas, verificación manual y una disciplina de QA.",
      },
    },
    evidence: [
      {
        experienceKey: "cengage",
        noteEn: "Top Metrics Award for Quality Assurance — highest-rated agent for QA points.",
        noteEs: "Top Metrics Award de Control de Calidad — agente mejor valorado en puntos de QA.",
      },
      {
        projectSlug: "miner4",
        noteEn: "Tested marketplace behavior with Vitest.",
        noteEs: "Probé el comportamiento del mercado con Vitest.",
      },
    ],
  },
  {
    key: "data-analysis",
    category: "development",
    sortOrder: 24,
    translations: {
      en: {
        name: "Data analysis",
        description: "Exploring public data with Python, summary statistics, and time-series visualizations.",
      },
      es: {
        name: "Análisis de datos",
        description: "Exploración de datos públicos con Python, estadísticas resumidas y visualizaciones de series temporales.",
      },
    },
    evidence: [
      {
        projectSlug: "bitcoin-data-analysis",
        noteEn: "Produced Bitcoin price and network-activity trend charts.",
        noteEs: "Produje gráficos de tendencias del precio de Bitcoin y la actividad de red.",
      },
    ],
  },
  {
    key: "ai-training",
    category: "development",
    sortOrder: 25,
    translations: {
      en: {
        name: "AI agent training & evaluation",
        description: "Training specialized computer-use agents on real, specialized actions with expert domain judgment.",
      },
      es: {
        name: "Entrenamiento y evaluación de agentes de IA",
        description: "Entrenamiento de agentes especializados de uso de computadora en acciones reales y especializadas con criterio experto de dominio.",
      },
    },
    evidence: [
      {
        experienceKey: "mercor",
        noteEn: "Project Odin: trains computer-use agents on real specialized workflows.",
        noteEs: "Project Odin: entrena agentes de uso de computadora en flujos reales especializados.",
      },
    ],
  },
];

export const heroDefaults: Record<"en" | "es", HeroSeed> = {
  en: {
    headline: "I fix complex technology. Then I build the better version.",
    subheadline:
      "Technical support specialist, field service technician, and full-stack developer. I find the root cause, document the fix, and ship software that holds up.",
    ctaLabel: "See the proof",
    ctaHref: "/projects",
  },
  es: {
    headline: "Diagnostico tecnología compleja. Después construyo una mejor versión.",
    subheadline:
      "Especialista en soporte técnico, técnico de servicio de campo y desarrollador full-stack. Encuentro la causa raíz, documento la solución y construyo software que resiste.",
    ctaLabel: "Ver la evidencia",
    ctaHref: "/es/proyectos",
  },
};

export const experiments: ExperimentSeed[] = [
  {
    key: "hero-2026-en",
    locale: "en",
    status: "active",
    metric: "hero_cta_click",
    startedAt: "2026-01-15T00:00:00.000Z",
    minVisitors: 200,
    minDays: 14,
    variants: [
      {
        key: "control",
        name: "Outcome first",
        headline: heroDefaults.en.headline,
        subheadline: heroDefaults.en.subheadline,
        ctaLabel: heroDefaults.en.ctaLabel,
        weight: 50,
        isControl: true,
      },
      {
        key: "challenger",
        name: "Support instincts, developer delivery",
        headline: "Support instincts. Developer delivery.",
        subheadline:
          "Three years of enterprise technical support, field service break/fix, and production full-stack work — plus AI training for computer-use agents.",
        ctaLabel: "View case studies",
        weight: 50,
        isControl: false,
      },
    ],
  },
  {
    key: "hero-2026-es",
    locale: "es",
    status: "active",
    metric: "hero_cta_click",
    startedAt: "2026-01-15T00:00:00.000Z",
    minVisitors: 200,
    minDays: 14,
    variants: [
      {
        key: "control",
        name: "Resultado primero",
        headline: heroDefaults.es.headline,
        subheadline: heroDefaults.es.subheadline,
        ctaLabel: heroDefaults.es.ctaLabel,
        weight: 50,
        isControl: true,
      },
      {
        key: "challenger",
        name: "Instinto de soporte, entrega de desarrollo",
        headline: "Instinto de soporte. Entrega de desarrollo.",
        subheadline:
          "Tres años de soporte técnico empresarial, reparación en servicio de campo y desarrollo full-stack en producción, además de entrenamiento de IA para agentes de uso de computadora.",
        ctaLabel: "Ver casos de estudio",
        weight: 50,
        isControl: false,
      },
    ],
  },
];

export const education = {
  en: [
    {
      credential: "B.S., Computer Information Technology",
      school: "Western Kentucky University",
      location: "Bowling Green, KY",
      year: "2023",
    },
    {
      credential: "Programming and Data Analysis coursework",
      school: "Code:Louisville",
      location: "Louisville, KY",
      year: "2024–Present",
    },
    {
      credential: "B.S., Health, Society and Populations",
      school: "University of Kentucky",
      location: "Lexington, KY",
      year: "2018",
    },
  ],
  es: [
    {
      credential: "Licenciatura en Tecnología de la Información Computacional",
      school: "Western Kentucky University",
      location: "Bowling Green, KY",
      year: "2023",
    },
    {
      credential: "Cursos de programación y análisis de datos",
      school: "Code:Louisville",
      location: "Louisville, KY",
      year: "2024–Presente",
    },
    {
      credential: "Licenciatura en Salud, Sociedad y Poblaciones",
      school: "University of Kentucky",
      location: "Lexington, KY",
      year: "2018",
    },
  ],
};

export const awards = {
  en: [
    "Top Metrics Award for Quality Assurance, Cengage Group — highest-rated agent for QA points.",
    "Valid passport; available for required travel.",
    "English (native). Strengths include attention to detail, working effectively under pressure, and efficient time management.",
  ],
  es: [
    "Top Metrics Award de Control de Calidad, Cengage Group — agente mejor valorado en puntos de QA.",
    "Pasaporte vigente; disponibilidad para viajar cuando sea necesario.",
    "Inglés (nativo). Fortalezas: atención al detalle, eficacia bajo presión y gestión eficiente del tiempo.",
  ],
};
