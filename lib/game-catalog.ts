import { archiveGameMetadata } from '@/lib/archive-game-metadata'
import { archiveGameTranslations } from '@/lib/archive-game-translations'
import { flashArchiveEntries } from '@/lib/flash-archive-games'
import { gameSearchSignals } from '@/lib/game-search-ranking'

export type CatalogSource = 'internet-archive' | 'browser-games'

export type CatalogGame = {
  id: string
  title: string
  category: string
  kind: 'game'
  source: CatalogSource
  launchUrl: string
  sourceUrl: string
  imagePath: string
  browser: boolean
  summary: string
  summaryOrigin: 'zapgame' | 'internet-archive' | 'internet-archive-translation' | 'archive-placeholder'
  creator: string
  archiveDate: string
  archiveSubjects: string[]
  slug: string
  searchScore: number
  platformFeatured: boolean
}

export const categoryLabels: Record<string, string> = {
  acao: 'Ação',
  arcade: 'Arcade',
  aventura: 'Aventura',
  casual: 'Casual',
  corrida: 'Corrida',
  esporte: 'Esporte',
  estrategia: 'Estratégia',
  plataforma: 'Plataforma',
  puzzle: 'Quebra-cabeça',
  quiz: 'Quiz',
  outros: 'Outros',
}

const browserArtwork: Record<string, string> = {
  snake: '/brand/games/snake.webp',
  pong: '/brand/games/pong.webp',
  '2048': '/brand/games/2048.webp',
  hexgl: '/brand/category-corrida.webp',
  breakout: '/brand/games/breakout.webp',
  minesweeper: '/brand/games/minesweeper.webp',
  'flappy-bird': '/brand/games/flappy-bird.webp',
  tetris: '/brand/games/tetris.webp',
  wordle: '/brand/games/wordle.webp',
  'dino-dash': '/brand/games/dino-dash.webp',
  'salto-nuvem': '/brand/games/salto-nuvem.webp',
  '2048-classico': '/brand/games/2048-classico.webp',
  'torre-precisa': '/brand/games/torre-precisa.webp',
  'asas-passaro': '/brand/games/asas-passaro.webp',
  'neon-corrida': '/brand/games/neon-corrida.webp',
  'gotas-neon': '/brand/games/gotas-neon.webp',
  'salto-caixa': '/brand/games/salto-caixa.webp',
  'bolhas-fusao': '/brand/games/bolhas-fusao.webp',
  'peixe-faminto': '/brand/games/peixe-faminto.webp',
  'torre-infinita': '/brand/games/torre-infinita.webp',
  'corrida-retro': '/brand/games/corrida-retro.webp',
  'encaixe-classico': '/brand/games/encaixe-classico.webp',
  'pong-classico': '/brand/games/pong-classico.webp',
  'pula-bola': '/brand/games/pula-bola.webp',
}

