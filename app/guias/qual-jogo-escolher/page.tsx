import type { Metadata } from 'next'
import QuizClient from './quiz-client'
import { getGamePixGames } from '@/lib/gamepix-catalog'
import { createPageMetadata, SEO_SITE_ORIGIN } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Qual jogo escolher? Quiz de jogos de navegador | Zap Game',
  description: 'Responda a três perguntas sobre ritmo, companhia e estilo para encontrar jogos de navegador que combinam com seu momento. Veja os critérios da curadoria e confira cada ficha antes de jogar.',
  path: '/guias/qual-jogo-escolher',
  image: '/brand/guide-quiz.webp',
  imageAlt: 'Quiz editorial para escolher jogos de navegador no Zap Game',
  type: 'article',
})

type QuizRecommendation = {
  title: string
  href: string
  reason: string
  tags: Array<'curta' | 'progressiva' | 'sozinho' | 'amigos' | 'esporte' | 'acao' | 'puzzle' | 'estrategia'>
}

const curatedCandidates: Array<{ slug: string; reason: string; tags: QuizRecommendation['tags'] }> = [
  { slug: 'gamepix-basketball-stars-35lbe', reason: 'Uma opção esportiva para quem quer competição direta.', tags: ['curta', 'amigos', 'esporte'] },
  { slug: 'gamepix-bomber-friends-40344', reason: 'Jogo de labirinto com bombas e obstáculos; o formato para duas pessoas não está detalhado pelo parceiro.', tags: ['acao'] },
  { slug: 'gamepix-among-at-easter-ng7tt', reason: 'Uma experiência de ação e dedução com impostor e tripulação; a página não confirma outros jogadores humanos.', tags: ['estrategia'] },
  { slug: 'gamepix-babel-tower-45tbr', reason: 'Construção e gerenciamento para acompanhar com mais calma.', tags: ['progressiva', 'sozinho', 'estrategia'] },
  { slug: 'gamepix-amaze-escape-am511', reason: 'Um desafio de lógica para resolver no seu ritmo.', tags: ['curta', 'sozinho', 'puzzle'] },
  { slug: 'gamepix-alpha-guns-40450', reason: 'Ação lateral com fases e ritmo arcade.', tags: ['progressiva', 'sozinho', 'acao'] },
]

const localModeCandidates: Array<{ title: string; reason: string; tags: QuizRecommendation['tags'] }> = [
  { title: 'Ragdoll Archers', reason: 'Duelo local de arco e flecha para duas pessoas no mesmo teclado.', tags: ['amigos', 'acao'] },
  { title: 'Basket Slam Dunk 2', reason: 'Basquete local para duas pessoas no mesmo teclado ou na mesma tela sensível ao toque.', tags: ['amigos', 'esporte'] },
  { title: 'Clash Of Empires', reason: 'Estratégia de confronto com modo local para duas pessoas no mesmo computador.', tags: ['amigos', 'estrategia'] },
  { title: 'Block Head Soccer', reason: 'Futebol local para duas pessoas com controles separados no teclado.', tags: ['amigos', 'esporte'] },
]

function normalizeTitle(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9]+/g, ' ').trim()
}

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

export default async function QuizPage() {
  const games = await getGamePixGames()
  const recommendations: QuizRecommendation[] = [
    ...curatedCandidates.flatMap((candidate) => {
      const game = games.find((item) => item.slug === candidate.slug)
      if (!game) return []
      return [{
        title: game.title,
        href: '/jogos/' + game.slug,
        reason: candidate.reason,
        tags: candidate.tags,
      }]
    }),
    ...localModeCandidates.flatMap((candidate) => {
      const game = games.find((item) => normalizeTitle(item.title) === normalizeTitle(candidate.title))
      if (!game) return []
      return [{
        title: game.title,
        href: '/jogos/' + game.slug,
        reason: candidate.reason,
        tags: candidate.tags,
      }]
    }),
  ]

  return <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
    />
    <QuizClient recommendations={recommendations} />
  </>
}
