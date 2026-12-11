'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

type AdsenseSlotProps = { placement: string }

export function AdsenseSlot({ placement }: AdsenseSlotProps) {
  const adLoaded = useRef(false)
  const slot = placement === 'game-detail'
    ? process.env.NEXT_PUBLIC_ADSENSE_DETAIL_SLOT
    : process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-9532843897939144'

  useEffect(() => {
    if (!slot || adLoaded.current) return
    try {
      adLoaded.current = true
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (error) {
      adLoaded.current = false
      console.warn('AdSense block or push error:', error)
    }
  }, [slot])

  if (!slot) return null

  return (
    <aside className="zg-ad-slot" aria-label="Publicidade" data-placement={placement}>
      <span aria-hidden="true">Publicidade</span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight: '250px' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  )
}
