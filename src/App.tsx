import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  Building2,
  CalendarDays,
  Check,
  Clock3,
  Cloud,
  Code2,
  Cpu,
  Database,
  Github,
  GraduationCap,
  Languages,
  Layers3,
  MapPin,
  Moon,
  Sun,
  Workflow,
} from 'lucide-react'
import { aboutParagraphs, aiTools, person, projects, recognitions, skillGroups, type Project, type Recognition } from './data/site'
import { projectPath, readProjectSlug } from './routing'

type Theme = 'light' | 'dark'
const currentYear = new Date().getFullYear()
const homeTitle = `${person.name} | Software, Data & AI`
const homeDescription = 'Portafolio profesional de Antony Rosales Esteban: proyectos de software, ciencia de datos, inteligencia artificial y automatización.'

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem('antony-portfolio-theme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const nextTheme = theme === 'dark' ? 'claro' : 'oscuro'
  return (
    <button className="theme-button" type="button" onClick={onToggle} aria-label={`Cambiar a modo ${nextTheme}`} title={`Cambiar a modo ${nextTheme}`}>
      {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      <span>{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
    </button>
  )
}

function Header({ theme, onToggle, detail = false }: { theme: Theme; onToggle: () => void; detail?: boolean }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#/" aria-label={`${person.fullName}, inicio`}>
          <span className="wordmark-name">Antony Rosales Esteban</span>
        </a>
        {detail ? (
          <a className="header-back" href="#/"><ArrowLeft size={17} aria-hidden="true" /> Volver al portafolio</a>
        ) : (
          <nav className="main-nav" aria-label="Navegación principal">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#competencias">Competencias</a>
            <a href="#formacion">Formación</a>
            <a href="#reconocimientos">Reconocimientos</a>
            <a href="#contacto">Contacto</a>
          </nav>
        )}
        <ThemeButton theme={theme} onToggle={onToggle} />
      </div>
    </header>
  )
}

function HeroTrace() {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className="hero-art"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.24, ease: [0.2, 0.65, 0.3, 1] }}
    >
      <div className="hero-art-heading"><span>Un flujo de trabajo</span><Workflow size={18} aria-hidden="true" /></div>
      <svg className="hero-trace" viewBox="0 0 540 370" fill="none" role="img" aria-labelledby="trace-title trace-description">
        <title id="trace-title">Esquema conceptual de trabajo con datos</title>
        <desc id="trace-description">Un recorrido conceptual conecta datos de entrada, planificación, ejecución y verificación. No representa resultados de un experimento.</desc>
        <path className="trace-grid" d="M0 74H540M0 148H540M0 222H540M0 296H540M90 0V370M180 0V370M270 0V370M360 0V370M450 0V370" />
        <path className="trace-ghost" d="M38 285H148C182 285 176 104 218 104H322C366 104 356 252 404 252H510" />
        <motion.path
          className="trace-main"
          d="M38 285H148C182 285 176 104 218 104H322C366 104 356 252 404 252H510"
          initial={reducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.15, delay: reducedMotion ? 0 : 0.36, ease: 'easeInOut' }}
        />
        <path className="trace-branch" d="M322 104H386C415 104 412 47 447 47H510" />
        <circle className="trace-node" cx="148" cy="285" r="8" />
        <circle className="trace-node trace-node-main" cx="218" cy="104" r="9" />
        <circle className="trace-node" cx="322" cy="104" r="8" />
        <circle className="trace-node" cx="404" cy="252" r="8" />
        <circle className="trace-node trace-node-small" cx="447" cy="47" r="6" />
      </svg>
      <div className="trace-labels" aria-hidden="true">
        <span>Entrada</span><span>Proceso</span><span>Revisión</span>
      </div>
      <p className="hero-art-note">Esquema conceptual · no representa métricas</p>
    </motion.div>
  )
}

