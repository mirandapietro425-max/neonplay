import type { Metadata } from 'next'
import Link from 'next/link'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { GuideRecommendationGrid } from '@/components/guide-recommendations'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos para jogar com amigos: opções locais e online | Zap Game',
  description: 'Encontre jogos de navegador para duas pessoas no mesmo teclado e aprenda a diferenciar partidas locais de multiplayer pela internet.',
  path: '/guias/jogos-para-jogar-com-amigos',
  image: '/brand/guide-friends.webp',
  imageAlt: 'Guia de jogos de navegador para jogar com amigos',
  type: 'article',
})

export default async function FriendsGuide() {
  const games = await getGamePixGames()
  const basketball = games.find((item) => item.slug === 'gamepix-basketball-stars-35lbe')
  const recommendations = [
    {
      title: 'Basketball Stars',
      href: '/jogos/gamepix-basketball-stars-35lbe',
      reason: 'Dois jogadores locais podem dividir o mesmo teclado em partidas 1 contra 1 ou 2 contra 2, segundo a documentação do GamePix.',
      imageUrl: basketball?.imageUrl,
      label: 'DOIS JOGADORES LOCAIS',
    },
    {
      title: 'Fireboy & Watergirl: Forest Temple',
      href: '/jogos/fireboy-watergirl-forest-temple',
      reason: 'Puzzle cooperativo concebido para duas pessoas compartilharem um teclado; também pode ser jogado individualmente alternando personagens.',
      imageUrl: '/brand/games/archive/fireboy_and_watergirl-in-the-forest-temple.webp',
      label: 'COOPERAÇÃO LOCAL — ARQUIVO',
    },
  ]
  return <main className="zg-shell"><div className="zg-wrap" style={{ maxWidth: 860, paddingBlock: '3rem' }}>
    <Link href="/guias">← Voltar aos guias</Link>
    <section className="zg-guide-article-hero" style={{ backgroundImage: "url('/brand/guide-friends.webp')" }}><div><p className="zg-eyebrow">GUIA SOCIAL</p><h1>Jogos para jogar com amigos: opções locais e online</h1><p>Veja duas opções documentadas para jogar lado a lado e aprenda a reconhecer quando uma partida realmente acontece pela internet.</p></div></section>
    <article className="zg-guide-article" style={{ lineHeight: 1.8 }}>
      <p className="zg-kicker">GUIA DE CURADORIA</p>
      <p>Antes de combinar uma partida, descubra se cada pessoa vai usar o próprio aparelho ou se vocês precisam estar diante do mesmo computador. Alguns jogos permitem dividir o teclado; outros oferecem salas online; e há títulos que parecem multiplayer, mas descrevem apenas uma pessoa jogando contra personagens do próprio jogo.</p>
      <GuideRecommendationGrid guide="jogos-para-jogar-com-amigos" items={recommendations} />
      <h2>Basketball Stars: disputa local no mesmo teclado</h2>
      <p>A página do parceiro GamePix documenta partidas locais para duas pessoas: 1 contra 1 ou 2 contra 2, dividindo o teclado. O primeiro jogador usa W, A, S, D, B e Z/V; o segundo usa as setas, L e K. Isso é multiplayer local — não é uma confirmação de que duas pessoas em computadores diferentes possam entrar na mesma partida.</p>
      <p>Fonte: <a href="https://www.gamepix.com/play/basketball-stars" target="_blank" rel="noopener noreferrer">instruções e modos de Basketball Stars no GamePix</a>.</p>
      <h2>Fireboy & Watergirl: cooperação local</h2>
      <p>Forest Temple foi concebido como um quebra-cabeça cooperativo para duas pessoas usando um teclado: uma controla Fireboy pelas setas e a outra controla Watergirl por W, A, S e D. Também é possível jogar sozinho alternando os personagens. A fonte consultada descreve a versão móvel como uma experiência individual; confira a versão arquivada na ficha antes de começar.</p>
      <p>Fontes: <a href="https://www.mobygames.com/game/144769/the-forest-temple/" target="_blank" rel="noopener noreferrer">descrição e créditos do jogo no MobyGames</a> e <a href="https://www.fireboynwatergirl.com/?id=3&p=page" target="_blank" rel="noopener noreferrer">FAQ sobre controles e dispositivos</a>.</p>
      <h2>Nem toda etiqueta “dois jogadores” significa jogo online</h2>
      <p>Bomber Friends aparece na categoria “Dois Jogadores” do GamePix, mas a página consultada não explica se a modalidade é local ou pela internet. Por isso, o Zap Game não promete que seja possível convidar alguém de outro aparelho.</p>
      <p>Já a descrição de Among at Easter fala do jogador no papel de impostor e dos tripulantes cumprindo tarefas, mas não documenta uma sala ou conexão de outros jogadores humanos. Não o tratamos como recomendação confirmada para jogar com amigos.</p>
      <h2>Como descobrir se o multiplayer é remoto</h2>
      <p>Procure opções como criar sala, entrar com código, enviar convite ou encontrar participantes, acompanhadas de instruções para cada pessoa usar seu próprio dispositivo. Sem esses sinais, classifique o modo como local ou não confirmado, em vez de assumir que a palavra “multiplayer” significa conexão online.</p>
      <p>Para entender esses critérios com mais detalhe, leia também <Link href="/guias/tema/jogos-multiplayer-para-amigos">como identificar multiplayer online no navegador</Link>.</p>
      <p><Link href="/contato">Encontrou uma informação desatualizada? Avise o Zap Game.</Link></p>
    </article>
  </div></main>
}
