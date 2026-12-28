import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  catalogGames,
  catalogGameBySlug,
  categoryLabels,
  compareCatalogPopularity,
  type CatalogGame,
} from '@/lib/game-catalog'
import { getGamePixGames, getGamePixGameBySlug, type GamePixCatalogGame } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames, getGameMonetizeGameBySlug, type GameMonetizeCatalogGame } from '@/lib/gamemonetize-catalog'
import { getGamezopGames, getGamezopGameBySlug, type GamezopCatalogGame } from '@/lib/gamezop-catalog'
import { isIndexableGame } from '@/lib/game-seo'
import { TrackedPlayLink } from '@/components/tracked-play-link'
import { TrackedRelatedGameLink } from '@/components/tracked-related-game-link'
import { GameDiscoveryProgress } from '@/components/game-discovery-progress'
import { RecentGames } from '@/components/recent-games'
import { FavoriteGameButton } from '@/components/favorite-game-button'
import { AdsenseSlot } from '@/components/adsense-slot'
import { ShareGameButtons } from '@/components/share-game-buttons'
import { SEO_SITE_ORIGIN } from '@/lib/seo'
import { OptimizedGameImage } from '@/components/optimized-game-image'
import { GameDetailAnalytics } from '@/components/game-detail-analytics'

const siteOrigin = SEO_SITE_ORIGIN
type Props = { params: Promise<{ slug: string }> }
type DetailGame = CatalogGame | GamePixCatalogGame | GameMonetizeCatalogGame | GamezopCatalogGame

type BrowserGameFaq = { question: string; answer: string }
type BrowserGameGuide = {
  intro: string
  steps: string[]
  mode: string
  desktopControls: string
  touchControls: string
  compatibility: string
  faqs: BrowserGameFaq[]
}

