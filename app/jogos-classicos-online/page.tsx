import type { Metadata } from 'next'
import Link from 'next/link'
import { catalogGames, compareCatalogPopularity } from '@/lib/game-catalog'
import { hasDistinctiveGameSummary } from '@/lib/game-seo'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Jogos clássicos online e antigos | Zap Game',
  description: 'Relembre jogos clássicos online e jogos antigos de navegador. Explore títulos em Flash, arcade, ação e estratégia com fichas e links para versões preservadas.',
  path: '/jogos-classicos-online',
  image: '/brand/zapgame-og.webp',
  imageAlt: 'Jogos clássicos e jogos antigos de navegador no Zap Game',
})

const featuredSlugs = [
  'super-smash-flash',
  'super-smash-flash-2',
  'friday-night-funkin-flash-edition',
  'fleeing-the-complex',
  'escaping-the-prison',
  'stealing-the-diamond',
  'bloons-td',
  'bloons-td-5',
  'age-of-war',
  'age-of-war-2',
  'jacksmith',
  'doodle-jump-flash-remake',
  'bubble-shooter-2',
  'fireboy-watergirl-alt',
  'doodle-jump-flash-remake',
  'run-3',
  'ben-10-savage-pursuit',
  'sonic-speedway',
]

const featuredGames = catalogGames
  .filter((game) => featuredSlugs.includes(game.slug) && hasDistinctiveGameSummary(game.summary))
  .sort(compareCatalogPopularity)
  .slice(0, 9)

const categories = [
  { href: '/jogos/categoria/arcade', title: 'Jogos de arcade', text: 'Clássicos de reflexo, pontuação e partidas diretas.' },
  { href: '/jogos/categoria/acao', title: 'Jogos de ação', text: 'Combates, desafios e fases de ritmo intenso.' },
  { href: '/jogos/categoria/aventura', title: 'Jogos de aventura', text: 'Histórias, exploração e escolhas.' },
  { href: '/jogos/categoria/estrategia', title: 'Jogos de estratégia', text: 'Defesa, planejamento e gestão de recursos.' },
  { href: '/jogos/categoria/puzzle', title: 'Jogos de quebra-cabeça', text: 'Lógica, combinações e desafios de raciocínio.' },
]

const faqs = [
  {
    question: 'O que são jogos clássicos de navegador?',
    answer: 'São jogos de diferentes épocas que podem ser acessados por páginas web ou por versões preservadas em acervos digitais. A forma de execução depende de cada título e da plataforma de origem.',
  },
  {
    question: 'Os jogos antigos em Flash ainda funcionam?',
    answer: 'Algumas versões preservadas podem ser executadas por tecnologias de emulação oferecidas pelo serviço de arquivo. A disponibilidade varia por jogo; consulte a ficha e a plataforma de origem antes de começar.',
  },
  {
    question: 'Preciso instalar um programa para acessar as fichas?',
    answer: 'Não é necessário instalar um programa para navegar pelo catálogo do Zap Game. Alguns títulos abrem em uma plataforma externa, cujos requisitos e compatibilidade podem variar.',
  },
  {
    question: 'Posso jogar os clássicos no celular?',
    answer: 'A compatibilidade depende do título e do serviço que hospeda a versão preservada. Verifique as informações da ficha e os controles apresentados pela plataforma de origem.',
  },
]

