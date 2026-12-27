import type { Metadata } from 'next'
import Link from 'next/link'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { GuideRecommendationGrid } from '@/components/guide-recommendations'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos para 2 jogadores no mesmo teclado | Zap Game',
  description: 'Veja jogos de navegador para duas pessoas no mesmo teclado ou na mesma tela, com modos locais documentados e a diferença para partidas online.',
  path: '/guias/jogos-para-jogar-com-amigos',
  image: '/brand/guide-friends.webp',
  imageAlt: 'Guia de jogos de navegador para jogar com amigos',
  type: 'article',
})

const localMultiplayerCandidates = [
  {
    title: 'Basketball Stars',
    label: '1V1 OU 2V2 NO MESMO TECLADO',
    reason: 'Partidas locais de 1 contra 1 ou 2 contra 2 no mesmo teclado, conforme a página do parceiro.',
    detail: 'A página do GamePix documenta partidas locais para duas pessoas: 1 contra 1 ou 2 contra 2, dividindo o teclado. O modo descrito é local; a página consultada não confirma uma sala remota entre dispositivos.',
    sourceUrl: 'https://www.gamepix.com/play/basketball-stars',
  },
  {
    title: 'Ragdoll Archers',
    label: 'DUELO LOCAL 1V1',
    reason: 'Duelo local de arco e flecha para duas pessoas no mesmo teclado.',
    detail: 'A GamePix confirma um modo PvP local em que duas pessoas disputam no mesmo teclado, usando conjuntos diferentes de teclas. A ficha não apresenta esse modo como uma partida remota entre aparelhos.',
    sourceUrl: 'https://www.gamepix.com/play/ragdoll-archers',
  },
  {
    title: 'Basket Slam Dunk 2',
    label: 'BASQUETE LOCAL PARA DOIS',
    reason: 'Modo local para duas pessoas no mesmo teclado ou na mesma tela sensível ao toque.',
    detail: 'A página do GamePix descreve um modo multiplayer local para duas pessoas, com disputa no mesmo teclado ou na mesma tela sensível ao toque. Isso não significa que dois celulares separados estejam conectados à mesma partida.',
    sourceUrl: 'https://www.gamepix.com/play/basket-slam-dunk-2',
  },
  {
    title: 'Clash Of Empires',
    label: 'ESTRATÉGIA LOCAL 1V1',
    reason: 'Duelo local entre dois jogadores, com conjuntos de teclas próprios para cada lado.',
    detail: 'A GamePix descreve explicitamente um modo local para dois jogadores. O jogador azul usa W, A, S, D, Enter e F; o jogador vermelho usa as setas, Enter do teclado numérico e L.',
    sourceUrl: 'https://www.gamepix.com/play/clash-of-empires',
  },
  {
    title: 'Block Head Soccer',
    label: 'FUTEBOL LOCAL 1V1',
    reason: 'Partida local de futebol para duas pessoas, com controles separados no teclado.',
    detail: 'A página do GamePix informa um modo de dois jogadores para multiplayer local. O primeiro usa W, A, S e D; o segundo usa as setas do teclado.',
    sourceUrl: 'https://www.gamepix.com/play/block-head-soccer',
  },
]

