import { cache } from 'react'

const GAMEZOP_CATALOG_LIMIT = 1000

export type GamezopCatalogGame = {
  id: string
  providerId: string
  title: string
  category: string
  kind: 'game'
  launchUrl: string
  sourceUrl: string
  imageUrl: string
  slug: string
  summary: string
  source: 'gamezop'
  status: 'online'
  providerRank: number
}

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en-US')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function stringValue(...values: unknown[]) {
  return values.find((value): value is string => typeof value === 'string' && value.trim().length > 0)?.trim() ?? ''
}

function plainText(value: unknown) {
  return typeof value === 'string'
    ? value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 1000)
    : ''
}

function secureUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
}

function normalizeCategory(value: string) {
  const normalized = value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en-US')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (/puzz|logic|mahjong|match|sudoku|word/.test(normalized)) return 'puzzle'
  if (/adventure|aventura|rpg/.test(normalized)) return 'aventura'
  if (/racing|race|corrida|driving/.test(normalized)) return 'corrida'
  if (/sport|football|soccer|basketball|tennis/.test(normalized)) return 'esporte'
  if (/strateg|tower defense/.test(normalized)) return 'estrategia'
  if (/action|shooter|fighting/.test(normalized)) return 'acao'
  if (/platform/.test(normalized)) return 'plataforma'
  if (/arcade|io|clicker/.test(normalized)) return 'arcade'
  if (/casual|hyper/.test(normalized)) return 'casual'
  if (/quiz|trivia/.test(normalized)) return 'quiz'
  return 'outros'
}

function values(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(values)
  return typeof value === 'string' && value.trim() ? [value.trim()] : []
}

function recordsFromPayload(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) return payload.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
  if (!payload || typeof payload !== 'object') return []
  const object = payload as Record<string, unknown>
  for (const key of ['games', 'data', 'items', 'results']) {
    if (Array.isArray(object[key])) return recordsFromPayload(object[key])
  }
  return []
}

function getConfig() {
  const apiUrl = process.env.GAMEZOP_API_URL?.trim() ?? ''
  const token = process.env.GAMEZOP_API_TOKEN?.trim() ?? ''
  const propertyId = process.env.GAMEZOP_PROPERTY_ID?.trim() ?? ''
  if (!apiUrl || !token || !propertyId || !apiUrl.includes('{propertyId}')) return null
  return { apiUrl: apiUrl.replace('{propertyId}', encodeURIComponent(propertyId)), token }
}

export const getGamezopGames = cache(async function getGamezopGames(): Promise<GamezopCatalogGame[]> {
  const config = getConfig()
  if (!config) return []

  try {
    const response = await fetch(config.apiUrl, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${config.token}` },
      next: { revalidate: 86400 },
    })
    if (!response.ok) return []
    const records = recordsFromPayload(await response.json())
    const seenIds = new Set<string>()
    const seenSlugs = new Set<string>()

    return records.flatMap((game, index) => {
      const providerId = stringValue(game.id, game.gameId, game.uid, game.slug)
      const title = stringValue(game.title, game.name)
      const launchUrl = secureUrl(stringValue(game.url, game.gameUrl, game.game_url, game.playUrl, game.play_url))
      const imageUrl = secureUrl(stringValue(game.thumbnail, game.thumbnailUrl, game.image, game.imageUrl, game.image_url))
      const slug = `gamezop-${slugify(title)}-${slugify(providerId)}`
      if (!providerId || !title || !launchUrl || !imageUrl || !slug || seenIds.has(providerId) || seenSlugs.has(slug)) return []
      seenIds.add(providerId)
      seenSlugs.add(slug)
      const categoryValue = stringValue(game.category, game.genre, values(game.categories)[0], values(game.genres)[0])
      return [{
        id: `gamezop-${providerId}`,
        providerId,
        title,
        category: normalizeCategory(categoryValue),
        kind: 'game' as const,
        launchUrl,
        sourceUrl: launchUrl,
        imageUrl,
        slug,
        summary: plainText(game.description ?? game.shortDescription ?? game.short_description),
        source: 'gamezop' as const,
        status: 'online' as const,
        providerRank: index + 1,
      }]
    }).slice(0, GAMEZOP_CATALOG_LIMIT)
  } catch {
    return []
  }
})

export const getGamezopGameBySlug = cache(async function getGamezopGameBySlug(slug: string) {
  return (await getGamezopGames()).find((game) => game.slug === slug) ?? null
})