function ProjectDiagram({ project }: { project: Project }) {
  const linear = project.diagram.linear !== false
  return (
    <div className={`case-diagram diagram-${project.slug}`} role="img" aria-label={`${project.diagram.label}: ${project.diagram.nodes.join(', ')}`}>
      <div className="diagram-topline"><span>{project.diagram.label}</span><Workflow size={17} aria-hidden="true" /></div>
      <div className={`diagram-route${linear ? '' : ' diagram-components'}`}>
        {project.diagram.nodes.map((node, index) => (
          <div className="diagram-route-item" key={node}>
            <span className="diagram-node-mark" aria-hidden="true">{index === 0 ? '●' : '○'}</span>
            <span>{node}</span>
            {linear && index < project.diagram.nodes.length - 1 && <ArrowRight className="diagram-arrow" size={18} aria-hidden="true" />}
          </div>
        ))}
      </div>
      <div className="diagram-footer"><span className="diagram-pulse" />{project.diagram.note}</div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const spotlight = project.slug === 'arquifusion-corp'
  return (
    <article className={`project-card project-card-${index + 1}${index === 0 ? ' project-card-featured' : ''}${spotlight ? ' project-card-spotlight' : ''}`}>
      <div className="project-card-copy">
        <div className="project-card-meta"><span>{project.category}</span><span className="project-status"><i aria-hidden="true" />{project.status}</span></div>
        <h3><a href={projectPath(project.slug)}>{project.name}<ArrowUpRight size={24} aria-hidden="true" /></a></h3>
        <p className="project-summary">{project.summary}</p>
        <div className="project-participation"><span>Mi participación</span><p>{project.contribution}</p></div>
        {project.metrics && <div className="project-metrics" aria-label={`Resultados experimentales de ${project.name}`}>
          {project.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
          {project.metricContext && <p>{project.metricContext}</p>}
        </div>}
        <ul className="technology-list" aria-label={`Tecnologías y áreas de ${project.name}`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-actions">
          <a className="case-link" href={projectPath(project.slug)}>Ver caso de estudio <ArrowDownRight size={17} aria-hidden="true" /></a>
          {project.websiteUrl && <a className="demo-link" href={project.websiteUrl} target="_blank" rel="noreferrer">Visitar sitio web <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {project.demoUrl && <a className="demo-link" href={project.demoUrl} target="_blank" rel="noreferrer">Explorar aplicación <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {project.repositoryUrl && <a className="repo-link" href={project.repositoryUrl} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> Ver código fuente <ArrowUpRight size={14} aria-hidden="true" /></a>}
        </div>
      </div>
      <ProjectDiagram project={project} />
    </article>
  )
}

function evidenceSource(recognition: Recognition): string | null {
  return recognition.evidencePath ? `${import.meta.env.BASE_URL}${recognition.evidencePath}` : null
}

function RecognitionCard({ recognition, onOpenEvidence }: {
  recognition: Recognition
  onOpenEvidence: (recognition: Recognition) => void
}) {
  const relatedProject = recognition.relatedProjectSlug ? projects.find((project) => project.slug === recognition.relatedProjectSlug) : undefined
  const source = evidenceSource(recognition)

  return (
    <article className={`recognition-card${recognition.relatedProjectSlug ? ' recognition-card-related' : ''}`}>
      <div className="recognition-card-top">
        <span className="recognition-symbol" aria-hidden="true"><Award size={21} /></span>
        <span className="recognition-date"><CalendarDays size={15} aria-hidden="true" />{recognition.date}</span>
      </div>
      <h3>{recognition.title}</h3>
      <div className="recognition-institutions">
        <span><Building2 size={15} aria-hidden="true" />{recognition.organization}</span>
        <span>{recognition.institution}</span>
        {recognition.duration && <span><Clock3 size={15} aria-hidden="true" />{recognition.duration}</span>}
      </div>
      <p className="recognition-description">{recognition.description}</p>
      {recognition.competencies && <ul className="recognition-competencies">
        {recognition.competencies.map((competency) => <li key={competency}>{competency}</li>)}
      </ul>}
      {source && <button className="recognition-evidence" type="button" onClick={() => onOpenEvidence(recognition)} aria-label={`Ampliar imagen: ${recognition.title}`}>
        <img src={source} alt={recognition.evidenceAlt ?? `Evidencia de ${recognition.title}`} loading="lazy" decoding="async" />
        <span>Ampliar insignia</span>
      </button>}
      <div className="recognition-actions">
        {relatedProject && <a className="recognition-project-link" href={projectPath(relatedProject.slug)}>Vinculado a {relatedProject.name} <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>
    </article>
  )
}

function EvidenceDialog({ recognition, onClose }: { recognition: Recognition | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (recognition && !dialog.open) dialog.showModal()
    if (!recognition && dialog.open) dialog.close()
  }, [recognition])

  const source = recognition ? evidenceSource(recognition) : null

  return (
    <dialog
      className="evidence-dialog"
      ref={dialogRef}
      aria-labelledby="evidence-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClose={onClose}
    >
      <div className="evidence-dialog-content">
        <div className="evidence-dialog-heading">
          <div><span>Reconocimiento</span><h2 id="evidence-dialog-title">{recognition?.title}</h2></div>
          <button className="evidence-close" type="button" onClick={onClose} autoFocus aria-label="Cerrar evidencia">×</button>
        </div>
        {source && <img src={source} alt={recognition?.evidenceAlt ?? recognition?.title ?? 'Insignia del reconocimiento'} />}
      </div>
    </dialog>
  )
}

function Home({ onOpenEvidence }: { onOpenEvidence: (recognition: Recognition) => void }) {
  const reducedMotion = useReducedMotion()
  return (
    <>
      <main id="contenido">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <motion.div
              className="hero-copy-inner"
              initial={reducedMotion ? false : { opacity: 0, y: 13 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.58, ease: [0.2, 0.65, 0.3, 1] }}
            >
              <p className="hero-identity">{person.location}</p>
              <h1 id="hero-title"><span>Antony</span><span>Rosales</span><span>Esteban</span></h1>
              <p className="hero-kicker">Software. Datos. Inteligencia artificial.</p>
              <p className="hero-statement">Construyo soluciones digitales que conectan software, datos e inteligencia artificial para resolver problemas reales.</p>
              <p className="hero-availability"><span aria-hidden="true" />{person.availability}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#proyectos">Explorar proyectos <ArrowDownRight size={18} aria-hidden="true" /></a>
                <a className="button button-quiet" href="#contacto">Contactar <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </motion.div>
          </div>
          <HeroTrace />
          <a href="#sobre-mi" className="hero-scroll">Bajar para conocer el trabajo <span aria-hidden="true" /></a>
        </section>

        <section className="intro-line" aria-label="Áreas de interés">
          <div className="shell intro-line-inner"><span>Software</span><i aria-hidden="true" /><span>Datos</span><i aria-hidden="true" /><span>Inteligencia artificial</span><i aria-hidden="true" /><span>Automatización</span></div>
        </section>

        <section className="section about-section shell" id="sobre-mi" aria-labelledby="about-title">
          <div className="section-intro">
            <span className="section-index">Sobre mí</span>
            <h2 id="about-title">Aprendo construyendo soluciones que se puedan explicar y comprobar.</h2>
          </div>
          <div className="about-grid">
            <div className="about-body">
              {aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="about-principles" aria-label="Mi forma de trabajar">
              <p><span>Entender</span> el problema antes de elegir herramientas.</p>
              <p><span>Construir</span> una solución que pueda probar y explicar.</p>
              <p><span>Comunicar</span> qué está hecho y qué sigue pendiente.</p>
            </div>
          </div>
        </section>

        <section className="projects-section" id="proyectos" aria-labelledby="projects-title">
          <div className="shell">
            <div className="projects-heading">
              <div><span className="section-index">Trabajo seleccionado</span><h2 id="projects-title">Ideas convertidas en sistemas.</h2></div>
              <p>Casos personales, académicos y colaborativos. En cada uno se distinguen el problema, la solución, la arquitectura y mi participación.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
            </div>
            <p className="projects-footnote"><span aria-hidden="true" />Las métricas, funciones en desarrollo y límites se muestran con su contexto en cada caso.</p>
          </div>
        </section>

        <section className="section skills-section shell" id="competencias" aria-labelledby="skills-title">
          <div className="section-intro skills-intro">
            <span className="section-index">Competencias</span>
            <h2 id="skills-title">Base técnica en desarrollo.</h2>
            <p>Áreas que trabajo desde la formación y la práctica. No representan porcentajes ni niveles de dominio.</p>
          </div>
          <div className="skills-list">
            {skillGroups.map((group, index) => {
              const icons = [Braces, Code2, Cpu, Database, Cloud]
              const Icon = icons[index] ?? Layers3
              return (
                <article className="skill-row" key={group.title}>
                  <div className="skill-row-heading"><Icon size={21} aria-hidden="true" /><h3>{group.title}</h3></div>
                  <div><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul><p>{group.note}</p></div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="ai-section" aria-labelledby="ai-title">
          <div className="shell ai-layout">
            <div className="ai-intro"><span className="section-index">Desarrollo asistido</span><h2 id="ai-title">Uso herramientas de IA con criterio y revisión.</h2><p>Me ayudan a investigar, explorar alternativas y trabajar con código. Reviso sus respuestas, contrasto la información y procuro entender los cambios que incorporo.</p></div>
            <div className="ai-tools">
              {aiTools.map((tool) => <div className="ai-tool" key={tool.name}><span className="ai-tool-mark" aria-hidden="true" /><div><h3>{tool.name}</h3><p>{tool.use}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="section education-section shell" id="formacion" aria-labelledby="education-title">
          <div className="education-card">
            <div className="education-icon"><GraduationCap size={25} aria-hidden="true" /></div>
            <div className="education-copy"><span className="section-index">Formación</span><h2 id="education-title">Ciencia de Datos</h2><p>{person.university}</p><span className="education-cycle">{person.cycle}</span><span className="education-secondary">{person.secondaryInstitution}</span></div>
            <div className="education-period"><span>Periodo</span><strong>{person.educationPeriod}</strong><span className="education-status"><i aria-hidden="true" />En curso</span></div>
          </div>
          <p className="education-scholarship"><Award size={16} aria-hidden="true" />{person.studentStatus}</p>
          <div className="language-row" aria-label="Idiomas">
            <span><Languages size={17} aria-hidden="true" /> Idiomas</span>
            {person.languages.map((language) => <p key={language.name}><strong>{language.name}</strong><small>{language.level}</small></p>)}
          </div>
        </section>

        <section className="recognitions-section" id="reconocimientos" aria-labelledby="recognitions-title">
          <div className="shell">
            <div className="recognitions-heading">
              <div><span className="section-index">Reconocimientos y formación complementaria</span><h2 id="recognitions-title">Más allá del código.</h2></div>
              <p>Experiencias de aprendizaje y trabajo colaborativo que complementan mi formación en Ciencia de Datos.</p>
            </div>
            <div className="recognitions-grid">
              {recognitions.map((recognition) => <RecognitionCard key={recognition.title} recognition={recognition} onOpenEvidence={onOpenEvidence} />)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="shell contact-layout">
            <div className="contact-copy"><span className="section-index">Contacto</span><h2 id="contact-title">Hablemos de tu próximo proyecto.</h2><p>Busco oportunidades remotas para contribuir al desarrollo de soluciones tecnológicas en software, inteligencia artificial, automatización y ciencia de datos. Abierto a prácticas profesionales y posiciones trainee o junior.</p></div>
            <div className="contact-panel">
              <a className="contact-email" href={`mailto:${person.email}`}><span>{person.email}</span><ArrowUpRight size={21} aria-hidden="true" /></a>
              <a className="contact-github" href={person.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              <span className="contact-location"><MapPin size={17} aria-hidden="true" /> {person.location} · disponible para trabajo remoto</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  const reducedMotion = useReducedMotion()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    headingRef.current?.focus({ preventScroll: true })
  }, [project.slug])

  return (
    <>
      <motion.main
        id="contenido"
        className="detail-page"
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
      >
        <div className="shell detail-shell">
          <a className="back-link" href="#/"><ArrowLeft size={17} aria-hidden="true" /> Volver al portafolio</a>
          <header className="detail-header">
            <div className="detail-header-meta"><span className="section-index">{project.category}</span><span className="project-status"><i aria-hidden="true" />{project.status}</span></div>
            <h1 ref={headingRef} tabIndex={-1}>{project.name}</h1>
            <p>{project.summary}</p>
            <ul className="technology-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </header>
          <ProjectDiagram project={project} />
          <div className="detail-content-grid">
            <section className="detail-block"><span className="detail-label">El contexto</span><h2>Problema</h2><p>{project.problem}</p></section>
            <section className="detail-block"><span className="detail-label">La respuesta</span><h2>Solución</h2><p>{project.solution}</p></section>
            <section className="detail-block"><span className="detail-label">Mi trabajo</span><h2>Participación</h2><p>{project.contribution}</p></section>
            <section className="detail-block detail-architecture"><span className="detail-label">Cómo se organiza</span><h2>Arquitectura</h2><p>{project.architecture}</p></section>
          </div>
          <section className="detail-features" aria-labelledby="features-title">
            <div><span className="detail-label">Alcance actual</span><h2 id="features-title">Funciones</h2></div>
            <ul>{project.features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}</ul>
          </section>
          {project.metrics && <section className="detail-metrics" aria-labelledby="metrics-title">
            <div><span className="detail-label">Evaluación reportada</span><h2 id="metrics-title">Resultados experimentales</h2></div>
            <div className="detail-metric-values">{project.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
            {project.metricContext && <p>{project.metricContext}</p>}
          </section>}
          <aside className="detail-status"><span className="status-mark" aria-hidden="true" /><div><h2>Estado · {project.status}</h2><p>{project.statusNote}</p></div></aside>
          <div className="detail-links">
            {project.websiteUrl && <a className="button button-secondary" href={project.websiteUrl} target="_blank" rel="noreferrer">Visitar sitio web <ArrowUpRight size={15} aria-hidden="true" /></a>}
            {project.demoUrl && <a className="button button-primary" href={project.demoUrl} target="_blank" rel="noreferrer">Explorar aplicación <ArrowUpRight size={15} aria-hidden="true" /></a>}
            {project.repositoryUrl && <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> Ver código fuente <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        </div>
      </motion.main>
      <Footer />
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="footer-name" href="#/" aria-label={`${person.fullName}, inicio`}>Antony Rosales Esteban</a>
        <span>Portafolio personal · {currentYear}</span>
        <a className="footer-top" href="#contenido">Volver arriba <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => storedTheme() ?? 'dark')
  const [projectSlug, setProjectSlug] = useState(() => readProjectSlug(window.location.hash))
  const [openRecognition, setOpenRecognition] = useState<Recognition | null>(null)

  useEffect(() => {
    const syncRoute = () => setProjectSlug(readProjectSlug(window.location.hash))
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0d1117' : '#f7f9fc')
    try {
      window.localStorage.setItem('antony-portfolio-theme', theme)
    } catch {
      // El selector sigue disponible durante la sesión aunque el navegador bloquee el almacenamiento.
    }
  }, [theme])

  const activeProject = projects.find((project) => project.slug === projectSlug)

  useEffect(() => {
    const title = activeProject ? `${activeProject.name} | ${person.shortName}` : homeTitle
    const description = activeProject?.summary ?? homeDescription
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
    if (projectSlug && !activeProject) window.location.hash = '#/'
  }, [activeProject, projectSlug])

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header theme={theme} onToggle={toggleTheme} detail={Boolean(activeProject)} />
      {activeProject ? <ProjectDetail project={activeProject} /> : <Home onOpenEvidence={setOpenRecognition} />}
      <EvidenceDialog recognition={openRecognition} onClose={() => setOpenRecognition(null)} />
    </>
  )
}
