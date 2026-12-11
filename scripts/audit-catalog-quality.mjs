const baseUrl = (process.env.CATALOG_AUDIT_URL || 'https://www.zapgame.com.br').replace(/\/$/, '')

async function getJson(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`${url} retornou HTTP ${response.status}`)
  return response.json()
}

async function getText(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url} retornou HTTP ${response.status}`)
  return response.text()
}

function duplicateValues(values) {
  const counts = new Map()
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1)
  return [...counts.entries()].filter(([, count]) => count > 1).map(([value]) => value)
}

const errors = []
const warnings = []

try {
  const payload = await getJson(`${baseUrl}/api/games?source=todos`)
  const games = Array.isArray(payload.games) ? payload.games : []
  if (!games.length) warnings.push('A API retornou zero jogos.')

  const duplicateIds = duplicateValues(games.map((game) => game.id).filter(Boolean))
  const duplicateSlugs = duplicateValues(games.map((game) => game.slug).filter(Boolean))
  if (duplicateIds.length) errors.push(`IDs duplicados: ${duplicateIds.join(', ')}`)
  if (duplicateSlugs.length) errors.push(`Slugs duplicados: ${duplicateSlugs.join(', ')}`)

  for (const [index, game] of games.entries()) {
    const label = `jogo #${index + 1}`
    if (!game.id || typeof game.id !== 'string') errors.push(`${label} sem id válido`)
    if (!game.title || typeof game.title !== 'string') errors.push(`${label} sem título válido`)
    if (!game.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(game.slug)) errors.push(`${label} com slug inválido: ${game.slug || '(vazio)'}`)
    if (!game.category || typeof game.category !== 'string') errors.push(`${label} sem categoria: ${game.slug || '(sem slug)'}`)
    if (!game.imageUrl || typeof game.imageUrl !== 'string') warnings.push(`${label} sem imagem: ${game.slug || '(sem slug)'}`)
    if (game.imageUrl && !/^https:\/\//i.test(game.imageUrl) && !/^\//.test(game.imageUrl)) warnings.push(`${label} com imagem não segura: ${game.slug}`)
  }

  const sourceCounts = games.reduce((counts, game) => {
    counts[game.source || 'sem-fonte'] = (counts[game.source || 'sem-fonte'] || 0) + 1
    return counts
  }, {})
  console.log(`Catálogo auditado: ${baseUrl}`)
  console.log(`Jogos retornados: ${games.length}`)
  console.log(`Por fonte: ${JSON.stringify(sourceCounts)}`)
} catch (error) {
  errors.push(error instanceof Error ? error.message : String(error))
}

try {
  const sitemap = await getText(`${baseUrl}/sitemap.xml`)
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  const duplicateUrls = duplicateValues(urls)
  if (duplicateUrls.length) errors.push(`URLs duplicadas no sitemap: ${duplicateUrls.join(', ')}`)
  if (!urls.some((url) => url === baseUrl || url === `${baseUrl}/`)) warnings.push('A home não foi encontrada no sitemap.')
  console.log(`URLs no sitemap: ${urls.length}`)
} catch (error) {
  errors.push(error instanceof Error ? error.message : String(error))
}

if (warnings.length) {
  console.log('\nAvisos:')
  for (const warning of warnings) console.log(`- ${warning}`)
}
if (errors.length) {
  console.error('\nErros:')
  for (const error of errors) console.error(`- ${error}`)
  process.exitCode = 1
} else {
  console.log('\nResultado: nenhum erro estrutural encontrado.')
}
