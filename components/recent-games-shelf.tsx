'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { trackGameEvent } from '@/components/analytics-events'

export type RecentGame = {
  slug: string
  title: string
  category: string
  image: string
}

export const recentGamesStorageKey = 'zapgame-recent-games-v1'

function readRecentGames(): RecentGame[] {
  if (typeof window === 'undefined') return []
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(recentGamesStorageKey) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter((game): game is RecentGame => Boolean(
      game && typeof game.slug === 'string' && typeof game.title === 'string' &&
      typeof game.category === 'string' && typeof game.image === 'string',
    ))
  } catch {
    return []
  }
}

export function RecentGamesShelf() {
  const [recentGames, setRecentGames] = useState<RecentGame[]>([])

  useEffect(() => {
    setRecentGames(readRecentGames())
  }, [])

  function clearRecentGames() {
    try {
      window.localStorage.removeItem(recentGamesStorageKey)
    } catch {
      // O histórico é opcional e não deve impedir a navegação.
    }
    setRecentGames([])
    trackGameEvent('recent_games_clear', { placement: 'recent_shelf' })
  }

  if (!recentGames.length) return null

  return <section className="zg-recent-shelf" aria-labelledby="recent-games-title">
    <div className="zg-section-head">
      <div><p className="zg-kicker">Seu histórico local</p><h2 id="recent-games-title">Continue jogando</h2></div>
      <div className="zg-shelf-actions"><span className="zg-shelf-note">Salvo neste dispositivo</span><button type="button" onClick={clearRecentGames}>Limpar</button></div>
    </div>
    <div className="zg-recent-grid">
      {recentGames.slice(0, 4).map((game) => <Link
        className="zg-recent-card"
        key={game.slug}
        href={`/jogos/${game.slug}`}
        onClick={() => trackGameEvent('select_content', { content_type: 'recent_game', content_id: game.slug, game_slug: game.slug, placement: 'recent_shelf' })}
      >
        <img src={game.image} alt={`Capa de ${game.title}`} loading="lazy" />
        <span><strong>{game.title}</strong><small>{game.category}</small></span>
        <b aria-hidden="true">↗</b>
      </Link>)}
    </div>
  </section>
}
