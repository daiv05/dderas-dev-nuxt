export interface ExperienceEntry {
  id: string
  start: string
  end: string | null
  translations: Record<'en' | 'es', { role: string; org: string; bullets: string[] }>
}

export const experienceList: ExperienceEntry[] = [
  {
    id: 'innovacion-lead',
    start: '2026-09',
    end: null,
    translations: {
      en: {
        role: 'Tech Lead',
        org: 'Secretaría de Innovación de la Presidencia',
        bullets: [
          'I lead a team of 4 and still write code. I own architecture, code review, planning and deployment.',
          'We run five systems in parallel, including Family Friendly El Salvador and the course and academy platform of a technology school, and build AI integrations into new and existing systems, using AI and automation in our own development.',
        ],
      },
      es: {
        role: 'Tech Lead',
        org: 'Secretaría de Innovación de la Presidencia',
        bullets: [
          'Lidero un equipo de 4 personas y sigo programando. Respondo por la arquitectura, la revisión de código, la planificación y el despliegue.',
          'Llevamos en paralelo cinco sistemas, entre ellos Family Friendly El Salvador y la plataforma de cursos y academias de una escuela de tecnología, e integramos IA en sistemas nuevos y existentes con apoyo de IA y automatizaciones en el desarrollo.',
        ],
      },
    },
  },
  {
    id: 'innovacion-swe',
    start: '2024-01',
    end: '2026-09',
    translations: {
      en: {
        role: 'Software Engineer (Full Stack & AI)',
        org: 'Secretaría de Innovación de la Presidencia',
        bullets: [
          'Built parts of an LLM agent harness for a multi-tenant platform meant for 200+ public institutions: the runtime, administrable skills, a tool registry, lifecycle hooks, an MCP client and queued runs.',
          'Wrote RAG pipelines where documents are chunked with Docling in a FastAPI service, embedded with Gemini and indexed with HNSW in PostgreSQL/pgvector. Search mixes semantic and full-text results.',
          'Built tool-calling assistants on an LLM layer that switches between Claude, Gemini and OpenAI-compatible models, filters prompt injection and personal data, and logs token cost per turn.',
          'Most of the surrounding services are Laravel and Node.js microservices with Vue.js/Vuetify frontends, serving web, Telegram and WhatsApp on Cloud Run and Pub/Sub.',
          'Led development of the assistant for Family Friendly El Salvador, the national family-tourism strategy. It plans each turn, searches the catalog with Gemini embeddings in pgvector and streams answers over SSE.',
        ],
      },
      es: {
        role: 'Ingeniero de Software (Full Stack e IA)',
        org: 'Secretaría de Innovación de la Presidencia',
        bullets: [
          'Desarrollé partes de un harness de agentes LLM para una plataforma multi-tenant pensada para 200+ instituciones públicas: el runtime, skills administrables, un registro de herramientas, hooks de ciclo de vida, un cliente MCP y ejecuciones en cola.',
          'Escribí pipelines RAG donde los documentos se fragmentan con Docling en un servicio FastAPI, se convierten en embeddings con Gemini y se indexan con HNSW en PostgreSQL/pgvector. La búsqueda combina resultados semánticos y de texto completo.',
          'Construí asistentes con llamadas a herramientas sobre una capa LLM que alterna entre Claude, Gemini y modelos compatibles con OpenAI, filtra prompt injection y datos personales, y registra el costo en tokens de cada turno.',
          'Casi todos los servicios alrededor son microservicios en Laravel y Node.js con frontends en Vue.js y Vuetify, para web, Telegram y WhatsApp sobre Cloud Run y Pub/Sub.',
          'Dirigí el desarrollo del asistente de Family Friendly El Salvador, la estrategia nacional de turismo familiar. Planifica cada turno, busca en el catálogo con embeddings de Gemini en pgvector y transmite las respuestas por SSE.',
        ],
      },
    },
  },
  {
    id: 'innovacion-intern',
    start: '2023-06',
    end: '2023-12',
    translations: {
      en: {
        role: 'Frontend Developer Intern',
        org: 'Secretaría de Innovación de la Presidencia',
        bullets: ['Built Vue.js and Vuetify interfaces connected to REST APIs for internal government systems.'],
      },
      es: {
        role: 'Pasante de Desarrollo Frontend',
        org: 'Secretaría de Innovación de la Presidencia',
        bullets: ['Desarrollé interfaces en Vue.js y Vuetify conectadas a APIs REST para sistemas internos del gobierno.'],
      },
    },
  },
  {
    id: 'freelance-erp',
    start: '2023-03',
    end: '2023-12',
    translations: {
      en: {
        role: 'Full Stack Developer',
        org: 'Freelance (Retail & Warehouse Client)',
        bullets: ['Built a custom ERP for a store and its warehouse covering inventory, HR, finance and admin work, delivered in Scrum sprints.'],
      },
      es: {
        role: 'Desarrollador Full Stack',
        org: 'Freelance (Cliente de Retail y Bodega)',
        bullets: ['Desarrollé un ERP a medida para una tienda y su bodega, con inventario, RR. HH., finanzas y tareas administrativas, entregado en sprints de Scrum.'],
      },
    },
  },
]
