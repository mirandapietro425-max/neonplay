import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { intentGuideBySlug, intentGuides } from '@/lib/intent-guides'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames } from '@/lib/gamemonetize-catalog'
import { categoryLabels } from '@/lib/game-catalog'
import { GuideRecommendationGrid } from '@/components/guide-recommendations'
import { createPageMetadata } from '@/lib/seo'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

const remoteMultiplayerCandidates = [
  {
    source: 'gamepix',
    title: 'Oxy Arena',
    reason: 'O parceiro descreve partidas online e salas privadas criadas com código para convidar amigos.',
    sourceUrl: 'https://www.gamepix.com/play/oxy-arena',
  },
  {
    source: 'gamepix',
    title: 'Dot Brawl',
    reason: 'O parceiro descreve partidas online, grupos e lobby privado com código de convite.',
    sourceUrl: 'https://www.gamepix.com/play/dot-brawl',
  },
  {
    source: 'gamepix',
    title: 'Khalaya.io',
    reason: 'A descrição informa modos online com jogadores reais e salas privadas para amigos.',
    sourceUrl: 'https://www.gamepix.com/play/khalaya-io',
  },
  {
    source: 'gamepix',
    title: 'Tumblefluff',
    reason: 'A página descreve partidas online rápidas e sala privada com código para até oito participantes.',
    sourceUrl: 'https://www.gamepix.com/play/tumblefluff',
  },
  {
    source: 'gamemonetize',
    title: 'Rickshaw Rumble 3D',
    reason: 'A descrição fornecida pelo GameMonetize informa sala privada com código para competir online com até cinco amigos.',
  },
] as const

function normalizeGameTitle(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}
const guideArt: Record<string, { label: string; image: string }> = {
  'jogos-de-navegador-no-celular': { label: 'GUIA PARA CELULAR', image: '/brand/guide-mobile.webp' },
  'jogos-leves-para-pc-fraco': { label: 'GUIA DE DESEMPENHO', image: '/brand/guide-low-pc.webp' },
  'jogos-multiplayer-para-amigos': { label: 'GUIA MULTIPLAYER', image: '/brand/guide-multiplayer.webp' },
  'jogos-de-esporte-no-navegador': { label: 'GUIA DE ESPORTES', image: '/brand/guide-sports.webp' },
}

export const dynamicParams = false

export function generateStaticParams() {
  return intentGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = intentGuideBySlug.get(slug)
  if (!guide) return { title: 'Guia não encontrado | Zap Game', robots: { index: false, follow: true } }
  return createPageMetadata({
    title: `${guide.title} | Zap Game`,
    description: guide.description,
    path: `/guias/tema/${guide.slug}`,
    image: guideArt[guide.slug]?.image,
    imageAlt: `Imagem do guia ${guide.title} — Zap Game`,
    type: 'article',
  })
}