const browserDescriptions: Record<string, string> = {
  snake: 'Uma versão de navegador do clássico Snake: conduza a serpente pela tela, recolha itens e evite colidir com as bordas ou com o próprio rastro.',
  pong: 'Uma versão de navegador de Pong, o duelo de arcade em que cada jogador rebate a bola com uma raquete e tenta marcar pontos no campo adversário.',
  '2048': 'Neste quebra-cabeça de números, deslize as peças, combine valores iguais e planeje os movimentos para alcançar o bloco 2048.',
  hexgl: 'Assuma o controle de uma nave futurista em pistas de alta velocidade, desviando de obstáculos e usando impulsos para completar a corrida em um cenário WebGL.',
  tetris: 'Organize as peças que caem, complete linhas e tente manter o tabuleiro livre neste clássico jogo de encaixe.',
  breakout: 'Rebata a bola com a plataforma para quebrar os blocos e limpar o campo neste clássico de arcade.',
  minesweeper: 'Use os números revelados no tabuleiro para deduzir onde estão as minas e abrir as casas seguras.',
  wordle: 'Adivinhe a palavra oculta em tentativas limitadas, usando as pistas de cada palpite para eliminar possibilidades.',
  'flappy-bird': 'Controle o voo do pássaro entre obstáculos e tente avançar o máximo possível sem tocar nos canos.',
  'dino-dash': 'Uma corrida arcade de dinossauro em versão de navegador, com uma capa original criada para representar o clima retrô e veloz do jogo.',
  '2048-classico': 'Junte números iguais deslizando as peças e alcance a peça 2048. Um quebra-cabeça clássico com toque ou setas e recorde no próprio aparelho.',
  'salto-nuvem': 'Suba pelas plataformas flutuantes e bata seu recorde de altura. Arraste para desviar e pule automaticamente, sem perder o ritmo.',
  'torre-precisa': 'Encaixe blocos que passam de um lado para o outro e monte uma torre cada vez mais alta. O timing certo aumenta seu combo.',
  'asas-passaro': 'Um pequeno pássaro precisa atravessar uma paisagem cheia de obstáculos. Toque na hora certa e encontre o ritmo para ir cada vez mais longe.',
  'neon-corrida': 'Acelere por uma estrada retrô em três pistas, desviando do trânsito e coletando cristais. Um toque troca de faixa e mantém a corrida viva.',
  'gotas-neon': 'Alinhe três ou mais gotas para criar cascatas e combos luminosos. Troque peças vizinhas com toque ou gesto e jogue sem limite de movimentos.',
  'salto-caixa': 'Corra com um explorador de caixa por uma paisagem de picos e moedas. Toque para pular ou use o segundo salto no ar para prolongar a aventura.',
  'bolhas-fusao': 'Solte bolhas coloridas no aquário e una as iguais para formar versões maiores. Mire nos espaços vazios e evite que a pilha alcance a linha de perigo.',
  'peixe-faminto': 'Guie seu peixe por um oceano vivo, coma pontos luminosos e cresça mais que seus rivais. Cuidado com os corpos dos peixes maiores enquanto caça os menores.',
  'torre-infinita': 'Espere o bloco balançar no gancho e toque para soltá-lo sobre a torre. Cada andar alinhado vale pontos: quanto mais alto, maior o desafio e o recorde.',
  'corrida-retro': 'Pilote um carro esportivo por uma estrada retrô com curvas e trânsito. Acelere, freie e complete voltas no menor tempo possível. Setas ou botões de toque controlam o carro.',
  'encaixe-classico': 'O Tetris original em JavaScript: gire e encaixe as peças, complete linhas e suba de nível. Setas no teclado ou botões de toque no celular, com pontos e níveis na tela.',
  'pong-classico': 'Pong clássico de dois lados: rebata a bola para o campo adversário, jogue contra a máquina ou desafie outra pessoa no mesmo teclado. Controles de toque disponíveis em celulares.',
  'pula-bola': 'Um jogo de plataforma inspirado em Breakout: mova a raquete para manter a bola em jogo e destruir os blocos. Use as setas ou controles por toque.',
}

