'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { trackGameEvent } from '@/components/analytics-events'

type Props = {
  href: string
  className: string
  gameSlug: string
  gameTitle: string
  gameSource: string
  gameCategory: string
  sourceGameSlug: string
  children: ReactNode
}

export function TrackedRelatedGameLink({
  href,
  className,
  gameSlug,
  gameTitle,
  gameSource,
  gameCategory,
  sourceGameSlug,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackGameEvent('select_content', {
        content_type: 'game',
        content_id: gameSlug,
        game_slug: gameSlug,
        game_title: gameTitle,
        game_source: gameSource,
        game_category: gameCategory,
        source_game_slug: sourceGameSlug,
        placement: 'related_games',
      })}
    >
      {children}
    </Link>
  )
}
