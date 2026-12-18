import { NextResponse } from 'next/server'
import { catalogGames } from '@/lib/game-catalog'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames } from '@/lib/gamemonetize-catalog'
import { getGamezopGames } from '@/lib/gamezop-catalog'

type LegacyGameCandidate = {
  id: string
  providerId?: string
  title: string
  slug: string
}

function normalizeLegacyId(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .toLocaleLowerCase('en-US')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function notFound() {
  return new NextResponse('Jogo antigo sem correspondência confirmada no catálogo atual.', {
    status: 404,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const legacyId = url.searchParams.get('id')?.trim() ?? ''

  if (!legacyId || legacyId.length > 120) return notFound()

  const [gamePixGames, gameMonetizeGames, gamezopGames] = await Promise.all([
    getGamePixGames(),
    getGameMonetizeGames(),
    getGamezopGames(),
  ])

  const games: LegacyGameCandidate[] = [
    ...catalogGames,
    ...gamePixGames,
    ...gameMonetizeGames,
    ...gamezopGames,
  ]

  // Prefer an exact provider/catalog ID. Never guess when IDs are duplicated.
  const exactMatches = games.filter((game) =>
    (game.providerId ?? game.id) === legacyId,
  )

  let match = exactMatches.length === 1 ? exactMatches[0] : null

  // Older versions used a slugified title as the ID. Resolve it only when
  // exactly one current catalog entry has the same normalized title.
  if (exactMatches.length === 0) {
    const normalizedId = normalizeLegacyId(legacyId)
    const titleMatches = normalizedId
      ? games.filter((game) => normalizeLegacyId(game.title) === normalizedId)
      : []
    if (titleMatches.length === 1) match = titleMatches[0]
  }

  if (!match) return notFound()

  return NextResponse.redirect(
    new URL(`/jogos/${encodeURIComponent(match.slug)}`, url.origin),
    308,
  )
}