const editorialArchiveSummaries: Record<string, string> = {
  "bubble_shooter": "Esta versão de Bubble Shooter preservada no Internet Archive é atribuída a Ilion Dynamics Ltd. O registro descreve uma experiência de mirar e disparar bolhas para formar grupos de pelo menos três da mesma cor, usando o mouse. Esta ficha identifica especificamente essa cópia arquivada, que pode diferir de outras versões com o mesmo nome.",
  "super-smash-flash-2_202304": "Super Smash Flash 2 é um jogo de luta inspirado na série Super Smash Bros. Os personagens disputam arenas e tentam lançar os adversários para fora da tela. Os golpes aumentam a porcentagem de dano; quanto maior o dano acumulado, mais longe o personagem pode ser arremessado. O projeto reúne modos de partida e personagens de diferentes universos, conforme a descrição oficial do desenvolvedor.",
  "BTD1_flash": "Bloons TD é um jogo de estratégia no estilo defesa de torres. Posicione torres ao longo de um caminho para estourar os balões antes que alcancem o fim da rota. O dinheiro recebido durante as rodadas permite comprar novas torres e melhorar a defesa. A série Bloons Tower Defense começou como jogo de navegador em Flash, desenvolvido pela Ninja Kiwi.",
  "bloons-td-5": "Bloons TD 5 é um jogo de defesa de torres da série Bloons. Posicione torres ao longo das pistas, escolha melhorias e use habilidades para estourar as ondas de balões antes que escapem. A edição reúne diferentes mapas, missões e níveis de dificuldade. Esta ficha apresenta uma cópia SWF arquivada; recursos e funcionamento podem variar em relação às edições atuais.",
  "ageofwar2_202401": "Age of War 2 mistura defesa de base e estratégia. Construa torres para proteger seu território e envie unidades para atacar a base adversária. Ao evoluir entre eras, você desbloqueia novas unidades e recursos de defesa. O objetivo é destruir a base inimiga antes que a sua seja derrotada; os controles descritos pelo distribuidor usam o mouse.",
  "jacksmith_v2": "Em Jacksmith, você assume o papel de um ferreiro que fabrica armas para guerreiros. Escolha materiais e moldes, derreta e molde o metal e monte espadas, arcos e outras armas. Depois, acompanhe a equipe nas batalhas, reúna itens e avance pela jornada. A Flipline Studios descreve a experiência como uma mistura de fabricação manual de equipamentos, estratégia e progressão.",
  "doodle_jump_2_flash": "Doodle Jump (Flash Remake) é uma adaptação em Flash do jogo de plataforma vertical. Guie o personagem entre plataformas para subir o máximo possível, movendo-se para os lados e evitando obstáculos e inimigos. Alguns itens de impulso ajudam a alcançar plataformas mais altas. O objetivo é continuar subindo sem cair e superar sua melhor distância.",
  "friday-night-flash": "Friday Night Funkin' é um jogo de ritmo em que você acompanha a música e acerta sequências de setas no momento indicado. Na história apresentada pelos criadores, o protagonista tenta impressionar a família da namorada por meio de batalhas musicais. Esta ficha identifica especificamente uma edição SWF arquivada, que pode ter diferenças em relação à versão atual do jogo.",
  "fireboy_and_watergirl-in-the-forest-temple": "Fireboy & Watergirl: Forest Temple é um jogo de plataforma e quebra-cabeças em que dois personagens atravessam salas com água, lava, interruptores e plataformas. Fireboy pode passar pela lava, enquanto Watergirl atravessa a água; os dois precisam evitar os perigos verdes. O objetivo é alcançar as saídas e recolher os diamantes, em cooperação local ou alternando entre os personagens.",
  "kingdom-rush-12141": "Kingdom Rush é um jogo de defesa de torres de fantasia criado pelo estúdio Ironhide. Posicione torres e escolha melhorias para proteger o reino de inimigos como orcs, trolls e feiticeiros. Reforços, ataques especiais e unidades de apoio ajudam a conter as ondas em cenários como florestas, montanhas e terras devastadas. Esta ficha corresponde à versão clássica em Flash arquivada no acervo.",
  "stick-war": "Stick War é um jogo de estratégia em Flash ambientado no universo de Inamorta. Organize um exército de personagens-palito e enfrente as forças adversárias em batalhas por território. O estúdio apresenta o título original como o jogo que deu início à série Stick War; esta ficha se refere à versão clássica arquivada, não a Stick War: Saga.",
  "papasburgeria": "Papa's Burgeria é um jogo de gerenciamento de restaurante em que você recebe pedidos, grelha hambúrgueres, monta cada sanduíche com os ingredientes solicitados e atende os clientes. A sequência das tarefas exige atenção entre o balcão de pedidos, a chapa e a montagem dos lanches. A versão Flash descrita pela Flipline Studios usa mouse.",
  "impossible_quiz1": "The Impossible Quiz é um jogo de perguntas e pegadinhas em que você tenta responder corretamente antes de esgotar as tentativas. Muitas questões dependem de interpretações inesperadas, lógica pouco convencional, reação rápida ou até sorte. O título foi criado por Splapp-me-do e publicado originalmente como um quiz de navegador."
};

