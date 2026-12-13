import type { Metadata } from 'next'
import Link from 'next/link'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos online grátis no navegador | Neo Play',
  description: 'Encontre jogos online grátis para jogar no navegador, no PC ou no celular. Explore arcade, ação, esporte, puzzle e aventura sem instalar nada.',
  path: '/jogos-online-gratis',
  image: '/brand/zapgame-og.webp',
  imageAlt: 'Jogos online grátis no navegador no Neo Play',
})

const categories = [
  { href: '/jogos/categoria/arcade', label: 'Arcade', text: 'Partidas rápidas, reflexos e clássicos para começar sem preparação.' },
  { href: '/jogos/categoria/acao', label: 'Ação', text: 'Desafios de combate, fases e decisões para quem quer ritmo.' },
  { href: '/jogos/categoria/esporte', label: 'Esporte', text: 'Basquete, corrida e outras disputas para jogar em poucos cliques.' },
  { href: '/jogos/categoria/puzzle', label: 'Puzzle', text: 'Lógica, combinações e quebra-cabeças para jogar no seu tempo.' },
]

export default function FreeBrowserGamesPage() {
  return <main className="zg-shell"><div className="zg-wrap" style={{ maxWidth: 900, paddingBlock: '3rem' }}>
    <header className="zg-topbar">
      <Link href="/" aria-label="Neo Play início"><img className="zg-logo" src="/brand/neo-play-logo.svg" alt="Neo Play" /></Link>
      <nav className="zg-nav" aria-label="Navegação principal"><Link href="/#catalogo">Jogos</Link><Link href="/jogos/categoria/arcade">Categorias</Link><Link href="/guias">Guias</Link><Link href="/sobre">Sobre</Link></nav>
      <Link className="zg-top-cta zg-top-link" href="/#catalogo">Explorar jogos</Link>
    </header>

    <article className="zg-guide-article">
      <p className="zg-kicker">JOGOS SEM INSTALAÇÃO</p>
      <h1>Jogos online grátis para jogar no navegador</h1>
      <p className="zg-detail-summary">O Neo Play reúne jogos online grátis para jogar no PC ou no celular. Você pode escolher uma categoria, ler a ficha do jogo e abrir a versão disponível no serviço parceiro sem baixar um programa.</p>
      <p>O catálogo combina jogos de navegador com páginas editoriais que ajudam a escolher uma experiência. A disponibilidade pode mudar conforme o parceiro, por isso cada ficha informa a fonte e apresenta o caminho para jogar.</p>

      <h2>Escolha um estilo de jogo</h2>
      <div className="zg-category-discovery-grid">
        {categories.map((category) => <Link key={category.href} className="zg-category-discovery-card" href={category.href}>
          <span>Explorar categoria</span><strong>Jogos de {category.label}</strong><p>{category.text}</p><small>Ver jogos <span aria-hidden="true">→</span></small>
        </Link>)}
      </div>

      <h2>Como encontrar um jogo para agora</h2>
      <p>Use o catálogo principal para buscar um título ou filtrar por categoria. Para uma pausa curta, comece por <Link href="/guias/jogos-para-partidas-curtas">jogos para partidas rápidas</Link>. Se você estiver no celular, veja o guia de <Link href="/guias/tema/jogos-de-navegador-no-celular">jogos de navegador no celular</Link>.</p>
      <p>Quem quer jogar acompanhado pode conferir <Link href="/guias/jogos-para-jogar-com-amigos">jogos para jogar com amigos</Link>. A ficha de cada título informa o que a fonte descreve e abre o jogo em uma nova aba.</p>

      <div className="zg-guide-cta"><div><p className="zg-kicker">PRONTO PARA JOGAR?</p><h2>Explore o catálogo do Neo Play</h2><p>Escolha um jogo grátis, conheça a proposta e comece sem instalar nada.</p></div><Link className="zg-primary-btn" href="/#catalogo">Ver jogos agora <span aria-hidden="true">↗</span></Link></div>
    </article>
  </div></main>
}
