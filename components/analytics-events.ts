import { track } from '@vercel/analytics'

type EventParams = Record<string, string | number | boolean | null>

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const

function addCurrentPageUtmParams(params: EventParams): EventParams {
  if (typeof window === 'undefined') return params

  const searchParams = new URLSearchParams(window.location.search)
  const utmParams: EventParams = {}

  for (const key of UTM_KEYS) {
    const value = searchParams.get(key)?.trim().toLowerCase().slice(0, 100)
    if (value) utmParams[key] = value
  }

  return { ...params, ...utmParams }
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGameEvent(name: string, params: EventParams) {
  const enrichedParams = addCurrentPageUtmParams(params)
  track(name, enrichedParams)

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, enrichedParams)
  }
}

export function trackAdEvent(
  name: 'ad_slot_filled' | 'ad_slot_unfilled' | 'ad_container_view' | 'ad_render_error',
  params: EventParams,
) {
  const enrichedParams = addCurrentPageUtmParams(params)
  track(name, enrichedParams)

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, enrichedParams)
  }
}
