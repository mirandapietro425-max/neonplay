'use client'

import { useEffect, useState } from 'react'
import { trackGameEvent } from '@/components/analytics-events'

export type FavoriteGame = {
  slug: string
  title: string
  category: string
  image: string
}

export const favoritesStorageKey = 'zapgame-favorite-games-v1'

function readFavorites(): FavoriteGame[] {
  if (typeof window === 'undefined') return []
  try {
    const value = JSON.parse(window.localStorage.getItem(favoritesStorageKey) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter((game): game is FavoriteGame => Boolean(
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

function writeFavorites(favorites: FavoriteGame[]) {
  try {
    window.localStorage.setItem(favoritesStorageKey, JSON.stringify(favorites.slice(0, 30)))
  } catch {
    // Storage bloqueado não deve impedir a navegação ou a ficha do jogo.
  }
}

type FavoriteGameButtonProps = FavoriteGame & {
  gameSource: string
}

export function FavoriteGameButton({ slug, title, category, image, gameSource }: FavoriteGameButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    setIsFavorite(readFavorites().some((game) => game.slug === slug))
  }, [slug])

  function toggleFavorite() {
    const favorites = readFavorites()
    const nextFavorites = isFavorite
      ? favorites.filter((game) => game.slug !== slug)
      : [{ slug, title, category, image }, ...favorites.filter((game) => game.slug !== slug)]
    writeFavorites(nextFavorites)
    setIsFavorite(!isFavorite)
    trackGameEvent(isFavorite ? 'remove_from_favorites' : 'add_to_favorites', {
      game_id: slug,
      game_slug: slug,
      game_source: gameSource,
      game_title: title,
      game_category: category,
    })
  }

  return <button
    type="button"
    className={`zg-favorite-btn${isFavorite ? ' active' : ''}`}
    aria-pressed={isFavorite}
    aria-label={isFavorite ? `Remover ${title} dos favoritos` : `Salvar ${title} nos favoritos`}
    onClick={toggleFavorite}
  >
    <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
    {isFavorite ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}
  </button>
}

export function readFavoriteGames() {
  return readFavorites()
}
