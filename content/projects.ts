import type { ProjectSeed } from "./types";

export const projects: ProjectSeed[] = [
  {
    slug: "one4-dev",
    status: "published",
    featured: true,
    sortOrder: 1,
    demoType: "iframe",
    demoUrl: "https://one4.dev/#playground",
    demoPosterUrl: null,
    demoOrigin: "https://one4.dev",
    repoUrl: null,
    liveUrl: "https://one4.dev",
    liveUrlStatus: "ok",
    githubRepoFullName: null,
    translations: {
      en: {
        title: "one4.dev — regex playground and developer platform",
        tagline:
          "A production developer platform with a regex cheat sheet, live interactive playground, guides, accounts, and paid AI features.",
        problem:
          "Developers need to test and understand regular expressions quickly, without installing a desktop tool or bouncing between scattered references and half-working examples.",
        constraints:
          "Solo-owned production product. It needed real authentication and payment flows, fast mobile pages, and one maintainable Next.js codebase for both content and interactive tools.",
        role:
          "Owner, operator, and developer. I built and maintain the application end to end and ship changes through reviewed branches and pull requests.",
        actions:
          "Built the regex cheat sheet, live interactive playground, and developer guides with Next.js, React, TypeScript, Prisma, and a Neon serverless database. Added authentication, tutorial content, and payment webhook signature verification. Shipped changes through GitHub branches and pull requests with type checking and automated tests, and deployed through Vercel.",
        outcome:
          "A live production developer platform with a working playground and gated Pro features. The playground is embedded on this page as a click-to-load demo rather than a heavy third-party widget.",
        stack: ["Next.js", "React", "TypeScript", "Prisma", "Neon", "Vercel"],
        seoTitle: "one4.dev case study — regex playground and developer platform",
        seoDescription:
          "How Donovan Roberts built and operates one4.dev, a production Next.js developer platform with a live regex playground, Prisma and Neon, authentication, and verified payment webhooks.",
        published: true,
      },
      es: {
        title: "one4.dev — playground de regex y plataforma para desarrolladores",
        tagline:
          "Una plataforma de producción con hoja de referencia de regex, playground interactivo en vivo, guías, cuentas y funciones Pro con IA.",
        problem:
          "Los desarrolladores necesitan probar y entender expresiones regulares con rapidez, sin instalar una aplicación de escritorio ni saltar entre referencias dispersas y ejemplos que apenas funcionan.",
        constraints:
          "Producto de producción mantenido por una sola persona. Necesitaba autenticación y pagos reales, páginas rápidas en móvil y una base de código Next.js mantenible para contenido y herramientas interactivas.",
        role:
          "Propietario, operador y desarrollador. Construí y mantengo la aplicación de principio a fin y publico cambios mediante ramas y pull requests revisados.",
        actions:
          "Construí la hoja de referencia de regex, el playground interactivo en vivo y las guías para desarrolladores con Next.js, React, TypeScript, Prisma y una base de datos serverless Neon. Añadí autenticación, contenido de tutoriales y verificación de firmas de webhooks de pago. Publiqué cambios mediante ramas y pull requests en GitHub con comprobación de tipos y pruebas automatizadas, y desplegué en Vercel.",
        outcome:
          "Una plataforma de producción en vivo con un playground funcional y funciones Pro restringidas. El playground está incrustado en esta página como una demostración que se carga al hacer clic, no como un widget pesado de terceros.",
        stack: ["Next.js", "React", "TypeScript", "Prisma", "Neon", "Vercel"],
        seoTitle: "Caso de estudio de one4.dev — playground de regex",
        seoDescription:
          "Cómo Donovan Roberts construyó y opera one4.dev, una plataforma Next.js en producción con playground de regex, Prisma, Neon, autenticación y webhooks de pago verificados.",
        published: true,
      },
    },
  },
  {
    slug: "miner4",
    status: "published",
    featured: true,
    sortOrder: 2,
    demoType: "link",
    demoUrl: "https://github.com/botbrains/Miner4",
    demoPosterUrl: null,
    demoOrigin: null,
    repoUrl: "https://github.com/botbrains/Miner4",
    liveUrl: "https://miner4.vercel.app",
    liveUrlStatus: "broken",
    githubRepoFullName: "botbrains/Miner4",
    translations: {
      en: {
        title: "Miner4 — hashrate rental marketplace",
        tagline:
          "A full-stack marketplace with live pricing across algorithms, crypto checkout, automated provisioning, order tracking, and a protected admin dashboard.",
        problem:
          "Buying hashrate across different algorithms means comparing live prices, completing payment, and coordinating third-party provisioning without turning every order into manual work.",
        constraints:
          "Payments and provisioning depend on external REST APIs. Pricing must be calculated on the server, webhook signatures must be verified, admin tools need protection, and the whole flow was built by one developer.",
        role: "Designer and full-stack developer.",
        actions:
          "Built dynamic service packages with live pricing across multiple algorithms using Next.js, TypeScript, Tailwind CSS, and SQLite. Integrated REST APIs for payments and third-party provisioning, with crypto checkout, automated order fulfillment, real-time order tracking, and transactional email. Implemented server-side pricing, webhook signature verification, CSRF protection, and rate limiting, then added a protected admin dashboard and Vitest coverage.",
        outcome:
          "A complete marketplace flow from package selection and checkout through provisioning, tracking, and administration. The old Vercel demo URL is currently offline, so this page presents the repository and implementation detail instead of a broken iframe.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite", "REST APIs", "Vitest"],
        seoTitle: "Miner4 case study — full-stack hashrate marketplace",
        seoDescription:
          "Inside Miner4, a Next.js and TypeScript marketplace with live hashrate pricing, crypto checkout, verified payment webhooks, automated provisioning, and an admin dashboard.",
        published: true,
      },
      es: {
        title: "Miner4 — mercado de alquiler de hashrate",
        tagline:
          "Un mercado full-stack con precios en vivo por algoritmo, pago con criptomonedas, aprovisionamiento automático, seguimiento de pedidos y un panel de administración protegido.",
        problem:
          "Comprar hashrate entre distintos algoritmos exige comparar precios en vivo, completar el pago y coordinar el aprovisionamiento de terceros sin convertir cada pedido en trabajo manual.",
        constraints:
          "Los pagos y el aprovisionamiento dependen de API REST externas. El precio debe calcularse en el servidor, las firmas de los webhooks deben verificarse, el panel de administración necesita protección y todo el flujo lo construyó un solo desarrollador.",
        role: "Diseñador y desarrollador full-stack.",
        actions:
          "Construí paquetes de servicio dinámicos con precios en vivo para varios algoritmos usando Next.js, TypeScript, Tailwind CSS y SQLite. Integré API REST para pagos y aprovisionamiento de terceros, con pago en criptomonedas, cumplimiento automático de pedidos, seguimiento en tiempo real y correo transaccional. Implementé precios del lado del servidor, verificación de firmas de webhooks, protección CSRF y límites de solicitudes; después añadí un panel de administración protegido y pruebas con Vitest.",
        outcome:
          "Un flujo completo de mercado, desde la selección del paquete y el pago hasta el aprovisionamiento, seguimiento y administración. La URL antigua de demostración en Vercel está fuera de línea, así que esta página muestra el repositorio y los detalles de implementación en lugar de un iframe roto.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite", "REST APIs", "Vitest"],
        seoTitle: "Caso de estudio de Miner4 — mercado de hashrate",
        seoDescription:
          "Miner4: un mercado Next.js y TypeScript con precios de hashrate en vivo, pago con criptomonedas, webhooks verificados, aprovisionamiento automático y panel de administración.",
        published: true,
      },
    },
  },
  {
    slug: "portfolio-platform",
    status: "published",
    featured: true,
    sortOrder: 3,
    demoType: "link",
    demoUrl: "https://portfolio.one4.dev",
    demoPosterUrl: null,
    demoOrigin: null,
    repoUrl: null,
    liveUrl: "https://portfolio.one4.dev",
    liveUrlStatus: "ok",
    githubRepoFullName: null,
    translations: {
      en: {
        title: "This portfolio — a CMS-backed proof platform",
        tagline:
          "A bilingual, CMS-backed portfolio with safe click-to-load demos, first-party analytics, recruiter attribution, and a controlled hero experiment.",
        problem:
          "A portfolio should prove technical depth instead of only listing it. Content has to stay maintainable, pages have to stay fast, and recruiters need a direct path to evidence.",
        constraints:
          "No third-party analytics or trackers. Iframe demos cannot slow the first load or open a security hole. Only verified resume facts. English and Spanish. Technical SEO and accessibility had to be built in, not added later.",
        role: "Product designer and full-stack developer.",
        actions:
          "Built a Next.js and TypeScript application with a Prisma and Neon content model, GitHub OAuth admin, per-locale publishing, an MDX blog with sandboxed playgrounds, and GitHub metadata sync. Added first-party analytics with a recruiter funnel and server-assigned hero experiment. Generated ATS-oriented resume PDFs and skill-matrix CSV from the same structured records.",
        outcome:
          "The site you are reading: a live one4.dev playground embed, downloadable resumes, recruiter links, and an analytics dashboard that measures what happens after a page loads.",
        stack: ["Next.js", "TypeScript", "Prisma", "Neon", "MDX", "Vercel"],
        seoTitle: "Portfolio platform case study — Next.js, Prisma, analytics and experiments",
        seoDescription:
          "How this bilingual portfolio was built with Next.js, Prisma and Neon, a GitHub-authenticated CMS, first-party analytics, safe iframe demos, and A/B testing.",
        published: true,
      },
      es: {
        title: "Este portafolio — una plataforma de prueba con CMS",
        tagline:
          "Un portafolio bilingüe con CMS, demostraciones seguras que se cargan al hacer clic, analítica propia, atribución para reclutadores y un experimento controlado de portada.",
        problem:
          "Un portafolio debe demostrar profundidad técnica, no solo enumerarla. El contenido debe seguir siendo mantenible, las páginas deben seguir siendo rápidas y los reclutadores necesitan una ruta directa a la evidencia.",
        constraints:
          "Sin analítica ni rastreadores de terceros. Las demostraciones en iframe no pueden retrasar la primera carga ni abrir un agujero de seguridad. Solo hechos verificados del currículum. Inglés y español. El SEO técnico y la accesibilidad debían estar integrados desde el inicio.",
        role: "Diseñador de producto y desarrollador full-stack.",
        actions:
          "Construí una aplicación Next.js y TypeScript con un modelo de contenido en Prisma y Neon, administración con GitHub OAuth, publicación por idioma, un blog MDX con playgrounds aislados y sincronización de metadatos de GitHub. Añadí analítica propia con un embudo para reclutadores y un experimento de portada asignado en el servidor. Generé currículums en PDF orientados a ATS y una matriz de habilidades en CSV desde los mismos registros estructurados.",
        outcome:
          "El sitio que estás leyendo: una demostración en vivo de one4.dev incrustada, currículums descargables, enlaces para reclutadores y un panel de analítica que mide lo que ocurre después de cargar una página.",
        stack: ["Next.js", "TypeScript", "Prisma", "Neon", "MDX", "Vercel"],
        seoTitle: "Caso de estudio — portafolio con Next.js, Prisma y analítica",
        seoDescription:
          "Cómo se construyó este portafolio bilingüe con Next.js, Prisma y Neon, CMS con GitHub, analítica propia, demostraciones seguras y pruebas A/B.",
        published: true,
      },
    },
  },
  {
    slug: "cat-rave-radio",
    status: "published",
    featured: true,
    sortOrder: 4,
    demoType: "link",
    demoUrl: null,
    demoPosterUrl: null,
    demoOrigin: null,
    repoUrl: null,
    liveUrl: null,
    liveUrlStatus: null,
    githubRepoFullName: null,
    translations: {
      en: {
        title: "Cat Rave Radio — containerized media service",
        tagline:
          "A Python media service running in Docker on a home NAS, cataloging 233 DJ sets for a Sonos SMAPI integration and reachable remotely through Tailscale.",
        problem:
          "A large library of DJ sets needed a reliable catalog and a way to play through Sonos without exposing the home network to the public internet.",
        constraints:
          "Home NAS hardware, containerized deployment, remote reachability without opening inbound ports, token-guarded access, and service logs good enough to troubleshoot device playback.",
        role: "Independent builder and operator.",
        actions:
          "Built and deployed a Python media service in Docker on a home NAS, cataloging 233 DJ sets for a Sonos SMAPI integration. Exposed a token-guarded HTTPS endpoint through Tailscale Funnel, then verified LAN streaming and service logs while troubleshooting device playback.",
        outcome:
          "A working containerized media service with a catalog of 233 DJ sets and a remotely reachable, token-guarded endpoint. It is infrastructure work, so the case study focuses on architecture and operations rather than a fake browser demo.",
        stack: ["Python", "Docker", "NAS", "Sonos SMAPI", "Tailscale"],
        seoTitle: "Cat Rave Radio case study — Docker, Sonos SMAPI and Tailscale",
        seoDescription:
          "A containerized Python media service on a home NAS, cataloging 233 DJ sets for Sonos with a token-guarded Tailscale Funnel endpoint and log-driven troubleshooting.",
        published: true,
      },
      es: {
        title: "Cat Rave Radio — servicio multimedia en contenedores",
        tagline:
          "Un servicio multimedia en Python dentro de Docker en un NAS doméstico, con 233 sesiones de DJ catalogadas para una integración Sonos SMAPI y acceso remoto mediante Tailscale.",
        problem:
          "Una biblioteca grande de sesiones de DJ necesitaba un catálogo confiable y una forma de reproducirse en Sonos sin exponer la red doméstica a internet.",
        constraints:
          "Hardware NAS doméstico, despliegue en contenedores, acceso remoto sin abrir puertos entrantes, protección por token y registros de servicio suficientes para diagnosticar la reproducción en el dispositivo.",
        role: "Constructor y operador independiente.",
        actions:
          "Construí y desplegué un servicio multimedia en Python dentro de Docker en un NAS doméstico, catalogando 233 sesiones de DJ para una integración Sonos SMAPI. Expuse un endpoint HTTPS protegido por token mediante Tailscale Funnel y después verifiqué la reproducción en la red local y los registros del servicio mientras diagnosticaba problemas de reproducción.",
        outcome:
          "Un servicio multimedia en contenedores con un catálogo de 233 sesiones de DJ y un endpoint remoto protegido por token. Es trabajo de infraestructura, así que el caso se centra en la arquitectura y la operación, no en una demostración falsa en el navegador.",
        stack: ["Python", "Docker", "NAS", "Sonos SMAPI", "Tailscale"],
        seoTitle: "Caso de estudio Cat Rave Radio — Docker, Sonos y Tailscale",
        seoDescription:
          "Servicio multimedia en Python con contenedores en un NAS doméstico, 233 sesiones de DJ para Sonos, endpoint protegido con Tailscale Funnel y diagnóstico basado en registros.",
        published: true,
      },
    },
  },
  {
    slug: "bitcoin-data-analysis",
    status: "published",
    featured: false,
    sortOrder: 5,
    demoType: "link",
    demoUrl: "https://github.com/botbrains/bitcoin_data_analysis_project",
    demoPosterUrl: null,
    demoOrigin: null,
    repoUrl: "https://github.com/botbrains/bitcoin_data_analysis_project",
    liveUrl: null,
    liveUrlStatus: null,
    githubRepoFullName: "botbrains/bitcoin_data_analysis_project",
    translations: {
      en: {
        title: "Bitcoin data analysis — network signals in Python",
        tagline:
          "A Python and Jupyter analysis of Bitcoin price, transaction fees, active addresses, and network difficulty for Code:Louisville.",
        problem:
          "The project needed to turn several public Bitcoin network signals into readable trends instead of a pile of raw observations.",
        constraints:
          "A limited course timeframe, public data, and a notebook that had to stay reproducible for anyone who opened the repository.",
        role: "Data analyst and developer.",
        actions:
          "Analyzed Bitcoin price, transaction fees, active addresses, and network difficulty in Python and Jupyter Notebook for the Code:Louisville Data Analysis 2024 program. Produced summary statistics and time-series visualizations to identify trends in price and network activity.",
        outcome:
          "A reproducible notebook and repository that make the relationship between price and network activity easier to inspect.",
        stack: ["Python", "Jupyter Notebook", "Data analysis"],
        seoTitle: "Bitcoin data analysis project — Python and Jupyter",
        seoDescription:
          "A Code:Louisville data analysis project exploring Bitcoin price, fees, active addresses, and network difficulty with Python, summary statistics, and time-series charts.",
        published: true,
      },
      es: {
        title: "Análisis de datos de Bitcoin — señales de red en Python",
        tagline:
          "Un análisis en Python y Jupyter del precio de Bitcoin, comisiones, direcciones activas y dificultad de red para Code:Louisville.",
        problem:
          "El proyecto necesitaba convertir varias señales públicas de la red de Bitcoin en tendencias legibles, en lugar de un montón de observaciones sin procesar.",
        constraints:
          "Un plazo de curso limitado, datos públicos y un cuaderno que debía seguir siendo reproducible para cualquiera que abriera el repositorio.",
        role: "Analista de datos y desarrollador.",
        actions:
          "Analicé el precio de Bitcoin, las comisiones de transacción, las direcciones activas y la dificultad de red en Python y Jupyter Notebook para el programa Code:Louisville Data Analysis 2024. Produje estadísticas resumidas y visualizaciones de series temporales para identificar tendencias en el precio y la actividad de la red.",
        outcome:
          "Un cuaderno y un repositorio reproducibles que facilitan la inspección de la relación entre el precio y la actividad de la red.",
        stack: ["Python", "Jupyter Notebook", "Análisis de datos"],
        seoTitle: "Proyecto de análisis de datos de Bitcoin — Python y Jupyter",
        seoDescription:
          "Proyecto Code:Louisville que analiza el precio de Bitcoin, comisiones, direcciones activas y dificultad de red con Python, estadísticas y gráficos de series temporales.",
        published: true,
      },
    },
  },
];
