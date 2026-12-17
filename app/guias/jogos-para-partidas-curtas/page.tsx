import type { Metadata } from 'next'
import Link from 'next/link'
import { comparisonGames } from '@/lib/comparison-games'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { GuideRecommendationGrid } from '@/components/guide-recommendations'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos de navegador para partidas curtas | Zap Game',
  description: 'Veja jogos de navegador classificados pela curadoria como opções para sessões curtas. Compare a proposta de cada título sem confundir ritmo editorial com duração garantida.',
  path: '/guias/jogos-para-partidas-curtas',
  image: '/brand/guide-quick-sessions.webp',
  imageAlt: 'Guia de jogos de navegador para partidas curtas',
  type: 'article',
})

const shortSessionCandidates = comparisonGames.filter((game) => game.session === 'Curta')

function normalizeGameTitle(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export default async function ShortSessionsGuide() {
  const games = await getGamePixGames()
  const recommendations = shortSessionCandidates.flatMap((candidate) => {
    const game = games.find((item) => normalizeGameTitle(item.title) === normalizeGameTitle(candidate.title))
    if (!game) return []
    return [{
      title: game.title,
      href: '/jogos/' + game.slug,
      reason: candidate.bestFor + '. A curadoria classifica a proposta como sessão curta; a duração real pode variar.',
      imageUrl: game.imageUrl,
      label: 'SESSÃO CURTA · CURADORIA',
    }]
  })

  return <main className="zg-shell"><div className="zg-wrap" style={{ maxWidth: 860, paddingBlock: '3rem' }}>
    <Link href="/guias">← Voltar aos guias</Link>
    <section className="zg-guide-article-hero" style={{ backgroundImage: "url('/brand/guide-quick-sessions.webp')" }}><div><p className="zg-eyebrow">GUIA DE RITMO</p><h1>Jogos de navegador para partidas curtas</h1><p>Encontre propostas para pausas rápidas, com objetivos fáceis de entender e sem compromisso com uma campanha longa. A classificação é editorial, não uma promessa de duração exata.</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.8 }}>
      <p className="zg-kicker">GUIA DE CURADORIA</p>
      <p>Nem todo momento de jogo precisa de uma campanha longa. Para uma pausa, vale procurar títulos com proposta direta, começo simples e partidas que não exigem acompanhar uma progressão extensa. O rótulo “Curta” no comparativo representa essa leitura editorial, não uma medição cronometrada de cada rodada.</p>
      {recommendations.length > 0
        ? <GuideRecommendationGrid guide="jogos-para-partidas-curtas" items={recommendations} />
        : <p>As fichas dos títulos desta seleção não estão disponíveis no feed atual do catálogo. Por isso, esta página não exibe cartões ou links de jogos que poderiam levar a páginas inexistentes.</p>}
      <h2>O que significa uma sessão curta</h2>
      <p>A curadoria considera a proposta descrita, o tipo de desafio e a facilidade para começar. Uma partida esportiva direta, uma experiência casual ou um desafio de estratégia rápida podem funcionar bem em uma pausa, mas isso não garante que toda rodada termine em poucos minutos.</p>
      <p>O tempo real depende das regras, do seu ritmo, da versão oferecida pelo parceiro e de como você decide jogar. Consulte a ficha para confirmar os controles e detalhes antes de abrir o título.</p>
      <h2>Escolha por categoria e proposta</h2>
      <p>Explore <Link href="/jogos/categoria/arcade">arcade</Link>, <Link href="/jogos/categoria/esporte">esporte</Link>, <Link href="/jogos/categoria/acao">ação</Link> e <Link href="/jogos/categoria/puzzle">puzzle</Link>. A categoria ajuda a encontrar um estilo, enquanto a descrição da ficha permite entender melhor o objetivo e a estrutura do jogo.</p>
      <p>Para comparar os critérios usados em cada título, consulte o <Link href="/guias/comparativo-jogos-de-navegador">comparativo de jogos de navegador</Link>. Para explorar outros formatos, volte ao <Link href="/jogos-online-gratis">catálogo de jogos no navegador</Link>.</p>
      <h2>Antes de começar</h2>
      <p>A disponibilidade, o carregamento e os recursos podem mudar porque o jogo é aberto no serviço parceiro. Se a página não carregar corretamente, volte ao catálogo e tente outro título da mesma categoria.</p>
      <p><Link href="/contato">Encontrou uma informação desatualizada? Envie uma correção ao Zap Game.</Link></p>
    </article>
  </div></main>
}
