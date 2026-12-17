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
const fetcher = (url: string) => fetch(url, { cache: 'no-store' }).then((r) => r.json())
const names: Record<string, string> = { todos: 'Todos', gamepix: 'GamePix', gamemonetize: 'GameMonetize.com', gamezop: 'Gamezop', ...categoryLabels }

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
  const [visibleCount, setVisibleCount] = useState(90)
  const searchRef = useRef<HTMLInputElement>(null)
  const hasActiveFilters = search.trim().length > 0 || category !== 'todos' || source !== 'todos'
  const clearFilters = () => {
    setSearch('')
    setCategory('todos')
    setSource('todos')
    searchRef.current?.focus()
  }
  const scrollToCatalog = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById('catalogo')?.scrollIntoView({ behavior })
  }
  useEffect(() => { setVisibleCount(90) }, [search, category, source, sort])
  const { data, isLoading, error, mutate } = useSWR<{ games?: Game[] }>('/api/games?source=gamepix', fetcher, { revalidateOnFocus: false })
  const { data: gameMonetizeData, isLoading: isGameMonetizeLoading, error: gameMonetizeError, mutate: mutateGameMonetize } = useSWR<{ games?: Game[] }>('/api/games?source=gamemonetize', fetcher, { revalidateOnFocus: false })
  const { data: gamezopData, isLoading: isGamezopLoading, error: gamezopError, mutate: mutateGamezop } = useSWR<{ games?: Game[] }>('/api/games?source=gamezop', fetcher, { revalidateOnFocus: false })

  const allGames = useMemo(() => data
    ? [...catalogGames, ...(data.games ?? []).filter(isGamePix), ...(gameMonetizeData?.games ?? []).filter(isGameMonetize), ...(gamezopData?.games ?? []).filter(isGamezop)]
    : initialGames, [data, gameMonetizeData, gamezopData, initialGames])
  const categories = useMemo(() => Array.from(new Set(allGames.map((game) => game.category)))
    .filter((id) => id !== 'gamepix')
    .map((id) => ({ id, count: allGames.filter((game) => game.category === id).length })), [allGames])
  const editorialCount = Object.keys(gamePixEditorial).length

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

  const visibleGames = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount])
  const featuredGames = useMemo(() => [
    ...filtered.filter(isGamePix).slice(0, 3),
    ...filtered.filter(isGameMonetize).slice(0, 3),
    ...filtered.filter(isGamezop).slice(0, 3),
  ], [filtered])

  const surpriseGame = useMemo(() => {
    const candidates = filtered.length ? filtered : allGames
    return candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null
  }, [allGames, filtered])

  useEffect(() => {
    const query = search.trim()
    if (query.length < 2) return
    const timer = window.setTimeout(() => {
      trackGameEvent('search', {
        search_term: query,
        result_count: filtered.length,
        category_filter: category,
        source_filter: source,
      })
    }, 700)
    return () => window.clearTimeout(timer)
  }, [category, filtered.length, search, source])

  const openSurpriseGame = () => {
    if (!surpriseGame) return
    trackGameEvent('surprise_game_click', {
      content_type: 'game',
      content_id: surpriseGame.slug,
      game_slug: surpriseGame.slug,
      game_source: surpriseGame.source,
      game_category: surpriseGame.category,
      placement: 'home_surprise_button',
    })
    router.push(`/jogos/${surpriseGame.slug}`)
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

  return <main className="zg-shell"><div className="zg-wrap">
    <header className="zg-topbar">
      <a href="#top" aria-label="Neo Play início"><img className="zg-logo" src="/brand/neo-play-logo.svg" alt="Neo Play" /></a>
      <nav className="zg-nav" aria-label="Navegação principal"><a href="#catalogo">Jogos</a><a href="#categorias">Categorias</a><a href="/guias">Guias</a><a href="/favoritos">Favoritos</a><a href="/monetize">Game Monetize</a><a href="#sobre">Sobre</a></nav>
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
        <div className="zg-eyebrow">Jogos de navegador · sem instalação</div>
        <h1>Clássicos direto no navegador.<br /><span>Sem baixar nada.</span></h1>
        <p>Escolha uma partida rápida, um arcade conhecido ou uma nova obsessão. Jogue no PC ou celular, sem instalar nada.</p>
        <div className="zg-hero-actions">
          <button className="zg-primary-btn" onClick={scrollToCatalog}>Jogar agora <ArrowDown size={16} /></button>
          <a className="zg-hero-secondary" href="#catalogo">Ver todo o catálogo <ArrowUpRight size={15} /></a>
        </div>
        <ul className="zg-hero-trust" aria-label="Características do Neo Play"><li>Grátis</li><li>Sem instalação</li><li>PC e celular</li></ul>
      </div>
      <div className="zg-hero-aside"><i /> Clássicos guardados. Diversão viva.</div>
    </section>

    <section className="zg-proof-strip" aria-label="Resumo do acervo Neo Play">
      <div><strong>{allGames.length || '300+'}</strong><span>jogos disponíveis</span></div>
      <div><strong>{categories.length || 6}</strong><span>categorias para explorar</span></div>
      <div><strong>{editorialCount}</strong><span>fichas com curadoria</span></div>
      <div className="zg-proof-note"><i /> Catálogo atualizado por parceiros</div>
    </section>

    <section className="zg-quick-paths" aria-labelledby="quick-paths-title">
      <div className="zg-quick-paths-head"><div><p className="zg-kicker">Escolha pela situação</p><h2 id="quick-paths-title">Encontre um jogo do seu jeito.</h2></div><a href="/guias">Ver todos os guias <span aria-hidden="true">↗</span></a></div>
      <div className="zg-quick-paths-grid">
        {[['No celular', 'Jogos de navegador que cabem na pausa.', '/guias/tema/jogos-de-navegador-no-celular'], ['PC fraco', 'Opções leves para jogar sem instalar.', '/guias/tema/jogos-leves-para-pc-fraco'], ['Partida curta', 'Comece rápido e jogue por alguns minutos.', '/guias/jogos-para-partidas-curtas'], ['Com amigos', 'Desafios para competir ou jogar junto.', '/guias/jogos-para-jogar-com-amigos']].map(([title, description, href]) => <a className="zg-quick-path" key={href} href={href} onClick={() => trackGameEvent('home_intent_click', { intent: title })}>
          <span className="zg-quick-path-index" aria-hidden="true">↗</span><strong>{title}</strong><p>{description}</p><small>Explorar seleção</small>
        </a>)}
      </div>
    </section>

    <RecentGamesShelf />

    <section className="zg-section" id="catalogo">
      <div className="zg-section-head">
        <div><p className="zg-kicker">Comece por aqui</p><h2>Encontre seu próximo jogo.</h2></div>
        <div className="zg-catalog-actions"><label className="zg-searchbox"><Search size={17} /><input ref={searchRef} type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Busque por título ou categoria" aria-label="Buscar jogo pelo título ou categoria" /></label><button type="button" className="zg-surprise-button" onClick={openSurpriseGame} disabled={!surpriseGame}>Surpreenda-me <span aria-hidden="true">↗</span></button></div>
      </div>

      <div className="zg-category-row" id="categorias" role="group" aria-label="Filtrar jogos por categoria ou parceiro">
        <button aria-pressed={category === 'todos' && source === 'todos'} className={`zg-filter ${category === 'todos' && source === 'todos' ? 'active' : ''}`} onClick={() => { setCategory('todos'); setSource('todos') }}>Todos <span>{allGames.length}</span></button>
        <button aria-pressed={source === 'gamepix'} className={`zg-filter ${source === 'gamepix' ? 'active' : ''}`} onClick={() => { setSource('gamepix'); setCategory('todos') }}>GamePix <span>{allGames.filter((game) => game.source === 'gamepix').length}</span></button>
        <button aria-pressed={source === 'gamemonetize'} className={`zg-filter ${source === 'gamemonetize' ? 'active' : ''}`} onClick={() => { setSource('gamemonetize'); setCategory('todos') }}>GameMonetize.com <span>{allGames.filter((game) => game.source === 'gamemonetize').length}</span></button>
        {allGames.some((game) => game.source === 'gamezop') && <button aria-pressed={source === 'gamezop'} className={`zg-filter ${source === 'gamezop' ? 'active' : ''}`} onClick={() => { setSource('gamezop'); setCategory('todos') }}>Gamezop <span>{allGames.filter((game) => game.source === 'gamezop').length}</span></button>}
        {categories.map((item) => <button key={item.id} aria-pressed={category === item.id && source === 'todos'} className={`zg-filter ${category === item.id && source === 'todos' ? 'active' : ''}`} onClick={() => setCategory(item.id)}>{names[item.id] ?? item.id} <span>{item.count}</span></button>)}
      </div>

      <nav className="zg-category-links" aria-label="Páginas de categorias de jogos">
        {categories.map((item) => <a key={`seo-${item.id}`} href={`/jogos/categoria/${item.id}`}>{names[item.id] ?? item.id}</a>)}
      </nav>

      {isLoading && <div className="zg-source-status">Carregando o catálogo GamePix…</div>}
      {error && <div className="zg-source-error">Não foi possível atualizar o GamePix. <button onClick={() => void mutate()}>Tentar novamente</button></div>}
      {isGameMonetizeLoading && <div className="zg-source-status">Carregando o catálogo GameMonetize.com…</div>}
      {gameMonetizeError && <div className="zg-source-error">Não foi possível atualizar o GameMonetize.com. <button onClick={() => void mutateGameMonetize()}>Tentar novamente</button></div>}
      {isGamezopLoading && <div className="zg-source-status">Carregando o catálogo Gamezop…</div>}
      {gamezopError && <div className="zg-source-error">Não foi possível atualizar o Gamezop. <button onClick={() => void mutateGamezop()}>Tentar novamente</button></div>}

      {!search && category === 'todos' && source === 'todos' && featuredGames.length > 0 && <div className="zg-discovery">
        <div className="zg-discovery-head"><div><p className="zg-kicker">Parceiros oficiais</p><h3>Escolhas para começar</h3></div><span>{Array.from(new Set(featuredGames.map((game) => names[game.source] ?? game.source))).join(' + ')}</span></div>
        <div className="zg-mini-grid">{featuredGames.map((game) => <a className="zg-mini-card" key={`featured-${game.id}`} href={`/jogos/${game.slug}`} onClick={() => trackGameOpen(game, 'featured')}><img src={imageFor(game)} alt={`Capa de ${game.title}`} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = categoryArt(game.category) }} /><span>{game.title}</span></a>)}</div>
      </div>}

      <AdsenseSlot placement="homepage-catalog" />

      {!search && category === 'todos' && source === 'todos' && <div className="zg-discovery zg-discovery-secondary">
        <div className="zg-discovery-head"><div><p className="zg-kicker">Escolha melhor</p><h3>Guias para encontrar seu próximo jogo</h3></div><a href="/guias">Ver todos os guias ↗</a></div>
        <div className="zg-mini-grid"><a className="zg-mini-card" href="/guias/qual-jogo-escolher"><span>Qual jogo combina com você?</span><small>Quiz em 3 perguntas</small></a><a className="zg-mini-card" href="/guias/jogos-para-partidas-curtas"><span>Jogos para partidas curtas</span><small>Para pausas rápidas</small></a><a className="zg-mini-card" href="/guias/jogos-para-jogar-com-amigos"><span>Jogos para jogar com amigos</span><small>Competição e cooperação</small></a><a className="zg-mini-card" href="/guias/como-escolher-jogos-de-navegador"><span>Como escolher um jogo</span><small>Critérios da curadoria</small></a></div>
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
          <div className="zg-game-thumb"><img src={imageFor(game)} alt={`Capa de ${game.title}`} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = categoryArt(game.category) }} /><span className="zg-play-mark"><ArrowUpRight size={14} /></span></div>
          <div className="zg-game-info"><strong>{game.title}</strong><small>{names[game.category] ?? game.category}</small><span className="zg-card-cta">Ver ficha e jogar <span aria-hidden="true">↗</span></span></div>
        </a>)}</div>
        {visibleGames.length < filtered.length && <div className="zg-load-more"><button className="zg-load-more-btn" onClick={() => setVisibleCount((current) => Math.min(current + 24, filtered.length))}>Carregar mais jogos <span>({filtered.length - visibleGames.length} restantes)</span></button></div>}
      </> : <div className="zg-empty"><img src="/brand/brand-empty-library.svg" alt="" /><h3>Nenhum jogo por aqui.</h3><p>Tente outro título ou explore uma categoria.</p><div className="zg-empty-actions"><button type="button" className="zg-reset" onClick={clearFilters}>Limpar filtros</button>{categories.slice(0, 4).map((item) => <button key={`empty-${item.id}`} type="button" className="zg-empty-category" onClick={() => { setSearch(''); setSource('todos'); setCategory(item.id) }}>{names[item.id] ?? item.id}</button>)}</div></div>}
    </section>

    <MonetizePanel />

    <section className="zg-promo" id="sobre"><div><p className="zg-kicker">MEMÓRIA INTERATIVA · DESDE O PRIMEIRO CLIQUE</p><h2>Tem jogo que<br />fica pra sempre.</h2><p>Um espaço para celebrar os jogos que fizeram parte da infância — e deixar a próxima geração descobrir por que eles nunca saem de moda.</p><button className="zg-primary-btn" onClick={() => { setCategory('arcade'); scrollToCatalog() }}>Revisitar os arcades <ArrowUpRight size={16} /></button></div><div className="zg-promo-visual" /></section>

    <footer className="zg-footer"><img src="/brand/neo-play-logo.svg" alt="Neo Play" /><span>Um memorial vivo dos jogos que marcaram época. © Neo Play · <a href="/sobre">Sobre</a> · <a href="/privacidade">Privacidade</a> · <a href="/termos">Termos</a> · <a href="/direitos-autorais">Direitos autorais</a> · <a href="/contato">Contato</a></span></footer>
  </div></main>
}
