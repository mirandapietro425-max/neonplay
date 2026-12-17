'use client'

import { useEffect, useState } from 'react'
import { trackGameEvent } from '@/components/analytics-events'

interface ShareGameButtonsProps {
  title: string
  slug: string
  category?: string
  source?: string
}

export function ShareGameButtons({ title, slug, category = '', source = '' }: ShareGameButtonsProps) {
  const [copied, setCopied] = useState(false)
  const [canShare, setCanShare] = useState(false)
  const shareText = `Jogue ${title} no Zap Game`
  const shareUrl = `https://www.zapgame.com.br/jogos/${slug}`
  const encodedText = encodeURIComponent(shareText)
  const encodedUrl = encodeURIComponent(shareUrl)

  function trackShare(method: string) {
    trackGameEvent('share', {
      method,
      content_type: 'game',
      item_id: slug,
      game_slug: slug,
      game_title: title,
      game_category: category,
      game_source: source,
    })
  }

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
  }, [])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      trackShare('copy_link')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function shareNative() {
    if (canShare) {
      try {
        await navigator.share({ title: shareText, text: shareText, url: shareUrl })
        trackShare('native')
      } catch {
        // Fechar a caixa de compartilhamento não conta como compartilhamento concluído.
      }
      return
    }
    await copyLink()
  }

  return (
    <div className="zg-share-box" aria-label={`Compartilhar ${title}`}>
      <span className="zg-share-label">Gostou? Compartilhe</span>
      <div className="zg-share-actions">
        <a className="zg-share-action zg-share-whatsapp" href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => trackShare('whatsapp')}>
          WhatsApp
        </a>
        <a className="zg-share-action" href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => trackShare('x')}>
          X
        </a>
        <button className="zg-share-action" type="button" onClick={() => void shareNative()}>
          {copied ? 'Link copiado' : canShare ? 'Compartilhar' : 'Copiar link'}
        </button>
      </div>
    </div>
  )
}
