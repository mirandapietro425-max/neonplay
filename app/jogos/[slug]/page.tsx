import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  catalogGames,
  catalogGameBySlug,
  categoryLabels,
  compareCatalogPopularity,
  type CatalogGame,
} from '@/lib/game-catalog'
import { getGamePixGames, getGamePixGameBySlug, type GamePixCatalogGame } from '@/lib/gamepix-catalog'
import { getGameMonetizeGames, getGameMonetizeGameBySlug, type GameMonetizeCatalogGame } from '@/lib/gamemonetize-catalog'
import { getGamezopGames, getGamezopGameBySlug, type GamezopCatalogGame } from '@/lib/gamezop-catalog'
import { isIndexableGame } from '@/lib/game-seo'
import { hubLinkForGame } from '@/lib/growth-hubs'
import { TrackedPlayLink } from '@/components/tracked-play-link'
import { TrackedRelatedGameLink } from '@/components/tracked-related-game-link'
import { GameDiscoveryProgress } from '@/components/game-discovery-progress'
import { RecentGames } from '@/components/recent-games'
import { FavoriteGameButton } from '@/components/favorite-game-button'
import { AdsenseSlot } from '@/components/adsense-slot'
import { ShareGameButtons } from '@/components/share-game-buttons'
import { SEO_SITE_ORIGIN } from '@/lib/seo'
import { OptimizedGameImage } from '@/components/optimized-game-image'
import { GameDetailAnalytics } from '@/components/game-detail-analytics'

const siteOrigin = SEO_SITE_ORIGIN
type Props = { params: Promise<{ slug: string }> }
type DetailGame = CatalogGame | GamePixCatalogGame | GameMonetizeCatalogGame | GamezopCatalogGame

type BrowserGameFaq = { question: string; answer: string }
type BrowserGameGuide = {
  intro: string
  steps: string[]
  mode: string
  desktopControls: string
  touchControls: string
  compatibility: string
  faqs: BrowserGameFaq[]
}

