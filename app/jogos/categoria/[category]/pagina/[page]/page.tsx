import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { categoryLabels } from '@/lib/game-catalog'
import { categoryIntros, compareCategoryGames, getCategoryCatalog, imageForCategoryGame } from '@/lib/category-catalog'
import { CategoryPagination, CATEGORY_PAGE_SIZE, categoryPageHref } from '@/components/category-pagination'
import { CategoryGameFinder } from '@/components/category-game-finder'
import { hasDistinctiveGameSummary, hasEnoughIndexableGames, isIndexableGame } from '@/lib/game-seo'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

type Props = { params: Promise<{ category: string; page: string }> }
const siteOrigin = SEO_SITE_ORIGIN

function parsePage(value: string) {
  if (!/^[1-9]\d*$/.test(value)) return null
  const page = Number(value)
  return Number.isSafeInteger(page) ? page : null
}

function paginatedCategoryHref(category: string, page: number) {
  return page === 1 ? categoryPageHref(category, 1) : `/jogos/categoria/${category}/pagina/${page}`
}

export function generateStaticParams() {
  return []
}

export const revalidate = 600
export const dynamicParams = true

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, page: rawPage } = await params
  const label = categoryLabels[category]
  const page = parsePage(rawPage)
  if (!label || page === null || page < 2) return { title: 'Página não encontrada | Zap Game', robots: { index: false, follow: true } }

  const games = (await getCategoryCatalog()).filter((game) => game.category === category).sort(compareCategoryGames)
  const totalPages = Math.ceil(games.length / CATEGORY_PAGE_SIZE)
  if (page > totalPages) return { title: 'Página não encontrada | Zap Game', robots: { index: false, follow: true } }

  const startIndex = (page - 1) * CATEGORY_PAGE_SIZE
  const pageGames = games.slice(startIndex, startIndex + CATEGORY_PAGE_SIZE)
  const pageIndexableGames = pageGames.filter(isIndexableGame)
  const start = startIndex + 1
  const end = Math.min(page * CATEGORY_PAGE_SIZE, games.length)
  const title = `Jogos de ${label} online — página ${page} | Zap Game`
  const pageContext = `Página ${page}: jogos ${start}–${end} de ${games.length}.`
  const intro = categoryIntros[category].replace(/\s+/g, ' ').trim()
  const introLimit = Math.max(24, 158 - pageContext.length - 1)
  const introExcerpt = intro.length > introLimit
    ? `${intro.slice(0, introLimit - 1).trimEnd()}…`
    : intro
  const pageDescription = `${introExcerpt} ${pageContext}`
  const canonical = paginatedCategoryHref(category, page)
  const imageCategory = category === 'outros' ? 'arcade' : category
  const image = `/brand/category-${imageCategory}.webp`

  return {
    title,
    description: pageDescription,
    alternates: { canonical },
    robots: { index: hasEnoughIndexableGames(pageGames), follow: true },
    openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Zap Game', url: canonical, title, description: pageDescription, images: [{ url: image, alt: `Jogos de ${label} no Zap Game` }] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [image] },
  }
}

export default async function CategoryPageNumbered({ params }: Props) {
  const { category, page: rawPage } = await params
  const label = categoryLabels[category]
  const page = parsePage(rawPage)
  if (!label || page === null || page < 2) notFound()

  const allGames = await getCategoryCatalog()
  const games = allGames.filter((game) => game.category === category).sort(compareCategoryGames)
  const indexableGames = games.filter(isIndexableGame)
  const totalPages = Math.ceil(games.length / CATEGORY_PAGE_SIZE)
  if (page > totalPages) notFound()

  const startIndex = (page - 1) * CATEGORY_PAGE_SIZE
  const pageGames = games.slice(startIndex, startIndex + CATEGORY_PAGE_SIZE)
  const pageIndexableGames = pageGames.filter(isIndexableGame)
  const description = categoryIntros[category]
  const title = `Jogos de ${label} online — página ${page} | Zap Game`
  const canonical = `${siteOrigin}${paginatedCategoryHref(category, page)}`
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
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
        { '@type': 'ListItem', position: 2, name: `Jogos de ${label}`, item: `${siteOrigin}${categoryPageHref(category, 1)}` },
        { '@type': 'ListItem', position: 3, name: `Página ${page}`, item: canonical },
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
        <Link className="zg-top-cta zg-top-link" href={categoryPageHref(category, 1)}>Voltar à categoria</Link>
      </header>

      <section className="zg-category-hero">
        <nav className="zg-breadcrumbs" aria-label="Navegação estrutural"><Link href="/">Início</Link><span aria-hidden="true">/</span><Link href={categoryPageHref(category, 1)}>Jogos de {label}</Link><span aria-hidden="true">/</span><span aria-current="page">Página {page}</span></nav>
        <p className="zg-kicker">Explore por estilo</p>
        <h1>Jogos de {label} online — página {page}</h1>
        <p>{description}</p>
        <span className="zg-category-count">{games.length} {games.length === 1 ? 'jogo nesta categoria' : 'jogos nesta categoria'}</span>
        <span className="zg-category-count">Página {page} de {totalPages}</span>
      </section>

      <CategoryPagination category={category} page={page} totalPages={totalPages} totalGames={games.length} />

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

      <CategoryPagination category={category} page={page} totalPages={totalPages} totalGames={games.length} />
      <div className="zg-detail-back"><Link href={categoryPageHref(category, 1)}>← Primeira página de {label}</Link><Link href="/#categorias">Explorar outras categorias →</Link></div>
      <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>Um memorial vivo dos jogos que marcaram época. © Zap Game · <Link href="/sobre">Sobre</Link> · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link> · <Link href="/direitos-autorais">Direitos autorais</Link> · <Link href="/contato">Contato</Link></span></footer>
    </div>
  </main>
}
