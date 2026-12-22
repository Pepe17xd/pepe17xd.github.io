export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  slug: string
  name: string
  category: string
  summary: string
  problem: string
  solution: string
  contribution: string
  technologies: string[]
  architecture: string
  diagram: {
    label: string
    nodes: string[]
    note: string
    linear?: boolean
  }
  features: string[]
  status: string
  statusNote: string
  repositoryUrl: string | null
  websiteUrl?: string
  demoUrl: string | null
  metrics?: ProjectMetric[]
  metricContext?: string
  selectionReason: string
}

export interface Recognition {
  title: string
  organization: string
  institution: string
  date: string
  duration?: string
  description: string
  competencies?: string[]
  relatedProjectSlug?: string
  evidencePath?: string
  evidenceAlt?: string
}

export const person = {
  name: 'Antony Rosales Esteban',
  fullName: 'Antony Yonel Rosales Esteban',
  shortName: 'Antony Rosales',
  university: 'Universidad de Ingeniería y Tecnología (UTEC)',
  degree: 'Ciencia de Datos',
  educationPeriod: '2025 — actualidad',
  cycle: 'Próximo a cursar el quinto ciclo',
  studentStatus: 'Estudiante becario',
  secondaryInstitution: 'Colegio de Alto Rendimiento (COAR) Junín',
  location: 'Jauja, Junín, Perú',
  email: 'antonyonel17@gmail.com',
  github: 'https://github.com/Pepe17xd',
  availability: 'Disponible para oportunidades remotas',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Básico · A2' },
  ],
}

export const aboutParagraphs = [
  'Me interesa comprender cómo funcionan los sistemas y transformar ideas en soluciones tecnológicas funcionales. Mi trabajo conecta el desarrollo de software, la ciencia de datos y la inteligencia artificial, con especial interés en la automatización y los sistemas inteligentes.',
  'A través de proyectos personales y colaborativos, desarrollo prototipos, experimento con nuevas tecnologías y busco validar los resultados de cada solución.',
  'Actualmente estudio Ciencia de Datos en UTEC y busco oportunidades para contribuir a proyectos tecnológicos mientras continúo fortaleciendo mis capacidades profesionales.',
]

