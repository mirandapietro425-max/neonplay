import type { MetadataRoute } from 'next'
import { SEO_SITE_ORIGIN } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: `${SEO_SITE_ORIGIN}/sitemap.xml`,
  }
}
