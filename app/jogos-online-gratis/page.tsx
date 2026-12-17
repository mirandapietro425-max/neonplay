import type { Metadata } from 'next'
import Link from 'next/link'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos grátis online para jogar agora | Zap Game',
  description: 'Encontre jogos grátis online para jogar agora no navegador, no PC ou no celular. Explore arcade, ação, esporte e puzzle sem baixar nada.',
  path: '/jogos-online-gratis',
  image: '/brand/zapgame-og.webp',
  imageAlt: 'Jogos online grátis no navegador no Zap Game',
})

const categories = [
  { href: '/jogos/categoria/arcade', label: 'Arcade', text: 'Partidas rápidas, reflexos e clássicos para começar sem preparação.' },
  { href: '/jogos/categoria/acao', label: 'Ação', text: 'Desafios de combate, fases e decisões para quem quer ritmo.' },
  { href: '/jogos/categoria/aventura', label: 'Aventura', text: 'Histórias, escolhas e mundos para explorar direto no navegador.' },
  { href: '/jogos/categoria/casual', label: 'Casual', text: 'Experiências simples para uma pausa e partidas fáceis de começar.' },
  { href: '/jogos/categoria/corrida', label: 'Corrida', text: 'Pistas e desafios para acelerar em diferentes estilos de jogo.' },
  { href: '/jogos/categoria/esporte', label: 'Esporte', text: 'Basquete, corrida e outras disputas para jogar em poucos cliques.' },
  { href: '/jogos/categoria/estrategia', label: 'Estratégia', text: 'Planeje movimentos, defenda posições e gerencie recursos.' },
  { href: '/jogos/categoria/plataforma', label: 'Plataforma', text: 'Salte, desvie de obstáculos e avance por fases.' },
  { href: '/jogos/categoria/puzzle', label: 'Puzzle', text: 'Lógica, combinações e quebra-cabeças para jogar no seu tempo.' },
  { href: '/jogos/categoria/quiz', label: 'Quiz', text: 'Teste conhecimentos, memória e raciocínio com perguntas.' },
]

const discoveryLinks = [
  { href: '/guias/tema/jogos-de-navegador-no-celular', title: 'Jogos para celular', text: 'Veja o que observar para jogar no navegador em uma tela sensível ao toque.' },
  { href: '/guias/tema/jogos-leves-para-pc-fraco', title: 'Jogos para PC fraco', text: 'Encontre critérios para escolher jogos leves em computadores com recursos limitados.' },
  { href: '/guias/jogos-para-partidas-curtas', title: 'Partidas rápidas', text: 'Opções para quem quer começar uma partida sem assumir uma campanha longa.' },
  { href: '/guias/tema/jogos-multiplayer-para-amigos', title: 'Multiplayer para amigos', text: 'Aprenda a diferenciar jogos locais, online e experiências para jogar acompanhado.' },
  { href: '/jogos-classicos-online', title: 'Jogos clássicos online', text: 'Relembre jogos antigos de navegador e consulte as fichas do acervo histórico.' },
]

const faqs = [
  { question: 'O Zap Game oferece jogos online grátis?', answer: 'Sim. O Zap Game reúne jogos que podem ser abertos pelo navegador sem cobrança para começar, conforme a disponibilidade e as regras do serviço parceiro de cada título.' },
  { question: 'Preciso baixar alguma coisa para jogar?', answer: 'Em geral, não. As fichas indicam a versão disponível e abrem o jogo no navegador; compatibilidade e recursos podem variar entre PC, celular e parceiro.' },
  { question: 'Posso jogar no celular?', answer: 'Alguns jogos funcionam melhor em telas sensíveis ao toque. Consulte a ficha e o guia de jogos de navegador no celular antes de começar.' },
]

export default function FreeBrowserGamesPage() {
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SEO_SITE_ORIGIN}/` }, { '@type': 'ListItem', position: 2, name: 'Jogos online grátis', item: `${SEO_SITE_ORIGIN}/jogos-online-gratis` }] },
  ]

  return <main className="zg-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><div className="zg-wrap" style={{ maxWidth: 900, paddingBlock: '3rem' }}>
    <header className="zg-topbar">
      <Link href="/" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></Link>
      <nav className="zg-nav" aria-label="Navegação principal"><Link href="/#catalogo">Jogos</Link><Link href="/jogos/categoria/arcade">Categorias</Link><Link href="/guias">Guias</Link><Link href="/sobre">Sobre</Link></nav>
      <Link className="zg-top-cta zg-top-link" href="/#catalogo">Explorar jogos</Link>
    </header>

    <article className="zg-guide-article">
      <p className="zg-kicker">JOGOS SEM INSTALAÇÃO</p>
      <h1>Jogos online grátis para jogar no navegador</h1>
      <p className="zg-detail-summary">O Zap Game reúne jogos online grátis para jogar no PC ou no celular. Você pode escolher uma categoria, ler a ficha do jogo e abrir a versão disponível no serviço parceiro sem baixar um programa.</p>
      <p>O catálogo combina jogos de navegador com páginas editoriais que ajudam a escolher uma experiência. A disponibilidade pode mudar conforme o parceiro, por isso cada ficha informa a fonte e apresenta o caminho para jogar.</p>

      <h2>Escolha um estilo de jogo</h2>
      <div className="zg-category-discovery-grid">
        {categories.map((category) => <Link key={category.href} className="zg-category-discovery-card" href={category.href}>
          <span>Explorar categoria</span><strong>Jogos de {category.label}</strong><p>{category.text}</p><small>Ver jogos <span aria-hidden="true">→</span></small>
        </Link>)}
      </div>

      <section aria-labelledby="discovery-title">
        <h2 id="discovery-title">Encontre um jogo pelo seu momento</h2>
        <p>Além das categorias, você pode escolher jogos grátis online pelo dispositivo, pelo tempo disponível ou pela vontade de jogar com outras pessoas. Nossos guias ajudam a comparar a proposta antes de abrir o jogo.</p>
        <div className="zg-category-discovery-grid">
          {discoveryLinks.map((link) => <Link key={link.href} className="zg-category-discovery-card" href={link.href}>
            <span>Guia Zap Game</span><strong>{link.title}</strong><p>{link.text}</p><small>Ver recomendações <span aria-hidden="true">→</span></small>
          </Link>)}
        </div>
      </section>

      <h2>Como encontrar um jogo para agora</h2>
      <p>Use o catálogo principal para buscar um título ou filtrar por categoria. Você pode jogar no navegador sem baixar nada, conferir a ficha de cada título e abrir a versão disponível no serviço parceiro.</p>
      <p>Para uma pausa curta, comece por <Link href="/guias/jogos-para-partidas-curtas">jogos para partidas rápidas</Link>. Quem quer jogar acompanhado pode conferir <Link href="/guias/jogos-para-jogar-com-amigos">jogos para jogar com amigos</Link>. A ficha informa o que a fonte descreve antes de você jogar agora.</p>

      <section aria-labelledby="faq-title"><h2 id="faq-title">Dúvidas sobre jogos online grátis</h2>{faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>

      <div className="zg-guide-cta"><div><p className="zg-kicker">PRONTO PARA JOGAR?</p><h2>Explore o catálogo do Zap Game</h2><p>Escolha um jogo grátis, conheça a proposta e comece sem instalar nada.</p></div><Link className="zg-primary-btn" href="/#catalogo">Ver jogos agora <span aria-hidden="true">↗</span></Link></div>
    </article>
  </div></main>
}