function archiveSummary(id: string, title: string, categoryName: string) {
  const editorialSummary = editorialArchiveSummaries[id]
  if (editorialSummary) return { summary: editorialSummary, summaryOrigin: 'zapgame' as const }
  const raw = archiveGameTranslations[id] ?? archiveGameMetadata[id]?.summary ?? ''
  const summary = raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const normalized = summary.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const normalizedTitle = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const titleTokens = new Set(normalizedTitle.split(/\s+/).filter(Boolean))
  const genericTokens = new Set(['a', 'as', 'de', 'do', 'da', 'em', 'flash', 'game', 'jogo', 'o', 'os', 'swf', 'um', 'uma', 'versao'])
  const titleOnlyOrGeneric = normalized.split(/\s+/).filter(Boolean).every((token) => titleTokens.has(token) || genericTokens.has(token))
  const knownNoise = new Set(['', '--', 'asdsad', 'despjbuvtyrtezrextrcytvyb', 'jogo', 'jogo em flash', 'que legal', 'retro boo', 'verificando se isto funciona'])
  const noUsefulDescription = knownNoise.has(normalized) || /^[\s\p{P}\p{S}\d]+$/u.test(summary) || titleOnlyOrGeneric
  if (!noUsefulDescription) {
    return {
      summary,
      summaryOrigin: archiveGameTranslations[id] ? 'internet-archive-translation' as const : 'internet-archive' as const,
    }
  }
  return {
    summary: `${title} integra o acervo de jogos de ${categoryName.toLocaleLowerCase('pt-BR')} preservados para consulta e nostalgia. Esta ficha reúne a capa, os dados disponíveis e o link para a versão arquivada.`,
    summaryOrigin: 'archive-placeholder' as const,
  }
}

type BrowserCandidate = {
  id: string
  title: string
  category: string
  launchUrl: string
}

const browserCandidates: BrowserCandidate[] = [
  { id: 'snake', title: 'Snake', category: 'arcade', launchUrl: 'https://emjay045.github.io/browser-games/snake/' },
  { id: 'pong', title: 'Pong', category: 'arcade', launchUrl: 'https://emjay045.github.io/browser-games/pong/' },
  { id: '2048', title: '2048', category: 'puzzle', launchUrl: 'https://emjay045.github.io/browser-games/2048/' },
  { id: 'tetris', title: 'Tetris', category: 'puzzle', launchUrl: 'https://emjay045.github.io/browser-games/tetris/' },
  { id: 'breakout', title: 'Breakout', category: 'arcade', launchUrl: 'https://emjay045.github.io/browser-games/breakout/' },
  { id: 'minesweeper', title: 'Campo Minado', category: 'puzzle', launchUrl: 'https://emjay045.github.io/browser-games/minesweeper/' },
  { id: 'wordle', title: 'Wordle', category: 'quiz', launchUrl: 'https://emjay045.github.io/browser-games/wordle/' },
  { id: 'flappy-bird', title: 'Flappy Bird', category: 'arcade', launchUrl: 'https://emjay045.github.io/browser-games/flappy-bird/' },
  { id: 'dino-dash', title: 'Dino Dash', category: 'arcade', launchUrl: 'https://emjay045.github.io/browser-games/dino-dash/' },
  { id: 'hexgl', title: 'HexGL', category: 'corrida', launchUrl: 'https://hexgl.bkcore.com/' },
  { id: '2048-classico', title: '2048 Clássico', category: 'puzzle', launchUrl: '/open-games/2048/index.html' },
  { id: 'salto-nuvem', title: 'Salto na Nuvem', category: 'arcade', launchUrl: '/open-games/salto-nuvem/index.html' },
  { id: 'torre-precisa', title: 'Torre Precisa', category: 'puzzle', launchUrl: '/open-games/torre-precisa/index.html' },
  { id: 'asas-passaro', title: 'Asas do Passarinho', category: 'arcade', launchUrl: '/open-games/asas-passaro/index.html' },
  { id: 'neon-corrida', title: 'Neon Corrida', category: 'corrida', launchUrl: '/open-games/neon-corrida/index.html' },
  { id: 'gotas-neon', title: 'Gotas Neon', category: 'puzzle', launchUrl: '/open-games/gotas-neon/index.html' },
  { id: 'salto-caixa', title: 'Salto Caixa', category: 'arcade', launchUrl: '/open-games/salto-caixa/index.html' },
  { id: 'bolhas-fusao', title: 'Bolhas em Fusão', category: 'casual', launchUrl: '/open-games/bolhas-fusao/index.html' },
  { id: 'peixe-faminto', title: 'Peixe Faminto', category: 'ação', launchUrl: '/open-games/peixe-faminto/index.html' },
  { id: 'torre-infinita', title: 'Torre Infinita', category: 'casual', launchUrl: '/open-games/torre-infinita/index.html' },
  { id: 'corrida-retro', title: 'Corrida Retrô', category: 'corrida', launchUrl: '/open-games/corrida-retro/index.html' },
  { id: 'encaixe-classico', title: 'Encaixe Clássico (Tetris)', category: 'puzzle', launchUrl: '/open-games/encaixe-classico/index.html' },
  { id: 'pong-classico', title: 'Pong Clássico', category: 'arcade', launchUrl: '/open-games/pong-classico/index.html' },
  { id: 'pula-bola', title: 'Pula-Bola', category: 'arcade', launchUrl: '/open-games/pula-bola/index.html' },
]

