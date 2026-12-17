'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { OptimizedGameImage } from '@/components/optimized-game-image'

type RecentGame = {
  slug: string
  title: string
  category: string
  image: string
}

const storageKey = 'zapgame-recent-games-v1'
const maxRecentGames = 6

function readRecentGames() {
  if (typeof window === 'undefined') return []
  try {
    const value = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter((game): game is RecentGame => Boolean(
      game &&
      typeof game.slug === 'string' &&
      typeof game.title === 'string' &&
      typeof game.category === 'string' &&
      typeof game.image === 'string',
    ))
  } catch {
    return []
  }
}

type RecentGamesProps = RecentGame

export function RecentGames({ slug, title, category, image }: RecentGamesProps) {
  const [recentGames, setRecentGames] = useState<RecentGame[]>([])

  useEffect(() => {
    const previous = readRecentGames().filter((game) => game.slug !== slug)
    setRecentGames(previous)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([
        { slug, title, category, image },
        ...previous,
      ].slice(0, maxRecentGames)))
    } catch {
      // Storage bloqueado não deve impedir a navegação ou a ficha do jogo.
    }
  }, [category, image, slug, title])

  if (!recentGames.length) return null

  return <section className="zg-related-section" aria-label="Jogos vistos recentemente">
    <div className="zg-section-head">
      <div><p className="zg-kicker">Continue explorando</p><h2>Jogados recentemente</h2></div>
      <Link className="zg-related-all" href="/#catalogo">Ver catálogo <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="zg-related-grid">
      {recentGames.map((game) => <Link className="zg-related-card" key={game.slug} href={`/jogos/${game.slug}`}>
        <OptimizedGameImage src={game.image} alt={`Capa de ${game.title}`} />
        <span>{game.title}</span>
        <small>{game.category}</small>
      </Link>)}
    </div>
  </section>
}
