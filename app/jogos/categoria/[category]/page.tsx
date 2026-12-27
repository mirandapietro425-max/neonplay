import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { categoryLabels } from '@/lib/game-catalog'
import { categoryIntros, compareCategoryGames, getCategoryCatalog, imageForCategoryGame, type CategoryGame } from '@/lib/category-catalog'
import { CategoryPagination, CATEGORY_PAGE_SIZE, categoryPageHref } from '@/components/category-pagination'
import type { GamePixCatalogGame } from '@/lib/gamepix-catalog'
import { hasDistinctiveGameSummary, isIndexableGame } from '@/lib/game-seo'
import { TrackedGameLink } from '@/components/tracked-game-link'
import { CategoryGameFinder } from '@/components/category-game-finder'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

const siteOrigin = SEO_SITE_ORIGIN
const categoryIds = Object.keys(categoryLabels)

// Metadata ajustada apenas onde o Search Console já mostra consultas genéricas relevantes.
const categoryMetaCopy: Partial<Record<string, { title: string; description: string }>> = {
  aventura: {
    title: 'Jogos de aventura grátis no navegador | Zap Game',
    description: 'Descubra jogos de aventura online grátis no navegador. Explore fases, cenários e desafios variados e consulte a ficha de cada título.',
  },
  corrida: {
    title: 'Jogos de corrida grátis no navegador | Zap Game',
    description: 'Encontre jogos de corrida online grátis no navegador. Explore desafios de direção, pistas e velocidade em diferentes estilos e consulte a ficha de cada título.',
  },
}
type Props = { params: Promise<{ category: string }> }

type CategoryGuideLink = { href: string; title: string; description: string }
type FeaturedGame = GamePixCatalogGame & { editorial: NonNullable<GamePixCatalogGame['editorial']> }