function normalizeGameTitle(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export default async function FriendsGuide() {
  const games = await getGamePixGames()
  const recommendations = localMultiplayerCandidates.flatMap((candidate) => {
    const game = games.find((item) => normalizeGameTitle(item.title) === normalizeGameTitle(candidate.title))
    if (!game) return []
    return [{
      ...candidate,
      href: '/jogos/' + game.slug,
      imageUrl: game.imageUrl,
    }]
  })

  const pageUrl = `${SEO_SITE_ORIGIN}/guias/jogos-para-jogar-com-amigos`
  const recommendationNames = recommendations.map((game) => game.title)
  const faqs = [
    {
      question: 'Quais jogos para duas pessoas estão disponíveis no Zap Game?',
      answer: recommendations.length > 0
        ? `As fichas presentes no catálogo atual para esta seleção são: ${recommendationNames.join(', ')}. Os modos documentados são locais; confira os controles descritos em cada ficha.`
        : 'No momento, as fichas desta seleção não aparecem no feed atual do catálogo. A página não exibe links para jogos que não estejam disponíveis.',
    },
    {
      question: 'Esses jogos permitem jogar pela internet em dispositivos diferentes?',
      answer: 'Não é isso que esta seleção confirma. Os modos apresentados são locais, para compartilhar o mesmo computador ou tela. Para partidas remotas, procure salas, códigos de convite ou instruções para conectar aparelhos diferentes.',
    },
    {
      question: 'Todos os jogos usam o mesmo teclado?',
      answer: 'Não necessariamente. Alguns dividem o teclado entre os jogadores; Basket Slam Dunk 2 também descreve jogo local na mesma tela sensível ao toque. Consulte os controles indicados na ficha e na página do parceiro.',
    },
  ]
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SEO_SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Guias', item: `${SEO_SITE_ORIGIN}/guias` },
        { '@type': 'ListItem', position: 3, name: 'Jogos para 2 jogadores no mesmo teclado', item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Jogos para 2 jogadores no mesmo teclado | Zap Game',
      description: 'Seleção de jogos de navegador com modos locais documentados para duas pessoas.',
      url: pageUrl,
      inLanguage: 'pt-BR',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: recommendationNames.length,
        itemListElement: recommendations.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: game.title,
          url: `${SEO_SITE_ORIGIN}${game.href}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ]

  return <main className="zg-shell">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <div className="zg-wrap" style={{ maxWidth: 860, paddingBlock: '3rem' }}>
    <Link href="/guias">← Voltar aos guias</Link>
    <section className="zg-guide-article-hero" style={{ backgroundImage: "url('/brand/guide-friends.webp')" }}><div><p className="zg-eyebrow">GUIA SOCIAL</p><h1>Jogos para 2 jogadores no mesmo teclado</h1><p>Encontre jogos de navegador para jogar lado a lado, compartilhando o computador ou a mesma tela. Veja quais modos locais estão documentados e como eles se diferenciam de partidas pela internet.</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.8 }}>
      <p className="zg-kicker">GUIA DE CURADORIA</p>
      <p>Está procurando jogos para duas pessoas no mesmo computador? Esta seleção reúne títulos cujas páginas de origem descrevem um modo multiplayer local. Isso significa que os participantes dividem o teclado ou a mesma tela, em vez de entrar necessariamente em uma sala pela internet. As recomendações só aparecem quando a ficha correspondente também está presente no catálogo atual do Zap Game.</p>
      {recommendations.length > 0
        ? <GuideRecommendationGrid guide="jogos-para-jogar-com-amigos" items={recommendations} />
        : <p>As fichas correspondentes não estão disponíveis no feed atual do catálogo. Por isso, esta página não exibe links de jogo que poderiam levar a uma ficha inexistente.</p>}
      <h2>Jogos locais para duas pessoas no mesmo teclado ou tela</h2>
      {recommendations.map((game) => <section key={game.href}>
        <h3>{game.title}</h3>
        <p>{game.detail}</p>
        <p>Fonte: <a href={game.sourceUrl} target="_blank" rel="noopener noreferrer">página de {game.title} no GamePix</a>.</p>
      </section>)}
      <h2>Nem toda etiqueta “dois jogadores” significa jogo online</h2>
      <p>Bomber Friends aparece na categoria “Dois Jogadores” do GamePix, mas a página consultada não explica se a modalidade é local ou pela internet. Por isso, o Zap Game não promete que seja possível convidar alguém de outro aparelho.</p>
      <p>Já a descrição de Among at Easter fala do jogador no papel de impostor e dos tripulantes cumprindo tarefas, mas não documenta uma sala ou conexão de outros jogadores humanos. Não o tratamos como recomendação confirmada para jogar com amigos.</p>
      <h2>Como diferenciar jogo local de multiplayer online</h2>
      <p>Procure opções como criar sala, entrar com código, enviar convite ou encontrar participantes, acompanhadas de instruções para cada pessoa usar seu próprio dispositivo. Sem esses sinais, classifique o modo como local ou não confirmado, em vez de assumir que a palavra “multiplayer” significa conexão online.</p>
      <p>Para entender esses critérios com mais detalhe, leia também <Link href="/guias/tema/jogos-multiplayer-para-amigos">como identificar multiplayer online no navegador</Link>.</p>
      <section className="zg-guide-category-links" aria-labelledby="friends-category-links">
        <h2 id="friends-category-links">Explore outros jogos por estilo</h2>
        <div className="zg-guide-category-link-list">
          <Link href="/jogos/categoria/esporte">Jogos de esporte</Link>
          <Link href="/jogos/categoria/acao">Jogos de ação</Link>
          <Link href="/jogos/categoria/estrategia">Jogos de estratégia</Link>
        </div>
      </section>
      <h2>Perguntas frequentes sobre jogos para dois jogadores</h2>
      {faqs.map((faq) => <section key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></section>)}
      <p><Link href="/contato">Encontrou uma informação desatualizada? Avise o Zap Game.</Link></p>
    </article>
  </div></main>
}
