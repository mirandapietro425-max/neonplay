import { catalogGames, compareCatalogPopularity } from '@/lib/game-catalog'
import { getGamePixGames, type GamePixCatalogGame } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames, type GameMonetizeCatalogGame } from '@/lib/gamemonetize-catalog'
import { getGamezopGames, type GamezopCatalogGame } from '@/lib/gamezop-catalog'

export type CategoryGame = (typeof catalogGames)[number] | GamePixCatalogGame | GameMonetizeCatalogGame | GamezopCatalogGame

export const categoryIntros: Record<string, string> = {
  acao: 'Encontre jogos de ação online grátis no navegador, com combates, fases e desafios de reflexo. Confira a ficha e a origem de cada título antes de jogar.',
  arcade: 'Explore jogos arcade online grátis, com partidas de reflexo, pontuação e desafios rápidos direto no navegador.',
  aventura: 'Descubra jogos de aventura online grátis no navegador, com exploração, fases e histórias em diferentes estilos.',
  casual: 'Jogue jogos casuais grátis no navegador e encontre experiências simples para uma pausa. Consulte a ficha para conferir a proposta de cada título.',
  corrida: 'Encontre jogos de corrida grátis online no navegador, com pistas, direção e desafios de velocidade em diferentes estilos.',
  esporte: 'Explore jogos de esporte online grátis, com modalidades e disputas variadas. Consulte cada ficha para conferir os controles e o modo de jogo informado.',
  estrategia: 'Jogue jogos de estratégia grátis no navegador e explore desafios de planejamento, defesa e gestão de recursos.',
  plataforma: 'Encontre jogos de plataforma online grátis, com saltos, obstáculos e fases para avançar no navegador.',
  puzzle: 'Explore jogos de puzzle grátis no navegador, com quebra-cabeças, lógica, combinações e desafios de raciocínio.',
  quiz: 'Teste seus conhecimentos com jogos de quiz online grátis, perguntas e desafios de memória para jogar no navegador.',
  outros: 'Explore jogos online variados do catálogo de parceiros. A categoria depende das informações fornecidas pela fonte de cada título.',
}

export function compareCategoryGames(a: CategoryGame, b: CategoryGame) {
  if (a.source === 'gamepix' && b.source === 'gamepix') return a.providerRank - b.providerRank
  if (a.source === 'gamepix') return -1
  if (b.source === 'gamepix') return 1
  if (a.source === 'gamemonetize' && b.source === 'gamemonetize') return a.providerRank - b.providerRank
  if (a.source === 'gamemonetize') return -1
  if (b.source === 'gamemonetize') return 1
  if (a.source === 'gamezop' && b.source === 'gamezop') return a.providerRank - b.providerRank
  if (a.source === 'gamezop') return -1
  if (b.source === 'gamezop') return 1
  return compareCatalogPopularity(a, b)
}

export async function getCategoryCatalog(): Promise<CategoryGame[]> {
  const [gamePixGames, gameMonetizeGames, gamezopGames] = await Promise.all([
    getGamePixGames(),
    getGameMonetizeGames(),
    getGamezopGames(),
  ])
  return [...catalogGames, ...gamePixGames, ...gameMonetizeGames, ...gamezopGames]
}

export function imageForCategoryGame(game: CategoryGame) {
  return 'imagePath' in game ? game.imagePath : game.imageUrl
}
