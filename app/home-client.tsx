'use client'

import useSWR from 'swr'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowDown, ArrowUpRight, Search } from 'lucide-react'
import { trackGameEvent } from '@/components/analytics-events'
import {
  catalogGames,
  categoryLabels,
  compareCatalogPopularity,
  type CatalogGame,
} from '@/lib/game-catalog'
import { gamePixEditorial } from '@/lib/gamepix-editorial'
import { MonetizePanel } from '@/components/monetize-panel'
import { AdsenseSlot } from '@/components/adsense-slot'
import { OptimizedGameImage } from '@/components/optimized-game-image'
import { RecentGamesShelf } from '@/components/recent-games-shelf'

type GamePixGame = {
  id: string
  title: string
  category: string
  imageUrl: string
  slug: string
  source: 'gamepix'
  providerRank: number
}
type GameMonetizeGame = Omit<GamePixGame, 'source'> & { source: 'gamemonetize' }
type GamezopGame = Omit<GamePixGame, 'source'> & { source: 'gamezop' }
type Game = CatalogGame | GamePixGame | GameMonetizeGame | GamezopGame
type HomeClientProps = { initialGames: Game[] }
const fetcher = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Falha ao carregar catálogo (HTTP ${response.status})`)
  return response.json()
}
const catalogSwrOptions = { revalidateOnFocus: false, dedupingInterval: 300_000 }
const names: Record<string, string> = { todos: 'Todos', gamepix: 'GamePix', gamemonetize: 'GameMonetize.com', gamezop: 'Gamezop', ...categoryLabels }

function GameGridSkeleton({ count = 10 }: { count?: number }) {
  return <div className="zg-skeleton-grid" role="status" aria-label="Carregando jogos">
    {Array.from({ length: count }, (_, index) => <div className="zg-skeleton-card" key={index} aria-hidden="true"><div className="zg-skeleton-thumb" /><div className="zg-skeleton-line zg-skeleton-line-title" /><div className="zg-skeleton-line zg-skeleton-line-meta" /></div>)}
    <span className="zg-sr-only">Carregando jogos…</span>
  </div>
}

function categoryArt(category: string) {
  const artworkCategory = category === 'gamepix' || category === 'outros' ? 'arcade' : category
  return `/brand/category-${artworkCategory}.webp`
}

function imageFor(game: Game) {
  return game.source === 'gamepix' || game.source === 'gamemonetize' || game.source === 'gamezop' ? game.imageUrl : game.imagePath
}

function isGamePix(game: Game): game is GamePixGame {
  return game.source === 'gamepix'
}

function isGameMonetize(game: Game): game is GameMonetizeGame {
  return game.source === 'gamemonetize'
}

function isGamezop(game: Game): game is GamezopGame {
  return game.source === 'gamezop'
}

function normalizeSearchText(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
}

function searchableGameText(game: Game) {
  const values = [game.title, categoryLabels[game.category] ?? game.category]
  if ('summary' in game && typeof game.summary === 'string') values.push(game.summary)
  if ('archiveSubjects' in game) values.push(...game.archiveSubjects)
  return normalizeSearchText(values.join(' '))
}

export default function Page({ initialGames }: HomeClientProps) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('todos')
  const [source, setSource] = useState<'todos' | 'gamepix' | 'gamemonetize' | 'gamezop'>('todos')
  const [sort, setSort] = useState<'featured' | 'az'>('featured')
  const [visibleCount, setVisibleCount] = useState(120)
  const searchRef = useRef<HTMLInputElement>(null)
  const catalogRef = useRef<HTMLElement>(null)
  const [shouldLoadProviders, setShouldLoadProviders] = useState(false)
  const hasActiveFilters = search.trim().length > 0 || category !== 'todos' || source !== 'todos'
  const clearFilters = () => {
    setSearch('')
    setCategory('todos')
    setSource('todos')
    searchRef.current?.focus()
  }
  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable
      if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && !isTyping) {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape' && document.activeElement === searchRef.current && search) {
        setSearch('')
      }
    }
    window.addEventListener('keydown', handleSearchShortcut)
    return () => window.removeEventListener('keydown', handleSearchShortcut)
  }, [search])
  useEffect(() => {
    const catalog = catalogRef.current
    if (!catalog || !('IntersectionObserver' in window)) {
      setShouldLoadProviders(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoadProviders(true)
        observer.disconnect()
      }
    }, { rootMargin: '500px 0px' })
    observer.observe(catalog)
    return () => observer.disconnect()
  }, [])
  const scrollToCatalog = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById('catalogo')?.scrollIntoView({ behavior })
  }
  useEffect(() => { setVisibleCount(120) }, [search, category, source, sort])
  const { data, isLoading, error, mutate } = useSWR<{ games?: Game[] }>(shouldLoadProviders ? '/api/games?source=todos' : null, fetcher, catalogSwrOptions)
  const providerLoading = shouldLoadProviders && isLoading

  const allGames = useMemo(() => data
    ? [...catalogGames, ...(data.games ?? []).filter((game) => isGamePix(game) || isGameMonetize(game) || isGamezop(game))]
    : initialGames, [data, initialGames])
  const categories = useMemo(() => Array.from(new Set(allGames.map((game) => game.category)))
    .filter((id) => id !== 'gamepix')
    .map((id) => ({ id, count: allGames.filter((game) => game.category === id).length })), [allGames])
  const editorialCount = Object.keys(gamePixEditorial).length
  const hasLoadedCatalog = shouldLoadProviders && !providerLoading && !error && Boolean(data)
  const catalogCount = hasLoadedCatalog
    ? allGames.length.toLocaleString('pt-BR')
    : `${initialGames.length.toLocaleString('pt-BR')}+`
  const catalogCountLabel = hasLoadedCatalog ? 'jogos no catálogo' : 'jogos na seleção inicial'

  const filtered = useMemo(() => {
    const query = normalizeSearchText(search.trim())
    const matching = allGames.filter((game) =>
      (category === 'todos' || game.category === category) &&
      (source === 'todos' || game.source === source) &&
      (!query || searchableGameText(game).includes(query)),
    )
    return [...matching].sort((a, b) => {
      if (sort === 'az') return a.title.localeCompare(b.title, 'pt-BR')
      if (isGamePix(a) && isGamePix(b)) return a.providerRank - b.providerRank
      if (isGamePix(a)) return 1
      if (isGamePix(b)) return -1
      if (isGameMonetize(a) && isGameMonetize(b)) return a.providerRank - b.providerRank
      if (isGameMonetize(a)) return -1
      if (isGameMonetize(b)) return 1
      if (isGamezop(a) && isGamezop(b)) return a.providerRank - b.providerRank
      if (isGamezop(a)) return -1
      if (isGamezop(b)) return 1
      return compareCatalogPopularity(a, b)
    })
  }, [allGames, category, search, sort, source])

  useEffect(() => {
    const normalizedQuery = normalizeSearchText(search.trim())
    if (!normalizedQuery || providerLoading) return
    const timeout = window.setTimeout(() => {
      trackGameEvent('catalog_search', {
        search_surface: 'homepage',
        query_length_bucket: normalizedQuery.length < 3 ? 'short' : 'long',
        results_count: filtered.length,
        result_state: filtered.length > 0 ? 'results' : 'no_results',
        category_filter: category,
        source_filter: source,
      })
    }, 700)
    return () => window.clearTimeout(timeout)
  }, [search, filtered.length, providerLoading, category, source])

  const visibleGames = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount])
  const featuredGames = useMemo(() => [
    ...filtered.filter(isGamePix).slice(0, 3),
    ...filtered.filter(isGameMonetize).slice(0, 3),
    ...filtered.filter(isGamezop).slice(0, 3),
  ], [filtered])

  const openSurpriseGame = () => {
    if (!filtered.length) {
      trackGameEvent('surprise_game_unavailable', { reason: 'no_filtered_results', category_filter: category, source_filter: source })
      return
    }
    const game = filtered[Math.floor(Math.random() * filtered.length)]
    trackGameEvent('surprise_game_click', { content_type: 'game', content_id: game.slug, game_slug: game.slug, game_source: game.source, game_category: game.category, placement: 'home_surprise_button' })
    router.push(`/jogos/${game.slug}`)
  }

  const trackGameOpen = (game: Game, placement: string) => {
    trackGameEvent('select_content', {
      content_type: 'game',
      content_id: game.slug,
      game_slug: game.slug,
      game_source: game.source,
      game_title: game.title,
      game_category: game.category,
      source_page_type: 'home_catalog',
      placement,
    })
  }

  return <main className="zg-shell"><a className="zg-skip-link" href="#catalogo">Pular para o catálogo</a><div className="zg-wrap">
    <header className="zg-topbar">
      <a href="#top" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></a>
      <nav className="zg-nav" aria-label="Navegação principal"><a href="#catalogo">Jogos</a><a href="#categorias">Categorias</a><a href="/guias">Guias</a><a href="/listas">Listas</a><a href="/favoritos">Favoritos</a><a href="/monetize">Game Monetize</a><a href="#sobre">Sobre</a></nav>
      <button className="zg-top-cta" onClick={() => searchRef.current?.focus()}><Search size={15} /> Buscar jogo</button>
    </header>

    <nav className="zg-mobile-nav" aria-label="Navegação rápida">
      <a href="#catalogo">Explorar jogos</a>
      <a href="#categorias">Categorias</a>
      <a href="/guias">Guias</a>
      <a href="/favoritos">Favoritos</a>
    </nav>

    <section id="top" className="zg-hero">
      <div className="zg-hero-art" aria-hidden="true" />
      <div className="zg-hero-copy">
        <div className="zg-eyebrow">Zap Game · jogos de navegador · sem instalação</div>
        <h1>Jogos online grátis<br /><span>para jogar agora.</span></h1>
        <p>Explore jogos online grátis para jogar no navegador, no PC ou celular, sem instalar. Descubra jogos clássicos, partidas rápidas, arcade, ação, aventura e quebra-cabeças em um só catálogo.</p>
        <div className="zg-hero-actions">
          <button className="zg-primary-btn" onClick={scrollToCatalog}>Explorar jogos <ArrowDown size={16} /></button>
          <a className="zg-hero-secondary" href="#catalogo">Ver o catálogo completo <ArrowUpRight size={15} /></a>
        </div>
        <ul className="zg-hero-trust" aria-label="Características do Zap Game"><li>Grátis</li><li>Sem instalação</li><li>PC e celular</li></ul>
      </div>
      <div className="zg-hero-aside"><i /> Curadoria editorial · diversão imediata</div>
    </section>

    <section className="zg-proof-strip" aria-label="Resumo do acervo Zap Game">
      <div><strong>{catalogCount}</strong><span>{catalogCountLabel}</span></div>
      <div><strong>{categories.length || 6}</strong><span>categorias para explorar</span></div>
      <div><strong>{editorialCount}</strong><span>fichas com curadoria</span></div>
      <div className="zg-proof-note"><i /> Catálogo atualizado por parceiros</div>
    </section>

    <section className="zg-quick-paths" aria-labelledby="quick-paths-title">
      <div className="zg-quick-paths-head"><div><p className="zg-kicker">Escolha pela situação</p><h2 id="quick-paths-title">Encontre um jogo do seu jeito.</h2></div><a href="/guias">Ver todos os guias <span aria-hidden="true">↗</span></a></div>
      <div className="zg-quick-paths-grid">
        {[['No celular', 'Jogos de navegador que cabem na pausa.', '/guias/tema/jogos-de-navegador-no-celular'], ['PC fraco', 'Opções leves para jogar sem instalar.', '/guias/tema/jogos-leves-para-pc-fraco'], ['Partida curta', 'Comece rápido e jogue por alguns minutos.', '/guias/jogos-para-partidas-curtas'], ['Com amigos', 'Veja 3 opções e confirme se o modo é online, local ou individual.', '/guias/jogos-para-jogar-com-amigos']].map(([title, description, href]) => <a className="zg-quick-path" key={href} href={href} onClick={() => trackGameEvent('home_intent_click', { intent: title })}>
          <span className="zg-quick-path-index" aria-hidden="true">↗</span><strong>{title}</strong><p>{description}</p><small>Explorar seleção</small>
        </a>)}
      </div>
    </section>

    <RecentGamesShelf />

    <section className="zg-section" id="catalogo" ref={catalogRef} tabIndex={-1} aria-busy={providerLoading}><p className="zg-sr-only" role="status" aria-live="polite">{providerLoading ? 'Carregando jogos de outros catálogos.' : error ? 'Não foi possível atualizar o catálogo remoto. Os jogos disponíveis continuam acessíveis.' : ''}</p>
      <div className="zg-section-head">
        <div><p className="zg-kicker">Comece por aqui</p><h2>Encontre seu próximo jogo online.</h2></div>
        <div className="zg-catalog-actions"><label className="zg-searchbox"><Search size={17} /><input ref={searchRef} type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Busque por título ou categoria" aria-label="Buscar jogo pelo título ou categoria" /><kbd>/</kbd></label><button type="button" className="zg-surprise-button" onClick={openSurpriseGame} aria-describedby="surprise-help">Surpreenda-me <span aria-hidden="true">↗</span></button><span id="surprise-help" className="zg-sr-only" role="status" aria-live="polite">{filtered.length ? `${filtered.length.toLocaleString('pt-BR')} jogos disponíveis para sortear.` : 'Não há jogos com esses filtros. Limpe os filtros para sortear.'}</span></div>
      </div>

      <div className="zg-category-row" id="categorias" role="group" aria-label="Filtrar jogos por categoria ou parceiro">
        <button aria-pressed={category === 'todos' && source === 'todos'} className={`zg-filter ${category === 'todos' && source === 'todos' ? 'active' : ''}`} onClick={() => { setCategory('todos'); setSource('todos') }}>Todos <span>{allGames.length}</span></button>
        <button aria-pressed={source === 'gamepix'} className={`zg-filter ${source === 'gamepix' ? 'active' : ''}`} onClick={() => { setSource('gamepix'); setCategory('todos') }}>GamePix <span>{allGames.filter((game) => game.source === 'gamepix').length}</span></button>
        <button aria-pressed={source === 'gamemonetize'} className={`zg-filter ${source === 'gamemonetize' ? 'active' : ''}`} onClick={() => { setSource('gamemonetize'); setCategory('todos') }}>GameMonetize.com <span>{allGames.filter((game) => game.source === 'gamemonetize').length}</span></button>
        {allGames.some((game) => game.source === 'gamezop') && <button aria-pressed={source === 'gamezop'} className={`zg-filter ${source === 'gamezop' ? 'active' : ''}`} onClick={() => { setSource('gamezop'); setCategory('todos') }}>Gamezop <span>{allGames.filter((game) => game.source === 'gamezop').length}</span></button>}
        {categories.map((item) => <button key={item.id} aria-pressed={category === item.id && source === 'todos'} className={`zg-filter ${category === item.id && source === 'todos' ? 'active' : ''}`} onClick={() => { setCategory(item.id); setSource('todos') }}>{names[item.id] ?? item.id} <span>{item.count}</span></button>)}
      </div>
      <p className="zg-category-scroll-hint">Deslize para ver mais filtros</p>

      <nav className="zg-category-links" aria-label="Páginas de categorias de jogos">
        {categories.map((item) => <a key={`seo-${item.id}`} href={`/jogos/categoria/${item.id}`}>{names[item.id] ?? item.id}</a>)}
      </nav>

      {isLoading && <div className="zg-source-status" role="status">Atualizando catálogos parceiros… A seleção inicial continua disponível.</div>}
      {error && <div className="zg-source-error" role="alert"><span>Alguns parceiros estão temporariamente indisponíveis. O catálogo principal continua disponível.</span><button onClick={() => void mutate()}>Tentar atualizar</button></div>}

      {!search && category === 'todos' && source === 'todos' && providerLoading && featuredGames.length === 0 && <GameGridSkeleton count={6} />}
      {!search && category === 'todos' && source === 'todos' && featuredGames.length > 0 && <div className="zg-discovery">
        <div className="zg-discovery-head"><div><p className="zg-kicker">Parceiros oficiais</p><h3>Escolhas para começar</h3></div><span>{Array.from(new Set(featuredGames.map((game) => names[game.source] ?? game.source))).join(' + ')}</span></div>
        <div className="zg-mini-grid">{featuredGames.map((game) => <a className="zg-mini-card" key={`featured-${game.id}`} href={`/jogos/${game.slug}`} onClick={() => trackGameOpen(game, 'featured')}><OptimizedGameImage src={imageFor(game)} alt={`Capa de ${game.title}`} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = categoryArt(game.category) }} /><span>{game.title}</span></a>)}</div>
      </div>}

      <AdsenseSlot placement="homepage-catalog" />

      {!search && category === 'todos' && source === 'todos' && <div className="zg-discovery zg-discovery-secondary">
        <div className="zg-discovery-head"><div><p className="zg-kicker">Escolha melhor</p><h3>Listas e guias para encontrar seu próximo jogo</h3></div><a href="/listas">Ver todas as listas ↗</a></div>
        <div className="zg-mini-grid"><a className="zg-mini-card" href="/listas/parecidos-com-roblox"><span>Parecidos com Roblox</span><small>Obby, parkour e blocos</small></a><a className="zg-mini-card" href="/listas/parecidos-com-minecraft"><span>Parecidos com Minecraft</span><small>Tiro e aventura em blocos</small></a><a className="zg-mini-card" href="/listas/parecidos-com-gta"><span>Parecidos com GTA</span><small>Fuga, carros e cidade</small></a><a className="zg-mini-card" href="/listas/jogos-para-2-jogadores-no-mesmo-teclado"><span>2 jogadores, 1 teclado</span><small>Duelos na mesma tela</small></a><a className="zg-mini-card" href="/listas/jogos-de-xadrez-e-tabuleiro"><span>Xadrez e tabuleiro</span><small>Dama, gamão e ludo</small></a><a className="zg-mini-card" href="/listas/jogos-de-cartas-e-paciencia"><span>Cartas e paciência</span><small>Klondike, TriPeaks e poker</small></a><a className="zg-mini-card" href="/jogos-online-gratis"><span>Jogos para PC e celular</span><small>Compare telas e compatibilidade</small></a><a className="zg-mini-card" href="/jogos-classicos-online"><span>Jogos clássicos online</span><small>Relembre jogos antigos</small></a><a className="zg-mini-card" href="/guias/qual-jogo-escolher"><span>Qual jogo combina com você?</span><small>Quiz em 3 perguntas</small></a><a className="zg-mini-card" href="/guias/jogos-para-partidas-curtas"><span>Jogos para partidas curtas</span><small>Para pausas rápidas</small></a><a className="zg-mini-card" href="/guias/jogos-para-jogar-com-amigos"><span>Jogos para jogar com amigos</span><small>Competição e cooperação</small></a><a className="zg-mini-card" href="/guias/como-escolher-jogos-de-navegador"><span>Como escolher um jogo</span><small>Critérios da curadoria</small></a></div>
      </div>}

      <div className="zg-catalog-toolbar">
        <div className="zg-result-line"><span aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? 'jogo encontrado' : 'jogos encontrados'}</span><span>{names[category] ?? 'Todos'}</span>{hasActiveFilters && <button type="button" className="zg-reset" onClick={clearFilters} aria-label="Limpar filtros de busca, categoria e fonte">Limpar filtros</button>}</div>
        <label className="zg-sort">Ordenar por<select value={sort} onChange={(event) => setSort(event.target.value as 'featured' | 'az')} aria-label="Ordenar catálogo"><option value="featured">Ordem do catálogo</option><option value="az">Nome: A–Z</option></select></label>
      </div>

      {filtered.length ? <>
        <div className="zg-game-grid">{visibleGames.map((game) => <a className="zg-game-card" key={game.id} href={`/jogos/${game.slug}`} aria-label={`Ver ficha de ${game.title} e jogar agora`} onClick={() => trackGameOpen(game, 'catalog')}>
          {game.source === 'browser-games' && <b className="zg-browser-tag">Jogue agora</b>}
          {game.source === 'gamepix' && <b className="zg-gamepix-tag">Parceiro GamePix</b>}
          {game.source === 'gamemonetize' && <b className="zg-gamepix-tag">GameMonetize.com</b>}
          {game.source === 'gamezop' && <b className="zg-gamepix-tag">Parceiro Gamezop</b>}
          <div className="zg-game-thumb"><OptimizedGameImage src={imageFor(game)} alt={`Capa de ${game.title}`} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = categoryArt(game.category) }} /><span className="zg-play-mark"><ArrowUpRight size={14} /></span></div>
          <div className="zg-game-info"><h3>{game.title}</h3><small>{names[game.category] ?? game.category}</small><span className="zg-card-cta">Ver ficha e jogar <span aria-hidden="true">↗</span></span></div>
        </a>)}</div>
        {visibleGames.length < filtered.length && <div className="zg-load-more"><button className="zg-load-more-btn" onClick={() => setVisibleCount((current) => Math.min(current + 24, filtered.length))}>Carregar mais jogos <span>({filtered.length - visibleGames.length} restantes)</span></button></div>}
      </> : providerLoading && !hasActiveFilters ? <GameGridSkeleton /> : <div className="zg-empty"><img src="/brand/brand-empty-library.svg" alt="" /><h3>Nenhum jogo por aqui.</h3><p>{search.trim() ? <>Não encontramos resultados para <strong>“{search.trim()}”</strong>.</> : 'Tente outra combinação de filtros.'}</p><div className="zg-empty-actions"><button type="button" className="zg-reset" onClick={clearFilters}>Limpar filtros</button>{categories.slice(0, 4).map((item) => <button key={`empty-${item.id}`} type="button" className="zg-empty-category" onClick={() => { setSearch(''); setSource('todos'); setCategory(item.id) }}>{names[item.id] ?? item.id}</button>)}</div></div>}
    </section>

    <MonetizePanel />

    <section className="zg-promo" id="sobre"><div><p className="zg-kicker">MEMÓRIA INTERATIVA · DESDE O PRIMEIRO CLIQUE</p><h2>Tem jogo que<br />fica pra sempre.</h2><p>Um espaço para celebrar os jogos que fizeram parte da infância — e deixar a próxima geração descobrir por que eles nunca saem de moda.</p><button className="zg-primary-btn" onClick={() => { setCategory('arcade'); scrollToCatalog() }}>Revisitar os arcades <ArrowUpRight size={16} /></button></div><div className="zg-promo-visual"><video controls muted playsInline preload="none" poster="/brand/campanha-arcade-neon-hero.webp" aria-label="Teaser visual do Zap Game com animação arcade neon"><source src="/brand/zapgame-teaser-5s.mp4" type="video/mp4" />Seu navegador não conseguiu reproduzir o vídeo promocional.</video></div></section>

    <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>Um memorial vivo dos jogos que marcaram época. © Zap Game · <a href="/sobre">Sobre</a> · <a href="/privacidade">Privacidade</a> · <a href="/termos">Termos</a> · <a href="/direitos-autorais">Direitos autorais</a> · <a href="/contato">Contato</a></span></footer>
  </div></main>
}
