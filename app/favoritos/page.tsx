import type { Metadata } from 'next'
import { FavoriteGamesPage } from '@/components/favorite-games-page'

export const metadata: Metadata = {
  title: 'Favoritos | Zap Game',
  description: 'Reencontre os jogos salvos no Zap Game neste dispositivo, sem cadastro.',
  robots: { index: false, follow: true },
  alternates: null,
  openGraph: null,
  twitter: null,
}

export default function FavoritesRoute() {
  return <FavoriteGamesPage />
}
