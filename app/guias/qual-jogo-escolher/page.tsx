import type { Metadata } from 'next'
import QuizClient from './quiz-client'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Qual jogo escolher? Quiz de jogos de navegador | Zap Game',
  description: 'Responda a três perguntas sobre ritmo, companhia e estilo para encontrar jogos de navegador que combinam com seu momento. Veja os critérios da curadoria e confira cada ficha antes de jogar.',
  path: '/guias/qual-jogo-escolher',
  image: '/brand/guide-quiz.webp',
  imageAlt: 'Quiz editorial para escolher jogos de navegador no Zap Game',
  type: 'article',
})

const pageUrl = SEO_SITE_ORIGIN + '/guias/qual-jogo-escolher'
const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SEO_SITE_ORIGIN + '/' },
      { '@type': 'ListItem', position: 2, name: 'Guias', item: SEO_SITE_ORIGIN + '/guias' },
      { '@type': 'ListItem', position: 3, name: 'Qual jogo escolher?', item: pageUrl },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Qual jogo escolher? Quiz de jogos de navegador',
    url: pageUrl,
    inLanguage: 'pt-BR',
    description: 'Quiz editorial com perguntas sobre ritmo, companhia e estilo para recomendar jogos de navegador.',
    isPartOf: { '@type': 'WebSite', name: 'Zap Game', url: SEO_SITE_ORIGIN },
  },
]

export default function QuizPage() {
  return <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
    />
    <QuizClient />
  </>
}
