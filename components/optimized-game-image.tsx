import Image from 'next/image'
import type { SyntheticEvent } from 'react'

type OptimizedGameImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: boolean
  onError?: (event: SyntheticEvent<HTMLImageElement>) => void
}

export function OptimizedGameImage({ src, alt, className, loading = 'lazy', priority = false, onError }: OptimizedGameImageProps) {
  const sizes = priority
    ? '(max-width: 960px) 100vw, 640px'
    : '(max-width: 700px) 50vw, (max-width: 960px) 25vw, 20vw'

  // Local covers and known catalog hosts go through the Next Image optimizer
  // (responsive srcset + WebP resize). Unknown hosts keep the plain <img> tag
  // so a host outside remotePatterns can never break a card.
  const optimized = src.startsWith('/') || /^https:\/\/(games\.assets\.gamepix\.com|img\.gamemonetize\.com|img\.gamepix\.com|games\.gamepix\.com|archive\.org)\//.test(src)
  if (optimized) {
    return (
      <Image
        src={src}
        alt={alt}
        width={512}
        height={384}
        className={className}
        loading={priority ? undefined : loading}
        priority={priority}
        sizes={sizes}
        onError={onError}
      />
    )
  }

  return <img src={src} alt={alt} className={className} loading={loading} decoding="async" onError={onError} />
}