const projectDefinitions: Project[] = [
  {
    slug: 'nexus-ml-lab',
    name: 'NEXUS ML LAB',
    category: 'Agentic AI · Machine Learning · Automatización',
    summary: 'Beta local para automatizar experimentos de Machine Learning con datos tabulares mediante un flujo de planificación, ejecución y verificación.',
    problem: 'Preparar un experimento tabular requiere perfilar datos, decidir el objetivo, comparar modelos y comprobar que los resultados correspondan a lo que se ejecutó.',
    solution: 'NEXUS recibe una instrucción y un CSV, crea un perfil de datos y coordina con LangGraph un flujo local que compara modelos, audita las salidas y genera una entrega reproducible al superar las verificaciones configuradas.',
    contribution: 'Proyecto personal. Desarrollé la beta funcional del motor local y la validé en mi entorno.',
    technologies: ['Python', 'LangGraph', 'Pandas', 'NumPy', 'Scikit-learn', 'Pydantic', 'Pytest'],
    architecture: 'Instrucción + CSV → perfilado local → Planner → grafo de LangGraph → Executor local con herramientas permitidas → pipeline de Scikit-learn → auditorías → Verifier → artefactos reproducibles. La supervisión NVIDIA es opcional; la ruta CSV predeterminada no requiere un proveedor LLM.',
    diagram: {
      label: 'Flujo de experimentación local',
      nodes: ['CSV + objetivo', 'Planner', 'Executor', 'Verifier'],
      note: 'LangGraph · Scikit-learn · artefactos reproducibles',
    },
    features: [
      'Clasificación y regresión sobre datos tabulares.',
      'Perfilado, preprocesamiento en pipeline y comparación de modelos.',
      'Selección con validación cruzada en train y evaluación sobre un holdout separado.',
      'Revisión independiente de métricas, particiones y artefactos antes de generar la entrega.',
    ],
    status: 'Beta 1.0 · CLI local',
    statusNote: 'Beta funcional validada localmente para datos tabulares. El procesamiento de archivos .plt, .ply y datos 2D/3D permanece en desarrollo y no se presenta como implementado.',
    repositoryUrl: 'https://github.com/Pepe17xd/NEXUS',
    demoUrl: null,
    selectionReason: 'Es el caso personal con mayor profundidad documentada: combina orquestación, experimentos tabulares, validación y entrega reproducible, con límites técnicos descritos.',
  },
  {
    slug: 'banana-ai-system',
    name: 'Banana AI',
    category: 'Computer Vision · Deep Learning · API REST',
    summary: 'API de inferencia para clasificar el estado visual de un plátano a partir de una imagen.',
    problem: 'Una aplicación cliente necesita convertir una fotografía en una predicción estructurada sobre el estado visual del fruto.',
    solution: 'Una API FastAPI valida la imagen, aplica controles de calidad y ejecuta un modelo TensorFlow/Keras basado en MobileNetV3Small. Devuelve la predicción como JSON y puede abstenerse cuando la imagen o la confianza no cumplen el umbral configurado.',
    contribution: 'El repositorio incluye una interfaz de pruebas desarrollada con herramientas de inteligencia artificial para demostrar el uso de la API. Mi contribución individual por archivo o commit no quedó verificada.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'MobileNetV3', 'FastAPI', 'Docker', 'AWS Academy', 'Vercel'],
    architecture: 'Interfaz de pruebas desplegada en Vercel y API REST de inferencia con FastAPI, TensorFlow/Keras y MobileNetV3. El backend depende de la disponibilidad de AWS Academy; no se atribuye un servicio AWS específico.',
    diagram: {
      label: 'Recorrido de una predicción',
      nodes: ['Imagen', 'FastAPI', 'Modelo', 'JSON'],
      note: 'MobileNetV3 · tres estados · evaluación experimental histórica',
    },
    features: [
      'Clases de salida: verde, maduro y sobre_maduro; “incierto” es una abstención operativa.',
      'Rutas documentadas: /health, /predict y /predict/esp32.',
      'Control de tamaño y verificaciones heurísticas de calidad de imagen.',
      'La interfaz de pruebas en Vercel demuestra el uso de la API; su disponibilidad no garantiza que el backend académico responda.',
      'Backend de inferencia con FastAPI y Docker, sujeto a la disponibilidad de AWS Academy.',
    ],
    status: 'Interfaz en Vercel · backend académico',
    statusNote: 'La aplicación web está desplegada en Vercel. El backend de inferencia depende de AWS Academy, por lo que el frontend puede abrir aunque la API no esté disponible. Las métricas son históricas y no representan rendimiento de producción.',
    repositoryUrl: 'https://github.com/Pepe17xd/ML_estado-de-platanos',
    demoUrl: 'https://ml-platanos.vercel.app/',
    metrics: [
      { label: 'Accuracy histórica', value: '99,01 %' },
      { label: 'Macro F1 histórico', value: '0,9912' },
    ],
    metricContext: 'El README atribuye estas métricas a 100 aciertos de 101 representantes de una reserva histórica usada durante el desarrollo. No es una evaluación independiente ni una garantía de rendimiento en producción; el registro detallado no está versionado.',
    selectionReason: 'Presenta un recorrido aplicado entre visión artificial, API y contenedores. Las métricas se muestran con su tamaño y contexto experimental.',
  },
  {
    slug: 'arquifusion-corp',
    name: 'ArquiFusion Corp',
    category: 'Full Stack · Cloud Computing · Serverless · Agentic AI',
    summary: 'Plataforma colaborativa de inteligencia operativa para la gestión de flotas, incidencias, mantenimiento, inventario y coordinación de operaciones.',
    problem: 'Las operaciones de flota requieren reunir incidencias y coordinar su atención entre personas y sistemas de apoyo.',
    solution: 'El equipo construyó una plataforma de inteligencia operativa con un backend serverless, servicios de autenticación y orquestación, procesamiento inteligente con Gemini y un núcleo de agentes AURA.',
    contribution: 'Participé en flujos de agentes inteligentes, frontend y backend como integrante del equipo colaborativo. No atribuyo el desarrollo completo del sistema a mi trabajo individual.',
    technologies: ['Frontend', 'Amazon Cognito', 'AWS Step Functions', 'Gemini', 'AURA', 'AWS Academy', 'Cloudflare Pages'],
    architecture: 'Frontend desplegado en Cloudflare Pages. Backend serverless sobre infraestructura de AWS Academy; se confirmaron Amazon Cognito, AWS Step Functions, servicios Gemini y el núcleo de agentes AURA. Se listan como componentes sin sugerir un orden ni relaciones internas no documentadas.',
    diagram: {
      label: 'Componentes confirmados · relaciones no especificadas',
      nodes: ['Frontend · Cloudflare Pages', 'Backend · serverless', 'Amazon Cognito', 'AWS Step Functions', 'Gemini', 'Núcleo de agentes AURA'],
      linear: false,
      note: 'Hackathon UTEC 2026-2 · recursos AWS Academy',
    },
    features: [
      'Gestión de flotas, incidencias, mantenimiento, inventario y coordinación operativa.',
      'Backend serverless con Amazon Cognito y AWS Step Functions entre los componentes confirmados.',
      'Procesamiento inteligente mediante servicios Gemini y el núcleo de agentes AURA.',
      'Frontend desplegado en Cloudflare Pages.',
    ],
    status: 'Hackathon interno · UTEC · ciclo 2026-2',
    statusNote: 'Estos detalles técnicos fueron confirmados por mí, pero no pude contrastar el repositorio ni la aplicación durante esta sesión porque GitHub y el dominio no resolvieron. No es un producto comercial y no se presupone que los datos representen maquinaria real. El funcionamiento de algunas funcionalidades depende de la disponibilidad de la infraestructura académica de AWS Academy.',
    repositoryUrl: 'https://github.com/Pepe17xd/ArquiFusion-Corp',
    websiteUrl: 'https://arquifusion-corp.pages.dev/',
    demoUrl: 'https://arquifusion-corp.pages.dev/app',
    selectionReason: 'Es el caso colaborativo que conecta producto, agentes, desarrollo full stack y cloud, con una contribución individual declarada y acotada.',
  },
  {
    slug: 'tensor-engine',
    name: 'Tensor Engine',
    category: 'C++ · Cómputo numérico',
    summary: 'Implementación de estructuras tensoriales multidimensionales y operaciones matemáticas en C++.',
    problem: 'Las redes neuronales dependen de estructuras y operaciones numéricas que conviene comprender más allá de una biblioteca de alto nivel.',
    solution: 'El proyecto implementa una clase Tensor con memoria dinámica, operaciones matemáticas y vistas que permiten reinterpretar dimensiones sin copiar los datos.',
    contribution: 'Proyecto personal publicado en mi cuenta. El README y el código describen la implementación y sus operaciones.',
    technologies: ['C++', 'Programación orientada a objetos', 'Memoria dinámica', 'Álgebra matricial'],
    architecture: 'Clase Tensor con almacenamiento dinámico → operaciones por elemento y matriciales → transformaciones polimórficas como ReLU y Sigmoid.',
    diagram: {
      label: 'Operaciones tensoriales',
      nodes: ['Tensor', 'View', 'Matmul', 'Activación'],
      note: 'Hasta 3 dimensiones · gestión dinámica de memoria',
    },
    features: [
      'Tensores de hasta tres dimensiones, con constructores y asignaciones de copia y movimiento.',
      'Suma, resta, multiplicación elemento a elemento y multiplicación escalar.',
      'Operaciones matmul, dot, concat, view y unsqueeze.',
      'Funciones ReLU y Sigmoid aplicadas mediante transformaciones.',
    ],
    status: 'Implementación C++ publicada',
    statusNote: 'El README documenta las operaciones disponibles. No se presenta como biblioteca de producción ni como framework completo de redes neuronales.',
    repositoryUrl: 'https://github.com/Pepe17xd/Tensores-en-C-',
    demoUrl: null,
    selectionReason: 'Demuestra trabajo de bajo nivel con memoria, semántica de copia y movimiento, vistas y operaciones matriciales, complementando los proyectos de IA de alto nivel.',
  },
]

