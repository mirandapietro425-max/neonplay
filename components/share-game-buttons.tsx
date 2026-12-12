'use client'

import { useEffect, useState } from 'react'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

interface ShareGameButtonsProps {
  title: string
  slug: string
}

export function ShareGameButtons({ title, slug }: ShareGameButtonsProps) {
  const [copied, setCopied] = useState(false)
  const [canShare, setCanShare] = useState(false)
  const shareText = `Jogue ${title} no Zap Game`
  const shareUrl = `${SEO_SITE_ORIGIN}/jogos/${slug}`
  const encodedText = encodeURIComponent(shareText)
  const encodedUrl = encodeURIComponent(shareUrl)

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
  }, [])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function shareNative() {
    if (canShare) {
      try {
        await navigator.share({ title: shareText, text: shareText, url: shareUrl })
      } catch {
        // O usuário pode fechar a caixa de compartilhamento sem concluir.
      }
      return
    }
    await copyLink()
  }

  return (
    <div className="zg-share-box" aria-label={`Compartilhar ${title}`}>
      <span className="zg-share-label">Gostou? Compartilhe</span>
      <div className="zg-share-actions">
        <a className="zg-share-action zg-share-whatsapp" href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a className="zg-share-action" href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
          X
        </a>
        <button className="zg-share-action" type="button" onClick={() => void shareNative()}>
          {copied ? 'Link copiado' : canShare ? 'Compartilhar' : 'Copiar link'}
        </button>
      </div>
    </div>
  )
}