const browserGameGuides: Partial<Record<string, BrowserGameGuide>> = {
  '2048': {
    intro: '2048 é um quebra-cabeça individual em um tabuleiro de 4 por 4. Todas as peças deslizam na direção escolhida; quando duas peças de mesmo valor se encontram, formam uma peça com o dobro do número. Cada movimento válido pode criar uma nova peça em uma casa vazia.',
    steps: [
      'Observe as peças e os espaços livres do tabuleiro.',
      'Deslize todas as peças para cima, direita, baixo ou esquerda.',
      'Combine números iguais para dobrar seu valor e liberar espaço.',
      'Tente formar a peça 2048. Depois de alcançá-la, você pode continuar a partida.',
    ],
    mode: 'Quebra-cabeça individual, sem partida online nesta versão.',
    desktopControls: 'Use as quatro setas do teclado para mover todas as peças na direção escolhida.',
    touchControls: 'No celular ou tablet, deslize um dedo sobre o tabuleiro para cima, baixo, esquerda ou direita.',
    compatibility: 'A versão original tem layout adaptável e reconhece teclado no computador e gestos de toque em dispositivos móveis. O navegador precisa executar JavaScript.',
    faqs: [
      { question: 'Qual é o objetivo do 2048?', answer: 'Combine peças com o mesmo número até criar uma peça de valor 2048. Você pode continuar depois de alcançar esse valor.' },
      { question: 'Duas peças iguais sempre se juntam?', answer: 'Elas se fundem quando ficam lado a lado depois de um movimento na mesma direção. O resultado tem o dobro do valor.' },
      { question: 'Como mover as peças no celular?', answer: 'Deslize um dedo pelo tabuleiro na direção desejada. Gestos com mais de um dedo são ignorados pelo controle.' },
      { question: 'O jogo salva o recorde?', answer: 'A versão usa o armazenamento local do navegador para manter o melhor placar e o estado da partida, quando esse armazenamento está disponível.' },
    ],
  },
  '2048-classico': {
    intro: '2048 Clássico reutiliza a versão original do quebra-cabeça em uma grade de 4 por 4. Cada movimento desloca todas as peças; números iguais que se encontram se fundem em uma peça de valor dobrado. O desafio é abrir espaço e chegar ao bloco 2048.',
    steps: [
      'Comece com as peças iniciais e identifique as casas vazias.',
      'Mova o tabuleiro em uma das quatro direções.',
      'Junte peças iguais para criar números maiores e liberar espaço.',
      'Alcance 2048 e, se quiser, continue depois de vencer.',
    ],
    mode: 'Individual, com pontuação e recorde no próprio navegador; não há sala multiplayer.',
    desktopControls: 'Use as setas para cima, direita, baixo e esquerda. A versão original não define controles de movimento por WASD.',
    touchControls: 'Em telas sensíveis ao toque, deslize um dedo no tabuleiro na direção em que deseja mover as peças.',
    compatibility: 'Funciona em navegadores modernos com JavaScript. O layout original adapta a grade a telas menores e oferece controles por teclado e swipe.',
    faqs: [
      { question: 'Como faço para formar o bloco 2048?', answer: 'Deslize as peças para juntar valores iguais. Cada fusão dobra o número, por exemplo, 32 com 32 forma 64.' },
      { question: 'Posso continuar depois de chegar a 2048?', answer: 'Sim. Quando a tela de vitória aparecer, escolha a opção para continuar a partida.' },
      { question: 'Quais controles estão disponíveis?', answer: 'No computador, use as setas do teclado. No celular, deslize um dedo pelo tabuleiro.' },
      { question: 'O 2048 Clássico é multiplayer?', answer: 'Não. Esta cópia é uma experiência individual; a pontuação e o melhor resultado ficam no navegador.' },
    ],
  },
  'hexgl': {
    intro: 'HexGL é uma corrida futurista em 3D na pista Cityscape. A cópia usa o modo Time Attack por padrão: percorra três voltas, atravesse os checkpoints e tente concluir o circuito no menor tempo possível.',
    steps: [
      'No menu, escolha Keyboard no computador ou Touch em uma tela sensível ao toque. Se o jogo ficar lento, experimente a qualidade Low.',
      'Pressione Start e avance pela tela de carregamento até a pista.',
      'Acelere, faça curvas e atravesse os checkpoints na ordem.',
      'Complete as três voltas e confira o tempo e os parciais.',
    ],
    mode: 'Corrida individual no modo Time Attack, na pista Cityscape, com três voltas nesta cópia.',
    desktopControls: 'Seta para cima acelera; seta para baixo freia; esquerda e direita viram. Q/A acionam o freio aéreo à esquerda; D/E à direita. Esc reinicia a tentativa.',
    touchControls: 'Selecione Touch. Arraste o joystick virtual à esquerda para virar; mantenha o toque no lado direito para acelerar.',
    compatibility: 'Exige WebGL. Oferece teclado e controles touch, mas a compatibilidade e o desempenho variam conforme o aparelho e o navegador.',
    faqs: [
      { question: 'O que é necessário para jogar HexGL?', answer: 'O navegador precisa oferecer WebGL. Se o recurso não estiver disponível, o menu impede o início da corrida.' },
      { question: 'Como acelero e faço curvas no PC?', answer: 'Use a seta para cima para acelerar, para baixo para frear e as setas laterais para virar.' },
      { question: 'Como funcionam os controles touch?', answer: 'Escolha Touch, arraste o joystick virtual do lado esquerdo para virar e mantenha o lado direito pressionado para acelerar.' },
      { question: 'Esta versão tem corrida online?', answer: 'Não. A cópia hospedada apresenta uma corrida individual contra o relógio, sem sala ou sincronização multiplayer.' },
    ],
  },
  'salto-nuvem': {
    intro: 'Em Salto na Nuvem, o personagem salta automaticamente ao tocar as plataformas. O objetivo é subir o máximo possível, pousar em novas plataformas e evitar cair para fora da área de jogo.',
    steps: [
      'Inicie a partida e observe a posição das plataformas.',
      'Mova o personagem para a esquerda ou para a direita para alinhar os pousos.',
      'Use os saltos automáticos das plataformas para ganhar altura; a tecla de espaço também permite um salto quando o personagem está caindo.',
      'Continue subindo e tente superar seu recorde de altura.',
    ],
    mode: 'Arcade individual de pontuação e altura, sem modo multiplayer.',
    desktopControls: 'Use as setas esquerda/direita ou A/D para mover lateralmente. Espaço aciona um salto adicional quando o personagem está caindo.',
    touchControls: 'Arraste o dedo horizontalmente pela área do jogo para mover o personagem. O salto nas plataformas é automático.',
    compatibility: 'A área de jogo usa canvas responsivo e eventos de ponteiro. Funciona em computador com teclado e em celular/tablet com toque, em navegador com JavaScript.',
    faqs: [
      { question: 'Preciso apertar para pular?', answer: 'Não para os saltos nas plataformas: o personagem quica automaticamente ao pousar. Espaço pode acionar um salto enquanto ele está caindo.' },
      { question: 'Como evito cair?', answer: 'Acompanhe a próxima plataforma e ajuste a posição horizontal antes de chegar nela.' },
      { question: 'Como controlo no celular?', answer: 'Arraste o dedo para a esquerda ou direita na área do jogo.' },
      { question: 'Existe um final de fase?', answer: 'A partida é um desafio de altura e recorde. O objetivo é continuar subindo pelo maior tempo possível.' },
    ],
  },
  'torre-precisa': {
    intro: 'Torre Precisa é um desafio de precisão: um bloco se desloca de um lado para o outro e você precisa soltá-lo sobre a torre. Quanto melhor o encaixe, mais estável fica a construção e mais pontos você acumula.',
    steps: [
      'Inicie a partida e observe o bloco que atravessa a tela.',
      'Aguarde o momento em que ele esteja alinhado com a base.',
      'Toque ou pressione Espaço para soltar o bloco.',
      'Repita o processo e tente manter a maior área de encaixe possível.',
    ],
    mode: 'Arcade individual de precisão e pontuação.',
    desktopControls: 'Pressione Espaço ou clique na área do jogo para soltar o bloco.',
    touchControls: 'Toque na área do jogo no momento em que o bloco estiver alinhado. Arrastar não é necessário.',
    compatibility: 'A cópia usa canvas responsivo e eventos de ponteiro, com entrada por teclado e toque. Requer navegador moderno com JavaScript.',
    faqs: [
      { question: 'Como solto o bloco?', answer: 'No computador, pressione Espaço ou clique. No celular, toque na área do jogo.' },
      { question: 'O que acontece se o bloco ficar fora da torre?', answer: 'Se não houver sobreposição com a base, a tentativa termina.' },
      { question: 'Como faço um encaixe perfeito?', answer: 'Solte o bloco quando sua borda estiver alinhada com a borda da peça inferior. Pequenas diferenças contam para a pontuação de precisão.' },
      { question: 'A torre tem limite de andares?', answer: 'O desafio é construir o máximo possível; a câmera acompanha a torre conforme ela cresce.' },
    ],
  },
  'asas-passaro': {
    intro: 'Asas do Passarinho é um jogo de voo e reflexo. O pássaro avança automaticamente e você controla a altura para atravessar os espaços entre os obstáculos sem tocar neles.',
    steps: [
      'Comece a partida e observe o espaço livre entre os obstáculos.',
      'Pressione Espaço ou toque na tela para impulsionar o pássaro para cima.',
      'Alterne os impulsos para manter o pássaro dentro do corredor livre.',
      'Atravesse os obstáculos e tente aumentar sua pontuação sem colidir.',
    ],
    mode: 'Arcade individual de sobrevivência e pontuação.',
    desktopControls: 'Pressione Espaço para dar impulso para cima. A gravidade puxa o pássaro para baixo entre os impulsos.',
    touchControls: 'Toque na área do jogo para impulsionar o pássaro para cima.',
    compatibility: 'A interface ocupa a tela disponível e o canvas recebe eventos de ponteiro. É jogável em PC com teclado e em celular/tablet com toque.',
    faqs: [
      { question: 'Como faço o pássaro subir?', answer: 'Pressione Espaço no computador ou toque na área do jogo no celular.' },
      { question: 'O pássaro voa sozinho?', answer: 'Ele avança horizontalmente e sofre a ação da gravidade; você controla os impulsos verticais.' },
      { question: 'O que encerra a partida?', answer: 'Colidir com um obstáculo ou sair pelos limites superior e inferior da área de jogo encerra a tentativa.' },
      { question: 'Como aumento a pontuação?', answer: 'Atravesse os obstáculos sem colisão. A pontuação aumenta quando o pássaro passa por eles.' },
    ],
  },
  'neon-corrida': {
    intro: 'Neon Corrida coloca seu carro em uma pista de três faixas. Desvie dos veículos que aparecem à frente, recolha cristais e mantenha o carro na faixa livre para aumentar a distância percorrida.',
    steps: [
      'Inicie a corrida e observe as três faixas da pista.',
      'Mude de faixa antes de alcançar os veículos.',
      'Passe pelos cristais para somar pontos extras.',
      'Evite colisões e tente percorrer a maior distância possível.',
    ],
    mode: 'Corrida arcade individual com pontuação por distância e coleta de cristais.',
    desktopControls: 'Use as setas esquerda e direita para trocar de faixa.',
    touchControls: 'Arraste o dedo para a esquerda ou direita para trocar de faixa. A posição do toque também seleciona uma das três faixas.',
    compatibility: 'Canvas responsivo com entrada por teclado e ponteiro. Pode ser jogado em computadores e dispositivos móveis com navegador moderno e JavaScript.',
    faqs: [
      { question: 'Como troco de faixa no computador?', answer: 'Use as setas esquerda e direita para deslocar o carro entre as três faixas.' },
      { question: 'Como controlo no celular?', answer: 'Arraste o dedo horizontalmente ou toque na região correspondente à faixa desejada.' },
      { question: 'Como ganho pontos extras?', answer: 'Recolha os cristais que aparecem na pista; eles adicionam pontos à pontuação da corrida.' },
      { question: 'O que faz a corrida terminar?', answer: 'Uma colisão com os veículos encerra a tentativa. Desvie a tempo para continuar.' },
    ],
  },
  'gotas-neon': {
    intro: 'Gotas Neon é um quebra-cabeça de combinar três ou mais peças iguais. Troque duas gotas vizinhas; quando a troca formar uma sequência horizontal ou vertical, as peças desaparecem, novas gotas caem e combos podem acontecer.',
    steps: [
      'Escolha uma gota no tabuleiro 8 por 8.',
      'Selecione uma segunda gota vizinha, na horizontal ou vertical, para tentar a troca.',
      'Só as trocas que formam uma sequência de três ou mais peças iguais são mantidas.',
      'Aproveite as cascatas e combos para aumentar a pontuação.',
    ],
    mode: 'Quebra-cabeça individual de combinação, sem limite de movimentos nesta versão.',
    desktopControls: 'Use o mouse: clique em uma gota e depois em uma peça vizinha para tentar a troca. Não há controles de teclado implementados para mover as peças.',
    touchControls: 'Toque em duas gotas vizinhas. Também é possível arrastar de uma peça para a vizinha para tentar a troca.',
    compatibility: 'A área do jogo usa canvas responsivo e eventos de ponteiro para mouse e toque. Requer JavaScript; no PC, use mouse, e no celular, toque ou gesto de arrastar.',
    faqs: [
      { question: 'Quais peças posso trocar?', answer: 'Apenas duas gotas que estejam lado a lado na horizontal ou na vertical.' },
      { question: 'Por que uma troca às vezes volta ao lugar?', answer: 'A troca só é aceita quando cria uma combinação de pelo menos três gotas iguais em linha horizontal ou vertical.' },
      { question: 'Como surgem os combos?', answer: 'Depois que uma combinação desaparece, as peças acima caem e novas gotas ocupam os espaços. Novas sequências podem gerar cascatas.' },
      { question: 'Posso jogar sem limite de movimentos?', answer: 'Sim. Esta cópia não usa contador de movimentos restantes; o objetivo é acumular pontos e fazer combinações.' },
    ],
  },
  'salto-caixa': {
    intro: 'Salto Caixa é um jogo de corrida automática com obstáculos e moedas. O personagem avança pela pista; pule sobre os espinhos e use o segundo salto no ar quando precisar corrigir a trajetória.',
    steps: [
      'Inicie a partida e observe os obstáculos que se aproximam.',
      'Pressione Espaço ou toque para saltar antes de alcançar um espinho.',
      'Use um segundo salto enquanto estiver no ar para ganhar altura adicional.',
      'Recolha moedas e continue avançando para aumentar a pontuação.',
    ],
    mode: 'Runner individual com obstáculos, moedas e pontuação por distância.',
    desktopControls: 'Pressione Espaço para pular. Um segundo toque na tecla durante o voo usa o salto extra; não há direção lateral controlada pelo jogador.',
    touchControls: 'Toque na área do jogo para pular. Um segundo toque no ar executa o salto duplo.',
    compatibility: 'A cópia usa canvas responsivo e entrada por ponteiro. Funciona em PC com teclado e em celulares/tablets com tela sensível ao toque.',
    faqs: [
      { question: 'Quantos saltos posso usar?', answer: 'Você tem até dois saltos antes de tocar novamente o chão. O segundo salto pode ser usado ainda no ar.' },
      { question: 'Como recolho as moedas?', answer: 'Aproxime o personagem das moedas que aparecem ao longo do percurso; a coleta acontece automaticamente quando ele passa perto.' },
      { question: 'Posso controlar a velocidade?', answer: 'Não. O personagem corre automaticamente e a velocidade aumenta gradualmente durante a partida.' },
      { question: 'Como a partida termina?', answer: 'Colidir com um obstáculo encerra a tentativa. Use os saltos para passar por cima dos espinhos.' },
    ],
  },
  'bolhas-fusao': {
    intro: 'Bolhas em Fusão é um jogo de física e combinação. Solte bolhas no recipiente e aproxime duas do mesmo tamanho para fundi-las em uma bolha maior. Evite que a pilha permaneça na zona superior de perigo.',
    steps: [
      'Mova o ponto de lançamento para escolher onde a próxima bolha vai cair.',
      'Solte uma bolha e observe como ela quica e se acomoda no recipiente.',
      'Una duas bolhas do mesmo nível para criar uma maior e somar pontos.',
      'Evite deixar bolhas presas perto do topo por muito tempo.',
    ],
    mode: 'Quebra-cabeça de física individual, com pontuação por fusões.',
    desktopControls: 'Use as setas esquerda/direita para mover o ponto de mira e Espaço para soltar a bolha. Também é possível usar o mouse para posicionar e clicar/soltar.',
    touchControls: 'Arraste o dedo para posicionar a mira e solte o toque para lançar a bolha.',
    compatibility: 'Canvas responsivo com entrada por teclado e ponteiro. Requer navegador moderno com JavaScript; o controle touch usa gestos de arrastar e soltar.',
    faqs: [
      { question: 'Como faço uma fusão?', answer: 'Duas bolhas do mesmo nível precisam se encostar. Elas se unem automaticamente e formam uma bolha do nível seguinte.' },
      { question: 'Como escolho onde lançar?', answer: 'No PC, use as setas ou mova o mouse. No celular, arraste o dedo para posicionar a mira.' },
      { question: 'Quando a partida termina?', answer: 'Se as bolhas ficarem acumuladas na região superior de perigo por tempo suficiente, a tentativa termina.' },
      { question: 'O que aumenta a pontuação?', answer: 'Cada fusão soma pontos; bolhas maiores geradas por combinações rendem valores progressivamente maiores.' },
    ],
  },
  'peixe-faminto': {
    intro: 'Peixe Faminto é uma arena de sobrevivência em que você guia um peixe por um oceano cheio de alimento e rivais controlados pelo jogo. Coma pontos luminosos para crescer e evite peixes maiores até ficar forte o bastante para enfrentá-los.',
    steps: [
      'Mova o peixe em direção aos pontos de alimento espalhados pelo oceano.',
      'Recolha alimento para aumentar seu tamanho e sua pontuação.',
      'Mantenha distância de rivais maiores; quando estiver maior, você poderá eliminá-los ao cruzar seus corpos.',
      'Use o impulso com cuidado para escapar ou alcançar alimento.',
    ],
    mode: 'Arena individual contra peixes controlados pelo jogo; não há conexão multiplayer nesta cópia.',
    desktopControls: 'Use as setas para orientar o peixe. W/S também ajustam a direção vertical. Espaço ativa um impulso curto.',
    touchControls: 'Arraste o dedo pela área do oceano para orientar o peixe em direção ao ponto desejado. O impulso extra é acionado pelo teclado Espaço; não há botão touch dedicado no código atual.',
    compatibility: 'A área de jogo usa canvas e eventos de ponteiro; oferece direção por toque e teclado. O desempenho depende do aparelho, pois a cena desenha vários peixes e partículas.',
    faqs: [
      { question: 'Como faço o peixe crescer?', answer: 'Coma os pontos luminosos espalhados pelo oceano. O tamanho aumenta gradualmente conforme você recolhe alimento.' },
      { question: 'Posso comer qualquer peixe rival?', answer: 'Não. É necessário ser suficientemente maior que o rival. Peixes maiores podem encerrar sua partida ao colidir com você.' },
      { question: 'Como controlo o peixe no celular?', answer: 'Arraste o dedo na direção em que deseja nadar. O peixe acompanha a direção apontada pelo gesto.' },
      { question: 'Esta arena é multiplayer online?', answer: 'Não. Os rivais são controlados pelo próprio jogo; esta cópia não conecta jogadores pela internet.' },
    ],
  },
  'torre-infinita': {
    intro: 'Torre Infinita é um jogo casual de precisão em que blocos de andares balançam pendurados em um gancho. O desafio é soltar cada bloco no momento certo para empilhá-los, encaixando os andares sobre o prédio e somando pontos a cada acerto.',
    steps: [
      'Toque em Iniciar para começar a partida.',
      'Observe o bloco de andar balançando de um lado para o outro no gancho.',
      'Toque na tela quando o bloco estiver alinhado com a base da torre.',
      'Os andares encaixados aumentam a altura e a pontuação; o encaixe precisa cada vez mais ser preciso.',
    ],
    mode: 'Partida individual com recorde pessoal; não há multiplayer nesta cópia.',
    desktopControls: 'Clique com o mouse em qualquer ponto da tela para soltar o bloco.',
    touchControls: 'Toque na tela para soltar o bloco. Funciona em celulares e tablets sem instalar nada.',
    compatibility: 'Roda em navegadores modernos com canvas. O layout vertical se adapta a telas de celular e computador.',
    faqs: [
      { question: 'Como se joga Torre Infinita?', answer: 'Toque na tela quando o bloco que balança no gancho estiver alinhado sobre a torre. Cada andar bem posicionado vale pontos.' },
      { question: 'O jogo tem fim?', answer: 'Não. A torre é infinita: você continua empilhando enquanto encaixa os andares e acumula a pontuação.' },
      { question: 'Torre Infinita funciona no celular?', answer: 'Sim. Basta tocar na tela para soltar o bloco.' },
    ],
  },
  'corrida-retro': {
    intro: 'Corrida Retrô é um jogo de corrida em pseudo-3D visto de trás do carro, com uma estrada que sobe e desce e cruza com o trânsito. Você pilota um carro esportivo, administra a velocidade nas curvas e tenta completar voltas com o melhor tempo.',
    steps: [
      'Segure a seta para cima (ou o botão acelerar) para ganhar velocidade.',
      'Use as setas esquerda e direita para desviar dos carros e manter o carro na pista.',
      'Freie com a seta para baixo antes das curvas mais fortes.',
      'Complete a volta no menor tempo possível para melhorar seu tempo da volta rápida.',
    ],
    mode: 'Corrida individual contra o relógio e o trânsito; não há multiplayer nesta cópia.',
    desktopControls: 'Setas do teclado: cima acelera, baixo freia, esquerda e direita mudam de faixa. Também funcionam as teclas W, A, S e D.',
    touchControls: 'Botões de toque aparecem na parte de baixo da tela no celular: acelerar, frear, esquerda e direita.',
    compatibility: 'Usa canvas 2D e foi pensado para rodar bem até em aparelhos simples. O layout se adapta à largura da tela.',
    faqs: [
      { question: 'Como acelero o carro?', answer: 'Segure a seta para cima no teclado ou o botão de acelerar no celular.' },
      { question: 'O que conta na pontuação?', answer: 'O tempo da volta. O jogo mostra seu tempo atual, o tempo da última volta e a volta mais rápida.' },
      { question: 'Dá para jogar no celular?', answer: 'Sim. Os botões de toque aparecem automaticamente na parte inferior da tela.' },
    ],
  },
  'encaixe-classico': {
    intro: 'Encaixe Clássico é o Tetris em JavaScript, feito pelo desenvolvedor Jake Gordon. Peças de quatro blocos descem pela tela; você gira e encaixa cada uma para completar linhas horizontais. Cada linha completa some, vale pontos e acelera a queda das próximas peças.',
    steps: [
      'Pressione Espaço para iniciar a partida.',
      'Mova a peça com as setas esquerda e direita e gire com a seta para cima.',
      'Use a seta para baixo para descer a peça mais rápido.',
      'Complete linhas inteiras para somar pontos; quanto mais linhas, mais rápido as peças caem.',
    ],
    mode: 'Partida individual com pontos e recorde de linhas; não há multiplayer nesta cópia.',
    desktopControls: 'Setas esquerda e direita movem, seta para cima gira, seta para baixo desce. Espaço inicia; Esc encerra a partida.',
    touchControls: 'No celular aparecem botões de toque: esquerda, direita, girar, descer e iniciar.',
    compatibility: 'Leve e rápido: usa canvas 2D e roda em praticamente qualquer navegador, inclusive no celular.',
    faqs: [
      { question: 'Como giro as peças?', answer: 'Use a seta para cima no teclado ou o botão de girar no celular.' },
      { question: 'Para que servem as linhas?', answer: 'Completar uma linha horizontal faz ela desaparecer e render pontos. A velocidade aumenta conforme você completa linhas.' },
      { question: 'O jogo fica mais rápido?', answer: 'Sim. Conforme você completa linhas, a queda das peças acelera e a partida fica mais difícil.' },
    ],
  },

  'pong-classico': {
    intro: 'Pong Clássico é um duelo de arcade em que cada lado controla uma raquete e tenta devolver a bola além do adversário. Esta adaptação oferece partida solo contra a máquina e modo local para duas pessoas.',
    steps: ['Escolha uma partida contra a máquina ou para duas pessoas.', 'Use sua raquete para rebater a bola e enviá-la para o lado oposto.', 'Antecipe o ângulo da bola e evite deixá-la passar pela sua raquete.', 'Marque pontos e tente vencer a partida.'],
    mode: 'Arcade com modo individual contra a máquina e modo local para duas pessoas no mesmo aparelho.',
    desktopControls: 'No modo individual, use as setas para cima e para baixo. No modo de dois jogadores, o primeiro usa Q/A e o segundo P/L. Use as teclas 1, 2 ou 0 para selecionar os modos conforme indicado na tela.',
    touchControls: 'Toque nos botões direcionais na tela para mover as raquetes. No modo para duas pessoas, cada lado tem controles próprios.',
    compatibility: 'Jogo em canvas 2D, com controles por teclado e botões na tela. Requer JavaScript; o layout se adapta a telas menores.',
    faqs: [
      { question: 'Pong Clássico tem modo para duas pessoas?', answer: 'Sim. O modo local permite que duas pessoas joguem no mesmo aparelho, usando lados diferentes do teclado ou os controles na tela.' },
      { question: 'Como movo a raquete no computador?', answer: 'No modo individual, use as setas para cima e para baixo. No modo local, o lado esquerdo usa Q/A e o direito P/L.' },
      { question: 'Dá para jogar no celular?', answer: 'Sim. Use os botões direcionais que aparecem na interface do jogo.' },
    ],
  },
  'pula-bola': {
    intro: 'Pula-Bola é uma adaptação de Breakout: mantenha a bola em movimento com a raquete e acerte os blocos para removê-los. O desafio é acompanhar a trajetória e evitar que a bola escape pela parte inferior.',
    steps: ['Inicie a partida e observe a bola e os blocos.', 'Mova a raquete para interceptar a bola quando ela voltar.', 'Acerte os blocos para abrir espaço e avançar.', 'Continue mantendo a bola dentro da área de jogo.'],
    mode: 'Arcade individual de reflexo, sem multiplayer nesta versão.',
    desktopControls: 'Use as setas esquerda e direita para mover a raquete.',
    touchControls: 'Use os botões esquerdo/direito ou arraste na área do jogo para acompanhar a bola.',
    compatibility: 'Jogo de navegador em canvas, com teclado e entrada por toque/arraste. Requer JavaScript e adapta a área de jogo a telas móveis.',
    faqs: [
      { question: 'Qual é o objetivo do Pula-Bola?', answer: 'Rebata a bola com a raquete para acertar e destruir os blocos.' },
      { question: 'Como controlo a raquete?', answer: 'No computador, use as setas esquerda e direita. No celular, use os botões direcionais ou arraste na área de jogo.' },
      { question: 'Pula-Bola tem modo para duas pessoas?', answer: 'Não. Esta versão é uma partida individual.' },
    ],
  },
}

