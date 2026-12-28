import { cache } from 'react'
import { gameMonetizePtBrDescriptions } from '@/lib/gamemonetize-translations'

const GAMEMONETIZE_CATALOG_LIMIT = 300

export type GameMonetizeCatalogGame = {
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
  summaryLocale: 'pt-BR' | 'en'
  source: 'gamemonetize'
  status: 'online'
  providerRank: number
}

type RawRecord = Record<string, unknown>

function text(value: unknown) {
  if (typeof value !== 'string') return ''
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

function firstText(record: RawRecord, keys: string[]) {
  for (const key of keys) {
    const value = text(record[key])
    if (value) return value
  }
  return ''
}

function validHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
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

function gameSlug(title: string, providerId: string) {
  return `gamemonetize-${slugify(title)}-${slugify(providerId)}`
}

function normalizeCategory(value: string): string | null {
  const category = value.toLocaleLowerCase('pt-BR').replace(/[_-]+/g, ' ').trim()
  if (/puzz|logic|mahjong|match|sudoku|word/.test(category)) return 'puzzle'
  if (/adventure|aventura|rpg/.test(category)) return 'aventura'
  if (/racing|race|corrida|driv/.test(category)) return 'corrida'
  if (/sport|esporte|football|soccer|basketball|tennis/.test(category)) return 'esporte'
  if (/strategy|estrategia|tower defense/.test(category)) return 'estrategia'
  if (/action|acao|shoot|fight|brawl|stickman/.test(category)) return 'acao'
  if (/platform|plataforma|obby/.test(category)) return 'plataforma'
  if (/\b(?:arcade|io|clicker)\b/.test(category)) return 'arcade'
  if (/casual|hypercasual|hyper casual/.test(category)) return 'casual'
  if (/quiz|trivia|wordle/.test(category)) return 'quiz'
  return null
}

function categoryParts(value: unknown) {
  const values = Array.isArray(value) ? value : [value]
  return values
    .filter((item): item is string => typeof item === 'string')
    .flatMap((item) => text(item).split(/[,;|]/))
    .map((item) => item.trim())
    .filter(Boolean)
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function parseXml(xml: string): RawRecord[] {
  const records: RawRecord[] = []
  const itemPattern = /<(?:game|item|entry)\b[^>]*>([\s\S]*?)<\/(?:game|item|entry)>/gi
  const tagPattern = /<([a-z][\w:.-]*)\b[^>]*>([\s\S]*?)<\/\1>/gi
  for (const match of xml.matchAll(itemPattern)) {
    const record: RawRecord = {}
    for (const tag of match[1].matchAll(tagPattern)) record[tag[1].split(':').pop()!.toLocaleLowerCase()] = decodeXml(tag[2].replace(/<[^>]*>/g, ' ').trim())
    if (Object.keys(record).length) records.push(record)
  }
  return records
}

function recordsFromJson(payload: unknown): RawRecord[] {
  if (Array.isArray(payload)) return payload.filter((item): item is RawRecord => Boolean(item && typeof item === 'object'))
  if (!payload || typeof payload !== 'object') return []
  const object = payload as RawRecord
  for (const key of ['games', 'data', 'items', 'results']) {
    if (Array.isArray(object[key])) return recordsFromJson(object[key])
  }
  return [object]
}

function normalizeRecord(record: RawRecord, index: number): GameMonetizeCatalogGame | null {
  const providerId = firstText(record, ['id', 'gameid', 'game_id', 'slug', 'guid']) || `record-${index + 1}`
  const title = firstText(record, ['title', 'name', 'game_title'])
  const launchUrl = validHttpUrl(firstText(record, ['url', 'game_url', 'gameurl', 'play_url', 'playurl', 'link']))
  const imageUrl = validHttpUrl(firstText(record, ['image', 'image_url', 'thumbnail', 'thumbnail_url', 'thumb', 'icon', 'banner']))
  if (!title || !launchUrl || !imageUrl) return null
  const categoryValues = ['category', 'genre', 'type', 'tags']
    .flatMap((key) => categoryParts(record[key]))
  const category = categoryValues.map(normalizeCategory).find((value): value is string => Boolean(value)) ?? 'casual'
  const slug = gameSlug(title, providerId)
  return {
    id: `gamemonetize-${providerId}`,
    providerId,
    title,
    category,
    kind: 'game',
    launchUrl,
    sourceUrl: launchUrl,
    imageUrl,
    slug,
    summary: gameMonetizePtBrDescriptions[providerId] ?? text(firstText(record, ['description', 'summary', 'short_description', 'shortdescription'])).slice(0, 1000),
    summaryLocale: gameMonetizePtBrDescriptions[providerId] ? 'pt-BR' : 'en',
    source: 'gamemonetize',
    status: 'online',
    providerRank: index + 1,
  }
}

export const getGameMonetizeGames = cache(async function getGameMonetizeGames(): Promise<GameMonetizeCatalogGame[]> {
  const feedUrl = process.env.GAMEMONETIZE_FEED_URL?.trim()
  if (!feedUrl || !validHttpUrl(feedUrl)) return []

  try {
    const response = await fetch(feedUrl, { next: { revalidate: 3600 } })
    if (!response.ok) return []
    const body = await response.text()
    const contentType = response.headers.get('content-type')?.toLocaleLowerCase() ?? ''
    const records = contentType.includes('json') || body.trim().startsWith('{') || body.trim().startsWith('[')
      ? recordsFromJson(JSON.parse(body))
      : parseXml(body)
    const seenProviderIds = new Set<string>()
    const seenSlugs = new Set<string>()
    return records
      .map(normalizeRecord)
      .filter((game): game is GameMonetizeCatalogGame => Boolean(game))
      .filter((game) => {
        if (seenProviderIds.has(game.providerId) || seenSlugs.has(game.slug)) return false
        seenProviderIds.add(game.providerId)
        seenSlugs.add(game.slug)
        return true
      })
      .slice(0, GAMEMONETIZE_CATALOG_LIMIT)
      .map((game, index) => ({ ...game, providerRank: index + 1 }))
  } catch {
    return []
  }
})

export const getGameMonetizeGameBySlug = cache(async function getGameMonetizeGameBySlug(slug: string) {
  return (await getGameMonetizeGames()).find((game) => game.slug === slug) ?? null
})