export default async function IntentGuidePage({ params }: Props) {
  const { slug } = await params
  const guide = intentGuideBySlug.get(slug)
  if (!guide) notFound()
  const art = guideArt[guide.slug]
  const isRemoteMultiplayerGuide = guide.slug === 'jogos-multiplayer-para-amigos'
  const [gamePixGames, gameMonetizeGames] = await Promise.all([
    guide.games.length > 0 || isRemoteMultiplayerGuide ? getGamePixGames() : Promise.resolve([]),
    isRemoteMultiplayerGuide ? getGameMonetizeGames() : Promise.resolve([]),
  ])
  const recommendations = guide.games.flatMap((item) => {
    const game = gamePixGames.find((candidate) => candidate.slug === item.href.split('/').pop())
    if (!game) return []
    return [{
      ...item,
      title: game.title,
      href: '/jogos/' + game.slug,
      imageUrl: game.imageUrl,
      label: game.editorial ? 'CURADORIA PRÓPRIA' : 'INDICAÇÃO DO CATÁLOGO',
    }]
  })
  const remoteRecommendations = isRemoteMultiplayerGuide
    ? remoteMultiplayerCandidates.flatMap((candidate) => {
      const sourceGames = candidate.source === 'gamemonetize' ? gameMonetizeGames : gamePixGames
      const game = sourceGames.find((item) => normalizeGameTitle(item.title) === normalizeGameTitle(candidate.title))
      if (!game) return []
      return [{
        title: game.title,
        href: '/jogos/' + game.slug,
        reason: candidate.reason,
        imageUrl: game.imageUrl,
        label: candidate.source === 'gamemonetize' ? 'SALA REMOTA · GAMEMONETIZE' : 'SALA REMOTA · GAMEPIX',
        ...(candidate.source === 'gamepix' ? { sourceUrl: candidate.sourceUrl } : {}),
      }]
    })
    : []
  const relatedCategories = (guide.categories ?? []).flatMap((slug) => {
    const label = categoryLabels[slug]
    return label ? [{ slug, label }] : []
  })
  const canonical = `${SEO_SITE_ORIGIN}/guias/tema/${guide.slug}`
  const schema = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SEO_SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Guias', item: `${SEO_SITE_ORIGIN}/guias` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
    ] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: guide.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
  ]

  return <main className="zg-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><div className="zg-wrap" style={{ maxWidth: 900, paddingBlock: '3rem' }}>
    <nav aria-label="Navegação estrutural"><Link href="/">Início</Link><span aria-hidden="true"> / </span><Link href="/guias">Guias</Link><span aria-hidden="true"> / </span><span>{guide.title}</span></nav>
    <section className="zg-guide-article-hero" style={{ backgroundImage: `url('${art.image}')` }}><div><p className="zg-eyebrow">{art.label}</p><h1>{guide.title}</h1><p>{guide.description}</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.8 }}>
      <p className="zg-kicker">{guide.kicker}</p>
      <p style={{ fontSize: '1.12rem', maxWidth: 760 }}>{guide.intro}</p>
      {recommendations.length > 0 && <GuideRecommendationGrid guide={guide.slug} items={recommendations} />}
      {guide.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
      {recommendations.length > 0 && <><h2>Jogos relacionados no Zap Game</h2>
      <div className="zg-related-grid">{recommendations.map((game) => <Link className="zg-related-card" key={game.href} href={game.href}><span>{game.title}</span><small>{game.reason}</small></Link>)}</div></>}
      {remoteRecommendations.length > 0 && <section>
        <h2>Exemplos com salas e convites online documentados</h2>
        <p>Estes títulos só aparecem aqui quando a ficha correspondente também está presente no feed atual do Zap Game. As descrições dos parceiros informam partidas online ou salas privadas com código; confirme os requisitos e as opções exibidas na versão aberta antes de combinar a partida.</p>
        <GuideRecommendationGrid guide="jogos-multiplayer-remoto" items={remoteRecommendations} />
        {remoteRecommendations.filter((game) => game.sourceUrl).map((game) => <p key={game.href}><strong>{game.title}:</strong> <a href={game.sourceUrl} target="_blank" rel="noopener noreferrer">consultar a descrição e as instruções do parceiro</a>.</p>)}
      </section>}
      {guide.slug === 'jogos-multiplayer-para-amigos' && <section><h2>Procura opções para jogar lado a lado?</h2><p>Veja o <Link href="/guias/jogos-para-jogar-com-amigos">guia de jogos para jogar com amigos</Link>, com opções locais documentadas e a diferença entre dividir o teclado e jogar pela internet.</p></section>}
      {relatedCategories.length > 0 && <section className="zg-guide-category-links">
        <h2>Explore o acervo por categoria</h2>
        <div className="zg-guide-category-link-list">{relatedCategories.map((related) => <Link key={related.slug} href={`/jogos/categoria/${related.slug}`}>Jogos de {related.label}</Link>)}</div>
      </section>}
      <section><h2>Perguntas frequentes</h2>{guide.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>
      <p style={{ marginTop: '2rem' }}><Link href="/contato">Encontrou uma informação desatualizada? Fale com o Zap Game.</Link></p>
    </article>
  </div></main>
}
