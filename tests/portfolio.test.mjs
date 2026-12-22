import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { aiTools, person, projects, skillGroups } from '../src/data/site.ts'
import { projectPath, readProjectSlug } from '../src/routing.ts'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const styles = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')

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
    'nexus-ml-lab',
    'banana-ai-system',
    'arquifusion-corp',
    'tensor-engine',
    'aed-articulaciones',
  ])
  const nexus = projects.find((project) => project.slug === 'nexus-ml-lab')
  assert.match(nexus.statusNote, /\.plt, \.ply y datos 2D\/3D está en desarrollo/)
  const banana = projects.find((project) => project.slug === 'banana-ai-system')
  assert.deepEqual(banana.metrics.map((metric) => metric.value), ['99,01 %', '0,9912'])
  assert.match(banana.metricContext, /101 representantes/)
  assert.match(banana.statusNote, /No incluye firmware ESP32-CAM/)
  assert.equal(projects.every((project) => project.demoUrl === null), true)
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

test('el perfil conserva contacto, formación y el estado real del CV', () => {
  assert.equal(person.name, 'Antony Rosales Esteban')
  assert.equal(person.degree, 'Ciencia de Datos')
  assert.equal(person.location, 'Jauja, Junín, Perú')
  assert.match(person.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  assert.equal(person.cvPath, null)
  assert.equal(person.cvFilePath, 'public/Antony_Rosales_Esteban_CV.pdf')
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
