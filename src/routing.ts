export function projectPath(slug: string) {
  return `#/proyectos/${encodeURIComponent(slug)}`
}

export function readProjectSlug(hash: string) {
  const match = hash.match(/^#\/proyectos\/([^/?]+)$/)
  if (!match?.[1]) return null
  try {
    return decodeURIComponent(match[1])
  } catch {
    return null
  }
}
