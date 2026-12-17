import type { Metadata } from 'next'
import Link from 'next/link'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { GuideRecommendationGrid } from '@/components/guide-recommendations'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Como escolher um jogo de navegador | Zap Game',
  description: 'Aprenda a comparar jogos de navegador por objetivo, controles, dispositivo, modo de partida e origem antes de começar.',
  path: '/guias/como-escolher-jogos-de-navegador',
  image: '/brand/guide-how-to-choose.webp',
  imageAlt: 'Guia para escolher jogos de navegador no Zap Game',
  type: 'article',
})

const recommendationSlugs = [
  'gamepix-basketball-stars-35lbe',
  'gamepix-amaze-escape-am511',
  'gamepix-babel-tower-45tbr',
]

export default async function ChoosingGuide() {
  const games = await getGamePixGames()
  const recommendations = recommendationSlugs.flatMap((slug) => {
    const game = games.find((item) => item.slug === slug)
    if (!game) return []
    return [{
      title: game.title,
      href: '/jogos/' + game.slug,
      reason: game.editorial?.description ?? game.summary ?? 'Consulte a ficha para conhecer a proposta desta opção.',
      imageUrl: game.imageUrl,
    }]
  })

  return <main className="zg-shell"><div className="zg-wrap" style={{ maxWidth: 860, paddingBlock: '3rem' }}>
    <Link href="/guias">← Voltar aos guias</Link>
    <section className="zg-guide-article-hero" style={{ backgroundImage: "url('/brand/guide-how-to-choose.webp')" }}><div><p className="zg-eyebrow">GUIA DE MÉTODO</p><h1>Como escolher um jogo de navegador</h1><p>Critérios práticos para comparar objetivo, controles, dispositivo, origem e tipo de partida.</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.8 }}>
      <p className="zg-kicker">GUIA DE CURADORIA</p>
      <p>Escolher um jogo fica mais fácil quando você sabe o que quer fazer. Em vez de olhar apenas para a capa, comece pela intenção: passar alguns minutos, competir, resolver um problema, administrar recursos ou acompanhar uma aventura. Depois confira se a versão disponível combina com seu aparelho e com o tempo que você tem.</p>
      {recommendations.length > 0
        ? <GuideRecommendationGrid guide="como-escolher-jogos-de-navegador" items={recommendations} />
        : <p>As fichas selecionadas para este guia não estão disponíveis no feed atual do catálogo. Explore as categorias para encontrar opções que estejam disponíveis agora.</p>}
      <h2>1. Comece pela categoria, mas leia o objetivo</h2>
      <p><Link href="/jogos/categoria/arcade">Arcade</Link> e <Link href="/jogos/categoria/casual">casual</Link> podem ser boas portas de entrada para desafios diretos. <Link href="/jogos/categoria/esporte">Esporte</Link> e <Link href="/jogos/categoria/acao">ação</Link> atendem quem procura disputa e ritmo. <Link href="/jogos/categoria/estrategia">Estratégia</Link> e <Link href="/jogos/categoria/aventura">aventura</Link> podem envolver decisões ou progressão; <Link href="/jogos/categoria/puzzle">puzzle</Link> é uma escolha para quem prefere resolver problemas. A categoria ajuda a descobrir, mas não substitui a descrição do jogo.</p>
      <h2>2. Confira controles e dispositivo</h2>
      <p>Veja se a ficha informa teclado, mouse ou controles por toque. Uma página que o parceiro lista como compatível com celular não garante que todos os comandos funcionem bem em uma tela sensível ao toque. Quando o método de controle não estiver descrito, trate-o como informação a confirmar e teste a versão aberta antes de continuar.</p>
      <p>Em computadores, confira se o jogo pede teclas específicas ou se permite remapeamento. Em celulares e tablets, observe orientação da tela, tamanho dos botões e se há comandos visíveis. O navegador, o aparelho e a versão servida pelo parceiro também podem alterar a experiência.</p>
      <h2>3. Entenda o tipo de partida</h2>
      <p>“Dois jogadores” pode significar dividir o mesmo teclado ou dispositivo. Multiplayer remoto exige sinais adicionais, como criar uma sala, entrar com código, enviar convite ou conectar participantes em aparelhos separados. Não assuma que uma etiqueta genérica comprova uma partida online. Leia também o <Link href="/guias/jogos-para-jogar-com-amigos">guia de jogos para jogar com amigos lado a lado</Link> e o <Link href="/guias/tema/jogos-multiplayer-para-amigos">guia de multiplayer online</Link>.</p>
      <h2>4. Confira a origem e a natureza da informação</h2>
      <p>As fichas do catálogo identificam a plataforma parceira quando essa informação está disponível. O Zap Game pode receber títulos por feeds da GamePix, GameMonetize e Gamezop; a disponibilidade e as regras de execução dependem de cada serviço. Uma descrição fornecida pelo parceiro não é a mesma coisa que um teste independente feito pelo Zap Game.</p>
      <p>Os textos identificados como curadoria própria organizam a proposta e ajudam a comparar os títulos. Compatibilidade, controles, modos de jogo e duração só devem ser tratados como confirmados quando a ficha ou a fonte indicada os documenta. Uma classificação editorial de sessão curta, por exemplo, não promete um tempo cronometrado.</p>
      <h2>5. Faça uma checagem rápida antes de começar</h2>
      <ul>
        <li>Confirme se o objetivo do jogo combina com o que você procura.</li>
        <li>Leia os controles e veja se correspondem ao seu aparelho.</li>
        <li>Confira se o modo é individual, local ou remoto — e se isso está documentado.</li>
        <li>Observe a origem da versão e abra o jogo pelo link apresentado na ficha.</li>
        <li>Se a página externa solicitar dados que não parecem necessários, não os forneça.</li>
      </ul>
      <h2>6. Proteja sua experiência</h2>
      <p>Use um navegador atualizado, evite baixar arquivos oferecidos por páginas não relacionadas à ficha e não forneça senhas ou dados de pagamento para iniciar uma partida, a menos que você tenha verificado diretamente a legitimidade do serviço. Para crianças, responsáveis devem acompanhar a navegação e conferir os links e anúncios apresentados pela plataforma externa.</p>
      <p><Link href="/sobre">Leia os critérios editoriais do Zap Game</Link>, consulte o <Link href="/guias/comparativo-jogos-de-navegador">comparativo de jogos</Link> ou <Link href="/contato">envie uma sugestão de melhoria</Link>.</p>
    </article>
  </div></main>
}
