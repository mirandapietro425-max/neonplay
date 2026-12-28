import type { Metadata } from 'next'
import Link from 'next/link'
import { growthHubs } from '@/lib/growth-hubs'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Listas de jogos grátis para jogar no navegador | Zap Game',
  description: 'Jogos parecidos com Roblox, Minecraft e GTA, jogos para 2 jogadores no mesmo teclado, xadrez, tabuleiro e cartas: listas grátis para jogar no navegador.',
  path: '/listas',
})

export default function ListsPage() {
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SEO_SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Listas de jogos', item: `${SEO_SITE_ORIGIN}/listas` },
    ] },
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Listas de jogos grátis', url: `${SEO_SITE_ORIGIN}/listas`, isPartOf: { '@type': 'WebSite', name: 'Zap Game', url: SEO_SITE_ORIGIN }, mainEntity: { '@type': 'ItemList', numberOfItems: growthHubs.length, itemListElement: growthHubs.map((hub, index) => ({ '@type': 'ListItem', position: index + 1, name: hub.title, url: `${SEO_SITE_ORIGIN}/listas/${hub.slug}` })) } },
  ]

  return <main className="zg-shell zg-guides-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><div className="zg-wrap" style={{ maxWidth: 1180, paddingBlock: '2rem 4rem' }}>
    <Link className="zg-guides-back" href="/">← Voltar ao Zap Game</Link>
    <section className="zg-guides-hero"><div className="zg-guides-hero-copy"><p className="zg-eyebrow">LISTAS ZAP GAME</p><h1>Os jogos que você procura, <span>já em uma lista.</span></h1><p>Seleções prontas para jogar agora: jogos parecidos com os favoritos, duelos para dois e clássicos de tabuleiro e cartas.</p><div className="zg-guides-hero-meta"><span><b>{String(growthHubs.length).padStart(2, '0')}</b> listas</span><span><b>100%</b> grátis</span><span><b>0</b> downloads</span></div></div></section>
    <section className="zg-guides-intro"><div><p className="zg-kicker">ESCOLHA UMA LISTA</p><h2>O que você quer jogar hoje?</h2></div><p>Cada jogo aparece com um motivo curto baseado na descrição do parceiro, e os links abrem direto a ficha com o botão de jogar.</p></section>
    <div className="zg-guides-grid">{growthHubs.map((hub, index) => <Link className="zg-guide-card" style={{ backgroundImage: `linear-gradient(145deg, rgba(12,17,38,.78), rgba(17,21,37,.98) 78%), url('${hub.image}')` }} key={hub.slug} href={`/listas/${hub.slug}`}><div className="zg-guide-card-top"><span className="zg-guide-index">{String(index + 1).padStart(2, '0')}</span><span className="zg-guide-type">{hub.kicker}</span><span className="zg-guide-arrow">↗</span></div><h3>{hub.title}</h3><p>{hub.description}</p><span className="zg-guide-read">Abrir lista</span></Link>)}</div>
    <p className="zg-guides-intro-link"><Link href="/guias">Ver também os guias para escolher um jogo <span aria-hidden="true">↗</span></Link></p>
  </div></main>
}
