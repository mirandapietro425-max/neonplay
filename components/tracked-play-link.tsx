'use client'

import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { trackGameEvent } from '@/components/analytics-events'

type TrackedPlayLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  gameSlug: string
  gameSource: string
  gameTitle: string
  gameCategory?: string
  ctaPosition?: string
}

export function TrackedPlayLink({ gameSlug, gameSource, gameTitle, gameCategory = '', ctaPosition = 'detail_primary', onClick, ...props }: TrackedPlayLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    trackGameEvent('play_game', {
      game_id: gameSlug,
      game_slug: gameSlug,
      game_source: gameSource,
      game_title: gameTitle,
      game_category: gameCategory,
      cta_position: ctaPosition,
      launch_target: 'external_new_tab',
    })
    onClick?.(event)
  }

  return <a {...props} onClick={handleClick} />
}
