import type { Metadata } from 'next'
import Link from 'next/link'
import { comparisonGames } from '@/lib/comparison-games'
import { createPageMetadata } from '@/lib/seo'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

const canonical = `${SEO_SITE_ORIGIN}/guias/comparativo-jogos-de-navegador`
const lastReviewed = '24 de outubro de 2026'

export const metadata: Metadata = createPageMetadata({
  title: 'Comparativo de jogos de navegador | Zap Game',
  description: 'Compare 12 jogos de navegador por categoria, proposta, sessão, multiplayer e origem, com curadoria editorial do Zap Game.',
  path: '/guias/comparativo-jogos-de-navegador',
  image: '/brand/guide-comparison.webp',
  imageAlt: 'Comparativo editorial de jogos de navegador no Zap Game',
  type: 'article',
})

export default function ComparisonPage() {
  const schema = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SEO_SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Guias', item: `${SEO_SITE_ORIGIN}/guias` },
      { '@type': 'ListItem', position: 3, name: 'Comparativo de jogos de navegador', item: canonical },
    ] },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Comparativo de jogos de navegador', numberOfItems: comparisonGames.length, itemListElement: comparisonGames.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SEO_SITE_ORIGIN}${game.href}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Qual é o melhor jogo de navegador para celular?', acceptedAnswer: { '@type': 'Answer', text: 'Não existe um melhor título universal. O comparativo indica propostas e mantém a compatibilidade móvel como a confirmar até que exista teste documentado.' } },
      { '@type': 'Question', name: 'Quais jogos de navegador são bons para partidas rápidas?', acceptedAnswer: { '@type': 'Answer', text: 'Body Drop 3D, Basketball Stars, Battle Simulator - Counter Stickman e Baby Hazel Bed Time aparecem no comparativo com classificação editorial de sessão curta. Isso não representa uma duração cronometrada; a sessão real pode variar. A duração de Bomber Friends permanece a confirmar.' } },
      { '@type': 'Question', name: 'Quais jogos permitem jogar com outra pessoa no navegador?', acceptedAnswer: { '@type': 'Answer', text: 'Basketball Stars tem modo local para duas pessoas no mesmo teclado, segundo o GamePix. Bomber Friends aparece na categoria Dois Jogadores, mas o tipo de conexão não é explicado. Among at Easter não tem sala ou conexão entre jogadores humanos documentada na página consultada.' } },
    ] },
  ]

  return <main className="zg-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><div className="zg-wrap" style={{ maxWidth: 1180, paddingBlock: '3rem' }}>
    <nav aria-label="Navegação estrutural"><Link href="/">Início</Link><span aria-hidden="true"> / </span><Link href="/guias">Guias</Link><span aria-hidden="true"> / </span><span>Comparativo</span></nav>
    <section className="zg-guide-article-hero" style={{ backgroundImage: "url('/brand/guide-comparison.webp')" }}><div><p className="zg-eyebrow">RECURSO DE REFERÊNCIA</p><h1>Comparativo de jogos de navegador</h1><p>Uma tabela editorial para comparar propostas, sessões, multiplayer e origem.</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.75 }}>
      <p className="zg-kicker">RECURSO EDITORIAL ZAP GAME</p>
      <p style={{ maxWidth: 800, fontSize: '1.1rem' }}>Compare jogos de navegador por proposta, categoria, tipo de sessão, multiplayer e origem. Este recurso organiza 12 títulos com curadoria editorial própria e separa informações do parceiro de classificações feitas pelo Zap Game.</p>
      <p><strong>Última revisão geral:</strong> {lastReviewed}. <strong>Campos de sessão e multiplayer rechecados:</strong> 17 de dezembro de 2026. A disponibilidade e os recursos podem mudar conforme a versão oferecida pelo GamePix.</p>

      <h2>Como este comparativo foi feito</h2>
      <p>Os títulos foram selecionados entre as fichas GamePix que receberam curadoria original do Zap Game. A categoria e a origem vêm do catálogo parceiro. “Melhor para” e “tipo de sessão” são classificações editoriais para ajudar na escolha, não avaliações oficiais. A coluna multiplayer diferencia o modo local documentado, a categoria do parceiro sem detalhes de conexão e a ausência de informação sobre uma partida entre pessoas. Celular e PC fraco permanecem “a confirmar” até existir um teste documentado.</p>

      <div style={{ overflowX: 'auto', marginBlock: '2rem' }}>
        <table style={{ borderCollapse: 'collapse', minWidth: 1120, width: '100%', fontSize: '0.92rem' }}>
          <caption style={{ textAlign: 'left', padding: '0.75rem 0', fontWeight: 700 }}>Tabela comparativa — revisão geral de {lastReviewed}; campos de sessão e multiplayer rechecados em 17 de dezembro de 2026</caption>
          <thead><tr>{['Jogo', 'Categoria', 'Melhor para', 'Sessão', 'Multiplayer', 'Celular', 'PC fraco', 'Curadoria', 'Origem'].map((heading) => <th key={heading} scope="col" style={{ textAlign: 'left', padding: '0.8rem', borderBottom: '2px solid currentColor' }}>{heading}</th>)}</tr></thead>
          <tbody>{comparisonGames.map((game) => <tr key={game.title}>{[
            <Link href={game.href}>{game.title}</Link>, game.category, game.bestFor, game.session, game.multiplayer, game.mobile, game.lowEndPc, game.editorial, game.source,
          ].map((value, index) => <td key={index} style={{ padding: '0.8rem', borderBottom: '1px solid color-mix(in srgb, currentColor 20%, transparent)', verticalAlign: 'top' }}>{value}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <h2>Como interpretar a tabela</h2>
      <p>“Local” identifica um modo documentado para duas pessoas no mesmo teclado; não significa uma sala pela internet. “Formato não detalhado” indica que o parceiro usa uma etiqueta de dois jogadores, mas não explica como os participantes entram na mesma partida. “Conexão entre jogadores não descrita” significa que a página consultada não confirma esse recurso. Compatibilidade móvel e desempenho em PC continuam “a confirmar” até existir teste documentado.</p>
      <p>Use os guias para refinar a escolha: <Link href="/guias/tema/jogos-de-navegador-no-celular">jogos no celular</Link>, <Link href="/guias/tema/jogos-leves-para-pc-fraco">jogos para PC fraco</Link>, <Link href="/guias/tema/jogos-multiplayer-para-amigos">multiplayer para amigos</Link> e <Link href="/guias/tema/jogos-de-esporte-no-navegador">jogos de esporte</Link>.</p>

      <h2>Perguntas frequentes</h2>
      <h3>Qual é o melhor jogo de navegador para celular?</h3><p>Não existe um melhor título universal. O comparativo indica propostas e mantém a compatibilidade móvel como a confirmar até que exista teste documentado.</p>
      <h3>Quais jogos são bons para partidas rápidas?</h3><p>Body Drop 3D, Basketball Stars, Battle Simulator - Counter Stickman e Baby Hazel Bed Time aparecem no comparativo com classificação editorial de sessão curta. Isso não representa uma duração cronometrada; a sessão real pode variar. A duração de Bomber Friends permanece a confirmar.</p>
      <h3>Quais jogos permitem jogar com outra pessoa?</h3><p>Basketball Stars tem modo local para duas pessoas no mesmo teclado, segundo o GamePix. Bomber Friends aparece na categoria “Dois Jogadores”, mas a página consultada não explica o tipo de conexão. Among at Easter não documenta uma sala ou conexão entre jogadores humanos.</p>
      <p><Link href="/contato">Encontrou uma informação incorreta? Envie uma correção ao Zap Game.</Link></p>
    </article>
  </div></main>
}
