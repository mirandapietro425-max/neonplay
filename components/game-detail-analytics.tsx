'use client'

import { useEffect, useRef } from 'react'
import { trackGameView } from '@/components/analytics-events'

type Props = {
  gameSlug: string
  gameTitle: string
  gameCategory: string
  gameSource: string
}

export function GameDetailAnalytics({ gameSlug, gameTitle, gameCategory, gameSource }: Props) {
  const sent = useRef(false)

  useEffect(() => {
    if (sent.current) return
    sent.current = true
    trackGameView({
      gameId: gameSlug,
      gameSlug,
      gameTitle,
      gameCategory,
      gameSource,
      pageType: 'game_detail',
    })
  }, [gameCategory, gameSlug, gameSource, gameTitle])

  return null
}
