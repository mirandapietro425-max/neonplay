import type { MetadataRoute } from 'next'
import { catalogGames, categoryLabels } from '@/lib/game-catalog'
import { compareCategoryGames } from '@/lib/category-catalog'
import { CATEGORY_PAGE_SIZE } from '@/components/category-pagination'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames } from '@/lib/gamemonetize-catalog'
import { getGamezopGames } from '@/lib/gamezop-catalog'
import { hasDistinctiveGameSummary, hasEnoughIndexableGames, isIndexableGame } from '@/lib/game-seo'
import { intentGuides } from '@/lib/intent-guides'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

const siteOrigin = SEO_SITE_ORIGIN
// Keep the sitemap refresh aligned with the one-hour partner-feed cache.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [gamePixGames, gameMonetizeGames, gamezopGames] = await Promise.all([
    getGamePixGames(),
    getGameMonetizeGames(),
    getGamezopGames(),
  ])
  const allGames = [...catalogGames, ...gamePixGames, ...gameMonetizeGames, ...gamezopGames]
  const categoriesWithIndexableGames = new Set(
    allGames.filter(isIndexableGame).map((game) => game.category),
  )
  const categoryPages: MetadataRoute.Sitemap = Object.keys(categoryLabels)
    .filter((category) => categoriesWithIndexableGames.has(category))
    .map((category) => ({
      url: `${siteOrigin}/jogos/categoria/${category}`,
      ...(category === 'corrida' ? { lastModified: new Date('2026-12-17T23:56:27.000Z') } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    }))

  // Add numbered category pages only when that page contains indexable games.
  const paginatedCategoryPages: MetadataRoute.Sitemap = []
  for (const category of Object.keys(categoryLabels)) {
    const games = allGames.filter((game) => game.category === category).sort(compareCategoryGames)
    const totalPages = Math.ceil(games.length / CATEGORY_PAGE_SIZE)
    for (let page = 2; page <= totalPages; page += 1) {
      const startIndex = (page - 1) * CATEGORY_PAGE_SIZE
      const pageGames = games.slice(startIndex, startIndex + CATEGORY_PAGE_SIZE)
      if (!hasEnoughIndexableGames(pageGames)) continue
      paginatedCategoryPages.push({
        url: `${siteOrigin}/jogos/categoria/${category}/pagina/${page}`,
        changeFrequency: 'weekly',
        priority: 0.55,
      })
    }
  }
  const staticGamePages: MetadataRoute.Sitemap = catalogGames.filter((game) => hasDistinctiveGameSummary(game.summary)).map((game) => ({
    url: `${siteOrigin}/jogos/${game.slug}`,
    changeFrequency: 'monthly',
    priority: 0.65,
    images: [`${siteOrigin}${game.imagePath}`],
  }))
  const gamePixPages: MetadataRoute.Sitemap = gamePixGames.filter(isIndexableGame).map((game) => ({
    url: `${siteOrigin}/jogos/${game.slug}`,
    changeFrequency: 'weekly',
    priority: 0.6,
    images: game.imageUrl ? [game.imageUrl] : undefined,
  }))
  const gameMonetizePages: MetadataRoute.Sitemap = gameMonetizeGames.filter(isIndexableGame).map((game) => ({
    url: `${siteOrigin}/jogos/${game.slug}`,
    changeFrequency: 'daily',
    priority: 0.55,
    images: game.imageUrl ? [game.imageUrl] : undefined,
  }))
  const gamezopPages: MetadataRoute.Sitemap = gamezopGames.filter(isIndexableGame).map((game) => ({
    url: `${siteOrigin}/jogos/${game.slug}`,
    changeFrequency: 'daily',
    priority: 0.55,
    images: game.imageUrl ? [game.imageUrl] : undefined,
  }))

  return [
    { url: siteOrigin, lastModified: new Date('2026-12-18T00:43:54.000Z'), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteOrigin}/sobre`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${siteOrigin}/privacidade`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteOrigin}/contato`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${siteOrigin}/jogos-online-gratis`, lastModified: new Date('2026-12-17T16:21:00.000Z'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteOrigin}/jogos-classicos-online`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteOrigin}/guias`, lastModified: new Date('2026-12-17T20:16:54.000Z'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteOrigin}/guias/comparativo-jogos-de-navegador`, lastModified: new Date('2026-12-18T17:28:13.000Z'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteOrigin}/guias/qual-jogo-escolher`, lastModified: new Date('2026-12-17T21:36:35.000Z'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteOrigin}/guias/jogos-para-partidas-curtas`, lastModified: new Date('2026-12-17T21:36:33.000Z'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteOrigin}/guias/jogos-para-jogar-com-amigos`, lastModified: new Date('2026-12-18T14:45:31.000Z'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteOrigin}/guias/como-escolher-jogos-de-navegador`, lastModified: new Date('2026-12-17T21:00:30.000Z'), changeFrequency: 'monthly', priority: 0.6 },
    ...intentGuides.map((guide) => ({
      url: `${siteOrigin}/guias/tema/${guide.slug}`,
      ...(guide.slug === 'jogos-de-navegador-no-celular' ? { lastModified: new Date('2026-12-17T17:41:57.000Z') } : {}),
      ...(guide.slug === 'jogos-de-esporte-no-navegador' ? { lastModified: new Date('2026-12-17T19:15:57.000Z') } : {}),
      ...(guide.slug === 'jogos-multiplayer-para-amigos' ? { lastModified: new Date('2026-12-17T21:42:17.000Z') } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    { url: `${siteOrigin}/termos`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteOrigin}/direitos-autorais`, changeFrequency: 'yearly', priority: 0.3 },
    ...categoryPages,
    ...paginatedCategoryPages,
    ...staticGamePages,
    ...gamePixPages,
    ...gameMonetizePages,
    ...gamezopPages,
  ]
}