// Apenas jogos com código e assets auditados e licenciados são hospedados
// localmente. A cópia distribuída fica em public/open-games e mantém os
// arquivos de licença dos repositórios oficiais.
const browserRecords: BrowserCandidate[] = [
  { ...browserCandidates[2], launchUrl: '/open-games/2048/index.html' },
  { ...browserCandidates[9], launchUrl: '/open-games/hexgl/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === '2048-classico')], launchUrl: '/open-games/2048/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'salto-nuvem')], launchUrl: '/open-games/salto-nuvem/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'torre-precisa')], launchUrl: '/open-games/torre-precisa/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'asas-passaro')], launchUrl: '/open-games/asas-passaro/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'neon-corrida')], launchUrl: '/open-games/neon-corrida/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'gotas-neon')], launchUrl: '/open-games/gotas-neon/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'salto-caixa')], launchUrl: '/open-games/salto-caixa/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'bolhas-fusao')], launchUrl: '/open-games/bolhas-fusao/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'peixe-faminto')], launchUrl: '/open-games/peixe-faminto/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'torre-infinita')], launchUrl: '/open-games/torre-infinita/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'corrida-retro')], launchUrl: '/open-games/corrida-retro/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'encaixe-classico')], launchUrl: '/open-games/encaixe-classico/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'pong-classico')], launchUrl: '/open-games/pong-classico/index.html' },
  { ...browserCandidates[browserCandidates.findIndex((g) => g.id === 'pula-bola')], launchUrl: '/open-games/pula-bola/index.html' },
]

const browserSourceUrls: Record<string, string> = {
  '2048': 'https://github.com/gabrielecirulli/2048',
  hexgl: 'https://github.com/BKcore/HexGL',
  'salto-nuvem': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/salto-nuvem',
  '2048-classico': 'https://github.com/gabrielecirulli/2048',
  'torre-precisa': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/torre-precisa',
  'asas-passaro': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/asas-passaro',
  'neon-corrida': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/neon-corrida',
  'gotas-neon': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/gotas-neon',
  'salto-caixa': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/salto-caixa',
  'bolhas-fusao': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/bolhas-fusao',
  'peixe-faminto': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/peixe-faminto',
  'torre-infinita': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/torre-infinita',
  'corrida-retro': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/corrida-retro',
  'encaixe-classico': 'https://github.com/mirandapietro425-max/neonplay/tree/main/public/open-games/encaixe-classico',
  'pong-classico': 'https://github.com/jakesgordon/javascript-pong',
  'pula-bola': 'https://github.com/TomMalbran/games/tree/master/bounce',
}

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en-US')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function searchSignal(id: string) {
  return gameSearchSignals[id] ?? { searchScore: 0, platformFeatured: false }
}