const browserGameGuides: Partial<Record<string, BrowserGameGuide>> = {
  '2048': {
    intro: '2048 é um quebra-cabeça individual em um tabuleiro de 4 por 4. Todas as peças se deslocam na direção escolhida; quando duas peças com o mesmo valor se encontram, elas se fundem e formam uma peça com o dobro do número. Depois de cada movimento válido, uma nova peça aparece em uma casa vazia.',
    steps: [
      'Comece com as duas peças iniciais e observe os espaços livres no tabuleiro.',
      'Escolha uma direção para deslocar todas as peças: cima, direita, baixo ou esquerda.',
      'Junte peças de mesmo valor para dobrar o número. Cada movimento válido faz surgir uma nova peça, normalmente 2 ou 4.',
      'Planeje a posição das peças para alcançar 2048. Ao atingir esse valor, escolha “Keep going” para continuar jogando e aumentar a pontuação.',
    ],
    mode: 'Individual (single-player). Esta versão não apresenta partidas online ou disputa entre jogadores.',
    desktopControls: 'Use as setas do teclado. A cópia também reconhece W/A/S/D e H/J/K/L para mover as peças; pressione R para reiniciar.',
    touchControls: 'No celular ou tablet, deslize um dedo sobre o tabuleiro para cima, baixo, esquerda ou direita. Gestos com mais de um dedo são ignorados pelo controle de movimento.',
    compatibility: 'A cópia inclui layout para telas menores e eventos de toque. No computador, use o teclado; em celular ou tablet com tela sensível ao toque, use gestos de deslizar. O navegador precisa executar JavaScript.',
    faqs: [
      {
        question: 'Qual é o objetivo do 2048?',
        answer: 'Combine peças com o mesmo número até formar uma peça de valor 2048. A partida termina quando não há mais movimentos possíveis; depois de alcançar 2048, você pode escolher continuar.',
      },
      {
        question: 'Duas peças iguais sempre se juntam?',
        answer: 'Elas se fundem quando ficam lado a lado após um movimento na mesma direção. O valor da nova peça é o dobro: por exemplo, duas peças 16 formam uma peça 32.',
      },
      {
        question: 'Como controlar o jogo no computador e no celular?',
        answer: 'No computador, use as setas, W/A/S/D ou H/J/K/L. No celular e tablet, deslize um dedo sobre o tabuleiro na direção desejada.',
      },
      {
        question: 'O melhor placar fica salvo?',
        answer: 'Sim. A versão salva o melhor placar no armazenamento local do navegador. Ela também grava o estado da partida para permitir retomá-la quando o armazenamento local estiver disponível.',
      },
    ],
  },
}
  'hexgl': {
    intro: 'HexGL é uma corrida futurista em 3D na pista Cityscape. A cópia usa o modo Time Attack por padrão: você percorre três voltas, passa pelos checkpoints e tenta concluir o circuito no menor tempo possível. Os controles podem ser escolhidos no menu antes da largada.',
    steps: [
      'No menu inicial, escolha o tipo de controle: Keyboard no computador ou Touch em uma tela sensível ao toque. Ajuste a qualidade gráfica; selecione Low se o navegador estiver lento.',
      'Pressione Start e, na tela seguinte, clique ou toque para continuar e iniciar o carregamento da pista.',
      'Depois que a pista carregar, acelere, faça curvas e atravesse os checkpoints na ordem. O modo padrão termina depois de três voltas.',
      'Evite colisões e saídas da pista: elas reduzem a velocidade ou podem encerrar a tentativa. Ao finalizar, confira o tempo e os parciais das voltas.',
    ],
    mode: 'Corrida individual no modo Time Attack, padrão desta cópia. A pista carregada é Cityscape e a corrida tem três voltas; o código local não implementa uma sala multiplayer.',
    desktopControls: 'Seta para cima acelera; seta para baixo freia/reduz a velocidade; setas esquerda e direita viram. Q ou A acionam o freio aéreo/drift para a esquerda; D ou E acionam o freio aéreo/drift para a direita. Esc reinicia a tentativa.',
    touchControls: 'Escolha Touch no menu. Arraste o joystick virtual no lado esquerdo da tela para virar; mantenha o toque no lado direito para acelerar e solte para parar de acelerar. O controle depende de eventos de toque do navegador.',
    compatibility: 'A versão exige WebGL no navegador. O código oferece teclado para computador e controles touch para dispositivos com tela sensível ao toque; isso não garante funcionamento em todo celular ou tablet. Se o navegador não disponibilizar WebGL, o próprio menu impede o início. Em desempenho baixo, experimente a qualidade Low.',
    faqs: [
      {
        question: 'O que é preciso para abrir HexGL?',
        answer: 'O navegador precisa oferecer WebGL. A página verifica esse recurso antes de iniciar; se ele não estiver disponível, mostra o aviso de que WebGL não é suportado e não começa a corrida.',
      },
      {
        question: 'Quais teclas controlam a nave no computador?',
        answer: 'Use a seta para cima para acelerar, para baixo para frear, esquerda e direita para virar. Q/A acionam o freio aéreo e drift à esquerda; D/E fazem o mesmo à direita. Esc reinicia a tentativa.',
      },
      {
        question: 'Como controlar HexGL em uma tela touch?',
        answer: 'No menu, selecione Touch. Use o joystick virtual do lado esquerdo para virar e mantenha um dedo no lado direito da tela para acelerar. Solte o toque para interromper a aceleração.',
      },
      {
        question: 'HexGL tem corrida online nesta versão?',
        answer: 'Não há código de sala ou sincronização multiplayer nesta cópia hospedada. O modo padrão é Time Attack individual, na pista Cityscape, com três voltas cronometradas.',
      },
    ],
  },