const detailGuideLinks: Partial<Record<string, { href: string; title: string }>> = {
  acao: { href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas' },
  arcade: { href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas' },
  aventura: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  casual: { href: '/guias/tema/jogos-de-navegador-no-celular', title: 'Jogos de navegador no celular' },
  corrida: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  esporte: { href: '/guias/tema/jogos-de-esporte-no-navegador', title: 'Jogos de esporte para jogar no navegador' },
  estrategia: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  plataforma: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
  puzzle: { href: '/guias/jogos-para-partidas-curtas', title: 'Jogos de navegador para partidas curtas' },
  quiz: { href: '/guias/como-escolher-jogos-de-navegador', title: 'Como escolher um jogo de navegador' },
}

export const dynamicParams = true
export const revalidate = 3600

function gameImage(game: DetailGame) {
  return 'imagePath' in game ? game.imagePath : game.imageUrl
}

function gameCategory(game: DetailGame) {
  return categoryLabels[game.category] ?? 'Jogos online'
}

function gameSummary(game: DetailGame) {
  if ('editorial' in game && game.editorial?.description) return game.editorial.description
  const summary = game.summary?.trim()
  return summary || `${game.title} é um jogo de ${gameCategory(game).toLocaleLowerCase('pt-BR')}. Consulte a ficha, explore jogos relacionados e abra a versão disponível no acervo do Zap Game.`
}

function metaDescription(game: DetailGame, label = game.title) {
  const summary = gameSummary(game).replace(/\s+/g, ' ').trim()
  const repeatedTitle = game.title.trim()
  const startsWithRepeatedTitle = summary.slice(0, repeatedTitle.length).toLocaleLowerCase('pt-BR') === repeatedTitle.toLocaleLowerCase('pt-BR')
    && /^[\s:—–-]/.test(summary.slice(repeatedTitle.length, repeatedTitle.length + 1))
  const summaryBody = startsWithRepeatedTitle
    ? summary.slice(repeatedTitle.length).replace(/^[\s:—–-]+/, '').replace(/^é\s+/i, '')
    : summary
  const complete = startsWithRepeatedTitle && label === game.title
    ? summary
    : `${label}: ${summaryBody}`
  const context = ' Consulte a ficha para conferir a proposta, a origem e as informações de acesso do jogo.'
  const withContext = complete.length < 50 ? `${complete}${context}` : complete
  return withContext.length > 158 ? `${withContext.slice(0, 155).trimEnd()}…` : withContext
}

function normalizeGameTitle(value: string) {
  return value.normalize('NFKC').replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR')
}

async function hasDuplicateProviderTitle(game: DetailGame) {
  let candidates: Array<{ slug: string; title: string }> = []
  if (game.source === 'gamepix') candidates = await getGamePixGames()
  else if (game.source === 'gamemonetize') candidates = await getGameMonetizeGames()
  else if (game.source === 'gamezop') candidates = await getGamezopGames()
  else return false

  const normalizedTitle = normalizeGameTitle(game.title)
  return candidates.some((candidate) =>
    candidate.slug !== game.slug && normalizeGameTitle(candidate.title) === normalizedTitle,
  )
}

function providerShortCode(game: DetailGame) {
  if (!('providerId' in game)) return null
  const normalized = game.providerId.replace(/[^a-z0-9]/gi, '').toLocaleUpperCase('en-US')
  return normalized ? normalized.slice(-6) : null
}

function disambiguatePageTitle(title: string, code: string | null) {
  if (!code) return title
  const brand = ' | Zap Game'
  const withoutBrand = title.endsWith(brand) ? title.slice(0, -brand.length) : title
  const suffix = ` (${code})`
  const maxNameLength = 60 - brand.length - suffix.length
  return `${withoutBrand.slice(0, maxNameLength).trimEnd()}${suffix}${brand}`
}

function confirmedEditorialText(value?: string) {
  const text = value?.replace(/\s+/g, ' ').trim()
  if (!text) return null
  const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
  if (/\b(?:a confirmar|nao (?:(?:foi|foram) )?informad[oa]s?|nao (?:foi )?descrit[oa]s?|nao confirmado)\b/.test(normalized)) return null
  return text
}

function validEditorialDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : null
}

function displayEditorialDate(value: string) {
  const [year, month, day] = value.split('-')
  return `${day}/${month}/${year}`
}

function editorialSourceLabel(source: 'zapgame-tested' | 'partner-stated') {
  return source === 'zapgame-tested' ? 'testado pelo Zap Game' : 'informado pelo parceiro'
}

function editorialDeviceLabel(device: 'desktop' | 'mobile' | 'tablet') {
  return { desktop: 'computador', mobile: 'celular', tablet: 'tablet' }[device]
}

async function getGame(slug: string): Promise<DetailGame | null> {
  const localGame = catalogGameBySlug.get(slug)
  if (localGame) return localGame
  if (slug.startsWith('gamepix-')) return getGamePixGameBySlug(slug)
  if (slug.startsWith('gamemonetize-')) return getGameMonetizeGameBySlug(slug)
  if (slug.startsWith('gamezop-')) return getGamezopGameBySlug(slug)
  return null
}

export async function generateStaticParams() {
  const [gamePixGames, gameMonetizeGames, gamezopGames] = await Promise.all([
    getGamePixGames(),
    getGameMonetizeGames(),
    getGamezopGames(),
  ])
  return [
    ...catalogGames.map((game) => ({ slug: game.slug })),
    ...gamePixGames.map((game) => ({ slug: game.slug })),
    ...gameMonetizeGames.map((game) => ({ slug: game.slug })),
    ...gamezopGames.map((game) => ({ slug: game.slug })),
  ]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const game = await getGame(slug)
  if (!game) return {
    title: 'Jogo não encontrado | Zap Game',
    description: 'Esta ficha não existe ou não está publicada no Zap Game. Volte ao catálogo para explorar outros jogos.',
    robots: { index: false, follow: true },
    alternates: null,
    openGraph: null,
    twitter: null,
  }

  const baseTitle = `${game.title} | Zap Game`
  const descriptiveTitle = `${game.title}: jogo de ${gameCategory(game)} | Zap Game`
  const preferredTitle = baseTitle.length < 30 && descriptiveTitle.length <= 60 ? descriptiveTitle : baseTitle
  const titleCollision = await hasDuplicateProviderTitle(game)
  const providerCode = titleCollision ? providerShortCode(game) : null
  const title = disambiguatePageTitle(preferredTitle, providerCode)
  const descriptionLabel = providerCode ? `${game.title} (${providerCode})` : game.title
  const description = metaDescription(game, descriptionLabel)
  const canonical = `/jogos/${game.slug}`
  const image = gameImage(game)
  const indexable = isIndexableGame(game)

  return {
    title,
    description,
    applicationName: 'Zap Game',
    alternates: { canonical },
    robots: { index: indexable, follow: true, googleBot: { index: indexable, follow: true, 'max-image-preview': 'large' } },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: 'Zap Game',
      url: canonical,
      title,
      description,
      images: [{ url: image, alt: `Capa de ${game.title}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params
  const game = await getGame(slug)
  if (!game) notFound()

  const category = gameCategory(game)
  const categoryHref = categoryLabels[game.category] ? `/jogos/categoria/${game.category}` : null
  const contextualGuide = detailGuideLinks[game.category]
  const relatedList = hubLinkForGame(game.title, game.category)
  const image = gameImage(game)
  const description = gameSummary(game)
  const canonical = `${siteOrigin}/jogos/${game.slug}`
  const gamePixGames = game.source === 'gamepix' ? await getGamePixGames() : []
  const gameMonetizeGames = game.source === 'gamemonetize' ? await getGameMonetizeGames() : []
  const gamezopGames = game.source === 'gamezop' ? await getGamezopGames() : []
  const sourceName = game.source === 'internet-archive' ? 'Internet Archive' : game.source === 'gamepix' ? 'GamePix' : game.source === 'gamemonetize' ? 'GameMonetize.com' : game.source === 'gamezop' ? 'Gamezop' : 'GitHub / Zap Game'
  const playHint = game.source === 'internet-archive' ? 'A versão arquivada abre em uma nova aba.' : game.source === 'gamepix' ? 'A versão disponível pelo GamePix abre em uma nova aba.' : game.source === 'gamemonetize' ? 'A versão disponível pelo GameMonetize.com abre em uma nova aba.' : game.source === 'gamezop' ? 'A versão disponível pelo Gamezop abre em uma nova aba.' : 'A cópia licenciada e hospedada pelo Zap Game abre em uma nova aba.'
  const hasDistinctSource = game.sourceUrl !== game.launchUrl
  const summaryAttribution = 'editorial' in game && game.editorial
    ? 'Texto editorial do Zap Game, baseado na proposta informada pelo parceiro'
    : game.source === 'internet-archive'
    ? game.summaryOrigin === 'internet-archive-translation'
      ? 'Descrição traduzida do registro do Internet Archive'
      : game.summaryOrigin === 'archive-placeholder'
        ? 'Descrição específica ainda não disponível no registro consultado'
        : game.summaryOrigin === 'zapgame'
          ? 'Descrição editorial do Zap Game, baseada em informações públicas do jogo'
          : 'Descrição do registro do Internet Archive'
    : game.source === 'gamepix' ? 'Descrição fornecida pelo GamePix' : game.source === 'gamemonetize' ? (game.summaryLocale === 'pt-BR' ? 'Descrição do parceiro traduzida para PT-BR pelo Zap Game' : 'Descrição do parceiro no idioma original; tradução PT-BR pendente') : game.source === 'gamezop' ? 'Descrição fornecida pelo Gamezop' : 'Descrição editorial do Zap Game'
  const relatedGames = [...catalogGames.filter((item) => item.category === game.category && item.slug !== game.slug), ...gamePixGames.filter((item) => item.category === game.category && item.slug !== game.slug), ...gameMonetizeGames.filter((item) => item.category === game.category && item.slug !== game.slug), ...gamezopGames.filter((item) => item.category === game.category && item.slug !== game.slug)]
    .sort((a, b) => {
      const aEditorial = 'editorial' in a && a.editorial ? 1 : 0
      const bEditorial = 'editorial' in b && b.editorial ? 1 : 0
      if (aEditorial !== bEditorial) return bEditorial - aEditorial
      if ('providerRank' in a && 'providerRank' in b) return a.providerRank - b.providerRank
      if ('providerRank' in a) return -1
      if ('providerRank' in b) return 1
      return compareCatalogPopularity(a, b)
    })
    .slice(0, 6)
  const editorial = 'editorial' in game ? game.editorial : undefined
  const browserGuide = game.source === 'browser-games' ? browserGameGuides[game.id] : undefined
  const objective = confirmedEditorialText(editorial?.objective)
  const controls = confirmedEditorialText(editorial?.controls)
  const session = confirmedEditorialText(editorial?.session)
  const difficulty = confirmedEditorialText(editorial?.difficulty)
  const verifiedAt = validEditorialDate(editorial?.verifiedAt)
  const playerModeLabel = confirmedEditorialText(editorial?.playerMode?.label)
  const compatibility = editorial?.compatibility ?? []
  const keywords = (editorial?.tags ?? []).map((tag) => tag.trim()).filter(Boolean)
  const gameId = `${canonical}#game`
  const webPageId = `${canonical}#webpage`
  const editorialId = `${canonical}#editorial`
  const breadcrumbId = `${canonical}#breadcrumb`
  const editorialText = editorial ? [
    objective ? `Objetivo: ${objective}` : null,
    playerModeLabel && editorial.playerMode ? `Modo de jogo: ${playerModeLabel} (${editorialSourceLabel(editorial.playerMode.source)})` : null,
    ...compatibility.map((item) => `Compatibilidade: ${editorialDeviceLabel(item.device)} (${editorialSourceLabel(item.source)})`),
    controls ? `Controles: ${controls}` : null,
    session ? `Sessão: ${session}` : null,
    difficulty ? `Dificuldade: ${difficulty}` : null,
    verifiedAt ? `Verificado pelo Zap Game em ${displayEditorialDate(verifiedAt)}` : null,
    `Indicado para: ${editorial.audience}`,
    editorial.whyPlay,
    editorial.editorialNote,
  ].filter((value): value is string => Boolean(value)).join(' ') : ''
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteOrigin}/` },
      ...(categoryHref ? [{ '@type': 'ListItem', position: 2, name: category, item: `${siteOrigin}${categoryHref}` }] : []),
      { '@type': 'ListItem', position: categoryHref ? 3 : 2, name: game.title, item: canonical },
    ],
  }
  const gameSchema = {
    '@type': 'VideoGame',
    '@id': gameId,
    name: game.title,
    description,
    url: canonical,
    image: image.startsWith('http') ? image : `${siteOrigin}${image}`,
    genre: category,
    gamePlatform: [...new Set(['Navegador web', ...compatibility.map((item) => `Navegador web em ${editorialDeviceLabel(item.device)}`)])],
    applicationCategory: 'GameApplication',
    inLanguage: 'pt-BR',
    mainEntityOfPage: { '@id': webPageId },
    ...(playerModeLabel && editorial?.playerMode?.modes.length ? { playMode: editorial.playerMode.modes.map((mode) => `https://schema.org/${mode}`) } : {}),
    ...(browserGuide ? { playMode: ['https://schema.org/SinglePlayer'] } : {}),
    ...(editorial?.audience.trim() ? { audience: { '@type': 'Audience', audienceType: editorial.audience.trim() } } : {}),
    ...(keywords.length ? { keywords } : {}),
    ...(hasDistinctSource ? { sameAs: game.sourceUrl } : {}),
  }
  const editorialSchema = editorial ? {
    '@type': 'CreativeWork',
    '@id': editorialId,
    name: editorial.headline?.trim() || `Por que conhecer ${game.title}?`,
    description: editorial.whyPlay,
    text: editorialText,
    inLanguage: 'pt-BR',
    about: { '@id': gameId },
    author: { '@id': `${siteOrigin}#organization` },
    ...(keywords.length ? { keywords } : {}),
  } : null
  const browserFaqSchema = browserGuide ? {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    inLanguage: 'pt-BR',
    mainEntity: browserGuide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  } : null
  const organizationSchema = {
    '@type': 'Organization',
    '@id': `${siteOrigin}#organization`,
    name: 'Zap Game',
    url: siteOrigin,
  }
  const webPageSchema = {
    '@type': 'WebPage',
    '@id': webPageId,
    url: canonical,
    name: game.title,
    description,
    inLanguage: 'pt-BR',
    mainEntity: { '@id': gameId },
    breadcrumb: { '@id': breadcrumbId },
    ...(editorialSchema ? { hasPart: { '@id': editorialId } } : {}),
  }
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [webPageSchema, gameSchema, ...(editorialSchema ? [editorialSchema, organizationSchema] : []), ...(browserFaqSchema ? [browserFaqSchema] : []), breadcrumbSchema],
  }
  const safeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

  return <main className="zg-shell zg-detail-shell">
    <GameDetailAnalytics gameSlug={game.slug} gameTitle={game.title} gameCategory={game.category} gameSource={game.source} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }} />
    <div className="zg-wrap">
      <header className="zg-topbar">
        <Link href="/" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></Link>
        <nav className="zg-nav" aria-label="Navegação principal"><Link href="/#catalogo">Jogos</Link><Link href="/#categorias">Categorias</Link><Link href="/favoritos">Favoritos</Link><Link href="/#sobre">Sobre</Link></nav>
        <Link className="zg-top-cta zg-top-link" href="/">Voltar ao acervo</Link>
      </header>

      <article className="zg-detail-article">
        <nav className="zg-breadcrumbs" aria-label="Navegação estrutural">
          <Link href="/">Início</Link><span aria-hidden="true">/</span>
          {categoryHref && <><Link href={categoryHref}>{category}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{game.title}</span>
        </nav>

        <section className="zg-detail-hero">
          <div className="zg-detail-copy">
            <div className="zg-detail-badges"><span>{'editorial' in game && game.editorial ? 'TEXTO EDITORIAL ZAP GAME' : 'FICHA DO CATÁLOGO'}</span><span>{category}</span><span>FONTE {sourceName.toUpperCase()}</span></div>
            <p className="zg-kicker">Memorial de jogos · {category}</p>
            <h1>{game.title}</h1>
            <p className="zg-detail-summary">{description}</p>
            <p className="zg-kicker">{summaryAttribution}</p>
            <div className="zg-detail-tags">{categoryHref ? <Link href={categoryHref}>{category}</Link> : <span>{category}</span>}<span>Fonte: {sourceName}</span></div>
            <div className="zg-detail-actions">
              <TrackedPlayLink className="zg-primary-btn zg-detail-primary" href={game.launchUrl} target="_blank" rel="noopener noreferrer" aria-label={`Jogar agora: ${game.title}. Abre em uma nova aba no ${sourceName}.`} gameSlug={game.slug} gameSource={game.source} gameTitle={game.title} gameCategory={game.category}>Jogar agora<span aria-hidden="true">↗</span></TrackedPlayLink>
              {hasDistinctSource ? <a className="zg-secondary-btn" href={game.sourceUrl} target="_blank" rel="noopener noreferrer">Ver registro da fonte</a> : <span className="zg-secondary-btn" aria-label={`Fonte: ${sourceName}`}>Fonte: {sourceName}</span>}
            </div>
            <FavoriteGameButton slug={game.slug} title={game.title} category={category} image={image} gameSource={game.source} />
            <ShareGameButtons title={game.title} slug={game.slug} category={game.category} source={game.source} />
            <p className="zg-play-reassurance"><span aria-hidden="true">↗</span>{playHint}</p>
          </div>
          <figure className="zg-detail-cover"><OptimizedGameImage src={image} alt={`Capa de ${game.title}`} priority /><figcaption>Imagem de referência de {game.title}</figcaption></figure>
        </section>

        <section className="zg-detail-information">
          <div>
            <p className="zg-kicker">Sobre o jogo</p>
            <h2>{game.title} no acervo Zap Game</h2>
            <p>Esta ficha reúne a descrição e os dados que estão disponíveis na fonte indicada. Crédito, data e assuntos abaixo reproduzem o que informa o serviço de origem; não confirmam, por si só, autoria ou data de lançamento.</p>
            <p>{game.source === 'browser-games' ? 'O botão abre a cópia licenciada hospedada pelo Zap Game. O código e os avisos de licença permanecem junto dos arquivos distribuídos.' : `O botão abre a versão disponível em ${sourceName}. A disponibilidade e a compatibilidade dependem do serviço externo.`}</p>
            {game.source === 'internet-archive' && <p>Este título faz parte do acervo histórico do Zap Game. <Link href="/jogos-classicos-online">Explore outros jogos clássicos e antigos de navegador</Link>.</p>}
          </div>
          <dl className="zg-game-facts">
            <div><dt>Categoria</dt><dd>{categoryHref ? <Link href={categoryHref}>{category}</Link> : category}</dd></div>
            <div><dt>Fonte</dt><dd>{sourceName}</dd></div>
            {'creator' in game && game.creator && <div><dt>Crédito informado na fonte</dt><dd>{game.creator}</dd></div>}
            {'archiveDate' in game && game.archiveDate && <div><dt>Data informada na fonte</dt><dd>{game.archiveDate}</dd></div>}
            {'archiveSubjects' in game && game.archiveSubjects.length > 0 && <div><dt>Assuntos do registro</dt><dd>{game.archiveSubjects.join(' · ')}</dd></div>}
          </dl>
        </section>

        <GameDiscoveryProgress gameSlug={game.slug} gameTitle={game.title} category={category} categoryHref={categoryHref ?? '/'} />

        <RecentGames slug={game.slug} title={game.title} category={category} image={image} />

        <AdsenseSlot placement="game-detail" />

        {browserGuide && <section className="zg-game-howto" aria-labelledby="browser-game-howto-title">
          <div className="zg-game-howto-heading">
            <p className="zg-kicker">Instruções da cópia hospedada</p>
            <h2 id="browser-game-howto-title">Como jogar {game.title}</h2>
            <p>{browserGuide.intro}</p>
          </div>
          <div className="zg-game-howto-grid">
            <div className="zg-game-howto-card">
              <h3>Passo a passo</h3>
              <ol className="zg-game-howto-steps">{browserGuide.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
            </div>
            <dl className="zg-game-facts">
              <div><dt>Modo</dt><dd>{browserGuide.mode}</dd></div>
              <div><dt>Controles no PC</dt><dd>{browserGuide.desktopControls}</dd></div>
              <div><dt>Controles por toque</dt><dd>{browserGuide.touchControls}</dd></div>
              <div><dt>Compatibilidade</dt><dd>{browserGuide.compatibility}</dd></div>
            </dl>
          </div>
          <div className="zg-game-howto-faqs">
            <h3>Perguntas frequentes sobre {game.title}</h3>
            <div className="zg-game-faq-grid">{browserGuide.faqs.map((faq) => (
              <article className="zg-game-faq" key={faq.question}>
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </article>
            ))}</div>
          </div>
        </section>}

        {'editorial' in game && game.editorial && <section className="zg-detail-information">
          <div>
            <p className="zg-kicker">Curadoria Zap Game</p>
            <h2>Por que conhecer {game.title}?</h2>
            {game.editorial.headline && <p className="zg-kicker">{game.editorial.headline}</p>}
            <p>{game.editorial.whyPlay}</p>
            <p>{game.editorial.editorialNote}</p>
          </div>
          <dl className="zg-game-facts">
            <div><dt>Indicado para</dt><dd>{game.editorial.audience}</dd></div>
            {objective && <div><dt>Objetivo</dt><dd>{objective}</dd></div>}
            {playerModeLabel && game.editorial.playerMode && <div><dt>Modo de jogo</dt><dd>{playerModeLabel} — {editorialSourceLabel(game.editorial.playerMode.source)}</dd></div>}
            {compatibility.length > 0 && <div><dt>Compatibilidade</dt><dd>{compatibility.map((item) => `${editorialDeviceLabel(item.device)} — ${editorialSourceLabel(item.source)}`).join(' · ')}</dd></div>}
            {session && <div><dt>Sessão</dt><dd>{session}</dd></div>}
            {controls && <div><dt>Controles</dt><dd>{controls}</dd></div>}
            {difficulty && <div><dt>Dificuldade (curadoria)</dt><dd>{difficulty}</dd></div>}
            {verifiedAt && <div><dt>Verificado pelo Zap Game</dt><dd>{displayEditorialDate(verifiedAt)}</dd></div>}
            {game.editorial.tags && <div><dt>Temas</dt><dd>{game.editorial.tags.join(' · ')}</dd></div>}
            <div><dt>Tipo de conteúdo</dt><dd>Comentário editorial baseado na descrição informada pelo parceiro</dd></div>
          </dl>
        </section>}

        {relatedGames.length > 0 && <section className="zg-related-section">
          <div className="zg-section-head"><div><p className="zg-kicker">Continue explorando</p><h2>Jogos relacionados</h2></div><Link className="zg-related-all" href={`/jogos/categoria/${game.category}`}>Ver {category.toLocaleLowerCase('pt-BR')} <span aria-hidden="true">↗</span></Link></div>
          <div className="zg-related-grid">{relatedGames.map((related) => <TrackedRelatedGameLink className="zg-related-card" key={related.id} href={`/jogos/${related.slug}`} gameSlug={related.slug} gameTitle={related.title} gameSource={related.source} gameCategory={related.category} sourceGameSlug={game.slug}><OptimizedGameImage src={gameImage(related)} alt={`Capa de ${related.title}`} /><span>{related.title}</span><small>{categoryLabels[related.category] ?? related.category}</small></TrackedRelatedGameLink>)}</div>
        </section>}

        <section className="zg-detail-information">
          <div><p className="zg-kicker">Continue a descoberta</p><h2>Escolha o próximo jogo</h2>{contextualGuide && <p>Para continuar por este estilo, leia também <Link href={contextualGuide.href}>{contextualGuide.title}</Link>.</p>}{relatedList && <p>Veja mais opções em <Link href={relatedList.href}>{relatedList.title}</Link>.</p>}<p>Use o <Link href="/guias/qual-jogo-escolher">quiz de recomendação</Link> ou consulte o <Link href="/guias/comparativo-jogos-de-navegador">comparativo editorial</Link> para encontrar outra experiência.</p></div>
          <dl className="zg-game-facts"><div><dt>Mais guias</dt><dd><Link href="/guias">Ver a central de guias</Link></dd></div><div><dt>Correções</dt><dd><Link href="/contato">Falar com o Zap Game</Link></dd></div></dl>
        </section>

        <div className="zg-mobile-playbar" aria-label="Ação principal do jogo">
          <div><strong>Pronto para jogar?</strong><small>{game.title}</small></div>
          <TrackedPlayLink className="zg-primary-btn" href={game.launchUrl} target="_blank" rel="noopener noreferrer" aria-label={`Jogar agora: ${game.title}. Abre em uma nova aba no ${sourceName}.`} gameSlug={game.slug} gameSource={game.source} gameTitle={game.title} ctaPosition="mobile_sticky">Jogar agora<span aria-hidden="true">↗</span></TrackedPlayLink>
        </div>

        <div className="zg-detail-back"><Link href="/">← Voltar para todos os jogos</Link>{categoryHref && <Link href={categoryHref}>Explorar categoria {category} →</Link>}</div>
      </article>

      <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>Um memorial vivo dos jogos que marcaram época. © Zap Game · <Link href="/sobre">Sobre</Link> · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link> · <Link href="/direitos-autorais">Direitos autorais</Link> · <Link href="/contato">Contato</Link></span></footer>
    </div>
  </main>
}
