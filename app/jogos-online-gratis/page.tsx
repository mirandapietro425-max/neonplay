import type { Metadata } from 'next'
import Link from 'next/link'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos online grátis no navegador | Zap Game',
  description: 'Encontre jogos online grátis para jogar no navegador, no PC ou no celular. Explore arcade, ação, esporte, puzzle e aventura sem instalar nada.',
  path: '/jogos-online-gratis',
  image: '/brand/zapgame-og.webp',
  imageAlt: 'Jogos online grátis no navegador no Zap Game',
})

const categories = [
  { href: '/jogos/categoria/arcade', label: 'Arcade', text: 'Partidas rápidas, reflexos e clássicos para começar sem preparação.' },
  { href: '/jogos/categoria/acao', label: 'Ação', text: 'Desafios de combate, fases e decisões para quem quer ritmo.' },
  { href: '/jogos/categoria/esporte', label: 'Esporte', text: 'Basquete, corrida e outras disputas para jogar em poucos cliques.' },
  { href: '/jogos/categoria/puzzle', label: 'Puzzle', text: 'Lógica, combinações e quebra-cabeças para jogar no seu tempo.' },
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

      <h2>Como encontrar um jogo para agora</h2>
      <p>Use o catálogo principal para buscar um título ou filtrar por categoria. Para uma pausa curta, comece por <Link href="/guias/jogos-para-partidas-curtas">jogos para partidas rápidas</Link>. Se você estiver no celular, veja o guia de <Link href="/guias/tema/jogos-de-navegador-no-celular">jogos de navegador no celular</Link>.</p>
      <p>Quem quer jogar acompanhado pode conferir <Link href="/guias/jogos-para-jogar-com-amigos">jogos para jogar com amigos</Link>. A ficha de cada título informa o que a fonte descreve e abre o jogo em uma nova aba.</p>

      <section aria-labelledby="faq-title"><h2 id="faq-title">Dúvidas sobre jogos online grátis</h2>{faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>

      <div className="zg-guide-cta"><div><p className="zg-kicker">PRONTO PARA JOGAR?</p><h2>Explore o catálogo do Zap Game</h2><p>Escolha um jogo grátis, conheça a proposta e comece sem instalar nada.</p></div><Link className="zg-primary-btn" href="/#catalogo">Ver jogos agora <span aria-hidden="true">↗</span></Link></div>
    </article>
  </div></main>
}
