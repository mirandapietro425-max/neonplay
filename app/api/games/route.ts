import { NextResponse } from 'next/server'
import { catalogGames } from '@/lib/game-catalog'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames } from '@/lib/gamemonetize-catalog'
import { getGamezopGames } from '@/lib/gamezop-catalog'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.trim().toLocaleLowerCase('pt-BR') ?? ''
  const category = searchParams.get('category') ?? 'todos'
  const requestedSource = searchParams.get('source') ?? 'todos'

  const archiveAndBrowserGames = catalogGames.map((game) => ({
    ...game,
    route: `/jogos/${game.slug}`,
    status: game.source === 'browser-games' ? 'online' : 'catalogado',
  }))
  let gamePixGames: Awaited<ReturnType<typeof getGamePixGames>> = []
  let gameMonetizeGames: Awaited<ReturnType<typeof getGameMonetizeGames>> = []
  let gamezopGames: Awaited<ReturnType<typeof getGamezopGames>> = []

  if (requestedSource === 'todos') {
    [gamePixGames, gameMonetizeGames, gamezopGames] = await Promise.all([
      getGamePixGames(),
      getGameMonetizeGames(),
      getGamezopGames(),
    ])
  } else if (requestedSource === 'gamepix') {
    gamePixGames = await getGamePixGames()
  } else if (requestedSource === 'gamemonetize') {
    gameMonetizeGames = await getGameMonetizeGames()
  } else if (requestedSource === 'gamezop') {
    gamezopGames = await getGamezopGames()
  }

  const allGames = [...archiveAndBrowserGames, ...gamePixGames, ...gameMonetizeGames, ...gamezopGames]
  const sourceGames = requestedSource === 'gamepix'
    ? gamePixGames
    : requestedSource === 'gamemonetize'
      ? gameMonetizeGames
      : requestedSource === 'gamezop'
        ? gamezopGames
    : requestedSource === 'todos'
      ? allGames
      : allGames.filter((game) => game.source === requestedSource)
  const games = sourceGames
    .filter((game) => category === 'todos' || game.category === category)
    .filter((game) => !query || game.title.toLocaleLowerCase('pt-BR').includes(query))
  const compactGames = games.map((game) => ({
    id: game.id,
    title: game.title,
    category: game.category,
    imageUrl: 'imageUrl' in game ? game.imageUrl : game.imagePath,
    slug: game.slug,
    source: game.source,
    providerRank: 'providerRank' in game ? game.providerRank : undefined,
  }))
  const sourceCounts = {
    gamepix: gamePixGames.length,
    gamemonetize: gameMonetizeGames.length,
    gamezop: gamezopGames.length,
  }
  const activeSources = Object.entries(sourceCounts)
    .filter(([, count]) => count > 0)
    .map(([source]) => source)

  return NextResponse.json(
    { games: compactGames, total: compactGames.length, sources: activeSources, sourceCounts },
    { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' } },
  )
}
