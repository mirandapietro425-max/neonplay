'use client'

import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

type AdsenseSlotProps = { placement: string }

export function AdsenseSlot({ placement }: AdsenseSlotProps) {
  const adLoaded = useRef(false)
  const adRef = useRef<HTMLModElement>(null)
  const [isFilled, setIsFilled] = useState(false)
  const slot = placement === 'game-detail'
    ? process.env.NEXT_PUBLIC_ADSENSE_DETAIL_SLOT
    : process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-9532843897939144'

  useEffect(() => {
    if (!slot || adLoaded.current) return

    const ad = adRef.current
    if (!ad) return

    const updateStatus = () => setIsFilled(ad.getAttribute('data-ad-status') === 'filled')
    const observer = new MutationObserver(updateStatus)
    observer.observe(ad, { attributes: true, attributeFilter: ['data-ad-status'] })
    updateStatus()

    try {
      adLoaded.current = true
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (error) {
      adLoaded.current = false
      console.warn('AdSense block or push error:', error)
    }

    return () => observer.disconnect()
  }, [slot])

  if (!slot) return null

  return (
    <aside className={`zg-ad-slot${isFilled ? '' : ' zg-ad-slot-pending'}`} aria-label="Publicidade" data-placement={placement}>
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
