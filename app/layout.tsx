import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Mono, Outfit } from 'next/font/google'
import { GoogleAnalytics } from '@/components/google-analytics'
import { WebVitals } from '@/components/web-vitals'
import { ADSENSE_CLIENT } from '@/lib/adsense'
import { SEO_SITE_ORIGIN } from '@/lib/seo'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap', preload: true })
const dmMono = DM_Mono({ subsets: ['latin'], variable: '--font-dm-mono', display: 'swap', preload: true, weight: ['400', '500'] })
const siteOrigin = SEO_SITE_ORIGIN
const siteDescription = 'Encontre jogos online grátis para jogar no navegador, no PC ou no celular, sem baixar nada. Explore arcade, ação, aventura, esporte e puzzles no Zap Game.'
const adsenseEnabled = Boolean(
  process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT || process.env.NEXT_PUBLIC_ADSENSE_DETAIL_SLOT,
)

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'Jogos online grátis no navegador | Zap Game',
  description: siteDescription,
  applicationName: 'Zap Game',
  keywords: [
    'jogos online grátis',
    'jogos clássicos',
    'jogos para jogar online',
    'jogos de navegador',
    'jogos de arcade',
    'jogos para jogar rápido',
    'jogos multiplayer no navegador',
    'Zap Game',
  ],
  alternates: { canonical: siteOrigin },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Zap Game',
    url: siteOrigin,
    title: 'Jogos online grátis no navegador | Zap Game',
    description: siteDescription,
    images: [{
      url: '/brand/zapgame-og.webp',
      alt: 'Zap Game: catálogo curado de jogos de navegador e guias editoriais',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jogos online grátis no navegador | Zap Game',
    description: siteDescription,
    images: ['/brand/zapgame-og.webp'],
  },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '512x512' }],
    apple: [{ url: '/icon.png', type: 'image/png', sizes: '512x512' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0d18',
}

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Zap Game',
    url: siteOrigin,
    inLanguage: 'pt-BR',
    description: siteDescription,
    image: `${siteOrigin}/icon.png`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Zap Game',
    url: siteOrigin,
    inLanguage: 'pt-BR',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Web browser',
    description: siteDescription,
    image: `${siteOrigin}/icon.png`,
  },
]

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preload" as="image" href="/brand/zapgame-hero-redesign.webp" type="image/webp" fetchPriority="high" />
        <link rel="preconnect" href="https://games.assets.gamepix.com" />
        {adsenseEnabled && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className={`${outfit.variable} ${dmMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <GoogleAnalytics />
        <WebVitals />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
