import { track } from '@vercel/analytics'

type EventValue = string | number | boolean | null
type EventParams = Record<string, EventValue>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGameEvent(name: string, params: EventParams = {}) {
  track(name, params)

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}

export function trackAdEvent(
  name: 'ad_slot_filled' | 'ad_slot_unfilled' | 'ad_container_view' | 'ad_render_error',
  params: EventParams,
) {
  track(name, params)

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}


export type GameAnalyticsContext = { gameId?: string; gameSlug: string; gameTitle?: string; gameCategory?: string; gameSource?: string; pageType?: string }
export function trackGameView(context: GameAnalyticsContext) {
  trackGameEvent('view_game', { game_id: context.gameId ?? context.gameSlug, game_slug: context.gameSlug, game_title: context.gameTitle ?? '', game_category: context.gameCategory ?? '', game_source: context.gameSource ?? '', page_type: context.pageType ?? 'game_detail' })
}
export function trackGameLaunchSuccess(context: GameAnalyticsContext & { launchTarget?: string }) {
  trackGameEvent('game_launch_success', { game_id: context.gameId ?? context.gameSlug, game_slug: context.gameSlug, game_title: context.gameTitle ?? '', game_category: context.gameCategory ?? '', game_source: context.gameSource ?? '', launch_target: context.launchTarget ?? 'external' })
}