export default function ClassicGamesPage() {
  const canonical = `${SEO_SITE_ORIGIN}/jogos-classicos-online`
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Jogos clássicos online e antigos | Zap Game',
      description: 'Seleção editorial de jogos clássicos e jogos antigos de navegador, com fichas e links para versões preservadas.',
      url: canonical,
      inLanguage: 'pt-BR',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: featuredGames.length,
        itemListElement: featuredGames.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: game.title,
          url: `${SEO_SITE_ORIGIN}/jogos/${game.slug}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: SEO_SITE_ORIGIN },
        { '@type': 'ListItem', position: 2, name: 'Jogos clássicos online', item: canonical },
      ],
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

  return (
    <main className="zg-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="zg-wrap" style={{ maxWidth: 900, paddingBlock: '3rem' }}>
        <header className="zg-topbar">
          <Link href="/" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></Link>
          <nav className="zg-nav" aria-label="Navegação principal">
            <Link href="/#catalogo">Jogos</Link>
            <Link href="/jogos/categoria/arcade">Categorias</Link>
            <Link href="/guias">Guias</Link>
            <Link href="/sobre">Sobre</Link>
          </nav>
          <Link className="zg-top-cta zg-top-link" href="/#catalogo">Explorar jogos</Link>
        </header>

        <article className="zg-guide-article">
          <p className="zg-kicker">ACERVO HISTÓRICO · ZAP GAME</p>
          <h1>Jogos clássicos online: relembre jogos antigos de navegador</h1>
          <p className="zg-detail-summary">
            O Zap Game organiza fichas de jogos clássicos, jogos antigos de navegador e títulos preservados de diferentes épocas. Explore a seleção, conheça a origem de cada versão e consulte as informações disponíveis antes de abrir o jogo.
          </p>
          <p>
            Muitos jogadores procuram por jogos em Flash, clássicos de arcade e títulos que marcaram os primeiros anos dos jogos na web. Esta página reúne caminhos para encontrar esses jogos antigos sem confundir uma ficha histórica com uma garantia de compatibilidade: cada versão depende da plataforma que a preserva.
          </p>

          <h2>Jogos clássicos em destaque</h2>
          {featuredGames.length > 0 ? (
            <div className="zg-category-discovery-grid">
              {featuredGames.map((game) => (
                <Link key={game.slug} className="zg-category-discovery-card" href={`/jogos/${game.slug}`}>
                  <span>{game.category}</span>
                  <strong>{game.title}</strong>
                  <p>{game.summary.length > 220 ? `${game.summary.slice(0, 217).trimEnd()}…` : game.summary}</p>
                  <small>Ver ficha e consultar a versão disponível <span aria-hidden="true">→</span></small>
                </Link>
              ))}
            </div>
          ) : (
            <p>Consulte o catálogo completo para ver os jogos preservados disponíveis.</p>
          )}

          <h2>Explore jogos antigos por categoria</h2>
          <p>Os jogos clássicos não pertencem a um único estilo. Explore as categorias para encontrar experiências de ação, estratégia, aventura, arcade e raciocínio.</p>
          <div className="zg-category-discovery-grid">
            {categories.map((category) => (
              <Link key={category.href} className="zg-category-discovery-card" href={category.href}>
                <span>Categoria do catálogo</span>
                <strong>{category.title}</strong>
                <p>{category.text}</p>
                <small>Explorar jogos <span aria-hidden="true">→</span></small>
              </Link>
            ))}
          </div>

          <h2>Como acessar uma versão preservada</h2>
          <p>Abra a ficha do título para conferir a descrição, a origem e o link informado pelo acervo. Alguns jogos podem depender de emulação ou de configurações do serviço externo; por isso, a experiência pode variar entre computador, celular e navegador.</p>
          <p>Também é possível explorar o <Link href="/jogos-online-gratis">catálogo geral de jogos online grátis</Link> e os <Link href="/guias">guias do Zap Game</Link> para encontrar uma partida de acordo com seu dispositivo e seu tempo disponível.</p>

          <section aria-labelledby="classic-faq-title">
            <h2 id="classic-faq-title">Dúvidas sobre jogos clássicos online</h2>
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>

          <div className="zg-guide-cta">
            <div>
              <p className="zg-kicker">CONTINUE EXPLORANDO</p>
              <h2>Descubra mais jogos no Zap Game</h2>
              <p>Volte ao catálogo e encontre outros títulos por categoria.</p>
            </div>
            <Link className="zg-primary-btn" href="/#catalogo">Ver catálogo <span aria-hidden="true">↗</span></Link>
          </div>
        </article>
      </div>
    </main>
  )
}