const projectOrder = ['arquifusion-corp', 'nexus-ml-lab', 'banana-ai-system', 'tensor-engine']
export const projects = projectDefinitions
  .filter((project) => projectOrder.includes(project.slug))
  .sort((first, second) => projectOrder.indexOf(first.slug) - projectOrder.indexOf(second.slug))

export const skillGroups = [
  {
    title: 'Programación',
    items: ['Python', 'C++', 'JavaScript', 'TypeScript'],
    note: 'Lenguajes presentes en proyectos personales, académicos y colaborativos.',
  },
  {
    title: 'Desarrollo de software',
    items: ['React', 'FastAPI', 'APIs REST', 'Fundamentos de microservicios'],
    note: 'Práctica aplicada a interfaces, servicios y organización de aplicaciones.',
  },
  {
    title: 'Inteligencia artificial',
    items: ['LangGraph', 'LangChain', 'TensorFlow', 'Keras', 'Scikit-learn'],
    note: 'Experimentación con flujos de agentes, modelos y aprendizaje automático.',
  },
  {
    title: 'Datos',
    items: ['Pandas', 'NumPy', 'SQL básico'],
    note: 'Herramientas para preparar, explorar y trabajar con datos.',
  },
  {
    title: 'Infraestructura y herramientas',
    items: ['Docker', 'AWS Academy', 'Linux', 'Git', 'GitHub'],
    note: 'Herramientas utilizadas en proyectos, desarrollo y despliegues académicos.',
  },
]

