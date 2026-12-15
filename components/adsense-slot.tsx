'use client'

import { useEffect, useRef, useState } from 'react'
import { trackAdEvent, trackGameEvent } from '@/components/analytics-events'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

type AdsenseSlotProps = { placement: string }

function getDeviceType() {
  if (typeof window === 'undefined') return 'unknown'
  return window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop'
}

function getPageType(placement: string) {
  return placement === 'game-detail' ? 'game_detail' : 'home'
}

export function AdsenseSlot({ placement }: AdsenseSlotProps) {
  const adLoaded = useRef(false)
  const reportedStatus = useRef<string | null>(null)
  const adRef = useRef<HTMLModElement>(null)
  const containerRef = useRef<HTMLElement>(null)
  const filledReported = useRef(false)
  const unfilledReported = useRef(false)
  const viewReported = useRef(false)
  const [isFilled, setIsFilled] = useState(false)
  const slot = placement === 'game-detail'
    ? process.env.NEXT_PUBLIC_ADSENSE_DETAIL_SLOT
    : process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-9532843897939144'

  const eventParams = {
    ad_slot_key: placement,
    ad_placement: placement,
    page_type: getPageType(placement),
    device_type: getDeviceType(),
  }

  useEffect(() => {
    if (!slot) return

    const ad = adRef.current
    const container = containerRef.current
    if (!ad || !container) return

    const reportStatus = (status: string | null) => {
      const filled = status === 'filled'
      setIsFilled(filled)

      if ((status === 'filled' || status === 'unfilled') && reportedStatus.current !== status) {
        reportedStatus.current = status
        trackGameEvent('adsense_status', { placement, status })
      }

      if (filled && !filledReported.current) {
        filledReported.current = true
        trackAdEvent('ad_slot_filled', eventParams)
      }

      if (status === 'unfilled' && !unfilledReported.current) {
        unfilledReported.current = true
        trackAdEvent('ad_slot_unfilled', eventParams)
      }
    }

    const updateStatus = () => reportStatus(ad.getAttribute('data-ad-status'))
    const observer = new MutationObserver(updateStatus)
    observer.observe(ad, { attributes: true, attributeFilter: ['data-ad-status'] })
    updateStatus()

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !viewReported.current) {
        viewReported.current = true
        trackAdEvent('ad_container_view', eventParams)
        visibilityObserver.disconnect()
      }
    }, { threshold: 0.5 })
    visibilityObserver.observe(container)

    if (!adLoaded.current) {
      try {
        adLoaded.current = true
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch (error) {
        adLoaded.current = false
        trackAdEvent('ad_render_error', {
          ...eventParams,
          error_type: 'adsense_push_error',
        })
        console.warn('AdSense block or push error:', error)
      }
    }

    return () => {
      observer.disconnect()
      visibilityObserver.disconnect()
    }
  }, [slot, placement])

  if (!slot) return null

  return (
    <aside ref={containerRef} className={`zg-ad-slot${isFilled ? '' : ' zg-ad-slot-pending'}`} aria-label="Publicidade" data-placement={placement}>
      <span aria-hidden="true">Publicidade</span>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  )
}
