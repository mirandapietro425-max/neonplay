import type { Metadata } from 'next'

export const SEO_SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zapgame.com.br').replace(/\/+$/, '')
export const SEO_SITE_URL = `${SEO_SITE_ORIGIN}/`
export const DEFAULT_SOCIAL_IMAGE = '/brand/zapgame-og.webp'

type PageSeoOptions = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SOCIAL_IMAGE,
  imageAlt = `${title} — Neo Play`,
  type = 'website',
}: PageSeoOptions): Metadata {
  const canonical = path === '/' ? SEO_SITE_ORIGIN : new URL(path, SEO_SITE_URL).href
  const socialImage = new URL(image, SEO_SITE_URL).href

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      locale: 'pt_BR',
      siteName: 'Neo Play',
      url: canonical,
      title,
      description,
      images: [{ url: socialImage, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  }
}
