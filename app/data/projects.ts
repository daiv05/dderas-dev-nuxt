export type ProjectCluster = 'agents' | 'rag' | 'ml' | 'fullstack'

export interface ProjectTranslation {
  name: string
  description: string
  longDescription: string
  client: string
  category: string
  technologies: string
  features: string[]
  metricLabel?: string
  metricNote?: string
}

export interface Project {
  id: string
  date: string
  tags: string[]
  featured: boolean
  cluster: ProjectCluster
  metric: { value: string } | null
  images: Record<number, string>
  links: { live: string | null; repo: string | null; dataset: string | null }
  translations: Record<'en' | 'es', ProjectTranslation>
}

export const projectList: Project[] = [
  {
    "id": "family-friendly",
    "date": "2026",
    "tags": [
      "LLM",
      "RAG",
      "Gemini",
      "pgvector",
      "Laravel",
      "Vue.js",
      "PrimeVue",
      "SSE",
      "Cloud Run"
    ],
    "featured": false,
    "cluster": "agents",
    "metric": null,
    "images": {},
    "links": {
      "live": "https://familyfriendlyelsalvador.com",
      "repo": null,
      "dataset": null
    },
    "translations": {
      "en": {
        "name": "Family Friendly El Salvador",
        "description": "A conversational AI assistant for El Salvador's national family-tourism strategy: it answers families in Spanish or English and recommends real plans, places, events and services from the program's catalog and map.",
        "longDescription": "Family Friendly El Salvador is the national family-tourism strategy. Its platform awards the Family Friendly seal to establishments, spaces, services and events, and publishes a catalog of family plans and an interactive map of certified places, nursing rooms, pediatric emergency services and more.\n\nI was the lead developer of the platform's conversational assistant. Each turn goes through a planner that classifies the request and decides which searches to run, then an orchestrator that queries the catalog, builds the answer with Gemini and streams it to the browser with server-sent events while the results render as cards linked to the map.\n\nRetrieval is hybrid: plan content is chunked and embedded with gemini-embedding-001 into PostgreSQL with pgvector, combined with structured filters such as age range, department and accessibility. The index tracks the embedding model version and re-embeds a plan when any of its child records change.\n\nBecause it is a public service used by families, the assistant runs behind several guards: crisis detection, a personal-data output filter, prompt-leak detection, terminology control and a per-conversation budget. It keeps conversation memory, detects the visitor's language automatically and degrades gracefully when a search backend is unavailable.\n\nThe backend is Laravel 12 with PostgreSQL and pgvector, deployed on Cloud Run with Cloud Tasks queues; the frontend is Vue 3 with PrimeVue and Tailwind CSS.",
        "client": "Family Friendly El Salvador, national family-tourism strategy",
        "category": "Conversational AI / RAG",
        "technologies": "Gemini, gemini-embedding-001, PostgreSQL + pgvector, Laravel 12, Vue 3, PrimeVue, Tailwind CSS, Cloud Run, Cloud Tasks",
        "features": [
          "Turn planner and orchestrator that decide which catalog searches each message needs",
          "Hybrid retrieval: Gemini embeddings in pgvector plus structured filters (age, location, accessibility)",
          "Answers streamed with server-sent events and rendered as cards linked to the Family Friendly map",
          "Guardrails: crisis detection, personal-data filter, prompt-leak detection and per-conversation budget",
          "Conversation memory and automatic Spanish/English detection",
          "Embedding index versioned by model and refreshed when plan data changes"
        ]
      },
      "es": {
        "name": "Family Friendly El Salvador",
        "description": "Un asistente conversacional con IA para la estrategia nacional de turismo familiar de El Salvador: responde a las familias en español o inglés y recomienda planes, lugares, eventos y servicios reales del catálogo y el mapa del programa.",
        "longDescription": "Family Friendly El Salvador es la estrategia nacional de turismo familiar. Su plataforma otorga el Sello Family Friendly a establecimientos, espacios, servicios y eventos, y publica un catálogo de planes familiares y un mapa interactivo de lugares certificados, salas de lactancia, emergencias pediátricas y más.\n\nFui el desarrollador principal del asistente conversacional de la plataforma. Cada turno pasa por un planificador que clasifica la petición y decide qué búsquedas ejecutar, y luego por un orquestador que consulta el catálogo, construye la respuesta con Gemini y la transmite al navegador con server-sent events mientras los resultados se muestran como tarjetas enlazadas al mapa.\n\nLa recuperación es híbrida: el contenido de los planes se fragmenta y se convierte en embeddings con gemini-embedding-001 en PostgreSQL con pgvector, combinado con filtros estructurados como rango de edad, departamento y accesibilidad. El índice registra la versión del modelo de embeddings y vuelve a generar el embedding de un plan cuando cambia cualquiera de sus registros relacionados.\n\nComo es un servicio público usado por familias, el asistente funciona detrás de varias protecciones: detección de crisis, filtro de datos personales en la salida, detección de filtración del prompt, control de terminología y un presupuesto por conversación. Mantiene memoria de la conversación, detecta el idioma del visitante automáticamente y se degrada con elegancia cuando un motor de búsqueda no está disponible.\n\nEl backend es Laravel 12 con PostgreSQL y pgvector, desplegado en Cloud Run con colas de Cloud Tasks; el frontend es Vue 3 con PrimeVue y Tailwind CSS.",
        "client": "Family Friendly El Salvador, estrategia nacional de turismo familiar",
        "category": "IA conversacional / RAG",
        "technologies": "Gemini, gemini-embedding-001, PostgreSQL + pgvector, Laravel 12, Vue 3, PrimeVue, Tailwind CSS, Cloud Run, Cloud Tasks",
        "features": [
          "Planificador y orquestador de turnos que deciden qué búsquedas necesita cada mensaje",
          "Recuperación híbrida: embeddings de Gemini en pgvector más filtros estructurados (edad, ubicación, accesibilidad)",
          "Respuestas transmitidas con server-sent events y mostradas como tarjetas enlazadas al mapa Family Friendly",
          "Protecciones: detección de crisis, filtro de datos personales, detección de filtración del prompt y presupuesto por conversación",
          "Memoria de conversación y detección automática de español e inglés",
          "Índice de embeddings versionado por modelo y actualizado cuando cambian los datos del plan"
        ]
      }
    }
  },
  {
    "id": "doctormaiz",
    "date": "2025",
    "tags": [
      "PyTorch",
      "EfficientNet-Lite0",
      "TensorFlow Lite",
      "ONNX",
      "Optuna",
      "Computer Vision",
      "FastAPI",
      "Modal",
      "Edge AI"
    ],
    "featured": true,
    "cluster": "ml",
    "metric": {
      "value": "0.947"
    },
    "images": {},
    "links": {
      "live": null,
      "repo": null,
      "dataset": "https://huggingface.co/daiv05/corn-leaf-diseases-pests-and-deficiencies"
    },
    "translations": {
      "en": {
        "name": "DoctorMaiz",
        "description": "An offline maize disease classifier for small-scale farmers: a 3.56 MB int8 model that diagnoses 9 diseases, pests and nutrient deficiencies in ~60 ms on an Android phone, with no connection.",
        "longDescription": "DoctorMaiz is an edge-AI system that identifies maize leaf diseases, pests and nutrient deficiencies from a single photo, fully offline on Android. It is built for small-scale farmers in rural areas without connectivity, where a late diagnosis can cost a large part of a harvest.\n\nI led the machine learning side: data, training, evaluation, interpretability and export. The corpus consolidates 33,438 images from 8 public sources, deduplicated with perceptual hashing. A classic stratified split leaks images from the same source to both sides and inflates metrics, so I audited that leakage, built source-grouped splits and measured generalization with leave-one-source-out evaluation. That honest number (0.60 macro-F1 on unseen sources versus 0.95 in-domain) is reported next to the headline result, because it is what a farmer with a new camera and a new field actually gets.\n\nThe deployed model is EfficientNet-Lite0 quantized to int8 TensorFlow Lite: 0.947 macro-F1 and 97.9% accuracy on an independent test set of 5,015 images, 3.56 MB on disk and around 60 ms per image on a mid-range phone. Training uses PyTorch with Optuna for hyperparameter search, K-fold cross-validation and a soft-voting ensemble (0.957 macro-F1) for server-side inference. The export pipeline checks numerical parity between PyTorch, ONNX and TFLite, and the model exposes its pooled features so the app can run a Mahalanobis out-of-distribution detector that rejects photos that are not maize leaves.\n\nA fairness audit compares lab and field images, and a small FastAPI backend handles accounts, optional sync and dataset contributions. Training runs on GPUs through Modal.",
        "client": "Machine Learning specialization project",
        "category": "Edge AI / Computer vision",
        "technologies": "PyTorch, EfficientNet-Lite0, TensorFlow Lite (int8), ONNX, Optuna, scikit-learn, FastAPI, Modal",
        "metricLabel": "macro-F1 · 3.56 MB · ~60 ms offline on Android",
        "metricNote": "0.60 on unseen sources",
        "features": [
          "33,438 images from 8 public sources, deduplicated with perceptual hashing",
          "EfficientNet-Lite0 int8 TFLite: 0.947 macro-F1 and 97.9% accuracy",
          "Leave-one-source-out evaluation and source-leakage audit",
          "Fairness audit across lab and field images",
          "Optuna search, K-fold cross-validation and soft-voting ensemble (0.957 macro-F1)",
          "PyTorch / ONNX / TFLite parity checks",
          "Mahalanobis out-of-distribution detector to reject non-leaf photos",
          "Companion FastAPI backend for accounts, sync and dataset contributions"
        ]
      },
      "es": {
        "name": "DoctorMaiz",
        "description": "Un clasificador offline de enfermedades del maíz para pequeños productores: un modelo int8 de 3.56 MB que diagnostica 9 enfermedades, plagas y deficiencias en ~60 ms en un teléfono Android, sin conexión.",
        "longDescription": "DoctorMaiz es un sistema de IA en el borde que identifica enfermedades foliares, plagas y deficiencias nutricionales del maíz a partir de una sola foto, completamente offline en Android. Está pensado para pequeños productores en zonas rurales sin conectividad, donde un diagnóstico tardío puede costar buena parte de una cosecha.\n\nLideré la parte de machine learning: datos, entrenamiento, evaluación, interpretabilidad y exportación. El corpus consolida 33,438 imágenes de 8 fuentes públicas, deduplicadas con hash perceptual. Una partición estratificada clásica filtra imágenes de una misma fuente a ambos lados y infla las métricas, así que audité esa fuga, construí particiones agrupadas por fuente y medí la generalización con evaluación leave-one-source-out. Ese número honesto (0.60 de macro-F1 en fuentes no vistas frente a 0.95 dentro del dominio) se reporta junto al resultado principal, porque es lo que obtiene un agricultor con una cámara y una parcela nuevas.\n\nEl modelo desplegado es EfficientNet-Lite0 cuantizado a TensorFlow Lite int8: 0.947 de macro-F1 y 97.9% de exactitud en un conjunto de prueba independiente de 5,015 imágenes, 3.56 MB en disco y unos 60 ms por imagen en un teléfono de gama media. El entrenamiento usa PyTorch con Optuna para la búsqueda de hiperparámetros, validación cruzada K-fold y un ensamble de voto suave (0.957 de macro-F1) para inferencia en servidor. La exportación verifica paridad numérica entre PyTorch, ONNX y TFLite, y el modelo expone sus features para que la app ejecute un detector fuera de distribución de Mahalanobis que rechaza fotos que no son hojas de maíz.\n\nUna auditoría de equidad compara imágenes de laboratorio y de campo, y un backend pequeño en FastAPI maneja cuentas, sincronización opcional y contribuciones al dataset. El entrenamiento corre en GPUs mediante Modal.",
        "client": "Proyecto de la especialización en Machine Learning",
        "category": "IA en el borde / Visión por computadora",
        "technologies": "PyTorch, EfficientNet-Lite0, TensorFlow Lite (int8), ONNX, Optuna, scikit-learn, FastAPI, Modal",
        "metricLabel": "macro-F1 · 3.56 MB · ~60 ms offline en Android",
        "metricNote": "0.60 en fuentes no vistas",
        "features": [
          "33,438 imágenes de 8 fuentes públicas, deduplicadas con hash perceptual",
          "EfficientNet-Lite0 int8 TFLite: 0.947 de macro-F1 y 97.9% de exactitud",
          "Evaluación leave-one-source-out y auditoría de fuga entre fuentes",
          "Auditoría de equidad entre imágenes de laboratorio y de campo",
          "Búsqueda con Optuna, validación cruzada K-fold y ensamble de voto suave (0.957 de macro-F1)",
          "Verificación de paridad PyTorch / ONNX / TFLite",
          "Detector fuera de distribución de Mahalanobis para rechazar fotos que no son hojas",
          "Backend en FastAPI para cuentas, sincronización y contribuciones al dataset"
        ]
      }
    }
  },
  {
    "id": "reportfia",
    "date": "2025",
    "tags": [
      "Laravel",
      "TailwindCSS",
      "Flowbite",
      "Chart.js",
      "PWA",
      "MySQL",
      "Spatie Permission",
      "Audits",
      "Reports",
      "Excel"
    ],
    "featured": true,
    "cluster": "fullstack",
    "metric": {
      "value": "6,000+"
    },
    "images": {
      "0": "/img/projects/reportfia-pics/1.webp"
    },
    "links": {
      "live": null,
      "repo": "https://github.com/daiv05/reportes-ues",
      "dataset": null
    },
    "translations": {
      "en": {
        "name": "FIA Incident Management System – UES",
        "description": "A PWA for a university faculty that was handling incidents over WhatsApp and paper. It covers reporting, assignment, resolution, audits and dashboards.",
        "longDescription": "ReportFIA is a Laravel PWA for the Faculty of Engineering and Architecture at UES. Users create, assign, track and resolve incident reports, and the faculty manages personnel and resources, audits operations and reads metrics to make decisions.\n\nThe faculty wanted one tool that centralized and automated incident handling, and better communication between students, staff and administration. We chose the stack together with the client: Laravel, TailwindCSS, Chart.js for the charts, and a PWA because most people would open it on their phones.\n\nWe started with periodic meetings to gather requirements, then Figma designs and the architecture. The build went in phases: basic reporting and tracking first, then personnel, audits and the dashboards, with key faculty users testing along the way. It went to production and I trained the administrative staff.",
        "client": "Faculty of Engineering and Architecture – UES",
        "category": "Incident management / Maintenance",
        "technologies": "Laravel 10.x, TailwindCSS, Chart.js, MySQL, PWA, Spatie Permission, Audits, Reports, Excel",
        "features": [
          "Incident reports from creation to resolution",
          "Personnel, positions and assignments, plus inventory of institutional assets",
          "Audit log with full traceability",
          "Dashboard with exports",
          "Login and role-based access control",
          "PWA with mobile icons and screenshots, and real-time notifications",
          "Bulk Excel import with validation"
        ],
        "metricLabel": "students and 200+ staff served"
      },
      "es": {
        "name": "Sistema para el control de incidencias FIA – UES",
        "description": "Una PWA para una facultad universitaria que manejaba las incidencias por WhatsApp y papel. Cubre reporte, asignación, resolución, auditorías y dashboards.",
        "longDescription": "ReportFIA es una PWA hecha con Laravel para la Facultad de Ingeniería y Arquitectura de la UES. Permite crear, asignar, dar seguimiento y resolver reportes de incidencias, y a la facultad le sirve para gestionar personal y recursos, auditar operaciones y consultar métricas para tomar decisiones.\n\nLa facultad quería una sola herramienta que centralizara y automatizara el manejo de incidencias, y que mejorara la comunicación entre estudiantes, personal y administración. El stack lo elegimos junto con el cliente: Laravel, TailwindCSS, Chart.js para las gráficas, y PWA porque la mayoría abriría la app desde el teléfono.\n\nEmpezamos con reuniones periódicas para levantar requerimientos, luego los diseños en Figma y la arquitectura. La implementación fue por fases: primero reportes y seguimiento básicos, después personal, auditorías y dashboards, con usuarios clave de la facultad probando en el camino. Se desplegó en producción y capacité al personal administrativo.",
        "client": "Facultad de Ingeniería y Arquitectura – UES",
        "category": "Gestión de incidencias / Mantenimiento",
        "technologies": "Laravel 10.x, TailwindCSS, Flowbite, Chart.js, MySQL, PWA, Spatie Permission, Audits, Reports, MS Excel",
        "features": [
          "Reportes de incidencias desde su creación hasta su resolución",
          "Personal, puestos y asignaciones, más inventario de bienes institucionales",
          "Bitácora de auditoría con trazabilidad completa",
          "Dashboard con exportación",
          "Inicio de sesión y control de acceso por roles",
          "PWA con íconos y capturas para móvil, y notificaciones en tiempo real",
          "Importación masiva desde Excel con validaciones"
        ],
        "metricLabel": "estudiantes y 200+ empleados beneficiados"
      }
    }
  },
  {
    "id": "vynta",
    "date": "2026",
    "tags": [
      "Tauri v2",
      "Rust",
      "Vue 3",
      "TypeScript",
      "Pinia",
      "Win32 API",
      "DXGI",
      "WinAPI"
    ],
    "featured": true,
    "cluster": "fullstack",
    "metric": {
      "value": "MS Store"
    },
    "images": {
      "0": "/img/projects/vynta-pics/0.webp",
      "1": "/img/projects/vynta-pics/1.webp",
      "2": "/img/projects/vynta-pics/2.webp",
      "3": "/img/projects/vynta-pics/3.webp",
      "4": "/img/projects/vynta-pics/4.webp",
      "5": "/img/projects/vynta-pics/5.webp"
    },
    "links": {
      "live": "https://apps.microsoft.com/detail/9PDH2H0KDGHC",
      "repo": "https://github.com/daiv05/vynta",
      "dataset": null
    },
    "translations": {
      "en": {
        "name": "Vynta",
        "description": "A Windows desktop tool I built to learn Tauri and Rust. It grew a lot bigger than I expected and ended up on the Microsoft Store.",
        "longDescription": "Vynta lets you annotate, highlight and magnify any part of the screen in real time without interrupting the apps underneath. It's the Windows counterpart of what Presentify does on macOS: drawing, spotlight, dynamic zoom and a whiteboard, all from customizable global shortcuts.\n\nIt started as an experiment to learn Tauri and Rust and turned into a real tool. The frontend is Vue 3, TypeScript and Pinia, with vue-i18n for English and Spanish from day one. The Rust backend talks directly to Win32, the Magnification API, DXGI and Direct3D 11 for overlay windows, screenshots and zoom. I picked Tauri to learn, nothing more: a WebView's RAM cost is a bad fit for an app that sits in the background and does nothing heavy.\n\nThe hardest part was the zoom engine. It has two backends, the Windows Magnification API and DXGI with Direct3D 11, and the user picks one at runtime depending on hardware and compatibility. DXGI captures real screen frames through the GPU, while Magnifier uses the system's native API. Each trades compatibility against performance. Other tricky parts were transparent overlay windows that don't steal focus, global shortcuts that work in the background, settings persistence with the Tauri store plugin, and detecting the active monitor.\n\nCI/CD runs on GitHub Actions in three pipelines: code quality (oxlint, type-check), automatic versioning (Release Please with Conventional Commits), and building and publishing the .msi and .exe installers.",
        "client": "Personal project",
        "category": "Productivity tool / Desktop",
        "technologies": "Tauri v2, Rust, Vue 3, TypeScript, Pinia, vue-i18n, Win32 API, DXGI, Direct3D 11, Magnification API, oxlint, Husky",
        "features": [
          "Real-time screen annotations: pen, marker, shapes, arrows and text",
          "Cursor highlight with an adjustable halo",
          "Spotlight that dims everything except the area around the cursor",
          "Separate whiteboard with PNG export",
          "Zoom with two engines, Magnification API or DXGI + Direct3D 11",
          "Customizable global shortcuts and multi-monitor support",
          "English and Spanish interface, settings saved automatically"
        ],
        "metricLabel": "published desktop app"
      },
      "es": {
        "name": "Vynta",
        "description": "Una herramienta de escritorio para Windows que hice para aprender Tauri y Rust. Creció bastante más de lo que esperaba y terminó en la Microsoft Store.",
        "longDescription": "Vynta permite anotar, resaltar y ampliar cualquier parte de la pantalla en tiempo real sin interrumpir las aplicaciones que están debajo. Es el equivalente en Windows de lo que Presentify hace en macOS: dibujo, spotlight, zoom dinámico y pizarra, todo desde atajos globales personalizables.\n\nEmpezó como un experimento para aprender Tauri y Rust y terminó siendo una herramienta de verdad. El frontend es Vue 3, TypeScript y Pinia, con vue-i18n para inglés y español desde el principio. El backend en Rust habla directo con Win32, la Magnification API, DXGI y Direct3D 11 para las ventanas overlay, las capturas y el zoom. Elegí Tauri para aprender, nada más: el consumo de RAM de un WebView es una mala idea para una app que vive en segundo plano y no hace nada pesado.\n\nLo más difícil fue el motor de zoom. Tiene dos backends, la Magnification API de Windows y DXGI con Direct3D 11, y el usuario elige uno en tiempo de ejecución según su hardware y compatibilidad. DXGI captura frames reales de la pantalla por GPU, mientras que Magnifier usa la API nativa del sistema. Cada uno cambia compatibilidad por rendimiento. Otras partes complicadas fueron las ventanas overlay transparentes que no le quitan el foco al usuario, los atajos globales que funcionan en segundo plano, guardar la configuración con el plugin de store de Tauri y detectar el monitor activo.\n\nEl CI/CD corre en GitHub Actions con tres pipelines: calidad de código (oxlint, type-check), versionado automático (Release Please con Conventional Commits), y compilación y publicación de los instaladores .msi y .exe.",
        "client": "Proyecto personal",
        "category": "Herramienta de productividad / Desktop",
        "technologies": "Tauri v2, Rust, Vue 3, TypeScript, Pinia, vue-i18n, Win32 API, DXGI, Direct3D 11, Magnification API, oxlint, Husky",
        "features": [
          "Anotaciones en pantalla en tiempo real: pluma, marcador, formas, flechas y texto",
          "Resaltado de cursor con halo ajustable",
          "Spotlight que oscurece todo menos el área alrededor del cursor",
          "Pizarra independiente con exportación a PNG",
          "Zoom con dos motores, Magnification API o DXGI + Direct3D 11",
          "Atajos globales personalizables y soporte para varios monitores",
          "Interfaz en inglés y español, configuración guardada automáticamente"
        ],
        "metricLabel": "app de escritorio publicada"
      }
    }
  },
  {
    "id": "dderas-dev",
    "date": "2026",
    "tags": [
      "Nuxt 4",
      "Vue 3",
      "TresJS",
      "Three.js",
      "GSAP",
      "Lenis",
      "Nuxt Content",
      "i18n",
      "SSG",
      "TypeScript",
      "Python",
      "UMAP"
    ],
    "featured": false,
    "cluster": "fullstack",
    "metric": null,
    "images": {
      "0": "/img/projects/dderas-dev-pics/0.webp",
      "1": "/img/projects/dderas-dev-pics/1.webp",
      "2": "/img/projects/dderas-dev-pics/2.webp",
      "3": "/img/projects/dderas-dev-pics/3.webp"
    },
    "links": {
      "live": "https://deras.dev",
      "repo": "https://github.com/daiv05/dderas-dev-nuxt",
      "dataset": null
    },
    "translations": {
      "en": {
        "name": "Personal Portfolio & Blog - deras.dev",
        "description": "This site: a static, bilingual portfolio whose home page shows a 3D embedding space of my own text, plus a technical blog.",
        "longDescription": "deras.dev is my portfolio and technical blog. It's built with Nuxt 4 and prerendered as a static site in English and Spanish, with a single-column design in Geist and one blue accent.\n\nThe home page shows an interactive 3D embedding space of the site's own text. A local script embeds every project, experience bullet and blog paragraph with all-MiniLM-L6-v2, UMAP reduces the vectors to 3D, and plain three.js draws them as instanced points plus nearest-neighbor edges. You can drag it to rotate, and hovering a project row moves the camera to that project's cluster.\n\nThe query box shows precomputed top neighbors with their cosine similarity, so no model runs in the browser.\n\nThe canvas loads after first paint and pauses when hidden. With reduced motion, no WebGL or a low-end device, you get a static SVG of the same space instead. The blog uses @nuxt/content with KaTeX and Mermaid.",
        "client": "Personal project",
        "category": "Portfolio / Technical blog",
        "technologies": "Nuxt 4, Vue 3, TresJS, Three.js, GSAP + ScrollTrigger, Lenis, @nuxt/content, @nuxtjs/i18n, TypeScript, Python (sentence-transformers, UMAP), Vitest",
        "features": [
          "Embedding space of the site's own text, reduced to 3D with UMAP",
          "Drag to rotate; hovering a project row moves the camera to its cluster",
          "Query box with precomputed top neighbors and cosine similarity",
          "Plain three.js: instanced points and nearest-neighbor edges",
          "Static SVG fallback for reduced motion, no WebGL and low-end devices",
          "Static site in English and Spanish",
          "Blog with Markdown, KaTeX and Mermaid"
        ]
      },
      "es": {
        "name": "Portfolio & Blog Personal - deras.dev",
        "description": "Este sitio: un portafolio estático y bilingüe cuya página principal muestra un espacio 3D de embeddings de mi propio texto, más un blog técnico.",
        "longDescription": "deras.dev es mi portafolio y blog técnico. Está hecho con Nuxt 4 y prerenderizado como sitio estático en inglés y español, con un diseño de una sola columna en Geist y un único acento azul.\n\nLa página principal muestra un espacio 3D interactivo de embeddings del texto del propio sitio. Un script local convierte cada proyecto, logro de experiencia y párrafo del blog en embeddings con all-MiniLM-L6-v2, UMAP reduce los vectores a 3D, y three.js a secas los dibuja como puntos instanciados más aristas entre vecinos cercanos. Se puede arrastrar para rotarlo, y al pasar el cursor sobre la fila de un proyecto la cámara se mueve al cúmulo de ese proyecto.\n\nEl cuadro de consulta muestra los vecinos más cercanos precalculados con su similitud coseno, así que no corre ningún modelo en el navegador.\n\nEl canvas se carga después del primer pintado y se pausa cuando no está visible. Con movimiento reducido, sin WebGL o en un equipo de gama baja se muestra en su lugar un SVG estático del mismo espacio. El blog usa @nuxt/content con KaTeX y Mermaid.",
        "client": "Proyecto personal",
        "category": "Portfolio / Blog técnico",
        "technologies": "Nuxt 4, Vue 3, TresJS, Three.js, GSAP + ScrollTrigger, Lenis, @nuxt/content, @nuxtjs/i18n, TypeScript, Python (sentence-transformers, UMAP), Vitest",
        "features": [
          "Espacio de embeddings del texto del propio sitio, reducido a 3D con UMAP",
          "Se arrastra para rotar; al pasar sobre la fila de un proyecto la cámara va a su cúmulo",
          "Cuadro de consulta con vecinos precalculados y similitud coseno",
          "three.js a secas: puntos instanciados y aristas entre vecinos cercanos",
          "Respaldo SVG estático para movimiento reducido, sin WebGL y equipos de gama baja",
          "Sitio estático en inglés y español",
          "Blog en Markdown con KaTeX y Mermaid"
        ]
      }
    }
  },
  {
    "id": "musycharts",
    "date": "2023",
    "tags": [
      "Vue.js",
      "Vuetify",
      "Spotify API",
      "amCharts 5",
      "OAuth 2.0"
    ],
    "featured": false,
    "cluster": "fullstack",
    "metric": null,
    "images": {
      "0": "/img/projects/musycharts-pics/0.webp",
      "1": "/img/projects/musycharts-pics/1.webp",
      "2": "/img/projects/musycharts-pics/2.webp",
      "3": "/img/projects/musycharts-pics/3.webp"
    },
    "links": {
      "live": "https://musycharts-dcdv.vercel.app/",
      "repo": "https://github.com/daiv05/musycharts-dcdv",
      "dataset": null
    },
    "translations": {
      "en": {
        "name": "MusyCharts",
        "description": "A Spotify dashboard I built to learn OAuth 2.0 properly. It paid off: I used OAuth again at my next job.",
        "longDescription": "MusyCharts connects to the Spotify API and shows your listening stats in amCharts 5 dashboards: top genres, listening habits and trends over the time ranges you pick. Users sign in with OAuth 2.0.\n\nIt's a personal project to learn API integration, OAuth and data visualization on the web. Practicing OAuth turned out well, since I worked with it at my next job.\n\nI used Vue.js and Vuetify for reactive interfaces and modular components, though you don't need a full framework for something this small. It was practice. I picked amCharts 5 because I wanted to try a library other than Chart.js. I skipped Figma and went straight to code: environment and a few views first, then OAuth, then the dashboards.\n\nLater I redesigned the whole interface, added new visualizations and improved performance.",
        "client": "Personal project",
        "category": "Data visualization",
        "technologies": "Vue.js, Vuetify, Spotify API, amCharts 5, OAuth 2.0",
        "features": [
          "Sign-in with Spotify through OAuth 2.0",
          "Top tracks and artists over time ranges you choose",
          "Genre breakdown in amCharts 5 charts",
          "Dashboard split into several views",
          "Layout that adapts to phones"
        ]
      },
      "es": {
        "name": "MusyCharts",
        "description": "Un dashboard de Spotify que hice para entender OAuth 2.0 de verdad. Valió la pena: volví a usar OAuth en mi siguiente trabajo.",
        "longDescription": "MusyCharts se conecta a la API de Spotify y muestra tus estadísticas de escucha en dashboards de amCharts 5: géneros más escuchados, hábitos y tendencias en los rangos de tiempo que elijas. Los usuarios inician sesión con OAuth 2.0.\n\nEs un proyecto personal para aprender integración de APIs, OAuth y visualización de datos en la web. Practicar OAuth salió bien, porque terminé trabajando con eso en mi siguiente trabajo.\n\nUsé Vue.js y Vuetify para tener interfaces reactivas y componentes modulares, aunque para algo tan pequeño no hace falta un framework completo. Fue para practicar. Elegí amCharts 5 porque quería probar otra librería además de Chart.js. No usé Figma y fui directo al código: primero el entorno y algunas vistas, luego OAuth y al final los dashboards.\n\nMás adelante rediseñé toda la interfaz, agregué visualizaciones nuevas y mejoré el rendimiento.",
        "client": "Proyecto personal",
        "category": "Visualización de datos",
        "technologies": "Vue.js, Vuetify, Spotify API, amCharts 5, OAuth 2.0",
        "features": [
          "Inicio de sesión con Spotify mediante OAuth 2.0",
          "Top de canciones y artistas en los rangos de tiempo que elijas",
          "Desglose de géneros en gráficos de amCharts 5",
          "Dashboard dividido en varias vistas",
          "Diseño que se adapta a teléfonos"
        ]
      }
    }
  },
  {
    "id": "carmencita",
    "date": "2023",
    "tags": [
      "Vue.js",
      "Laravel",
      "MySQL",
      "TailwindCSS",
      "REST API",
      "Sanctum"
    ],
    "featured": false,
    "cluster": "fullstack",
    "metric": null,
    "images": {
      "0": "/img/projects/carmencita-pics/0.webp",
      "1": "/img/projects/carmencita-pics/1.webp",
      "2": "/img/projects/carmencita-pics/2.webp",
      "3": "/img/projects/carmencita-pics/3.webp",
      "4": "/img/projects/carmencita-pics/4.webp",
      "5": "/img/projects/carmencita-pics/5.webp"
    },
    "links": {
      "live": null,
      "repo": "https://github.com/daiv05/carmencita_vuejs",
      "dataset": null
    },
    "translations": {
      "en": {
        "name": "Carmencita Management System",
        "description": "A custom ERP for a coastal store whose owner had to be at every sale because not every seller knew the prices. It covers inventory, invoicing, HR and delivery routes.",
        "longDescription": "A custom ERP with connected modules: inventory, invoicing, payroll and delivery routes, plus an admin dashboard with sales and inventory reports.\n\nThe store managed inventory and invoicing by hand. The owner told us not every salesperson knew the prices, so he or the assistant manager always had to be there, which caused errors and delays. They wanted all their daily operations in one system.\n\nThe frontend is Vue.js, the backend is Laravel with a REST API secured by Sanctum, the database is MySQL and the styling is TailwindCSS. We began by recording several meetings to document the business processes, then built Figma prototypes and validated each one with the client.\n\nThe modules went in phases: inventory, invoicing, HR, and last the delivery routes (they needed to register orders and then build routes by date, whichever way suited them). Key business users tested throughout. It was deployed locally in the store, and the staff got documentation and video tutorials.",
        "client": "\"Carmencita\" store & depot",
        "category": "Enterprise software",
        "technologies": "Vue.js, TailwindCSS, Laravel, MySQL, Redis",
        "features": [
          "Inventory and stock",
          "Point of sale with invoice printing",
          "Automatic payroll and HR",
          "Leave, permissions and attendance marking",
          "Delivery orders and route planning",
          "Admin dashboard with reports",
          "Basic roles and permissions, only what they needed"
        ]
      },
      "es": {
        "name": "Sistema de Gestión Carmencita",
        "description": "Un ERP a medida para una tienda costera cuyo dueño tenía que estar en cada venta porque no todos los vendedores sabían los precios. Cubre inventario, facturación, RRHH y rutas de entrega.",
        "longDescription": "Un ERP a medida con módulos conectados: inventario, facturación, planillas y rutas de entrega, más un panel administrativo con informes de ventas e inventario.\n\nLa tienda llevaba el inventario y la facturación a mano. El dueño nos contó que no todos los vendedores conocían los precios, así que siempre tenía que estar él o la subgerente, lo que causaba errores y retrasos. Querían todas sus operaciones diarias en un solo sistema.\n\nEl frontend es Vue.js, el backend es Laravel con una API REST protegida con Sanctum, la base de datos es MySQL y los estilos son TailwindCSS. Empezamos grabando varias reuniones para documentar los procesos del negocio, después hicimos prototipos en Figma y validamos cada uno con el cliente.\n\nLos módulos se entregaron por fases: inventario, facturación, RRHH y al final las rutas de entrega (necesitaban registrar pedidos y después armar rutas por fecha, como mejor les conviniera). Usuarios clave del negocio fueron probando todo el tiempo. Se desplegó de forma local en la tienda y al personal se le dio documentación y videotutoriales.",
        "client": "Tienda y Depósito \"Carmencita\"",
        "category": "Software empresarial",
        "technologies": "Vue.js, TailwindCSS, Laravel, MySQL",
        "features": [
          "Inventario y stock",
          "Punto de venta con impresión de facturas",
          "Planillas automáticas y RRHH",
          "Permisos, incapacidades y marcado de asistencia",
          "Pedidos a domicilio y armado de rutas de entrega",
          "Panel administrativo con reportes",
          "Roles y permisos básicos, lo que necesitaban"
        ]
      }
    }
  }
]

export function getProject(id: string): Project | undefined {
  return projectList.find((p) => p.id === id)
}
