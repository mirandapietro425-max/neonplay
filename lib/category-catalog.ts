import { catalogGames, compareCatalogPopularity } from '@/lib/game-catalog'
import { getGamePixGames, type GamePixCatalogGame } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames, type GameMonetizeCatalogGame } from '@/lib/gamemonetize-catalog'
import { getGamezopGames, type GamezopCatalogGame } from '@/lib/gamezop-catalog'

export type CategoryGame = (typeof catalogGames)[number] | GamePixCatalogGame | GameMonetizeCatalogGame | GamezopCatalogGame

export const categoryIntros: Record<string, string> = {
  acao: 'Reviva combates, desafios e aventuras de ação preservados em diferentes gerações de jogos de navegador.',
  arcade: 'Partidas rápidas, reflexos e clássicos de arcade para explorar direto pelo navegador.',
  aventura: 'Explore histórias, escolhas e mundos de aventura que marcaram a memória dos jogos online.',
  casual: 'Jogos casuais para uma pausa rápida, com experiências simples e partidas fáceis de começar no navegador.',
  corrida: 'Acelere por pistas e desafios de corrida preservados no acervo de jogos de navegador.',
  esporte: 'Reviva jogos de esporte e partidas clássicas disponíveis no acervo do Zap Game.',
  estrategia: 'Planeje cada movimento em jogos de estratégia, defesa e gestão de recursos.',
  plataforma: 'Salte, desvie de obstáculos e explore aventuras de plataforma do acervo histórico.',
  puzzle: 'Quebra-cabeças, lógica e desafios para resolver jogada por jogada.',
  quiz: 'Teste sua memória e conhecimento com jogos de perguntas e desafios de quiz.',
  outros: 'Jogos cujo feed não informa uma categoria reconhecida. Explore títulos variados do catálogo de parceiros.',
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