const detailGuideLinks: Partial<Record<string, { href: string; title: string }>> = {
  acao: { href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas' },
  arcade: { href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas' },
  aventura: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  casual: { href: '/guias/tema/jogos-de-navegador-no-celular', title: 'Jogos de navegador no celular' },
  corrida: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  esporte: { href: '/guias/tema/jogos-de-esporte-no-navegador', title: 'Jogos de esporte para jogar no navegador' },
  estrategia: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  plataforma: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  puzzle: { href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas' },
  quiz: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
}

export const dynamicParams = true
export const revalidate = 3600

function gameImage(game: DetailGame) {
  return 'imagePath' in game ? game.imagePath : game.imageUrl
}

function gameCategory(game: DetailGame) {
  return categoryLabels[game.category] ?? 'Jogos online'
}

function gameSummary(game: DetailGame) {
  if ('editorial' in game && game.editorial?.description) return game.editorial.description
  const summary = game.summary?.trim()
  return summary || `${game.title} é um jogo de ${gameCategory(game).toLocaleLowerCase('pt-BR')}. Consulte a ficha, explore jogos relacionados e abra a versão disponível no acervo do Zap Game.`
}

function metaDescription(game: DetailGame, label = game.title) {
  const summary = gameSummary(game).replace(/\s+/g, ' ').trim()
  const prefix = `${label}: `
  const context = ' Consulte a ficha para conferir a proposta, a origem e as informações de acesso do jogo.'
  const complete = prefix.length + summary.length < 50 ? `${prefix}${summary}${context}` : `${prefix}${summary}`
  return complete.length > 158 ? `${complete.slice(0, 155).trimEnd()}…` : complete
}

function normalizeGameTitle(value: string) {
  return value.normalize('NFKC').replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR')
}

async function hasDuplicateProviderTitle(game: DetailGame) {
  let candidates: Array<{ slug: string; title: string }> = []
  if (game.source === 'gamepix') candidates = await getGamePixGames()
  else if (game.source === 'gamemonetize') candidates = await getGameMonetizeGames()
  else if (game.source === 'gamezop') candidates = await getGamezopGames()
  else return false

  const normalizedTitle = normalizeGameTitle(game.title)
  return candidates.some((candidate) =>
    candidate.slug !== game.slug && normalizeGameTitle(candidate.title) === normalizedTitle,
  )
}

function providerShortCode(game: DetailGame) {
  if (!('providerId' in game)) return null
  const normalized = game.providerId.replace(/[^a-z0-9]/gi, '').toLocaleUpperCase('en-US')
  return normalized ? normalized.slice(-6) : null
}

function disambiguatePageTitle(title: string, code: string | null) {
  if (!code) return title
  const brand = ' | Zap Game'
  const withoutBrand = title.endsWith(brand) ? title.slice(0, -brand.length) : title
  const suffix = ` (${code})`
  const maxNameLength = 60 - brand.length - suffix.length
  return `${withoutBrand.slice(0, maxNameLength).trimEnd()}${suffix}${brand}`
}

function confirmedEditorialText(value?: string) {
  const text = value?.replace(/\s+/g, ' ').trim()
  if (!text) return null
  const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
  if (/\b(?:a confirmar|nao (?:(?:foi|foram) )?informad[oa]s?|nao (?:foi )?descrit[oa]s?|nao confirmado)\b/.test(normalized)) return null
  return text
}

function validEditorialDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : null
}

function displayEditorialDate(value: string) {
  const [year, month, day] = value.split('-')
  return `${day}/${month}/${year}`
}

function editorialSourceLabel(source: 'zapgame-tested' | 'partner-stated') {
  return source === 'zapgame-tested' ? 'testado pelo Zap Game' : 'informado pelo parceiro'
}

function editorialDeviceLabel(device: 'desktop' | 'mobile' | 'tablet') {
  return { desktop: 'computador', mobile: 'celular', tablet: 'tablet' }[device]
}

async function getGame(slug: string): Promise<DetailGame | null> {
  const localGame = catalogGameBySlug.get(slug)
  if (localGame) return localGame
  if (slug.startsWith('gamepix-')) return getGamePixGameBySlug(slug)
  if (slug.startsWith('gamemonetize-')) return getGameMonetizeGameBySlug(slug)
  if (slug.startsWith('gamezop-')) return getGamezopGameBySlug(slug)
  return null
}

export async function generateStaticParams() {
  const [gamePixGames, gameMonetizeGames, gamezopGames] = await Promise.all([
    getGamePixGames(),
    getGameMonetizeGames(),
    getGamezopGames(),
  ])
  return [
    ...catalogGames.map((game) => ({ slug: game.slug })),
    ...gamePixGames.map((game) => ({ slug: game.slug })),
    ...gameMonetizeGames.map((game) => ({ slug: game.slug })),
    ...gamezopGames.map((game) => ({ slug: game.slug })),
  ]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const game = await getGame(slug)
  if (!game) return {
    title: 'Jogo não encontrado | Zap Game',
    description: 'Esta ficha não existe ou não está publicada no Zap Game. Volte ao catálogo para explorar outros jogos.',
    robots: { index: false, follow: true },
    alternates: null,
    openGraph: null,
    twitter: null,
  }

  const baseTitle = `${game.title} | Zap Game`
  const descriptiveTitle = `${game.title}: jogo de ${gameCategory(game)} | Zap Game`
  const preferredTitle = baseTitle.length < 30 && descriptiveTitle.length <= 60 ? descriptiveTitle : baseTitle
  const titleCollision = await hasDuplicateProviderTitle(game)
  const providerCode = titleCollision ? providerShortCode(game) : null
  const title = disambiguatePageTitle(preferredTitle, providerCode)
  const descriptionLabel = providerCode ? `${game.title} (${providerCode})` : game.title
  const description = metaDescription(game, descriptionLabel)
  const canonical = `/jogos/${game.slug}`
  const image = gameImage(game)
  const indexable = isIndexableGame(game)

  return {
    title,
    description,
    applicationName: 'Zap Game',
    alternates: { canonical },
    robots: { index: indexable, follow: true, googleBot: { index: indexable, follow: true, 'max-image-preview': 'large' } },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: 'Zap Game',
      url: canonical,
      title,
      description,
      images: [{ url: image, alt: `Capa de ${game.title}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params
  const game = await getGame(slug)
  if (!game) notFound()

  const category = gameCategory(game)
  const categoryHref = categoryLabels[game.category] ? `/jogos/categoria/${game.category}` : null
  const contextualGuide = detailGuideLinks[game.category]
  const image = gameImage(game)
  const description = gameSummary(game)
  const canonical = `${siteOrigin}/jogos/${game.slug}`
  const gamePixGames = game.source === 'gamepix' ? await getGamePixGames() : []
  const gameMonetizeGames = game.source === 'gamemonetize' ? await getGameMonetizeGames() : []
  const gamezopGames = game.source === 'gamezop' ? await getGamezopGames() : []
  const sourceName = game.source === 'internet-archive' ? 'Internet Archive' : game.source === 'gamepix' ? 'GamePix' : game.source === 'gamemonetize' ? 'GameMonetize.com' : game.source === 'gamezop' ? 'Gamezop' : 'GitHub / Zap Game'
  const playHint = game.source === 'internet-archive' ? 'A versão arquivada abre em uma nova aba.' : game.source === 'gamepix' ? 'A versão disponível pelo GamePix abre em uma nova aba.' : game.source === 'gamemonetize' ? 'A versão disponível pelo GameMonetize.com abre em uma nova aba.' : game.source === 'gamezop' ? 'A versão disponível pelo Gamezop abre em uma nova aba.' : 'A cópia licenciada e hospedada pelo Zap Game abre em uma nova aba.'
  const hasDistinctSource = game.sourceUrl !== game.launchUrl
  const summaryAttribution = 'editorial' in game && game.editorial
    ? 'Texto editorial do Zap Game, baseado na proposta informada pelo parceiro'
    : game.source === 'internet-archive'
    ? game.summaryOrigin === 'internet-archive-translation'
      ? 'Descrição traduzida do registro do Internet Archive'
      : game.summaryOrigin === 'archive-placeholder'
        ? 'Descrição específica ainda não disponível no registro consultado'
        : game.summaryOrigin === 'zapgame'
          ? 'Descrição editorial do Zap Game, baseada em informações públicas do jogo'
          : 'Descrição do registro do Internet Archive'
    : game.source === 'gamepix' ? 'Descrição fornecida pelo GamePix' : game.source === 'gamemonetize' ? 'Descrição fornecida pelo GameMonetize.com' : game.source === 'gamezop' ? 'Descrição fornecida pelo Gamezop' : 'Descrição editorial do Zap Game'
  const relatedGames = [...catalogGames.filter((item) => item.category === game.category && item.slug !== game.slug), ...gamePixGames.filter((item) => item.category === game.category && item.slug !== game.slug), ...gameMonetizeGames.filter((item) => item.category === game.category && item.slug !== game.slug), ...gamezopGames.filter((item) => item.category === game.category && item.slug !== game.slug)]
    .sort((a, b) => {
      const aEditorial = 'editorial' in a && a.editorial ? 1 : 0
      const bEditorial = 'editorial' in b && b.editorial ? 1 : 0
      if (aEditorial !== bEditorial) return bEditorial - aEditorial
      if ('providerRank' in a && 'providerRank' in b) return a.providerRank - b.providerRank
      if ('providerRank' in a) return -1
      if ('providerRank' in b) return 1
      return compareCatalogPopularity(a, b)
    })
    .slice(0, 6)
  const editorial = 'editorial' in game ? game.editorial : undefined
  const browserGuide = game.source === 'browser-games' ? browserGameGuides[game.id] : undefined
  const objective = confirmedEditorialText(editorial?.objective)
  const controls = confirmedEditorialText(editorial?.controls)
  const session = confirmedEditorialText(editorial?.session)
  const difficulty = confirmedEditorialText(editorial?.difficulty)
  const verifiedAt = validEditorialDate(editorial?.verifiedAt)
  const playerModeLabel = confirmedEditorialText(editorial?.playerMode?.label)
  const compatibility = editorial?.compatibility ?? []
  const keywords = (editorial?.tags ?? []).map((tag) => tag.trim()).filter(Boolean)
  const gameId = `${canonical}#game`
  const webPageId = `${canonical}#webpage`
  const editorialId = `${canonical}#editorial`
  const breadcrumbId = `${canonical}#breadcrumb`
  const editorialText = editorial ? [
    objective ? `Objetivo: ${objective}` : null,
    playerModeLabel && editorial.playerMode ? `Modo de jogo: ${playerModeLabel} (${editorialSourceLabel(editorial.playerMode.source)})` : null,
    ...compatibility.map((item) => `Compatibilidade: ${editorialDeviceLabel(item.device)} (${editorialSourceLabel(item.source)})`),
    controls ? `Controles: ${controls}` : null,
    session ? `Sessão: ${session}` : null,
    difficulty ? `Dificuldade: ${difficulty}` : null,
    verifiedAt ? `Verificado pelo Zap Game em ${displayEditorialDate(verifiedAt)}` : null,
    `Indicado para: ${editorial.audience}`,
    editorial.whyPlay,
    editorial.editorialNote,
  ].filter((value): value is string => Boolean(value)).join(' ') : ''
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteOrigin}/` },
      ...(categoryHref ? [{ '@type': 'ListItem', position: 2, name: category, item: `${siteOrigin}${categoryHref}` }] : []),
      { '@type': 'ListItem', position: categoryHref ? 3 : 2, name: game.title, item: canonical },
    ],
  }
  const gameSchema = {
    '@type': 'VideoGame',
    '@id': gameId,
    name: game.title,
    description,
    url: canonical,
    image: image.startsWith('http') ? image : `${siteOrigin}${image}`,
    genre: category,
    gamePlatform: [...new Set(['Navegador web', ...compatibility.map((item) => `Navegador web em ${editorialDeviceLabel(item.device)}`)])],
    applicationCategory: 'GameApplication',
    inLanguage: 'pt-BR',
    mainEntityOfPage: { '@id': webPageId },
    ...(playerModeLabel && editorial?.playerMode?.modes.length ? { playMode: editorial.playerMode.modes.map((mode) => `https://schema.org/${mode}`) } : {}),
    ...(browserGuide ? { playMode: ['https://schema.org/SinglePlayer'] } : {}),
    ...(editorial?.audience.trim() ? { audience: { '@type': 'Audience', audienceType: editorial.audience.trim() } } : {}),
    ...(keywords.length ? { keywords } : {}),
    ...(hasDistinctSource ? { sameAs: game.sourceUrl } : {}),
  }
  const editorialSchema = editorial ? {
    '@type': 'CreativeWork',
    '@id': editorialId,
    name: editorial.headline?.trim() || `Por que conhecer ${game.title}?`,
    description: editorial.whyPlay,
    text: editorialText,
    inLanguage: 'pt-BR',
    about: { '@id': gameId },
    author: { '@id': `${siteOrigin}#organization` },
    ...(keywords.length ? { keywords } : {}),
  } : null
  const browserFaqSchema = browserGuide ? {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    inLanguage: 'pt-BR',
    mainEntity: browserGuide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  } : null
  const organizationSchema = {
    '@type': 'Organization',
    '@id': `${siteOrigin}#organization`,
    name: 'Zap Game',
    url: siteOrigin,
  }
  const webPageSchema = {
    '@type': 'WebPage',
    '@id': webPageId,
    url: canonical,
    name: game.title,
    description,
    inLanguage: 'pt-BR',
    mainEntity: { '@id': gameId },
    breadcrumb: { '@id': breadcrumbId },
    ...(editorialSchema ? { hasPart: { '@id': editorialId } } : {}),
  }
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [webPageSchema, gameSchema, ...(editorialSchema ? [editorialSchema, organizationSchema] : []), ...(browserFaqSchema ? [browserFaqSchema] : []), breadcrumbSchema],
  }
  const safeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

  return <main className="zg-shell zg-detail-shell">
    <GameDetailAnalytics gameSlug={game.slug} gameTitle={game.title} gameCategory={game.category} gameSource={game.source} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }} />
    <div className="zg-wrap">
      <header className="zg-topbar">
        <Link href="/" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></Link>
        <nav className="zg-nav" aria-label="Navegação principal"><Link href="/#catalogo">Jogos</Link><Link href="/#categorias">Categorias</Link><Link href="/favoritos">Favoritos</Link><Link href="/#sobre">Sobre</Link></nav>
        <Link className="zg-top-cta zg-top-link" href="/">Voltar ao acervo</Link>
      </header>

      <article className="zg-detail-article">
        <nav className="zg-breadcrumbs" aria-label="Navegação estrutural">
          <Link href="/">Início</Link><span aria-hidden="true">/</span>
          {categoryHref && <><Link href={categoryHref}>{category}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{game.title}</span>
        </nav>

        <section className="zg-detail-hero">
          <div className="zg-detail-copy">
            <div className="zg-detail-badges"><span>{'editorial' in game && game.editorial ? 'TEXTO EDITORIAL ZAP GAME' : 'FICHA DO CATÁLOGO'}</span><span>{category}</span><span>FONTE {sourceName.toUpperCase()}</span></div>
            <p className="zg-kicker">Memorial de jogos · {category}</p>
            <h1>{game.title}</h1>
            <p className="zg-detail-summary">{description}</p>
            <p className="zg-kicker">{summaryAttribution}</p>
            <div className="zg-detail-tags">{categoryHref ? <Link href={categoryHref}>{category}</Link> : <span>{category}</span>}<span>Fonte: {sourceName}</span></div>
            <div className="zg-detail-actions">
              <TrackedPlayLink className="zg-primary-btn zg-detail-primary" href={game.launchUrl} target="_blank" rel="noopener noreferrer" aria-label={`Jogar agora: ${game.title}. Abre em uma nova aba no ${sourceName}.`} gameSlug={game.slug} gameSource={game.source} gameTitle={game.title} gameCategory={game.category}>Jogar agora<span aria-hidden="true">↗</span></TrackedPlayLink>
              {hasDistinctSource ? <a className="zg-secondary-btn" href={game.sourceUrl} target="_blank" rel="noopener noreferrer">Ver registro da fonte</a> : <span className="zg-secondary-btn" aria-label={`Fonte: ${sourceName}`}>Fonte: {sourceName}</span>}
            </div>
            <FavoriteGameButton slug={game.slug} title={game.title} category={category} image={image} gameSource={game.source} />
            <ShareGameButtons title={game.title} slug={game.slug} category={game.category} source={game.source} />
            <p className="zg-play-reassurance"><span aria-hidden="true">↗</span>{playHint}</p>
          </div>
          <figure className="zg-detail-cover"><OptimizedGameImage src={image} alt={`Capa de ${game.title}`} priority /><figcaption>Imagem de referência de {game.title}</figcaption></figure>
        </section>

        <section className="zg-detail-information">
          <div>
            <p className="zg-kicker">Sobre o jogo</p>
            <h2>{game.title} no acervo Zap Game</h2>
            <p>Esta ficha reúne a descrição e os dados que estão disponíveis na fonte indicada. Crédito, data e assuntos abaixo reproduzem o que informa o serviço de origem; não confirmam, por si só, autoria ou data de lançamento.</p>
            <p>{game.source === 'browser-games' ? 'O botão abre a cópia licenciada hospedada pelo Zap Game. O código e os avisos de licença permanecem junto dos arquivos distribuídos.' : `O botão abre a versão disponível em ${sourceName}. A disponibilidade e a compatibilidade dependem do serviço externo.`}</p>
            {game.source === 'internet-archive' && <p>Este título faz parte do acervo histórico do Zap Game. <Link href="/jogos-classicos-online">Explore outros jogos clássicos e antigos de navegador</Link>.</p>}
          </div>
          <dl className="zg-game-facts">
            <div><dt>Categoria</dt><dd>{categoryHref ? <Link href={categoryHref}>{category}</Link> : category}</dd></div>
            <div><dt>Fonte</dt><dd>{sourceName}</dd></div>
            {'creator' in game && game.creator && <div><dt>Crédito informado na fonte</dt><dd>{game.creator}</dd></div>}
            {'archiveDate' in game && game.archiveDate && <div><dt>Data informada na fonte</dt><dd>{game.archiveDate}</dd></div>}
            {'archiveSubjects' in game && game.archiveSubjects.length > 0 && <div><dt>Assuntos do registro</dt><dd>{game.archiveSubjects.join(' · ')}</dd></div>}
          </dl>
        </section>

        <GameDiscoveryProgress gameSlug={game.slug} gameTitle={game.title} category={category} categoryHref={categoryHref ?? '/'} />

        <RecentGames slug={game.slug} title={game.title} category={category} image={image} />

        <AdsenseSlot placement="game-detail" />

        {browserGuide && <section className="zg-game-howto" aria-labelledby="browser-game-howto-title">
          <div className="zg-game-howto-heading">
            <p className="zg-kicker">Instruções da cópia hospedada</p>
            <h2 id="browser-game-howto-title">Como jogar {game.title}</h2>
            <p>{browserGuide.intro}</p>
          </div>
          <div className="zg-game-howto-grid">
            <div className="zg-game-howto-card">
              <h3>Passo a passo</h3>
              <ol className="zg-game-howto-steps">{browserGuide.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
            </div>
            <dl className="zg-game-facts">
              <div><dt>Modo</dt><dd>{browserGuide.mode}</dd></div>
              <div><dt>Controles no PC</dt><dd>{browserGuide.desktopControls}</dd></div>
              <div><dt>Controles por toque</dt><dd>{browserGuide.touchControls}</dd></div>
              <div><dt>Compatibilidade</dt><dd>{browserGuide.compatibility}</dd></div>
            </dl>
          </div>
          <div className="zg-game-howto-faqs">
            <h3>Perguntas frequentes sobre {game.title}</h3>
            <div className="zg-game-faq-grid">{browserGuide.faqs.map((faq) => (
              <article className="zg-game-faq" key={faq.question}>
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </article>
            ))}</div>
          </div>
        </section>}

        {'editorial' in game && game.editorial && <section className="zg-detail-information">
          <div>
            <p className="zg-kicker">Curadoria Zap Game</p>
            <h2>Por que conhecer {game.title}?</h2>
            {game.editorial.headline && <p className="zg-kicker">{game.editorial.headline}</p>}
            <p>{game.editorial.whyPlay}</p>
            <p>{game.editorial.editorialNote}</p>
          </div>
          <dl className="zg-game-facts">
            <div><dt>Indicado para</dt><dd>{game.editorial.audience}</dd></div>
            {objective && <div><dt>Objetivo</dt><dd>{objective}</dd></div>}
            {playerModeLabel && game.editorial.playerMode && <div><dt>Modo de jogo</dt><dd>{playerModeLabel} — {editorialSourceLabel(game.editorial.playerMode.source)}</dd></div>}
            {compatibility.length > 0 && <div><dt>Compatibilidade</dt><dd>{compatibility.map((item) => `${editorialDeviceLabel(item.device)} — ${editorialSourceLabel(item.source)}`).join(' · ')}</dd></div>}
            {session && <div><dt>Sessão</dt><dd>{session}</dd></div>}
            {controls && <div><dt>Controles</dt><dd>{controls}</dd></div>}
            {difficulty && <div><dt>Dificuldade (curadoria)</dt><dd>{difficulty}</dd></div>}
            {verifiedAt && <div><dt>Verificado pelo Zap Game</dt><dd>{displayEditorialDate(verifiedAt)}</dd></div>}
            {game.editorial.tags && <div><dt>Temas</dt><dd>{game.editorial.tags.join(' · ')}</dd></div>}
            <div><dt>Tipo de conteúdo</dt><dd>Comentário editorial baseado na descrição informada pelo parceiro</dd></div>
          </dl>
        </section>}

        {relatedGames.length > 0 && <section className="zg-related-section">
          <div className="zg-section-head"><div><p className="zg-kicker">Continue explorando</p><h2>Jogos relacionados</h2></div><Link className="zg-related-all" href={`/jogos/categoria/${game.category}`}>Ver {category.toLocaleLowerCase('pt-BR')} <span aria-hidden="true">↗</span></Link></div>
          <div className="zg-related-grid">{relatedGames.map((related) => <TrackedRelatedGameLink className="zg-related-card" key={related.id} href={`/jogos/${related.slug}`} gameSlug={related.slug} gameTitle={related.title} gameSource={related.source} gameCategory={related.category} sourceGameSlug={game.slug}><OptimizedGameImage src={gameImage(related)} alt={`Capa de ${related.title}`} /><span>{related.title}</span><small>{categoryLabels[related.category] ?? related.category}</small></TrackedRelatedGameLink>)}</div>
        </section>}

        <section className="zg-detail-information">
          <div><p className="zg-kicker">Continue a descoberta</p><h2>Escolha o próximo jogo</h2>{contextualGuide && <p>Para continuar por este estilo, leia também <Link href={contextualGuide.href}>{contextualGuide.title}</Link>.</p>}<p>Use o <Link href="/guias/qual-jogo-escolher">quiz de recomendação</Link> ou consulte o <Link href="/guias/comparativo-jogos-de-navegador">comparativo editorial</Link> para encontrar outra experiência.</p></div>
          <dl className="zg-game-facts"><div><dt>Mais guias</dt><dd><Link href="/guias">Ver a central de guias</Link></dd></div><div><dt>Correções</dt><dd><Link href="/contato">Falar com o Zap Game</Link></dd></div></dl>
        </section>

        <div className="zg-mobile-playbar" aria-label="Ação principal do jogo">
          <div><strong>Pronto para jogar?</strong><small>{game.title}</small></div>
          <TrackedPlayLink className="zg-primary-btn" href={game.launchUrl} target="_blank" rel="noopener noreferrer" aria-label={`Jogar agora: ${game.title}. Abre em uma nova aba no ${sourceName}.`} gameSlug={game.slug} gameSource={game.source} gameTitle={game.title} ctaPosition="mobile_sticky">Jogar agora<span aria-hidden="true">↗</span></TrackedPlayLink>
        </div>

        <div className="zg-detail-back"><Link href="/">← Voltar para todos os jogos</Link>{categoryHref && <Link href={categoryHref}>Explorar categoria {category} →</Link>}</div>
      </article>

      <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>Um memorial vivo dos jogos que marcaram época. © Zap Game · <Link href="/sobre">Sobre</Link> · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link> · <Link href="/direitos-autorais">Direitos autorais</Link> · <Link href="/contato">Contato</Link></span></footer>
    </div>
  </main>
}
