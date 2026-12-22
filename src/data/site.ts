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
  }
  features: string[]
  status: string
  statusNote: string
  repositoryUrl: string | null
  demoUrl: string | null
  metrics?: ProjectMetric[]
  metricContext?: string
  selectionReason: string
}

export const person = {
  name: 'Antony Rosales Esteban',
  shortName: 'Antony Rosales',
  university: 'Universidad de Ingeniería y Tecnología (UTEC)',
  degree: 'Ciencia de Datos',
  educationPeriod: '2025 — actualidad',
  cycle: 'Próximo a cursar el quinto ciclo',
  location: 'Jauja, Junín, Perú',
  email: 'antonyonel17@gmail.com',
  github: 'https://github.com/Pepe17xd',
  availability: 'Disponible para oportunidades remotas',
  cvPath: null as string | null,
  cvFilePath: 'public/Antony_Rosales_Esteban_CV.pdf',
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

export const projects: Project[] = [
  {
    slug: 'nexus-ml-lab',
    name: 'NEXUS ML LAB',
    category: 'Agentes · Machine Learning',
    summary: 'Una beta local que organiza experimentos de aprendizaje automático tabular en un flujo de planificación, ejecución y verificación.',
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
    statusNote: 'La beta documentada se concentra en CSV y no incluye interfaz web, servicio HTTP ni despliegue AWS. El soporte para .plt, .ply y datos 2D/3D está en desarrollo.',
    repositoryUrl: 'https://github.com/Pepe17xd/NEXUS',
    demoUrl: null,
    selectionReason: 'Es el caso personal con mayor profundidad documentada: combina orquestación, experimentos tabulares, validación y entrega reproducible, con límites técnicos descritos.',
  },
  {
    slug: 'banana-ai-system',
    name: 'Banana AI',
    category: 'Visión artificial · Deep learning',
    summary: 'API de inferencia para clasificar el estado visual de un plátano a partir de una imagen.',
    problem: 'Una aplicación cliente necesita convertir una fotografía en una predicción estructurada sobre el estado visual del fruto.',
    solution: 'Una API FastAPI valida la imagen, aplica controles de calidad y ejecuta un modelo TensorFlow/Keras basado en MobileNetV3Small. Devuelve la predicción como JSON y puede abstenerse cuando la imagen o la confianza no cumplen el umbral configurado.',
    contribution: 'Repositorio público en mi cuenta. La documentación y el código describen el sistema; el reparto individual por archivo o commit no quedó verificado en esta revisión.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'MobileNetV3Small', 'FastAPI', 'Docker'],
    architecture: 'Cliente HTTP → API FastAPI → validación de imagen y control de calidad → preprocesamiento RGB → MobileNetV3Small → calibración y decisión → respuesta JSON.',
    diagram: {
      label: 'Recorrido de una predicción',
      nodes: ['Imagen', 'FastAPI', 'Modelo', 'JSON'],
      note: 'MobileNetV3Small · tres estados · opción de abstención',
    },
    features: [
      'Clases de salida: verde, maduro y sobre_maduro; “incierto” es una abstención operativa.',
      'Rutas documentadas: /health, /predict y /predict/esp32.',
      'Control de tamaño y verificaciones heurísticas de calidad de imagen.',
      'Ejecución local mediante Docker Compose; el firmware ESP32-CAM no está incluido.',
    ],
    status: 'API local documentada',
    statusNote: 'El README describe una API local contenerizada para linux/amd64. No incluye firmware ESP32-CAM ni acredita un despliegue remoto en producción.',
    repositoryUrl: 'https://github.com/Pepe17xd/ML_estado-de-platanos',
    demoUrl: null,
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
    category: 'Hackathon colaborativo · Full stack',
    summary: 'Plataforma para centralizar incidencias de maquinaria y facilitar su atención por personal mecánico.',
    problem: 'El equipo buscó reunir las incidencias de maquinaria en un punto de consulta que ayudara a organizar su atención por parte del personal mecánico.',
    solution: 'Durante el hackathon, el equipo construyó una plataforma de gestión de incidencias e incorporó flujos con agentes inteligentes como apoyo al proceso.',
    contribution: 'Participé en el desarrollo de flujos de agentes inteligentes y en tareas de frontend y backend. El proyecto fue colaborativo.',
    technologies: ['Agentes inteligentes', 'Frontend', 'Backend', 'AWS Academy'],
    architecture: 'Flujo funcional descrito: registro y centralización de una incidencia → apoyo de flujos de agentes inteligentes → atención por personal mecánico. Los frameworks y componentes internos no se pudieron contrastar en la sesión actual.',
    diagram: {
      label: 'Atención de incidencias',
      nodes: ['Incidencia', 'Agentes', 'Equipo mecánico'],
      note: 'Hackathon · trabajo de equipo · despliegue mediante AWS Academy',
    },
    features: [
      'Gestión y centralización de incidencias de maquinaria.',
      'Flujos de agentes inteligentes desarrollados durante el hackathon.',
      'Participación en frontend y backend.',
      'Despliegue realizado mediante AWS Academy.',
    ],
    status: 'Proyecto colaborativo de hackathon',
    statusNote: 'La página pública del repositorio no estuvo accesible desde esta sesión. Esta ficha se limita a los detalles que proporcioné; no atribuye frameworks, métricas ni componentes internos.',
    repositoryUrl: 'https://github.com/Pepe17xd/ArquiFusion-Corp',
    demoUrl: null,
    selectionReason: 'Aporta evidencia de colaboración en un producto digital y reúne experiencia práctica en agentes, frontend, backend y despliegue académico.',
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
  {
    slug: 'aed-articulaciones',
    name: 'Puntos de articulación en grafos',
    category: 'Proyecto académico · Algoritmos',
    summary: 'Implementación de DFS de Tarjan que registra y valida su recorrido antes de convertirlo en una animación educativa.',
    problem: 'Explicar qué vértices conectan partes de un grafo requiere mostrar tanto la lógica del algoritmo como la evolución de su recorrido.',
    solution: 'El programa ejecuta DFS de Tarjan, valida los eventos generados y usa esa traza para producir una animación con Manim Community.',
    contribution: 'Proyecto colaborativo de dos integrantes. El README me identifica como miembro, pero no distribuye el trabajo por persona.',
    technologies: ['Python 3.11', 'DFS de Tarjan', 'Manim Community', 'LaTeX'],
    architecture: 'Grafo → run_tarjan (tin / low) → eventos deterministas → validador de traza → escenas Manim.',
    diagram: {
      label: 'Del algoritmo a la explicación',
      nodes: ['Grafo', 'Tarjan', 'Traza', 'Manim'],
      note: 'Bosque DFS · O(V + E)',
    },
    features: [
      'Procesamiento de grafos conexos y desconectados en O(V + E).',
      'Traza determinista que registra eventos del algoritmo.',
      'Rechazo documentado de lazos y aristas paralelas.',
      'El repositorio incluye un video 720p30 y un informe PDF.',
    ],
    status: 'Entrega académica publicada',
    statusNote: 'El README registra una comprobación en Windows 11 con Python 3.11.9, Manim Community 0.21.0 y PyAV. No ejecuté el código durante la auditoría.',
    repositoryUrl: 'https://github.com/Pepe17xd/AED-Articulaciones-Proyecto',
    demoUrl: null,
    selectionReason: 'Ofrece un caso académico acotado y verificable sobre algoritmos, estructuras de datos y visualización técnica.',
  },
]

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
