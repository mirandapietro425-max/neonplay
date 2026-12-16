import { track } from '@vercel/analytics'

type EventParams = Record<string, string | number | boolean | null>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGameEvent(name: string, params: EventParams) {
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
