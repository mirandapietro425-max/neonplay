'use client'

import { useEffect } from 'react'

type VitalName = 'LCP' | 'CLS' | 'INP' | 'FCP' | 'TTFB'

type VitalPayload = {
  value: number
  id: string
  delta?: number
}

function report(name: VitalName, payload: VitalPayload) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', `web_vital_${name.toLowerCase()}`, {
    value: Math.round(name === 'CLS' ? payload.value * 1000 : payload.value),
    metric_id: payload.id,
    metric_delta: payload.delta,
    non_interaction: true,
  })
}

export function WebVitals() {
  useEffect(() => {
    const observers: PerformanceObserver[] = []
    let cls = 0
    let inp = 0
    let lcp = 0

    const observe = (type: string, callback: (entry: PerformanceEntry) => void, options?: PerformanceObserverInit) => {
      if (!('PerformanceObserver' in window) || !PerformanceObserver.supportedEntryTypes?.includes(type)) return
      const observer = new PerformanceObserver((list) => list.getEntries().forEach(callback))
      observer.observe({ type, buffered: true, ...options })
      observers.push(observer)
    }

    observe('largest-contentful-paint', (entry) => {
      lcp = entry.startTime
      report('LCP', { value: lcp, id: `lcp-${Math.round(lcp)}` })
    })
    observe('layout-shift', (entry) => {
      const shift = entry as PerformanceEntry & { hadRecentInput?: boolean; value?: number }
      if (!shift.hadRecentInput) {
        cls += shift.value ?? 0
        report('CLS', { value: cls, id: `cls-${Math.round(cls * 1000)}` })
      }
    })
    observe('event', (entry) => {
      const event = entry as PerformanceEntry & { duration?: number; interactionId?: number }
      if (event.interactionId && (event.duration ?? 0) > inp) {
        inp = event.duration ?? 0
        report('INP', { value: inp, id: `inp-${Math.round(inp)}` })
      }
    })

    const reportNavigation = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      const paint = performance.getEntriesByName('first-contentful-paint')[0]
      if (navigation) report('TTFB', { value: navigation.responseStart, id: `ttfb-${Math.round(navigation.responseStart)}` })
      if (paint) report('FCP', { value: paint.startTime, id: `fcp-${Math.round(paint.startTime)}` })
    }
    if (document.readyState === 'complete') reportNavigation()
    else window.addEventListener('load', reportNavigation, { once: true })

    return () => {
      observers.forEach((observer) => observer.disconnect())
      window.removeEventListener('load', reportNavigation)
    }
  }, [])

  return null
}