const rawCatalog: Omit<CatalogGame, 'slug' | 'searchScore' | 'platformFeatured'>[] = [
  ...browserRecords.map((game) => ({
    ...game,
    kind: 'game' as const,
    source: 'browser-games' as const,
    sourceUrl: browserSourceUrls[game.id] ?? game.launchUrl,
    imagePath: browserArtwork[game.id] ?? '/brand/category-arcade.webp',
    browser: true,
    summary: browserDescriptions[game.id] ?? `${game.title} é um clássico de ${categoryLabels[game.category] ?? game.category} em versão de navegador. Esta ficha reúne sua capa, categoria e link para a versão hospedada.`,
    summaryOrigin: 'zapgame' as const,
    creator: '',
    archiveDate: '',
    archiveSubjects: [],
  })),
  ...flashArchiveEntries
    .filter((game) => game.kind === 'game')
    .map((game) => {
      const metadata = archiveGameMetadata[game.id]
      const categoryName = categoryLabels[game.category] ?? game.category
      const archiveDescription = archiveSummary(game.id, game.title, categoryName)
      return {
        id: game.id,
        title: game.title,
        category: game.category,
        kind: 'game' as const,
        source: 'internet-archive' as const,
        launchUrl: `https://archive.org/embed/${encodeURIComponent(game.id)}`,
        sourceUrl: `https://archive.org/details/${encodeURIComponent(game.id)}`,
        imagePath: `/brand/games/archive/${encodeURIComponent(game.id)}.webp`,
        browser: false,
        summary: archiveDescription.summary,
        summaryOrigin: archiveDescription.summaryOrigin,
        creator: metadata?.creator ?? '',
        archiveDate: metadata?.date ?? '',
        archiveSubjects: metadata?.subject ? metadata.subject.split(';').map((tag) => tag.trim()).filter(Boolean).slice(0, 8) : [],
      }
    }),
]

const usedSlugs = new Set<string>()
// Keep established public URLs stable when an archive title is clarified editorially.
const stableSlugOverrides: Record<string, string> = {
  bubble_shooter: 'bubble-shooter-2',
  'salto-nuvem': 'salto-nuvem',
  '2048-classico': '2048-classico',
  'torre-precisa': 'torre-precisa',
  'asas-passaro': 'asas-passaro',
  'neon-corrida': 'neon-corrida',
  'gotas-neon': 'gotas-neon',
  'salto-caixa': 'salto-caixa',
  'bolhas-fusao': 'bolhas-fusao',
  'peixe-faminto': 'peixe-faminto',
  'torre-infinita': 'torre-infinita',
  'corrida-retro': 'corrida-retro',
  'encaixe-classico': 'encaixe-classico',
  'pong-classico': 'pong-classico',
  'pula-bola': 'pula-bola',
}

export const catalogGames: CatalogGame[] = rawCatalog.map((game) => {
  const baseSlug = slugify(game.title) || slugify(game.id)
  let slug = stableSlugOverrides[game.id] ?? baseSlug
  if (usedSlugs.has(slug)) slug = `${baseSlug}-${slugify(game.id)}`
  if (usedSlugs.has(slug)) throw new Error(`Slug duplicado no catálogo: ${slug}`)
  usedSlugs.add(slug)
  const signal = searchSignal(game.id)
  return { ...game, slug, ...signal }
})

export const catalogGameBySlug = new Map(catalogGames.map((game) => [game.slug, game]))

export function compareCatalogPopularity(a: CatalogGame, b: CatalogGame) {
  if (a.platformFeatured !== b.platformFeatured) return a.platformFeatured ? -1 : 1
  if (a.searchScore !== b.searchScore) return b.searchScore - a.searchScore
  return a.title.localeCompare(b.title, 'pt-BR')
}
