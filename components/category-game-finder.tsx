'use client'

import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { OptimizedGameImage } from '@/components/optimized-game-image'
import { TrackedGameLink } from '@/components/tracked-game-link'
import { trackGameEvent } from '@/components/analytics-events'

type CategoryGameCard = {
  id: string
  slug: string
  title: string
  source: string
  category: string
  imageUrl: string
  searchText: string
}

type CategoryGameFinderProps = {
  games: CategoryGameCard[]
  category: string
  categoryLabel: string
}

const sourceLabels: Record<string, string> = {
  'browser-games': 'Jogue agora',
  gamepix: 'GamePix',
  gamemonetize: 'GameMonetize.com',
  gamezop: 'Gamezop',
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
}

export function CategoryGameFinder({ games, category, categoryLabel }: CategoryGameFinderProps) {
  const [query, setQuery] = useState('')
  const filteredGames = useMemo(() => {
    const normalizedQuery = normalize(query.trim())
    if (!normalizedQuery) return games
    return games.filter((game) => normalize(`${game.title} ${game.searchText}`).includes(normalizedQuery))
  }, [games, query])

  useEffect(() => {
    const normalizedQuery = normalize(query.trim())
    if (!normalizedQuery) return
    const timeout = window.setTimeout(() => {
      trackGameEvent('catalog_search', {
        search_surface: 'category',
        category,
        query_length_bucket: normalizedQuery.length < 3 ? 'short' : 'long',
        results_count: filteredGames.length,
        result_state: filteredGames.length > 0 ? 'results' : 'no_results',
      })
    }, 700)
    return () => window.clearTimeout(timeout)
  }, [query, category, filteredGames.length])

  return <>
    <div className="zg-category-search-row">
      <label className="zg-searchbox zg-category-search">
        <Search size={17} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar nesta página por jogo, tema ou estilo"
          aria-label={`Buscar nos jogos desta página de ${categoryLabel} por nome, tema ou estilo`}
          aria-controls={`jogos-${category}`}
        />
      </label>
      <p className="zg-category-search-count" aria-live="polite" aria-atomic="true">
        {filteredGames.length} {filteredGames.length === 1 ? 'jogo encontrado' : 'jogos encontrados'}
      </p>
    </div>

    {filteredGames.length > 0 ? <div className="zg-game-grid zg-category-grid" id={`jogos-${category}`}>
      {filteredGames.map((game) => <TrackedGameLink
        key={game.id}
        className="zg-game-card"
        href={`/jogos/${game.slug}`}
        ariaLabel={`Ver ficha de ${game.title} e jogar agora`}
        gameSlug={game.slug}
        gameTitle={game.title}
        gameSource={game.source}
        gameCategory={game.category}
        sourceCategory={category}
        placement="category_grid"
      >
        {sourceLabels[game.source] && <b className={game.source === 'browser-games' ? 'zg-browser-tag' : 'zg-gamepix-tag'}>{sourceLabels[game.source]}</b>}
        <div className="zg-game-thumb">
          <OptimizedGameImage src={game.imageUrl} alt={`Capa de ${game.title}`} />
          <span className="zg-play-mark"><span aria-hidden="true">↗</span></span>
        </div>
        <div className="zg-game-info"><strong>{game.title}</strong><small>{categoryLabel}</small></div>
      </TrackedGameLink>)}
    </div> : <div className="zg-category-search-empty" role="status">
      <h2>Nenhum jogo encontrado com “{query.trim()}”.</h2>
      <p>Tente outro nome, tema ou estilo de jogo.</p>
      <button type="button" className="zg-reset" onClick={() => setQuery('')}>Limpar busca</button>
    </div>}
  </>
}
