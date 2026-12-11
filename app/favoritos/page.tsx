import type { Metadata } from 'next'
import { FavoriteGamesPage } from '@/components/favorite-games-page'

export const metadata: Metadata = {
  title: 'Favoritos | Neo Play',
  description: 'Reencontre os jogos salvos no Neo Play neste dispositivo, sem cadastro.',
  robots: { index: false, follow: true },
}

export default function FavoritesRoute() {
  return <FavoriteGamesPage />
}
