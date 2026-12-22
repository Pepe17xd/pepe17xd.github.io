import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { aiTools, person, projects, recognitions, skillGroups } from '../src/data/site.ts'
import { projectPath, readProjectSlug } from '../src/routing.ts'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const styles = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
const viteConfigSource = readFileSync(new URL('../vite.config.ts', import.meta.url), 'utf8')
const publicBadge = new URL('../public/credentials/edhack-2025-habla-pro.webp', import.meta.url)

test('cada caso tiene datos suficientes y un slug único', () => {
  const slugs = projects.map((project) => project.slug)
  assert.equal(new Set(slugs).size, projects.length)
  assert.ok(projects.length >= 3 && projects.length <= 6)

  for (const project of projects) {
    for (const field of ['name', 'problem', 'solution', 'contribution', 'architecture', 'status', 'statusNote']) {
      assert.ok(project[field].trim(), `${project.slug}: falta ${field}`)
    }
    assert.ok(project.technologies.length > 0, `${project.slug}: faltan tecnologías`)
    assert.ok(project.features.length > 0, `${project.slug}: faltan funciones`)
    assert.ok(project.diagram.label && project.diagram.nodes.length >= 2, `${project.slug}: falta esquema del flujo`)
    if (project.repositoryUrl) assert.match(project.repositoryUrl, /^https:\/\/github\.com\//)
    if (project.demoUrl) assert.match(project.demoUrl, /^https:\/\//)
    if (project.metrics) assert.ok(project.metricContext?.trim(), `${project.slug}: faltan límites de las métricas`)
  }
})

test('la selección prioriza los casos previstos y conserva el alcance declarado', () => {
  assert.deepEqual(projects.map((project) => project.slug), [
    'arquifusion-corp',
    'nexus-ml-lab',
    'banana-ai-system',
    'tensor-engine',
  ])
  const nexus = projects.find((project) => project.slug === 'nexus-ml-lab')
  assert.match(nexus.statusNote, /\.plt, \.ply y datos 2D\/3D permanece en desarrollo/)
  const banana = projects.find((project) => project.slug === 'banana-ai-system')
  assert.deepEqual(banana.metrics.map((metric) => metric.value), ['99,01 %', '0,9912'])
  assert.match(banana.metricContext, /101 representantes/)
  assert.equal(banana.demoUrl, 'https://ml-platanos.vercel.app/')
  assert.match(banana.statusNote, /depende de AWS Academy/)
  assert.equal(projects[3].name, 'Tensor Engine')
  assert.deepEqual(projects.map((project) => project.repositoryUrl), [
    'https://github.com/Pepe17xd/ArquiFusion-Corp',
    'https://github.com/Pepe17xd/NEXUS',
    'https://github.com/Pepe17xd/ML_estado-de-platanos',
    'https://github.com/Pepe17xd/Tensores-en-C-',
  ])
})

test('las rutas de detalle codifican y recuperan todos los slugs', () => {
  for (const project of projects) {
    assert.equal(readProjectSlug(projectPath(project.slug)), project.slug)
  }
  assert.equal(readProjectSlug('#/proyectos/no-existe'), 'no-existe')
  assert.equal(readProjectSlug('#/proyectos/'), null)
  assert.equal(readProjectSlug('#/proyectos/nexus-ml-lab/extra'), null)
  assert.equal(readProjectSlug('#/proyectos/%E0%A4%A'), null)
})

test('el perfil conserva contacto, formación y disponibilidad', () => {
  assert.equal(person.name, 'Antony Rosales Esteban')
  assert.equal(person.degree, 'Ciencia de Datos')
  assert.equal(person.location, 'Jauja, Junín, Perú')
  assert.match(person.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  assert.ok(person.availability.includes('oportunidades remotas'))
  assert.deepEqual(person.languages.map((language) => language.level), ['Nativo', 'Básico · A2'])
})

test('competencias y herramientas de IA tienen contenido', () => {
  assert.ok(skillGroups.length > 0)
  assert.ok(skillGroups.every((group) => group.items.length > 0 && group.note.trim()))
  assert.deepEqual(aiTools.map((tool) => tool.name), ['OpenAI Codex', 'Gemini', 'Perplexity'])
  assert.equal(skillGroups.flatMap((group) => group.items).some((item) => /scrum|kanban/i.test(item)), false)
})

test('SEO, Pages y responsive respetan el destino y el idioma', () => {
  assert.match(html, /<html lang="es">/)
  assert.match(html, /Antony Rosales Esteban \| Software, Data &amp; AI/)
  assert.match(html, /https:\/\/pepe17xd\.github\.io\//)
  assert.match(styles, /min-width:\s*320px/)
  assert.match(styles, /@media \(max-width: 420px\)/)
  assert.match(styles, /prefers-reduced-motion:\s*reduce/)
})

test('ArquiFusion tiene categoría cloud, participación acotada y enlace a la app', () => {
  const arquifusion = projects.find((project) => project.slug === 'arquifusion-corp')
  assert.ok(arquifusion)
  assert.match(arquifusion.category, /Full Stack · Cloud Computing · Serverless · Agentic AI/)
  assert.match(arquifusion.contribution, /Participé.*colaborativo/)
  assert.equal(arquifusion.websiteUrl, 'https://arquifusion-corp.pages.dev/')
  assert.equal(arquifusion.demoUrl, 'https://arquifusion-corp.pages.dev/app')
  assert.equal(arquifusion.repositoryUrl, 'https://github.com/Pepe17xd/ArquiFusion-Corp')
  assert.ok(arquifusion.technologies.includes('Amazon Cognito'))
  assert.ok(arquifusion.technologies.includes('AWS Step Functions'))
  assert.ok(arquifusion.technologies.includes('Gemini'))
  assert.ok(arquifusion.technologies.includes('AURA'))
  assert.match(arquifusion.statusNote, /disponibilidad de la infraestructura académica de AWS Academy/)
  assert.equal(arquifusion.diagram.linear, false)
  assert.ok(recognitions.some((recognition) => recognition.relatedProjectSlug === arquifusion.slug))
})

test('formación y reconocimientos usan datos confirmados', () => {
  assert.equal(person.fullName, 'Antony Yonel Rosales Esteban')
  assert.equal(person.name, 'Antony Rosales Esteban')
  assert.equal(person.studentStatus, 'Estudiante becario')
  assert.equal(person.secondaryInstitution, 'Colegio de Alto Rendimiento (COAR) Junín')
  assert.equal(recognitions.length, 3)
  const edhack = recognitions.find((recognition) => recognition.title.startsWith('EDHack'))
  assert.equal(edhack?.evidencePath, undefined)
  assert.deepEqual(edhack?.competencies?.length, 5)
  const hablaPro = recognitions.find((recognition) => /Habla Pro/.test(recognition.title))
  assert.equal(hablaPro?.evidencePath, 'credentials/edhack-2025-habla-pro.webp')
  assert.match(hablaPro?.description ?? '', /Formé parte del equipo Habla Pro/)
})

test('la insignia pública es WebP optimizado y el diploma EDHack permanece textual', () => {
  assert.equal(existsSync(publicBadge), true)
  const badgeBytes = readFileSync(publicBadge)
  assert.equal(badgeBytes.toString('ascii', 0, 4), 'RIFF')
  assert.equal(badgeBytes.toString('ascii', 8, 12), 'WEBP')
  assert.ok(statSync(publicBadge).size < 100_000)
  assert.equal(existsSync(new URL('../public/credentials/edhack-2025-diploma.webp', import.meta.url)), false)
  assert.equal(existsSync(new URL('../public/logro1.jpeg', import.meta.url)), false)
  assert.equal(existsSync(new URL('../public/complemento.jpeg', import.meta.url)), false)
})

test('el currículum se mantiene independiente y no aparece en página ni README', () => {
  assert.equal(existsSync(new URL('../public/Antony_Rosales_Esteban_CV.pdf', import.meta.url)), false)
  assert.doesNotMatch(app, /\bCV\b|curr[ií]culum/i)
  assert.doesNotMatch(readme, /\bCV\b|curr[ií]culum/i)
})

test('los enlaces, la insignia pública y el modal accesible están configurados', () => {
  for (const project of projects) {
    assert.match(project.repositoryUrl, /^https:\/\/github\.com\/Pepe17xd\//)
    if (project.websiteUrl) assert.match(project.websiteUrl, /^https:\/\//)
    if (project.demoUrl) assert.match(project.demoUrl, /^https:\/\//)
  }
  assert.match(app, /import\.meta\.env\.BASE_URL/)
  assert.match(app, /target="_blank"/)
  assert.match(app, /loading="lazy"/)
  assert.match(app, /<dialog/)
  assert.match(app, /onCancel=/)
  assert.doesNotMatch(app, /__local-evidence|import\.meta\.env\.DEV|Ver evidencia local/)
  assert.match(app, /Busco oportunidades remotas para contribuir al desarrollo de soluciones tecnológicas en software, inteligencia artificial, automatización y ciencia de datos\. Abierto a prácticas profesionales y posiciones trainee o junior\./)
  assert.match(app, /disponible para trabajo remoto/)
})

test('Vite no conserva endpoints locales y bloquea recursos privados', async () => {
  const viteModule = await import('../vite.config.ts')
  const config = viteModule.default
  assert.doesNotMatch(viteConfigSource, /__local-evidence|localEvidencePlugin/)
  assert.equal(config.server.host, '127.0.0.1')
  assert.ok(config.server.fs.deny.includes('**/logros_personales/**'))
  assert.ok(config.server.fs.deny.includes('**/private/credentials/**'))
})

test('la carpeta de evidencias está ignorada y no está rastreada', () => {
  const gitignore = readFileSync(new URL('../.gitignore', import.meta.url), 'utf8')
  assert.match(gitignore, /^\/logros_personales\/$/m)
  assert.match(gitignore, /^\/private\/$/m)
})

test('dist contiene la insignia autorizada, sin documentos privados ni secretos', { skip: !existsSync(new URL('../dist/', import.meta.url)) }, () => {
  const distRoot = new URL('../dist/', import.meta.url)
  assert.equal(existsSync(new URL('credentials/edhack-2025-habla-pro.webp', distRoot)), true)
  assert.equal(existsSync(new URL('credentials/edhack-2025-diploma.webp', distRoot)), false)
  assert.equal(existsSync(new URL('Antony_Rosales_Esteban_CV.pdf', distRoot)), false)

  const filesUnder = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = new URL(entry.name, `${directory.href.endsWith('/') ? directory.href : `${directory.href}/`}`)
    return entry.isDirectory() ? filesUnder(path) : [path]
  })
  const bundleText = filesUnder(distRoot).map((path) => readFileSync(path).toString('utf8')).join('\n')
  for (const privateMarker of ['logro1.jpeg', 'complemento.jpeg', '__local-evidence', '/home/anton']) {
    assert.equal(bundleText.includes(privateMarker), false, `dist incluye el marcador privado ${privateMarker}`)
  }
  assert.doesNotMatch(bundleText, /AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]+|-----BEGIN (?:RSA )?PRIVATE KEY-----/)
})
