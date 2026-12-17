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
  if (src.startsWith('/')) {
    return (
      <Image
        src={src}
        alt={alt}
        width={640}
        height={432}
        className={className}
        loading={priority ? undefined : loading}
        priority={priority}
        sizes="(max-width: 700px) 50vw, (max-width: 960px) 25vw, 20vw"
        onError={onError}
      />
    )
  }

  return <img src={src} alt={alt} className={className} loading={loading} decoding="async" onError={onError} />
}