export const aiTools = [
  { name: 'OpenAI Codex', use: 'Apoyo para explorar alternativas, trabajar con código y revisar cambios que luego procuro entender.' },
  { name: 'Gemini', use: 'Apoyo para investigar temas y contrastar información.' },
  { name: 'Perplexity', use: 'Apoyo para encontrar fuentes y orientar la investigación.' },
]

export const recognitions: Recognition[] = [
  {
    title: 'Hackathon de Cloud Computing — UTEC',
    organization: 'Universidad de Ingeniería y Tecnología (UTEC)',
    institution: 'Curso de Cloud Computing',
    date: 'Ciclo 2026-2',
    description: 'Reconocimiento por destacada participación en el hackathon interno, con trabajo de diseño y desarrollo de una solución basada en conceptos de arquitectura serverless.',
    relatedProjectSlug: 'arquifusion-corp',
  },
  {
    title: 'EDHack — Inteligencia artificial aplicada a la educación',
    organization: 'AIdea',
    institution: 'Universidad de Ingeniería y Tecnología (UTEC)',
    date: '16 de agosto de 2025',
    duration: '10 horas',
    description: 'Taller intensivo de prototipado y diseño de soluciones con inteligencia artificial para el ámbito educativo.',
    competencies: [
      'Prototipado ágil con inteligencia artificial',
      'Diseño centrado en el usuario',
      'Validación problema-solución',
      'Diseño colaborativo multidisciplinario',
      'Definición iterativa del problema',
    ],
  },
  {
    title: 'Mejor uso de la IA — Habla Pro',
    organization: 'EDHack 2025',
    institution: 'AIdea · UTEC',
    date: '16 de agosto de 2025',
    description: 'Formé parte del equipo Habla Pro, que recibió el reconocimiento al mejor uso de la inteligencia artificial durante EDHack 2025.',
    evidencePath: 'credentials/edhack-2025-habla-pro.webp',
    evidenceAlt: 'Insignia grupal EDHack 2025: Mejor uso de la IA, equipo Habla Pro.',
  },
]
