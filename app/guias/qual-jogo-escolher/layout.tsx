import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Qual jogo combina com você? Quiz de jogos | Zap Game',
  description: 'Responda a três perguntas sobre tempo, companhia e estilo de partida para encontrar recomendações de jogos no Zap Game.',
  path: '/guias/qual-jogo-escolher',
  image: '/brand/quiz-hero.webp',
  imageAlt: 'Quiz de recomendação do Zap Game',
  type: 'article',
})

export default function QuizLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