const categoryGuideLinks: Partial<Record<string, CategoryGuideLink[]>> = {
  acao: [{ href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas', description: 'O guia inclui ação entre as opções de ritmo direto e explica por que conferir a proposta de cada ficha.' }],
  arcade: [{ href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas', description: 'Compare propostas de arcade e veja o que observar quando você tem pouco tempo para jogar.' }],
  aventura: [{ href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador', description: 'Compare categorias e propostas para encontrar uma aventura que combine com seu momento.' }],
  casual: [{ href: '/guias/tema/jogos-de-navegador-no-celular', title: 'Jogos de navegador para jogar no celular', description: 'Veja critérios para avaliar experiências casuais e compatibilidade no dispositivo.' }],
  esporte: [
    { href: '/guias/tema/jogos-de-esporte-no-navegador', title: 'Jogos de esporte para jogar no navegador', description: 'Compare partidas rápidas, campeonatos e diferentes propostas esportivas.' },
    { href: '/guias/jogos-para-jogar-com-amigos', title: 'Jogos para jogar com amigos lado a lado', description: 'Veja opções locais documentadas e entenda quando duas pessoas dividem o mesmo teclado.' },
  ],
  estrategia: [{ href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador', description: 'O guia compara proposta, progressão e categorias como estratégia e aventura.' }],
  puzzle: [{ href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas', description: 'Veja como escolher desafios de lógica para uma pausa rápida, sem presumir a duração pela categoria.' }],
}

const racingPartnerPicks = [
  {
    slug: 'gamemonetize-drift-rush-97644',
    summary: 'Desafio de direção visto de cima, com curvas apertadas, missões de drift, combustível limitado e personalização do carro.',
  },
  {
    slug: 'gamemonetize-apex-velocity-3d-racing-championship-97525',
    summary: 'Corridas em circuitos com curvas, drift, nitro, diferentes câmeras, modos de disputa e veículos para desbloquear.',
  },
  {
    slug: 'gamemonetize-rickshaw-rumble-3d-97530',
    summary: 'Sete modos, incluindo corridas e eliminação; o parceiro informa salas privadas por código para competir online com até cinco amigos.',
  },
] as const

const relatedCategorySlugs: Record<string, string[]> = {
  acao: ['arcade', 'aventura', 'esporte'],
  arcade: ['acao', 'casual', 'corrida'],
  aventura: ['plataforma', 'acao'],
  casual: ['arcade', 'puzzle', 'quiz'],
  corrida: ['esporte', 'arcade'],
  esporte: ['corrida', 'acao'],
  estrategia: ['puzzle', 'aventura', 'quiz'],
  plataforma: ['aventura', 'arcade'],
  puzzle: ['quiz', 'casual', 'estrategia'],
  quiz: ['puzzle', 'estrategia', 'casual'],
}

function isIndexableEditorialGame(game: CategoryGame): game is FeaturedGame {
  return game.source === 'gamepix' && game.editorial !== undefined && hasDistinctiveGameSummary(game.editorial.description)
}

function hasUsefulEditorialText(value?: string) {
  const normalized = value?.replace(/\s+/g, ' ').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
  if (!normalized) return false
  return !/\b(?:a confirmar|nao (?:(?:foi|foram) )?informad[oa]s?|nao (?:foi )?descrit[oa]s?|desconhecid[oa]s?|indisponivel)\b/.test(normalized)
}

function hasValidVerificationDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function editorialCompletenessScore(game: FeaturedGame) {
  const editorial = game.editorial
  const textFields: Array<[string | undefined, number]> = [
    [editorial.description, 3],
    [editorial.whyPlay, 3],
    [editorial.audience, 1],
    [editorial.headline, 1],
    [editorial.objective, 2],
    [editorial.controls, 1],
    [editorial.session, 1],
    [editorial.difficulty, 1],
  ]
  let score = textFields.reduce((total, [value, weight]) => total + (hasUsefulEditorialText(value) ? weight : 0), 0)
  if (editorial.playerMode && editorial.playerMode.modes.length > 0 && hasUsefulEditorialText(editorial.playerMode.label)) score += 2
  if (editorial.compatibility?.length) score += 2
  if (editorial.tags?.some(hasUsefulEditorialText)) score += 1
  if (hasValidVerificationDate(editorial.verifiedAt)) score += 2
  return score
}

export const dynamicParams = false
export const revalidate = 600

export function generateStaticParams() {
  return categoryIds.map((category) => ({ category }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const label = categoryLabels[category]
  if (!label) return { title: 'Categoria não encontrada | Zap Game', robots: { index: false, follow: true } }
  const games = (await getCategoryCatalog()).filter((game) => game.category === category).sort(compareCategoryGames)
  const indexableGames = games.filter(isIndexableGame)
  const title = categoryMetaCopy[category]?.title ?? `Jogos de ${label} online grátis | Zap Game`
  const description = categoryMetaCopy[category]?.description ?? (games.length > 0
    ? `${categoryIntros[category]} Explore ${games.length} ${games.length === 1 ? 'jogo' : 'jogos'} de ${label.toLocaleLowerCase('pt-BR')} grátis para jogar no navegador no Zap Game.`
    : 'Esta categoria ainda não tem jogos publicados no Zap Game. Explore as opções disponíveis no catálogo de jogos de navegador.') )
  const canonical = categoryPageHref(category, 1)
  const imageCategory = category === 'outros' ? 'arcade' : category
  const image = `/brand/category-${imageCategory}.webp`
  return {
    title,
    description: description.length > 158 ? `${description.slice(0, 155).trimEnd()}…` : description,
    alternates: { canonical },
    robots: { index: indexableGames.length > 0, follow: true },
    openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Zap Game', url: canonical, title, description, images: [{ url: image, alt: `Jogos de ${label} no Zap Game` }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const label = categoryLabels[category]
  if (!label) notFound()
  const allGames = await getCategoryCatalog()
  const games = allGames.filter((game) => game.category === category).sort(compareCategoryGames)
  const indexableGames = games.filter(isIndexableGame)
  const totalPages = Math.max(1, Math.ceil(games.length / CATEGORY_PAGE_SIZE))
  const pageGames = games.slice(0, CATEGORY_PAGE_SIZE)
  const pageIndexableGames = pageGames.filter(isIndexableGame)
  const description = categoryMetaCopy[category]?.description ?? categoryIntros[category]
  const editorialGames = games.filter(isIndexableEditorialGame)
    .sort((a, b) => editorialCompletenessScore(b) - editorialCompletenessScore(a) || compareCategoryGames(a, b))
    .slice(0, 3)
  const racingPartnerGames = category === 'corrida'
    ? racingPartnerPicks.flatMap((pick) => {
      const game = games.find((candidate) => candidate.source === 'gamemonetize' && candidate.slug === pick.slug)
      if (!game || game.source !== 'gamemonetize' || !hasDistinctiveGameSummary(game.summary)) return []
      return [{ game, summary: pick.summary }]
    })
    : []
  const categoryCounts = new Map<string, number>()
  for (const game of allGames) categoryCounts.set(game.category, (categoryCounts.get(game.category) ?? 0) + 1)
  const relatedCategoryLinks = (relatedCategorySlugs[category] ?? []).flatMap((slug) => {
    const relatedLabel = categoryLabels[slug]
    const count = categoryCounts.get(slug) ?? 0
    return relatedLabel && count > 0 ? [{ slug, label: relatedLabel, count }] : []
  })
  const contextualGuides = categoryGuideLinks[category] ?? []
  const canonical = `${siteOrigin}${categoryPageHref(category, 1)}`
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: categoryMetaCopy[category]?.title ?? `Jogos de ${label} online grátis | Zap Game`,
      description,
      url: canonical,
      inLanguage: 'pt-BR',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: indexableGames.length,
        itemListElement: pageIndexableGames.map((game) => ({
          '@type': 'ListItem',
          position: indexableGames.indexOf(game) + 1,
          name: game.title,
          url: `${siteOrigin}/jogos/${game.slug}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteOrigin}/` },
        { '@type': 'ListItem', position: 2, name: `Jogos de ${label}`, item: canonical },
      ],
    },
  ]
  const safeJsonLd = JSON.stringify(schema).replace(/</g, '\\u003c')

  return <main className="zg-shell zg-category-shell">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
    <div className="zg-wrap">
      <header className="zg-topbar">
        <Link href="/" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></Link>
        <nav className="zg-nav" aria-label="Navegação principal"><Link href="/#catalogo">Jogos</Link><Link href="/#categorias">Categorias</Link><Link href="/#sobre">Sobre</Link></nav>
        <Link className="zg-top-cta zg-top-link" href="/">Voltar ao acervo</Link>
      </header>

      <section className="zg-category-hero">
        <nav className="zg-breadcrumbs" aria-label="Navegação estrutural"><Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
        <p className="zg-kicker">Explore por estilo</p>
        <h1>Jogos de {label} online</h1>
        <p>{description}</p>
        <span className="zg-category-count">{games.length} {games.length === 1 ? 'jogo nesta categoria' : 'jogos nesta categoria'}</span>
        {totalPages > 1 && <span className="zg-category-count">Página 1 de {totalPages}</span>}
      </section>

      {editorialGames.length > 0 && <section className="zg-category-editorial" aria-labelledby="category-editorial-title">
        <div className="zg-category-editorial-head"><div><p className="zg-kicker">Seleção do Zap Game</p><h2 id="category-editorial-title">Comece por estas fichas</h2></div><span>Curadoria original</span></div>
        <div className="zg-category-editorial-grid">{editorialGames.map((game) => (
          <TrackedGameLink key={`editorial-${game.id}`} href={`/jogos/${game.slug}`} className="zg-category-editorial-card" gameSlug={game.slug} gameTitle={game.title} gameSource={game.source} gameCategory={game.category} sourceCategory={category} placement="category_featured">
            <div><b>{game.title}</b><p>{game.editorial.description}</p></div><span aria-hidden="true">↗</span>
          </TrackedGameLink>
        ))}</div>
      </section>}

      {racingPartnerGames.length > 0 && <section className="zg-category-editorial" aria-labelledby="racing-partner-title">
        <div className="zg-category-editorial-head"><div><p className="zg-kicker">DESCRIÇÕES DO PARCEIRO</p><h2 id="racing-partner-title">Três estilos para explorar</h2></div><span>GameMonetize.com</span></div>
        <p>Os destaques só aparecem quando as fichas correspondentes estão no feed atual e têm uma descrição específica. Os detalhes abaixo são informações fornecidas pelo parceiro.</p>
        <div className="zg-category-editorial-grid">{racingPartnerGames.map(({ game, summary }) => (
          <TrackedGameLink key={game.id} href={`/jogos/${game.slug}`} className="zg-category-editorial-card" gameSlug={game.slug} gameTitle={game.title} gameSource={game.source} gameCategory={game.category} sourceCategory={category} placement="category_featured">
            <div><b>{game.title}</b><p>{summary}</p><small>Descrição fornecida pelo GameMonetize.com</small></div><span aria-hidden="true">↗</span>
          </TrackedGameLink>
        ))}</div>
      </section>}

      {games.length > 0 ? <>
        <CategoryPagination category={category} page={1} totalPages={totalPages} totalGames={games.length} />
        <CategoryGameFinder
          games={pageGames.map((game) => ({
            id: game.id,
            slug: game.slug,
            title: game.title,
            source: game.source,
            category: game.category,
            imageUrl: imageForCategoryGame(game),
            searchText: [
              hasDistinctiveGameSummary(game.summary) ? game.summary : '',
              ...('editorial' in game && game.editorial ? [game.editorial.description, game.editorial.whyPlay, ...(game.editorial.tags ?? [])] : []),
              ...('archiveSubjects' in game ? game.archiveSubjects : []),
            ].filter(Boolean).join(' ').slice(0, 320),
          }))}
          category={category}
          categoryLabel={label}
        />
        <CategoryPagination category={category} page={1} totalPages={totalPages} totalGames={games.length} />
      </> : <div className="zg-empty"><h2>Esta categoria ainda não tem jogos publicados.</h2><p>Volte ao catálogo para descobrir outros clássicos.</p></div>}

      {(contextualGuides.length > 0 || relatedCategoryLinks.length > 0) && <section className="zg-category-discovery" aria-labelledby="category-discovery-title">
        <div className="zg-category-discovery-head"><div><p className="zg-kicker">PRÓXIMOS PASSOS</p><h2 id="category-discovery-title">Continue explorando</h2></div><span>Guias e categorias relacionadas</span></div>
        <div className="zg-category-discovery-grid">
          {contextualGuides.map((guide) => <Link key={guide.href} className="zg-category-discovery-card" href={guide.href}>
            <span>Guia relacionado</span><strong>{guide.title}</strong><p>{guide.description}</p><small>Leia o guia <span aria-hidden="true">→</span></small>
          </Link>)}
          {relatedCategoryLinks.map((related) => <Link key={related.slug} className="zg-category-discovery-card" href={`/jogos/categoria/${related.slug}`}>
            <span>Categoria relacionada</span><strong>Jogos de {related.label}</strong><p>Explore {related.count} {related.count === 1 ? 'jogo' : 'jogos'} desta categoria.</p><small>Abrir categoria <span aria-hidden="true">→</span></small>
          </Link>)}
        </div>
      </section>}

      <div className="zg-detail-back"><Link href="/">← Voltar para todos os jogos</Link><Link href="/#categorias">Explorar outras categorias →</Link></div>
      <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>Um memorial vivo dos jogos que marcaram época. © Zap Game · <Link href="/sobre">Sobre</Link> · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link> · <Link href="/direitos-autorais">Direitos autorais</Link> · <Link href="/contato">Contato</Link></span></footer>
    </div>
  </main>
}
