import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GuideRecommendationGrid } from '@/components/guide-recommendations'
import { catalogGameBySlug, catalogGames, categoryLabels } from '@/lib/game-catalog'
import { getGameMonetizeGames } from '@/lib/gamemonetize-catalog'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { growthHubBySlug, growthHubs, resolveHubGames } from '@/lib/growth-hubs'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

// Original, MIT-licensed HTML5 games hosted by Zap Game itself.
const hostedGameSlugs = [
  'salto-nuvem',
  'torre-precisa',
  'asas-passaro',
  'neon-corrida',
  'gotas-neon',
  'salto-caixa',
  'bolhas-fusao',
  'peixe-faminto',
  '2048-classico',
  'torre-infinita',
  'corrida-retro',
  'encaixe-classico',
  'pong-classico',
  'pula-bola',
] as const

export const dynamicParams = false
// Refresh with the partner feeds so removed games drop out of the list.
export const revalidate = 3600

export function generateStaticParams() {
  return growthHubs.map((hub) => ({ slug: hub.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const hub = growthHubBySlug.get(slug)
  if (!hub) return { title: 'Lista não encontrada | Zap Game', robots: { index: false, follow: true } }
  return createPageMetadata({
    title: hub.seoTitle,
    description: hub.description,
    path: `/listas/${hub.slug}`,
    image: hub.image,
    imageAlt: `Imagem da lista ${hub.title} — Zap Game`,
    type: 'article',
  })
}

export default async function GrowthHubPage({ params }: Props) {
  const { slug } = await params
  const hub = growthHubBySlug.get(slug)
  if (!hub) notFound()

  const [gameMonetizeGames, gamePixGames] = await Promise.all([getGameMonetizeGames(), getGamePixGames()])
  const hostedFeed = catalogGames.map((game) => ({ title: game.title, slug: game.slug, imageUrl: game.imagePath, source: game.source }))
  const resolved = resolveHubGames(hub.games, [hostedFeed, gameMonetizeGames, gamePixGames])
  const recommendations = resolved.map(({ title, reason, game }) => ({
    title: game.title || title,
    href: `/jogos/${game.slug}`,
    reason,
    imageUrl: game.imageUrl,
    label: game.source === 'browser-games' ? 'ESCOLHA DA LISTA · ZAP GAME' : game.source === 'gamemonetize' ? 'ESCOLHA DA LISTA · GAMEMONETIZE' : 'ESCOLHA DA LISTA · GAMEPIX',
  }))
  const hostedGames = hostedGameSlugs.flatMap((hostedSlug) => {
    const game = catalogGameBySlug.get(hostedSlug)
    if (!game) return []
    return [{ title: game.title, href: `/jogos/${game.slug}`, imageUrl: game.imagePath, category: categoryLabels[game.category] ?? game.category }]
  })
  const relatedCategories = hub.categories.flatMap((category) => {
    const label = categoryLabels[category]
    return label ? [{ slug: category, label }] : []
  })
  const otherHubs = growthHubs.filter((candidate) => candidate.slug !== hub.slug)
  const canonical = `${SEO_SITE_ORIGIN}/listas/${hub.slug}`
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SEO_SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Listas de jogos', item: `${SEO_SITE_ORIGIN}/listas` },
        { '@type': 'ListItem', position: 3, name: hub.title, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: hub.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: hub.title,
      numberOfItems: recommendations.length,
      itemListElement: recommendations.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SEO_SITE_ORIGIN}${game.href}` })),
    },
  ]

  return <main className="zg-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><div className="zg-wrap" style={{ maxWidth: 900, paddingBlock: '3rem' }}>
    <nav aria-label="Navegação estrutural"><Link href="/">Início</Link><span aria-hidden="true"> / </span><Link href="/listas">Listas</Link><span aria-hidden="true"> / </span><span>{hub.title}</span></nav>
    <section className="zg-guide-article-hero" style={{ backgroundImage: `url('${hub.image}')` }}><div><p className="zg-eyebrow">{hub.kicker}</p><h1>{hub.title}</h1><p>{hub.description}</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.8 }}>
      <p className="zg-kicker">{recommendations.length} jogos grátis · sem instalar</p>
      {hub.intro.map((paragraph) => <p key={paragraph} style={{ fontSize: '1.08rem', maxWidth: 760 }}>{paragraph}</p>)}
      {recommendations.length > 0 && <GuideRecommendationGrid guide={hub.slug} items={recommendations} />}
      {hub.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
      {recommendations.length > 0 && <>
        <h2>Todos os jogos da lista</h2>
        <div className="zg-related-grid">{recommendations.map((game) => <Link className="zg-related-card" key={game.href} href={game.href}><span>{game.title}</span><small>{game.reason}</small></Link>)}</div>
      </>}
      {hostedGames.length > 0 && <section>
        <h2>Jogos grátis do próprio Zap Game</h2>
        <p>Além dos jogos dos parceiros, o Zap Game hospeda jogos originais de código aberto que abrem na própria página, em computador ou celular.</p>
        <div className="zg-related-grid">{hostedGames.map((game) => <Link className="zg-related-card" key={game.href} href={game.href}><span>{game.title}</span><small>Jogo original · {game.category}</small></Link>)}</div>
      </section>}
      {relatedCategories.length > 0 && <section className="zg-guide-category-links">
        <h2>Explore o acervo por categoria</h2>
        <div className="zg-guide-category-link-list">{relatedCategories.map((related) => <Link key={related.slug} href={`/jogos/categoria/${related.slug}`}>Jogos de {related.label}</Link>)}</div>
      </section>}
      <section><h2>Perguntas frequentes</h2>{hub.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>
      <section className="zg-guide-category-links">
        <h2>Outras listas e guias</h2>
        <div className="zg-guide-category-link-list">
          {hub.relatedGuides.map((related) => <Link key={related.href} href={related.href}>{related.label}</Link>)}
          {otherHubs.map((other) => <Link key={other.slug} href={`/listas/${other.slug}`}>{other.title}</Link>)}
          <Link href="/listas">Ver todas as listas</Link>
        </div>
      </section>
      <p style={{ marginTop: '2rem' }}><Link href="/contato">Encontrou uma informação desatualizada? Fale com o Zap Game.</Link></p>
    </article>
  </div></main>
}
