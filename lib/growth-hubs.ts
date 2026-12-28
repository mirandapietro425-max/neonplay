export type GrowthHubGame = {
  /** Title used to match the game in the live partner feeds. */
  title: string
  /** Short, original PT-BR reason, based only on the partner's own description. */
  reason: string
}

export type GrowthHub = {
  slug: string
  kicker: string
  title: string
  seoTitle: string
  description: string
  image: string
  intro: string[]
  sections: Array<{ heading: string; paragraphs: string[] }>
  games: GrowthHubGame[]
  faqs: Array<{ question: string; answer: string }>
  categories: string[]
  relatedGuides: Array<{ href: string; label: string }>
}

/**
 * Growth hubs are list pages that answer a high-intent search ("jogos
 * parecidos com X", "2 jogadores no mesmo teclado", ...). Each game is
 * matched by title against the live GamePix and GameMonetize feeds at render
 * time, so a link never points to a missing record. Reasons only restate what
 * the partner's own description says; they never claim a game is, or is
 * licensed by, the franchise named in the search.
 */
export const growthHubs: GrowthHub[] = [
  {
    slug: 'parecidos-com-roblox',
    kicker: 'PARECIDOS COM ROBLOX',
    title: 'Jogos parecidos com Roblox para jogar no navegador',
    seoTitle: 'Jogos parecidos com Roblox grátis no navegador | Zap Game',
    description: 'Obby, parkour em mundos de blocos, avatar e jogos de pular obstáculos que abrem direto no navegador, sem instalar, e são parecidos com os jogos de Roblox.',
    image: '/brand/category-plataforma.webp',
    intro: [
      'Roblox virou sinônimo de jogo de pular obstáculos, o famoso obby, e de mundos de blocos onde dá para correr, cair, morrer e tentar de novo. Aqui estão jogos de navegador com essa mesma pegada: circuitos de plataforma 3D, parkour sobre lava, mundos suspensos e até editor de avatar, tudo sem instalar nada.',
      'Atenção a uma diferença importante: nenhum título desta lista é um jogo de Roblox. São jogos independentes publicados por estúdios e distribuídos pelos parceiros GamePix e GameMonetize. Por isso, espere uma experiência mais simples, sem servidores com milhares de jogadores, sem loja de itens pagos e sem os avatares que você tem na conta do Roblox. Em troca, o jogo abre em segundos e roda em computador ou celular.',
      'A lista abaixo começa pelos circuitos mais completos e termina com opções para quem quer jogar a dois. Confira a ficha de cada jogo para ver controles e requisitos antes de começar.',
    ],
    sections: [
      {
        heading: 'O que é um obby e por que ele vicia',
        paragraphs: [
          'Obby vem de obstacle course, ou seja, circuito de obstáculos. A estrutura é quase sempre a mesma: plataformas que somem, martelos girando, lava, saltos no tempo exato e um checkpoint a cada trecho. Você erra, volta do último checkpoint e tenta de novo até passar da fase. É simples de entender e por isso prende a atenção por tanto tempo.',
          'Nos jogos de navegador da lista, o controle costuma ser teclado e mouse no computador (WASD para andar, mouse para girar a câmera, barra de espaço para pular) e joystick na tela no celular. Alguns títulos usam apenas um toque, ideal para partidas rápidas.',
        ],
      },
      {
        heading: 'Dicas para não travar nas primeiras fases',
        paragraphs: [
          'Comece em jogos com muitos mundos e fases curtas, como o Zippy Obby, que distribui 64 etapas em oito mundos, ou o Obby Run and Groove, com mil níveis divididos em dez mundos. Assim você sempre está a poucos segundos do próximo checkpoint.',
          'Olhe antes de pular. Em parkour com lava, quase todo erro vem de pressa. Solte a tecla de correr nas bordas e confira se a plataforma à frente é fixa ou some com o tempo.',
          'Se estiver no celular, prefira jogos com controle virtual simples e feche outras abas para liberar memória. Jogos 3D em blocos carregam muitos modelos e podem engasgar em aparelhos mais antigos.',
        ],
      },
      {
        heading: 'Quer jogar com um amigo do lado?',
        paragraphs: [
          'Alguns títulos têm modo para dois jogadores no mesmo teclado, como Blockman Climb 2 Player e Blockminer Run Two Player. Para mais opções locais, veja a lista de jogos para 2 jogadores no mesmo teclado.',
        ],
      },
    ],
    games: [
      { title: 'Zippy Obby Stage Sprint', reason: 'Circuito 3D de obstáculos com 64 etapas em oito mundos suspensos sobre um mar de lava: ilhas, martelos e paredes para desviar.' },
      { title: 'Obby Run and Groove', reason: 'Obby ao ritmo da música: salte vãos, deslize sob martelos e mantenha o combo em mil níveis divididos em dez mundos.' },
      { title: 'Obby Feed the Giant', reason: 'Corte árvores, encha a cesta e leve comida a um gigante faminto antes que o guardião alcance você.' },
      { title: 'Obby Swing for Egg', reason: 'Balance-se em teias entre ilhas flutuantes, pegue um ovo no ninho e volte correndo de um guardião.' },
      { title: 'Obby Merge Chicken', reason: 'Combine galinhas para criar híbridos, atravesse obstáculos e resgate pintinhos em um mundo aberto.' },
      { title: 'Blockworld Parkour', reason: 'Parkour clássico em mundo de blocos que desaba: siga a pista e cuidado com a lava. Use WASD e mouse.' },
      { title: 'Bloxy Block Parkour', reason: 'Jogo de saltos em mundo de blocos para PC e celular, sem download.' },
      { title: 'Ban Ban Parkour', reason: 'Parkour no escuro em dupla: corra até a porta e junte os brinquedos sem ser pego.' },
      { title: 'Blockman Climb 2 Player', reason: 'Dois bonecos de bloco precisam chegar juntos à bandeira do fim da fase.' },
      { title: 'CraftingGO', reason: 'Jogo 3D de ação em blocos com modos AWP 5 contra 5, lobisomem 3 contra 3 e um modo parkour de bandeiras.' },
      { title: 'Avatar Maker', reason: 'Monte seu personagem peça por peça (cabeça, rosto, corpo, braços e pernas), no estilo avatar de mundo virtual.' },
      { title: 'Blockminer Run Two Player', reason: 'Dois mineradores fogem de um zumbi gigante pulando entre plataformas.' },
    ],
    faqs: [
      { question: 'Existe jogo parecido com Roblox que abre no navegador?', answer: 'Sim. Os obbys e jogos de parkour em blocos desta lista abrem direto no navegador, sem instalar aplicativo. Eles são independentes e não fazem parte do Roblox.' },
      { question: 'Dá para jogar Roblox online sem baixar?', answer: 'O Roblox tem acesso pelo site oficial roblox.com, mas a maioria dos jogos pede o aplicativo instalado. Se a ideia é jogar algo parecido sem instalar nada, comece pelos obbys do Zap Game.' },
      { question: 'Qual jogo parecido com Roblox tem mais fases?', answer: 'Entre os títulos da lista, Obby Run and Groove informa mil níveis em dez mundos, e Zippy Obby Stage Sprint informa 64 etapas em oito mundos.' },
      { question: 'Esses jogos funcionam no celular?', answer: 'Vários títulos foram publicados para PC e celular. Abra a ficha de cada jogo e veja se o controle aparece na tela ao iniciar. Em dúvida, feche outras abas antes de testar.' },
      { question: 'Os jogos são grátis?', answer: 'Sim, os jogos distribuídos pelo GamePix e pelo GameMonetize abrem no navegador sem custo. Anúncios podem aparecer dentro do próprio jogo.' },
    ],
    categories: ['plataforma', 'arcade', 'aventura'],
    relatedGuides: [
      { href: '/listas/parecidos-com-minecraft', label: 'Jogos parecidos com Minecraft' },
      { href: '/listas/jogos-para-2-jogadores-no-mesmo-teclado', label: 'Jogos para 2 jogadores no mesmo teclado' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
    ],
  },
  {
    slug: 'parecidos-com-minecraft',
    kicker: 'PARECIDOS COM MINECRAFT',
    title: 'Jogos parecidos com Minecraft no navegador',
    seoTitle: 'Jogos parecidos com Minecraft grátis no navegador | Zap Game',
    description: 'Tiro em primeira pessoa em mundos de blocos, corrida de mineradores, defesa contra zumbis e parkour estilo Minecraft, tudo grátis no navegador, sem instalar.',
    image: '/brand/category-aventura.webp',
    intro: [
      'Minecraft mistura construção, exploração e combate em um mundo de blocos. Os jogos desta lista não têm o modo construção livre do Minecraft, mas pegam o visual de cubos, os zumbis em estilo bloco, os mineiros em fuga e o clima de aventura que faz o original ser tão conhecido.',
      'A maioria são jogos de tiro em primeira pessoa, a série Counter Craft, que leva o jogador para mapas temáticos de blocos com diferentes armas. Para quem quer algo mais leve, há corridas de mineiro fugindo de um zumbi gigante e até um quiz para testar o quanto você conhece o universo do jogo.',
      'Todos são títulos independentes, publicados por estúdios e distribuídos pelo GamePix e pelo GameMonetize. Nenhum é produzido nem licenciado pela Mojang ou pela Microsoft. Rode em qualquer computador com navegador atualizado e, em muitos casos, também no celular.',
    ],
    sections: [
      {
        heading: 'Comece pelo que combina com você',
        paragraphs: [
          'Se você gosta de tiro rápido, a série Counter Craft é o caminho. Ela vai do primeiro Counter Craft, com mapas temáticos e variedade de armas, até o Counter Craft 4, focado em enfrentar hordas de zumbis em bloco com armas e explosivos.',
          'Se prefere algo mais descontraído e fácil de pegar, Blockminer Run coloca um mineiro para fugir de um zumbi gigante em plataformas, e Blocky VS Zombies traz aventura com arco e machado contra zumbis, esqueletos e outros monstros.',
        ],
      },
      {
        heading: 'O que esperar (e o que não esperar)',
        paragraphs: [
          'Não espere construir sua casa ou minerar o mundo inteiro: aqui você joga partidas e fases. Também não há mods, Redstone nem os servidores oficiais do Minecraft.',
          'As batalhas “multiplayer” descritas pelos parceiros acontecem dentro da própria partida, contra adversários controlados pelo jogo ou pela plataforma. Não é uma promessa de partida online com amigos.',
          'Os jogos de tiro em 3D pedem mouse e teclado. Em notebooks e PCs antigos, teste com outras abas fechadas. Se travar, veja o guia de jogos para PC fraco.',
        ],
      },
      {
        heading: 'Jogos para dois e para jogar com amigos',
        paragraphs: [
          'Blockminer Run Two Player, Blockman Climb 2 Player e o modo parkour de CraftingGO funcionam bem quando tem alguém ao seu lado. Veja a lista completa de jogos para 2 jogadores no mesmo teclado.',
        ],
      },
    ],
    games: [
      { title: 'Counter Craft', reason: 'Tiro em primeira pessoa em mapas temáticos de blocos, com armas para comprar e adversários para enfrentar.' },
      { title: 'Counter Craft 2', reason: 'Continuação com novos mapas em mundo de blocos e nova leva de armas.' },
      { title: 'Counter Craft 3', reason: 'Gráficos caprichados e batalhas multiplayer em mapas de blocos, com armas e skins variadas.' },
      { title: 'Counter Craft 2 Zombies', reason: 'Tiro contra hordas de zumbis em estilo Minecraft com três armas diferentes.' },
      { title: 'Counter Craft Zombies', reason: 'Você é um soldado de forças especiais enfrentando ondas de zumbis em bloco.' },
      { title: 'Counter Craft 3 Zombies', reason: 'Versão de zumbis da série, com três tipos de arma e muitos inimigos.' },
      { title: 'Counter Craft 4', reason: 'Armas e explosivos para destruir centenas de zumbis em bloco.' },
      { title: 'Counter Craft Lego Clash', reason: 'Combate multiplayer em mapas de Lego: use armas variadas para vencer cada rodada.' },
      { title: 'Blockminer Run', reason: 'Um mineiro precisa escapar de um zumbi gigante. Plataforma leve, ótima para PC fraco.' },
      { title: 'Blockminer Run Two Player', reason: 'Versão para dois: os mineradores pulam juntos para fugir do zumbi gigante.' },
      { title: 'Blocky VS Zombies', reason: 'Aventura em mundo de blocos com arco e machado contra zumbis, esqueletos e outros monstros.' },
      { title: 'Blocks Army Craft', reason: 'Tiro contra bonecos de bloco escondidos atrás de obstáculos: cada tiro destrói um bloco.' },
      { title: 'BoxBulletCraft', reason: 'Cinco arenas diferentes em mundo de cubos, cada uma com seus perigos e vantagens.' },
      { title: 'CraftingGO', reason: 'Ação 3D em blocos com modos AWP 5 contra 5, lobisomem 3 contra 3 e parkour.' },
      { title: 'Mine Boxing', reason: 'Boxe com visual de blocos: treine entre as lutas, melhore as luvas e enfrente chefes.' },
      { title: 'Brain IQ test Mincraft Quiz', reason: 'Quiz de perguntas sobre o universo do jogo para quem acha que sabe tudo.' },
      { title: 'Blockworld Parkour', reason: 'Para quem prefere pular obstáculos em mundo de blocos que desaba, com lava no caminho.' },
    ],
    faqs: [
      { question: 'Dá para jogar Minecraft no navegador sem baixar?', answer: 'O Minecraft oficial é vendido para computador, console e celular e exige instalação. No navegador, a opção mais próxima são os jogos independentes desta lista, que usam o visual de blocos mas não são o Minecraft.' },
      { question: 'Qual jogo parecido com Minecraft é mais leve?', answer: 'Blockminer Run e Blockminer Run Two Player são jogos de plataforma 2D e costumam rodar em computadores simples. Os jogos da série Counter Craft são em 3D e pedem mais do computador.' },
      { question: 'Counter Craft tem multiplayer online?', answer: 'O parceiro descreve batalhas multiplayer dentro do jogo. Isso não confirma uma sala privada com código para jogar com amigos em outros dispositivos. Confirme na tela inicial do jogo.' },
      { question: 'Existe Minecraft grátis para jogar?', answer: 'O Minecraft oficial tem uma demonstração gratuita limitada em algumas plataformas. Para jogar grátis no navegador, escolha um dos jogos independentes desta lista.' },
      { question: 'Posso jogar esses jogos no celular?', answer: 'Alguns títulos abrem no celular, mas os de tiro em 3D foram pensados para mouse e teclado. Teste antes em um jogo de plataforma, como Blockminer Run.' },
    ],
    categories: ['acao', 'plataforma', 'aventura'],
    relatedGuides: [
      { href: '/listas/parecidos-com-roblox', label: 'Jogos parecidos com Roblox' },
      { href: '/guias/tema/jogos-leves-para-pc-fraco', label: 'Jogos para PC fraco' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
    ],
  },
  {
    slug: 'parecidos-com-gta',
    kicker: 'PARECIDOS COM GTA',
    title: 'Jogos parecidos com GTA no navegador',
    seoTitle: 'Jogos parecidos com GTA grátis no navegador | Zap Game',
    description: 'Fugir da polícia, roubar o saco de dinheiro, dirigir super carros pela cidade e fazer upgrades: jogos de ação e fuga grátis no navegador, parecidos com o clima de GTA.',
    image: '/brand/category-corrida.webp',
    intro: [
      'GTA é lembrado pelas perseguições, pelo mundo aberto e pelas missões em que tudo dá errado do jeito divertido. No navegador não existe o mundo aberto completo da Rockstar, mas existe a parte que mais prende: fugir da polícia, pegar o dinheiro e não bater o carro no meio da perseguição.',
      'Esta lista reúne jogos independentes com esse clima, distribuídos pelo GamePix e pelo GameMonetize: perseguição de carros com gasolina que acaba, ladrão de dinheiro fugindo de policiais e drones, corridas noturnas pela cidade, simulador de demolidor de carros e até uma batalha simulada entre a polícia e uma prisão inteira.',
      'Nenhum título é um jogo da Rockstar. São jogos menores, quase todos em 2D ou 3D simples, que rodam em segundos e combinam bem com uma partida curta de dez minutos.',
    ],
    sections: [
      {
        heading: 'Tipos de jogo no estilo GTA',
        paragraphs: [
          'Perseguição de carro: o cenário é sempre o mesmo, acelerar, desviar e abastecer antes de ficar sem gasolina. Black & White Escape Cars controla dois carros ao mesmo tempo, e Car Nabbing Race coloca a polícia atrás de você.',
          'Ladrão contra polícia em plataforma: em Ball Thief vs Police e Ball Thief vs Police 2, você junta sacos de dinheiro enquanto desvia de policiais, drones e espinhos.',
          'Corrida noturna e cidade: City Cash Race, City of Vice Driving e City Driver Destroy Car trocam a missão pela velocidade: ganhar dinheiro, comprar carros e destruir tudo.',
        ],
      },
      {
        heading: 'Dicas para sobreviver à perseguição',
        paragraphs: [
          'Controle a velocidade antes das curvas, não depois. Na maioria desses jogos o carro desliza e o choque encerra a corrida.',
          'Fique de olho no combustível. Em Black & White Escape Cars, a gasolina acaba no meio da fuga e você precisa desviar para pegá-la sem perder a polícia.',
          'Para partidas no celular, prefira jogos com um ou dois botões na tela, como Crazy Driver e Car RacerZ.',
        ],
      },
      {
        heading: 'Onde estão os jogos grátis de verdade',
        paragraphs: [
          'Todos os títulos da lista são grátis e abrem no navegador. Cuidado com sites que prometem GTA 6 ou GTA V grátis para download: a Rockstar não distribui os jogos fora da Rockstar Store, da Epic Games Store e dos consoles.',
        ],
      },
    ],
    games: [
      { title: 'City Cash Race', reason: 'Corra pela cidade, pegue o dinheiro, fuja da polícia e faça upgrade no carro. O objetivo é virar o rei do caixa.' },
      { title: 'City of Vice Driving', reason: 'Dirija super carros com gráficos caprichados pelas ruas da cidade.' },
      { title: 'Crazy Driver Police Chase', reason: 'Jogo de carro no navegador com cara de filme de perseguição, do lado do policial.' },
      { title: 'Black & White Escape Cars', reason: 'Controle dois carros ao mesmo tempo, fuja da polícia e colete gasolina para continuar fugindo.' },
      { title: 'Car Nabbing Race - The Police Car Chase', reason: 'Acelere para não ser parado: perseguição policial de vários cenários.' },
      { title: 'Ball Thief vs Police', reason: 'Plataforma 2D: um ladrão junta sacos de dinheiro desviando de policiais e espinhos, com cinco vidas.' },
      { title: 'Ball Thief vs Police 2', reason: 'Continuação com oito fases e novos perigos: drones além dos policiais.' },
      { title: 'Crazy Driver Noob', reason: 'Dirija um carro difícil com o noob até a caixa da sorte na linha de chegada.' },
      { title: 'Crazy Driver', reason: 'Arcade de desviar de carros e obstáculos, pegar gasolina e vida e fazer pontuação.' },
      { title: 'City Taxi Driver', reason: 'Táxi pela cidade: busque passageiros, ganhe dinheiro e melhore o carro.' },
      { title: 'City Traffic Control', reason: 'Controle o trânsito da cidade sem deixar o caos acontecer. Quanto mais rápido, mais pontos.' },
      { title: 'City Driver Destroy Car', reason: 'Simulador de destruição: compre carros e bata neles com força máxima.' },
      { title: 'Battle Simulator - Police Prison', reason: 'Batalha simulada: SWAT e polícia contra o exército de presos tentando fugir da cadeia.' },
      { title: 'City Car Rush Traffic Challenge', reason: 'Rodovias, estradas nevadas, desertos e cidade: desvie do trânsito, colete combustível e desbloqueie carros.' },
      { title: '3D Drive to Point', reason: 'Corrida de vida ou morte: junte todos os pontos antes do tempo, com o pé no acelerador.' },
    ],
    faqs: [
      { question: 'Dá para jogar GTA no navegador de graça?', answer: 'Não existe versão oficial grátis do GTA no navegador. Os jogos desta lista são independentes e inspirados no clima de perseguição, mas não são da Rockstar.' },
      { question: 'Qual jogo é mais parecido com GTA?', answer: 'Para fuga da polícia, Ball Thief vs Police e City Cash Race têm a estrutura mais próxima: pegar dinheiro e fugir. Para direção pela cidade, City of Vice Driving.' },
      { question: 'Esses jogos funcionam no celular?', answer: 'Vários títulos têm controle simples de um ou dois botões e funcionam bem no celular. Jogos de dirigir dois carros, como Black & White Escape Cars, são mais confortáveis no teclado.' },
      { question: 'Os jogos são grátis?', answer: 'Sim. Eles abrem no navegador pelo GamePix e pelo GameMonetize sem custo. Anúncios podem aparecer dentro do jogo.' },
    ],
    categories: ['corrida', 'acao', 'arcade'],
    relatedGuides: [
      { href: '/jogos/categoria/corrida', label: 'Jogos de corrida no Zap Game' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
      { href: '/guias/tema/jogos-leves-para-pc-fraco', label: 'Jogos para PC fraco' },
    ],
  },
  {
    slug: 'jogos-para-2-jogadores-no-mesmo-teclado',
    kicker: 'DOIS JOGADORES · UM TECLADO',
    title: 'Jogos para 2 jogadores no mesmo teclado',
    seoTitle: 'Jogos para 2 jogadores no mesmo teclado grátis | Zap Game',
    description: 'Batalha de tanques, duelo de espadas, basquete 1 contra 1 e minijogos para dois: opções grátis para jogar com um amigo no mesmo computador, sem instalar.',
    image: '/brand/guide-friends.webp',
    intro: [
      'Tem um amigo do lado e só um computador? Estes jogos foram feitos para isso: cada jogador usa um lado do teclado e a disputa acontece na mesma tela. Não precisa criar conta, sala nem convidar ninguém por código.',
      'A lista começa pelos duelos clássicos, como tanques com WASD contra as setas, e segue com cooperação, minijogos de até 12 batalhas diferentes e corridas lado a lado. No fim, estão títulos esportivos com modo local descrito pelos parceiros, como basquete 1 contra 1.',
      'Todos os jogos são grátis e abrem no navegador. Para jogar, o ideal é um teclado completo; no notebook com trackpad dá para jogar, mas o mouse é mais confortável para quem comanda pela direita.',
    ],
    sections: [
      {
        heading: 'Como saber se o jogo é local ou online',
        paragraphs: [
          'Dois jogadores no mesmo teclado é multiplayer local. Jogar com um amigo em outro aparelho é multiplayer online, e exige sala, código de convite ou lobby. A categoria “Dois jogadores” do parceiro não garante conexão pela internet.',
          'Se o seu amigo está longe, veja a lista de jogos online para jogar com amigos.',
        ],
      },
      {
        heading: 'Duelo, cooperação ou minijogos',
        paragraphs: [
          'Duelo: 2 Players Tanks coloca um jogador no WASD e outro nas setas. Cross Fire é um duelo 2D de espadas em pixel art.',
          'Cooperação: Blockman Climb 2 Player e Blockminer Run Two Player exigem que os dois jogadores cheguem juntos ao fim da fase.',
          'Minijogos: 12 MiniBattles junta doze disputas físicas curtas em uma só tela, e 4 Games For 2 Player traz quatro jogos diferentes para revezar.',
        ],
      },
      {
        heading: 'Dicas para quem está começando',
        paragraphs: [
          'Comece por jogos de plataforma ou corrida, que são mais fáceis de entender em segundos. Deixe os jogos de tiro, que pedem mira com mouse, para quem já joga.',
          'Coloque o notebook em uma mesa e use a tela cheia: assim os dois jogadores enxergam melhor o que está acontecendo.',
        ],
      },
    ],
    games: [
      { title: '12 MiniBattles - Two Players', reason: 'Doze minijogos de física para disputar com um amigo na mesma tela.' },
      { title: '4 Games For 2 Player', reason: 'Quatro jogos diferentes para dois jogadores, um para cada vez que você abrir.' },
      { title: '2 Players Tanks', reason: 'Duelo de tanques: um jogador usa WASD e o outro as setas.' },
      { title: 'Cross Fire - PvsP 2 Player', reason: 'Duelo de espadas em pixel art para dois jogadores, com ataques especiais.' },
      { title: 'Blockman Climb 2 Player', reason: 'Os dois bonecos de bloco precisam chegar juntos à bandeira.' },
      { title: 'Blockminer Run Two Player', reason: 'Fuja do zumbi gigante em dupla, pulando entre as plataformas.' },
      { title: '2 Player Red Blue Pirates', reason: 'Os piratas vermelho e azul precisam coletar seis bombas e chegar ao destino.' },
      { title: 'Animals Party Ball - 2 Player', reason: 'Sobreviva na selva e leve a bola até o portal final com seu amigo.' },
      { title: 'Cat Chef vs Fruits - 2 Player', reason: 'Coopere para levar a couve-flor e o abacate até a geladeira antes do gato.' },
      { title: 'Battle Farmer - 2 Player', reason: 'Corrida para pegar as galinhas fugitivas antes do outro fazendeiro.' },
      { title: 'Basketball Stars', reason: 'Basquete 1 contra 1 ou 2 contra 2 no mesmo teclado, com controles táteis na versão de tela.' },
      { title: 'Ragdoll Archers', reason: 'Duelo local 1 contra 1 com arqueiros de pano, no mesmo teclado.' },
      { title: 'Basket Slam Dunk 2', reason: 'Basquete para duas pessoas no mesmo teclado ou na mesma tela sensível ao toque.' },
      { title: 'Clash Of Empires', reason: 'Duelo com teclas separadas para cada jogador.' },
      { title: 'Block Head Soccer', reason: 'Futebol de cabeçudos: um joga no WASD e o outro nas setas.' },
    ],
    faqs: [
      { question: 'Quais jogos funcionam para 2 jogadores no mesmo teclado?', answer: '2 Players Tanks, Cross Fire, Blockman Climb 2 Player, Blockminer Run Two Player, 12 MiniBattles, 4 Games For 2 Player e Basketball Stars têm modo para dois no mesmo teclado ou tela.' },
      { question: 'Dá para jogar esses jogos com um amigo online?', answer: 'Na maioria, não: são jogos locais. Para partidas pela internet, procure jogos com sala ou código de convite, como Oxy Arena ou DUO With Friends.' },
      { question: 'O jogo para dois funciona no celular?', answer: 'Alguns sim, principalmente os que usam a mesma tela sensível ao toque, como Basket Slam Dunk 2. Jogos de teclado pedem um computador.' },
      { question: 'Qual jogo para dois é melhor para começar?', answer: 'Blockman Climb 2 Player e Blockminer Run Two Player são os mais simples de entender. Para disputa rápida, 2 Players Tanks.' },
    ],
    categories: ['arcade', 'esporte', 'plataforma'],
    relatedGuides: [
      { href: '/guias/jogos-para-jogar-com-amigos', label: 'Guia de jogos para jogar com amigos' },
      { href: '/guias/tema/jogos-multiplayer-para-amigos', label: 'Multiplayer online: como confirmar' },
      { href: '/listas/parecidos-com-roblox', label: 'Jogos parecidos com Roblox' },
    ],
  },
  {
    slug: 'jogos-de-xadrez-e-tabuleiro',
    kicker: 'XADREZ E TABULEIRO',
    title: 'Jogos de xadrez e tabuleiro online grátis',
    seoTitle: 'Jogos de xadrez, dama e tabuleiro online grátis | Zap Game',
    description: 'Xadrez 2D e 3D contra o computador, desafios de xadrez, dama, gamão, ludo, batalha naval e sinuca: jogos de tabuleiro grátis que abrem no navegador.',
    image: '/brand/category-estrategia.webp',
    intro: [
      'Os jogos de tabuleiro clássicos continuam entre os mais procurados, e no navegador você abre uma partida de xadrez, dama ou gamão em poucos segundos, sem instalar nada e sem precisar de tabuleiro de verdade.',
      'Esta lista reúne os principais títulos disponíveis pelo GamePix: xadrez em 2D e 3D, xadrez com 400 níveis de desafio, xadrez chinês com regras próprias, dama em várias versões (inclusive com partida contra outros jogadores pela internet), gamão com modo local contra um amigo, ludo estilo “aeroplano”, batalha naval multiplayer e sinuca.',
      'Para cada jogo, confira se a partida é contra o computador, contra um amigo no mesmo aparelho ou contra outros jogadores online. Os parceiros indicam isso na descrição, e nem sempre o modo online existe.',
    ],
    sections: [
      {
        heading: 'Xadrez: qual versão escolher',
        paragraphs: [
          'Para aprender, comece pelo Chess 2D: ele joga contra o computador e marca em verde os movimentos válidos, o que ajuda quem ainda não decorou as regras. O Chess 3D deixa alternar entre visão 3D e 2D durante a partida.',
          'Para treinar tática, o Chess Challenges transforma o xadrez em uma sequência de quebra-cabeças contra Rupert, o rei vermelho. O Chess Mania tem 400 níveis que ficam mais difíceis aos poucos.',
          'Se você curte variações, o Dark Chess usa peças de xadrez chinês: só peças de nível maior comem as de nível menor.',
        ],
      },
      {
        heading: 'Dama, gamão, ludo e batalha naval',
        paragraphs: [
          'A dama tem várias versões: Checkers, com regras clássicas contra o computador; Checkers 3D International, com vários modos; e Angry Checkers, em que o objetivo é empurrar as peças do rival para fora do tabuleiro, com partida contra jogador aleatório pela internet.',
          'O Classic Backgammon permite jogar contra um amigo no mesmo aparelho ou contra o computador. O Aeroplane Chess é o ludo que muita gente jogou na infância. Na batalha naval, Battleship War Multiplayer e Battleships Pirates usam barquinhos e melhorias.',
        ],
      },
      {
        heading: 'Sinuca e dados',
        paragraphs: [
          'Para quem gosta de jogo de salão, o 8 Ball Pool Multiplayer traz sinuca com sistema de níveis, e o Billiard Classic desafia você a encaçapar tudo no menor tempo.',
        ],
      },
    ],
    games: [
      { title: 'Chess 2D', reason: 'Xadrez contra o computador que mostra em verde os movimentos válidos, ideal para aprender.' },
      { title: 'Chess 3D', reason: 'Xadrez com alternância entre visão 3D e 2D durante a partida.' },
      { title: 'Chess Challenges', reason: 'Quebra-cabeças de xadrez: resolva os desafios de Rupert, o rei vermelho.' },
      { title: 'Chess Mania', reason: 'Treino de estratégia com 400 níveis cada vez mais difíceis.' },
      { title: 'Chess Master 3D', reason: 'Xadrez com gráficos 3D, da disputa entre o lado das trevas e o da luz.' },
      { title: 'Dark Chess', reason: 'Variação com peças de xadrez chinês: peças de nível maior eliminam as menores.' },
      { title: 'Checkers', reason: 'Dama clássica: avançar em diagonal, pular peças e coroar no fim do tabuleiro.' },
      { title: 'Checkers Legend', reason: 'Dama com regras ajustáveis e vários níveis de dificuldade.' },
      { title: 'Checkers 3D International', reason: 'Dama em 3D com vários modos de jogo.' },
      { title: 'Angry Checkers', reason: 'Dama agressiva: empurre as peças do rival para fora, com partida contra jogador aleatório online.' },
      { title: 'Chinese Checkers Master', reason: 'Dama chinesa, também chamada de Hop Ching, para jogar no navegador.' },
      { title: 'Aeroplane Chess', reason: 'O ludo de aviões da infância, para uma partida sem tabuleiro físico.' },
      { title: 'Classic Backgammon', reason: 'Gamão clássico com modo local contra amigo ou contra o computador.' },
      { title: 'Battleship War Multiplayer', reason: 'Batalha naval multiplayer: afunde a frota inimiga e colete pontos para melhorias.' },
      { title: 'Battleships Pirates', reason: 'Batalha naval com tema de piratas: afunde os navios rivais e ache os tesouros.' },
      { title: '8 Ball Pool Multiplayer', reason: 'Sinuca 8 ball com níveis e mesas exclusivas.' },
      { title: 'Billiard Classic', reason: 'Sinuca clássica contra o tempo: encaçape tudo o mais rápido que conseguir.' },
    ],
    faqs: [
      { question: 'Quais jogos de xadrez online grátis tem no navegador?', answer: 'Chess 2D, Chess 3D, Chess Challenges, Chess Mania, Chess Master 3D e Dark Chess abrem no navegador pelo GamePix. Os da lista são contra o computador ou quebra-cabeças; confira na tela se há modo contra outro jogador.' },
      { question: 'Existe jogo de dama para jogar contra amigos online?', answer: 'O Angry Checkers permite enfrentar um jogador aleatório pela internet. As outras versões de dama da lista são contra o computador.' },
      { question: 'Qual jogo de tabuleiro tem partida local para dois?', answer: 'O Classic Backgammon tem modo local contra um amigo no mesmo aparelho. Para outros jogos de dois no mesmo teclado, veja a lista de jogos para 2 jogadores no mesmo teclado.' },
      { question: 'Qual xadrez é melhor para iniciantes?', answer: 'O Chess 2D, porque mostra os movimentos válidos em verde. Depois de aprender as peças, o Chess Mania ajuda a treinar estratégia.' },
    ],
    categories: ['estrategia', 'puzzle', 'esporte'],
    relatedGuides: [
      { href: '/listas/jogos-para-2-jogadores-no-mesmo-teclado', label: 'Jogos para 2 jogadores no mesmo teclado' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
      { href: '/guias/comparativo-jogos-de-navegador', label: 'Comparativo de jogos de navegador' },
    ],
  },
  {
    slug: 'jogos-de-cartas-e-paciencia',
    kicker: 'CARTAS E PACIÊNCIA',
    title: 'Jogos de cartas e paciência para jogar online',
    seoTitle: 'Jogos de paciência, cartas e poker grátis online | Zap Game',
    description: 'Paciência Klondike, Golf, TriPeaks, pirâmide com fotos, poker e jogo de cartas online estilo UNO: paciência e jogos de cartas grátis no navegador.',
    image: '/brand/guide-quick-sessions.webp',
    intro: [
      'Jogo de cartas é a opção de quem quer passar o tempo sem pressa e sem obrigação de jogar com ninguém. Esta lista reúne as paciências mais jogadas no navegador, o Klondike (o “solitário” que veio no Windows), o Golf, o TriPeaks e variações mais difíceis, além de poker com cartinhas de banana e o jogo online DUO, que é a versão de baralho do estilo UNO.',
      'Todos os títulos são grátis, abrem em segundos e funcionam com mouse ou toque. São ótimos para partidas rápidas entre tarefas e não precisam de conta para começar.',
    ],
    sections: [
      {
        heading: 'Conheça as paciências',
        paragraphs: [
          'Paciência Klondike é o solitário clássico com 52 cartas: organize as colunas em ordem decrescente alternando vermelho e preto, e monte os naipes no topo. O Classic Klondike Solitaire é a versão mais próxima disso.',
          'Golf e Black Hole pedem que você remova as cartas usando a regra de subir ou descer um valor por vez. No TriPeaks, do Autumn Solitaire TriPeaks e do Photo Peaks Solitaire, o desafio é esconder fotos atrás das cartas.',
          'Para quem quer algo mais difícil, o Algerian Solitaire aumenta a pressão sobre o jogador.',
        ],
      },
      {
        heading: 'Cartas online e poker',
        paragraphs: [
          'O DUO With Friends é descrito pelo parceiro como uma versão avançada do UNO, com torneios e regras próprias, e permite partidas com outros jogadores pela internet.',
          'O Banana Poker é um poker ilustrado com personagens banana. Ele usa apenas o tema do jogo, sem dinheiro real: é grátis e só para diversão.',
        ],
      },
      {
        heading: 'Jogos de memória e baralho mágico',
        paragraphs: [
          'Se você quer um jogo de cartas mais leve para crianças, os jogos de memória, como Card Memory Match, pedem para virar as cartas e achar os pares. O Battle Card Monster traz batalhas com cartas colecionáveis.',
        ],
      },
    ],
    games: [
      { title: 'Classic Klondike Solitaire', reason: 'A paciência clássica de 52 cartas, igual à do Windows, para jogar no navegador.' },
      { title: 'Classic Golf Solitaire Card Game', reason: 'Paciência Golf: remova todas as cartas da grade e ganhe o máximo de rodadas.' },
      { title: 'Black Hole Solitaire', reason: 'Variação parecida com Golf e TriPeaks: leve todas as cartas até o buraco negro.' },
      { title: 'Autumn Solitaire TriPeaks', reason: 'TriPeaks clássico ou 100 níveis de outono para destravar.' },
      { title: 'Photo Peaks Solitaire', reason: 'TriPeaks com fotos escondidas: revele a imagem completando a paciência.' },
      { title: 'Algerian Solitaire', reason: 'Paciência difícil, para quem já domina as variações mais simples.' },
      { title: 'DUO With Friends - Multiplayer Card Game', reason: 'Cartas online no estilo UNO, com torneios e regras próprias.' },
      { title: 'Banana Poker', reason: 'Poker ilustrado com tema de banana: grátis, sem dinheiro real.' },
      { title: 'Card Memory Match', reason: 'Jogo de memória com cartas: vire e encontre todos os pares.' },
      { title: 'Card Match', reason: 'Encontre os pares de cartas usando a memória, com efeitos sonoros.' },
      { title: 'Battle Card Monster', reason: 'Batalha com cartas colecionáveis: escolha quinze cartas e enfrente o rival.' },
    ],
    faqs: [
      { question: 'Qual jogo de paciência grátis tem no navegador?', answer: 'O Classic Klondike Solitaire é a paciência clássica. Golf, Black Hole, TriPeaks (Autumn e Photo Peaks) e Algerian Solitaire são variações também grátis.' },
      { question: 'Dá para jogar UNO online grátis?', answer: 'O DUO With Friends é um jogo de cartas no estilo UNO com partidas online, descrito pelo parceiro. Confirme as opções de sala e convite na tela inicial.' },
      { question: 'A paciência Klondike funciona no celular?', answer: 'Sim, a maioria das paciências da lista usa arrastar ou tocar nas cartas e funciona bem no celular.' },
      { question: 'Os jogos de poker da lista envolvem dinheiro?', answer: 'Não. O Banana Poker é um jogo ilustrado, só para diversão. O Zap Game não oferece apostas com dinheiro real.' },
    ],
    categories: ['puzzle', 'casual', 'estrategia'],
    relatedGuides: [
      { href: '/listas/jogos-de-xadrez-e-tabuleiro', label: 'Jogos de xadrez e tabuleiro' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
      { href: '/guias/tema/jogos-de-navegador-no-celular', label: 'Jogos de navegador no celular' },
    ],
  },
  {
    slug: 'jogos-de-terror-e-backrooms',
    kicker: 'TERROR E BACKROOMS',
    title: 'Jogos de terror, Backrooms e zumbis grátis no navegador',
    seoTitle: 'Jogos de terror e Backrooms grátis no navegador | Zap Game',
    description: 'Backrooms, impostor estilo Among Us, sobrevivência contra zumbis e desafios inspirados em Squid Game: jogos de terror e susto grátis para jogar online, sem instalar.',
    image: '/brand/category-acao.webp',
    intro: [
      'Labirintos amarelos sem fim, corredores do Backrooms, monstros perseguindo atrás de você, zumbis e desafios de eliminação: esta lista reúne os jogos de terror e susto que mais bombam no navegador, todos grátis e sem instalar nada.',
      'Tem de tudo: corrida infinita 3D fugindo de monstros nas Backrooms, jogo de impostor com até 10 jogadores, sobrevivência contra ondas de zumbis em 3D, 2048 com personagens de FNAF no lugar dos números e fases inspirados no clima de Squid Game.',
      'Aviso importante: nenhum título é o Five Nights at Freddy’s, o Granny, o Poppy Playtime ou o Squid Game oficial. São jogos independentes, distribuídos pelo GamePix e pelo GameMonetize. Alguns usam temas inspirados nessas séries, mas cada um tem suas próprias regras. Os sustos são de desenho animado, mas a tensão de perseguição é real.',
    ],
    sections: [
      {
        heading: 'Backrooms: a febre do labirinto infinito',
        paragraphs: [
          'A lenda das Backrooms virou jogo. Em Backrooms: Panic Run, você corre por 12 níveis em 3D, pulando e deslizando para escapar de monstros. Backrooms Skibidi Escape é um jogo de terror em que a missão é fugir do Skibidi Toilet pelos corredores.',
          'Se você prefere enfrentar do que fugir, Backrooms Skibidi Shooter coloca você atirando para abrir caminho por salas infinitas. E Backrooms: Abandoned Reality mistura exploração e mistério em um labirinto de salas interligadas.',
        ],
      },
      {
        heading: 'Jogo de impostor no estilo Among Us',
        paragraphs: [
          'Among SPIDER AT EASTER é a opção mais completa: o parceiro descreve partidas online ou por WiFi local para 4 a 10 jogadores, com tarefas e um impostor. Dá para jogar com os amigos do mesmo jeito que no Among Us original.',
          'Among at Easter leva a ideia para uma versão solo: você no papel do impostor. Jogos com “Among” no nome nem sempre são de impostor: muitos são plataformas com robôs. Os da lista aqui são os que realmente seguem a mecânica de dedução ou perseguição.',
        ],
      },
      {
        heading: 'Zumbis e desafios de eliminação',
        paragraphs: [
          'Para quem gosta de tiro, a lista tem Zombie Frontier 3D, Zombie Survival 3D e Zombie Tower Evolution, com agentes, armas e ondas de zumbis em 3D. Para quem gosta de ponto e mira, 2048 FNAF troca os números por personagens de Five Nights at Freddy’s.',
          '456 Survival Squid Challenge e Squid Game Mission Revenge trazem fases de desafio inspiradas na série Squid Game, com obstáculos e missões para completar.',
        ],
      },
    ],
    games: [
      { title: 'Backrooms: Panic Run', reason: 'Corrida infinita 3D nas Backrooms: 12 níveis, pule, deslize e fuja dos monstros.' },
      { title: 'Backrooms Skibidi Escape', reason: 'Terror nas Backrooms: corra pelo labirinto com o Skibidi Toilet atrás de você.' },
      { title: 'Backrooms Skibidi Shooter', reason: 'Atire para atravessar salas infinitas cheias de Skibidi Toilets.' },
      { title: 'Backrooms: Abandoned Reality', reason: 'Exploração e mistério em um labirinto de salas interligadas.' },
      { title: 'Among SPIDER AT EASTER', reason: 'Jogo de impostor para 4 a 10 jogadores, online ou por WiFi local.' },
      { title: 'Among at Easter', reason: 'Versão solo: jogue no papel do impostor.' },
      { title: 'Among Zombie', reason: 'Sobreviva sozinho em uma floresta escura cheia de zumbis.' },
      { title: '2048 FNAF', reason: 'O 2048 com personagens de Five Nights at Freddy’s no lugar dos números.' },
      { title: '456 Survival Squid Challenge', reason: 'Desafios de sobrevivência inspirados em Squid Game.' },
      { title: 'Squid Game Mission Revenge', reason: 'Missão quase impossível, no clima da série de desafios.' },
      { title: 'Zombie Frontier 3D: Last Survivor', reason: 'Tiro 3D com seis agentes, carros explosivos e zumbis mutantes.' },
      { title: 'Zombie Survival 3D: Last Stand Shooter', reason: 'Tiro 3D com câmera inclinada, movimentação e mira separadas.' },
      { title: 'Zombie Tower Evolution', reason: 'Defenda o telhado contra zumbis que sobem por quatro caminhos.' },
      { title: 'Biozombie Outbreak', reason: 'Tiroteio em ruas urbanas tomadas por zumbis.' },
      { title: 'Call of Ops 3 Zombies', reason: 'Tiro contra zumbis com física e várias armas.' },
      { title: 'City of the Dead Zombie Shooter', reason: 'Arcade shooter para quem quer ser caçador de zumbis na cidade.' },
      { title: 'Boomer Zombie', reason: 'Passe cada fase eliminando zumbis, dá para chamar os amigos.' },
      { title: '8Bit Venom', reason: 'Um herói assustador de pixel pulando de parede em parede.' },
    ],
    faqs: [
      { question: 'Tem Five Nights at Freddy’s grátis no navegador?', answer: 'O FNAF oficial não é grátis no navegador. O mais próximo é o 2048 FNAF, um quebra-cabeça com personagens da série, ou os jogos de terror da lista.' },
      { question: 'Qual jogo é parecido com Squid Game?', answer: '456 Survival Squid Challenge e Squid Game Mission Revenge têm desafios inspirados na série. Nenhum é oficial.' },
      { question: 'Dá para jogar Among Us online com amigos no navegador?', answer: 'Among SPIDER AT EASTER tem partidas online ou por WiFi local para 4 a 10 jogadores, segundo o parceiro. Confirme as opções na tela inicial.' },
      { question: 'Os jogos de terror funcionam no celular?', answer: 'A maioria dos jogos desta lista tem controle por toque ou teclas simples e funciona no celular. Os de tiro 3D são melhores com mouse.' },
    ],
    categories: ['acao', 'aventura', 'arcade'],
    relatedGuides: [
      { href: '/listas/parecidos-com-roblox', label: 'Jogos parecidos com Roblox' },
      { href: '/listas/jogos-online-e-io', label: 'Jogos .io e multiplayer online' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
    ],
  },
  {
    slug: 'jogos-retro-arcade-anos-80-e-90',
    kicker: 'RETRÔ · ANOS 80 E 90',
    title: 'Jogos retrô dos anos 80 e 90 para jogar online',
    seoTitle: 'Jogos retrô dos anos 80 e 90 grátis online | Zap Game',
    description: 'Snake, Space Invaders, quebra-blocos, tanques, pinball, Tetris e tiro arena: jogos retrô de fliperama e do computador antigo, grátis e sem instalar, no navegador.',
    image: '/brand/category-arcade.webp',
    intro: [
      'Quem viveu os anos 80 e 90 lembra do fliperama com moedas, do Space Invaders no Atari e do Snake no celular antigo. Esta lista traz esses clássicos de volta, sem precisar de emulador, instalação ou controle especial: é só abrir e jogar.',
      'Tem Snake em várias versões, defesa contra invasores do espaço, quebra-blocos estilo Arkanoid, tanques de guerra, pinball, Tetris de chocolate e até um tiro em primeira pessoa em arena retrô. Também estão os jogos clássicos originais do Zap Game, como o 2048 e o HexGL, que homenageiam a época.',
      'Todos são jogos independentes e grátis, distribuídos pelo GamePix, pelo GameMonetize ou hospedados pelo próprio Zap Game.',
    ],
    sections: [
      {
        heading: 'Por onde começar',
        paragraphs: [
          'Se você jogou Snake no Nokia, comece pelo Classic Snake HTML5: a cobra come, cresce e não pode bater na parede nem em si mesma. O Coin Snake é a versão infinita, e o Color Snake DX troca a comida por estrelas.',
          'No clima do fliperama, o Classic Space Invader é a defesa clássica da nave. Para quebrar tijolos, Brick Breaker Retro e Brick Breaker Classic Arcade Fun seguem a fórmula do Arkanoid: rebater a bola e limpar o campo.',
        ],
      },
      {
        heading: 'Os clássicos e seus clones',
        paragraphs: [
          'Muitos desses jogos usam nomes famosos, mas não são as versões oficiais: o Space Invaders oficial é da Taito, e o Tetris oficial é da The Tetris Company. Os títulos da lista são inspirados nos clássicos, feitos por estúdios independentes.',
        ],
      },
      {
        heading: 'Para quem tem PC fraco',
        paragraphs: [
          'A vantagem do retrô é que quase tudo roda em qualquer computador. Se o seu PC trava em jogos 3D modernos, estes jogos funcionam sem esforço.',
        ],
      },
    ],
    games: [
      { title: 'Classic Snake HTML5', reason: 'O Snake retrô em HTML5, para computador e celular.' },
      { title: 'Coin Snake', reason: 'Cobra infinita coletando o máximo de moedas de ouro.' },
      { title: 'Color Snake DX', reason: 'Cobra que come estrelas para fazer pontos.' },
      { title: 'Classic Space Invader', reason: 'Defenda a nave contra a invasão espacial, no estilo fliperama.' },
      { title: 'Brick Breaker Retro', reason: 'Quebra-blocos retrô: rebata a bola e vença todos os níveis.' },
      { title: 'Brick Breaker Classic Arcade Fun', reason: 'Arkanoid clássico para todas as idades: destrua os tijolos e avance.' },
      { title: 'Brick Breaker Endless', reason: 'Quebra-blocos de neon com modo sem fim.' },
      { title: 'Brick Breaker Unicorn', reason: 'Quebra-blocos clássico com visual de unicórnio.' },
      { title: 'Classic Tank Wars Extreme HD', reason: 'Tanques de guerra no clima dos fliperamas antigos.' },
      { title: 'Casual Pinball Game', reason: 'Pinball clássico com visual moderno.' },
      { title: 'Bricks \'n\' Balls Pinball', reason: 'Pinball misturado com Breakout.' },
      { title: 'Chocolate Tetris Game', reason: 'Tetris com peças de chocolate para encaixar.' },
      { title: 'Classic Arena Shooter', reason: 'Tiro em primeira pessoa em arena retrô contra bots.' },
      { title: '8Bit Venom', reason: 'Plataforma de pixel com herói saltando de parede em parede.' },
      { title: 'Escape Snake Bashir', reason: 'Quebra-cabeça com cobras enfileiradas: solte cada uma na ordem certa.' },
      { title: '15 Puzzle Classic', reason: 'O clássico 15 puzzle de blocos numerados.' },
      { title: 'Classic Master Sudoku', reason: 'Sudoku clássico, o passatempo de jornal.' },
    ],
    faqs: [
      { question: 'Dá para jogar Snake no navegador?', answer: 'Sim. O Classic Snake HTML5 traz o Snake retrô, e o Coin Snake e o Color Snake DX são variações com moedas e estrelas.' },
      { question: 'Tem Space Invaders grátis online?', answer: 'O Classic Space Invader é um jogo inspirado no clássico, mas não é a versão oficial da Taito. Abre no navegador sem instalar.' },
      { question: 'Qual o melhor jogo retrô para PC fraco?', answer: 'Snake, quebra-blocos, pinball e puzzle são leves e rodam em qualquer navegador.' },
      { question: 'Os jogos retrô funcionam no celular?', answer: 'A maioria funciona bem no celular, com toque ou gestos. Os jogos com dois botões na tela, como o Snake, são os mais confortáveis.' },
    ],
    categories: ['arcade', 'puzzle', 'acao'],
    relatedGuides: [
      { href: '/jogos-classicos-online', label: 'Jogos clássicos online do Zap Game' },
      { href: '/guias/tema/jogos-leves-para-pc-fraco', label: 'Jogos para PC fraco' },
      { href: '/listas/jogos-online-e-io', label: 'Jogos .io e multiplayer online' },
    ],
  },
  {
    slug: 'jogos-de-corrida-e-simulador-de-carro',
    kicker: 'CORRIDA E SIMULADORES',
    title: 'Jogos de corrida e simulador de carro grátis online',
    seoTitle: 'Jogos de corrida e simulador de carro grátis | Zap Game',
    description: 'Simulador de carro em mundo aberto, caminhão, ônibus, estacionamento e corrida contra o trânsito: jogos de corrida 3D grátis no navegador, no PC ou celular.',
    image: '/brand/category-corrida.webp',
    intro: [
      'De simulador de carro em cidade aberta até caminhão pesado em estrada de montanha, esta lista reúne os jogos de corrida e de direção mais completos do navegador. Você escolhe entre carro, SUV, picape, caminhão ou ônibus, e joga sem baixar nada.',
      'Para quem gosta de velocidade, há corridas contra o trânsito, de moto com combustível que acaba e de fuga da polícia. Para quem prefere o desafio do simulador, tem Drive Sim 3D com mundo aberto, transportes de carga com reboque e estacionamento milimétrico.',
      'Os jogos são grátis e distribuídos pelo GamePix e pelo GameMonetize. O Neon Corrida, um jogo original do próprio Zap Game, fecha a lista com uma estrada retrô neon de três pistas.',
    ],
    sections: [
      {
        heading: 'Simulador de carro em mundo aberto',
        paragraphs: [
          'O Drive Sim 3D é o mais próximo de um simulador: você escolhe entre carros, SUVs, picapes, caminhões e ônibus e percorre a cidade. Os simuladores de caminhão da lista pedem para engatar o reboque, carregar com guindaste e entregar a carga sem bater.',
        ],
      },
      {
        heading: 'Corrida e fuga',
        paragraphs: [
          'Para partidas rápidas, City Car Rush e Crazy Traffic Racer colocam você contra o trânsito em rodovias, desertos e estradas nevadas. Para quem gosta de moto, o Biker Street cobra combustível: colete bônus antes de acabar.',
        ],
      },
      {
        heading: 'Controles',
        paragraphs: [
          'No computador, a maioria usa as setas ou WASD para dirigir. No celular, botões na tela ou toque. Os simuladores 3D de caminhão têm mais botões e são mais confortáveis no PC.',
        ],
      },
    ],
    games: [
      { title: 'Drive Sim 3D', reason: 'Simulador de direção em mundo aberto com carros, SUVs, picapes, caminhões e ônibus.' },
      { title: 'Truck Rush: City & Offroad', reason: 'Caminhão 3D pela cidade e por estradas de montanha, engatando o reboque.' },
      { title: 'Big Haul: Truck Simulator', reason: 'Caminhão pesado: recolha cargas, siga o GPS e entregue sem danos.' },
      { title: 'Cargo Odyssey: Truck Simulator', reason: 'Mundo aberto: carregue o reboque, planeje a rota e entregue a tempo.' },
      { title: 'Heavy Truck Driving Games 3D', reason: 'Caminhões pesados em cidades, rodovias e rotas difíceis.' },
      { title: 'Truck Simulator: Storm Haul', reason: 'Cargas por cinco cidades sob chuva, neblina e tempestade.' },
      { title: 'City Car Rush Traffic Challenge', reason: 'Rodovias, neve, deserto e cidade: desvie do trânsito e desbloqueie carros.' },
      { title: 'Cargo Truck Driving Transport', reason: 'Caminhões de carga por estradas desafiadoras com curvas.' },
      { title: 'Bus Parking City 3D', reason: 'Simulador de ônibus 3D com níveis de estacionamento cada vez mais difíceis.' },
      { title: 'Classic Limo Car Parking', reason: 'Teste suas habilidades de estacionamento com uma limusine.' },
      { title: 'Crazy Truck', reason: 'Desafio de subir morro com o caminhão certo, no estilo hill climb.' },
      { title: 'Car Parking 3D Merge Puzzle', reason: 'Estacionamento lotado: combine os carros iguais para sair.' },
      { title: 'Biker Street', reason: 'Moto: vá o mais longe possível e colete combustível pelo caminho.' },
      { title: 'Cargo Truck Survival', reason: 'Entregue a carga com segurança sem deixar o caminhão tombar.' },
      { title: 'Car Chase Parking', reason: 'Um mini carro super rápido fugindo da polícia.' },
      { title: 'Crazy Traffic Racer Online', reason: 'Corra contra o trânsito e vença o máximo de corridas.' },
    ],
    faqs: [
      { question: 'Existe simulador de carro grátis no navegador?', answer: 'Sim. O Drive Sim 3D é um simulador em mundo aberto com vários tipos de veículo. Os simuladores de caminhão da lista também são grátis.' },
      { question: 'Qual jogo de corrida 3D é mais leve?', answer: 'Os jogos em 2D, como Crazy Driver e Car RacerZ, são os mais leves. Entre os 3D, comece pelo Drive Sim 3D com a qualidade gráfica baixa.' },
      { question: 'Dá para jogar jogos de corrida no celular?', answer: 'Sim, quase todos têm botões na tela. Os simuladores de caminhão com muitos comandos são mais fáceis no teclado.' },
      { question: 'Tem jogo de estacionamento no navegador?', answer: 'Tem: Bus Parking City 3D, Classic Limo Car Parking, Car Parking 3D Merge Puzzle e Car Chase Parking.' },
    ],
    categories: ['corrida', 'esporte', 'casual'],
    relatedGuides: [
      { href: '/listas/parecidos-com-gta', label: 'Jogos parecidos com GTA' },
      { href: '/jogos/categoria/corrida', label: 'Todos os jogos de corrida' },
      { href: '/guias/tema/jogos-de-navegador-no-celular', label: 'Jogos de navegador no celular' },
    ],
  },
  {
    slug: 'jogos-online-e-io',
    kicker: '.IO · ONLINE · MULTIPLAYER',
    title: 'Jogos .io e multiplayer online grátis no navegador',
    seoTitle: 'Jogos .io e multiplayer online grátis no navegador | Zap Game',
    description: 'Jogos .io, battle royale, jogo de impostor com 10 jogadores, cartas online, sinuca e batalha naval multiplayer: jogos online grátis para jogar com amigos, sem instalar.',
    image: '/brand/guide-multiplayer.webp',
    intro: [
      'Quer jogar online com os amigos, sem instalar jogo nem esperar download? Esta lista reúne os títulos de navegador em que o parceiro descreve partidas com outros jogadores: jogos .io, battle royale, impostor com até 10 jogadores, cartas estilo UNO, sinuca, batalha naval, dardos e boliche.',
      'A regra de ouro é simples: jogo online tem sala, convite, lobby ou entra direto em uma partida com outros jogadores. Quando o jogo só tem “dois jogadores”, geralmente é a mesma tela, sem internet. Cada título abaixo traz o que o parceiro informou.',
      'Os jogos são grátis, abrem em segundos e funcionam no computador e, na maioria, no celular.',
    ],
    sections: [
      {
        heading: 'Jogos .io e battle royale',
        paragraphs: [
          'Os jogos .io são partidas rápidas contra outros jogadores, muitas vezes sem precisar de cadastro. O Cellular War, por exemplo, é descrito como multiplayer online: você é uma célula que come, cresce e come outras células, no estilo clássico dos .io.',
          'No estilo battle royale, Blast Out Battle Royale, Brutal Battle Royale e Brutal Battle Royale 2 pedem para buscar armas, usar veículos e eliminar os rivais até vencer.',
        ],
      },
      {
        heading: 'Jogar com amigos de verdade',
        paragraphs: [
          'Para jogar com amigos em outro aparelho, o Among SPIDER AT EASTER permite partidas online ou por WiFi local para 4 a 10 jogadores. O DUO With Friends tem cartas online no estilo UNO, e o 8 Ball Pool Multiplayer e o Battleship War Multiplayer são duelos contra outros jogadores.',
          'No mesmo aparelho, o Bowling Hero Multiplayer e o Darts Pro Multiplayer permitem jogar com quem está ao seu lado.',
        ],
      },
    ],
    games: [
      { title: 'Cellular War - Online Multiplayer', reason: 'Jogo .io: seja uma célula que come, cresce e devora as outras células online.' },
      { title: 'Cool Cubes IO', reason: 'Jogo .io de cubos: gere triângulos e ataque os outros cubos.' },
      { title: '2029 Catpocalypse.io', reason: 'Jogo .io de sobrevivência em 2029, o ano do apocalipse felino.' },
      { title: 'Battle.io', reason: 'Jogo .io de estratégia: controle suas unidades e destrua os inimigos.' },
      { title: 'Berry Snakes', reason: 'Batalha de cobras online: controle seu avatar de cobra e cresça.' },
      { title: 'Snake Rush 3D', reason: 'Arena 3D de cobras: coma para crescer, cace rivais menores e fuja dos maiores.' },
      { title: 'Blast Out Battle Royale', reason: 'Battle royale: procure armas, use veículo e elimine todos os inimigos.' },
      { title: 'Brutal Battle Royale', reason: 'Battle royale com armas espalhadas pelo mapa.' },
      { title: 'Brutal Battle Royale 2', reason: 'Mapas gerados aleatoriamente com muitas armas para coletar.' },
      { title: 'Buggy - Battle Royale', reason: 'Battle royale de buggy: seja o último a não cair do penhasco.' },
      { title: 'Among SPIDER AT EASTER', reason: 'Impostor para 4 a 10 jogadores, online ou por WiFi local.' },
      { title: 'DUO With Friends - Multiplayer Card Game', reason: 'Cartas online no estilo UNO, com torneios.' },
      { title: '8 Ball Pool Multiplayer', reason: 'Sinuca contra outros jogadores, com sistema de níveis.' },
      { title: 'Battleship War Multiplayer', reason: 'Batalha naval contra outro jogador: afunde a frota inimiga.' },
      { title: 'Angry Checkers', reason: 'Dama contra um jogador aleatório pela internet.' },
      { title: 'Bowling Hero Multiplayer', reason: 'Boliche com amigos no mesmo aparelho ou com jogadores do mundo todo.' },
      { title: 'Darts Pro Multiplayer', reason: 'Dardos contra o computador, contra amigo no mesmo aparelho ou contra jogador de qualquer lugar.' },
      { title: 'Arsenal Online', reason: 'Shooter 2D com modos solo e cooperativo.' },
      { title: 'Call to Action Multiplayer', reason: 'Tiro multiplayer com armas modernas e mapas detalhados.' },
    ],
    faqs: [
      { question: 'Quais são os jogos .io grátis no navegador?', answer: 'Cellular War, Cool Cubes IO, 2029 Catpocalypse.io e Battle.io são os jogos .io da lista. Berry Snakes e Snake Rush 3D são batalhas de cobras online no mesmo estilo.' },
      { question: 'Qual jogo dá para jogar online com amigos?', answer: 'Among SPIDER AT EASTER (4 a 10 jogadores, online ou WiFi local), DUO With Friends (cartas), 8 Ball Pool Multiplayer, Battleship War Multiplayer e Angry Checkers, conforme descrito pelos parceiros.' },
      { question: 'Dá para jogar battle royale no navegador?', answer: 'Sim. Blast Out, Brutal Battle Royale, Brutal Battle Royale 2 e Buggy são jogos de battle royale que abrem no navegador.' },
      { question: 'Preciso criar conta para jogar?', answer: 'Não. Os jogos abrem direto pelo Zap Game. Alguns podem pedir um nome ou apelido na tela inicial.' },
    ],
    categories: ['arcade', 'acao', 'estrategia'],
    relatedGuides: [
      { href: '/guias/tema/jogos-multiplayer-para-amigos', label: 'Multiplayer online: como confirmar' },
      { href: '/listas/jogos-para-2-jogadores-no-mesmo-teclado', label: 'Jogos para 2 jogadores no mesmo teclado' },
      { href: '/listas/parecidos-com-roblox', label: 'Jogos parecidos com Roblox' },
    ],
  },
  {
    slug: 'jogos-famosos-gratis-no-navegador',
    kicker: 'OS FAVORITOS DO POVO',
    title: 'Jogos famosos grátis no navegador: tipo Roblox, Minecraft, GTA, Among Us e mais',
    seoTitle: 'Jogos famosos grátis: tipo Roblox, Minecraft, GTA, Among Us | Zap Game',
    description: 'Os jogos mais buscados e mais famosos, com versões grátis no navegador: tipo Roblox, Minecraft, GTA, Among Us, FNAF, Squid Game e Snake. Sem instalar.',
    image: '/brand/guides-hero.webp',
    intro: [
      'Quais são os jogos mais famosos e mais procurados hoje? Roblox, Minecraft, GTA, Among Us, Five Nights at Freddy’s, Squid Game, Free Fire, Snake, Tetris… A lista é longa, e a maioria exige download ou celular.',
      'Esta página funciona como um mapa: para cada jogo famoso, mostramos a melhor opção grátis que abre no navegador agora, com link para a lista completa daquele estilo. Nenhum desses títulos é o jogo oficial; são jogos independentes, distribuídos pelos parceiros GamePix e GameMonetize, que abrem no PC ou no celular.',
      'Comece pelos favoritos abaixo e use as listas para ir mais fundo em cada estilo.',
    ],
    sections: [
      {
        heading: 'Os favoritos de cada estilo',
        paragraphs: [
          'Gostou de Roblox? Vá para a lista de jogos parecidos com Roblox: obby, parkour e mundos de blocos. Prefere Minecraft? A lista de parecidos com Minecraft tem a série Counter Craft e corridas de mineiro. GTA? A lista de parecidos com GTA traz fuga da polícia, roubo de dinheiro e corridas pela cidade.',
          'Se o que você quer é o clima de Among Us, Five Nights at Freddy’s ou Squid Game, a lista de terror e Backrooms tem impostor com até 10 jogadores, 2048 FNAF e desafios inspirados em Squid Game.',
        ],
      },
      {
        heading: 'Para jogar com amigos ou sozinho',
        paragraphs: [
          'Para jogar com amigos pela internet, veja a lista de jogos .io e multiplayer online. Para jogar no mesmo teclado, a lista de 2 jogadores. E para quem gosta dos clássicos, a lista retrô tem Snake, Space Invaders e quebra-blocos.',
        ],
      },
      {
        heading: 'Os jogos originais do Zap Game',
        paragraphs: [
          'Além dos jogos dos parceiros, o Zap Game hospeda jogos originais de código aberto: Salto na Nuvem, Neon Corrida, Gotas Neon, Asas do Passarinho, Torre Precisa, Peixe Faminto e 2048 Clássico. Eles abrem na própria página e funcionam no PC e no celular.',
        ],
      },
    ],
    games: [
      { title: 'Blockworld Parkour', reason: 'Para quem gosta de Roblox e Minecraft: parkour em mundo de blocos que desaba.' },
      { title: 'Zippy Obby Stage Sprint', reason: 'Estilo Roblox obby: 64 etapas em oito mundos sobre lava.' },
      { title: 'Counter Craft 3', reason: 'Estilo Minecraft: tiro em mapas de blocos com armas e skins.' },
      { title: 'City Cash Race', reason: 'Estilo GTA: pegue o dinheiro, fuja da polícia e faça upgrade no carro.' },
      { title: 'Ball Thief vs Police', reason: 'Estilo GTA em 2D: junte os sacos de dinheiro e desvie dos policiais.' },
      { title: 'Among SPIDER AT EASTER', reason: 'Estilo Among Us: impostor para 4 a 10 jogadores.' },
      { title: '2048 FNAF', reason: 'Para fãs de Five Nights at Freddy’s: o 2048 com os personagens da série.' },
      { title: 'Backrooms: Panic Run', reason: 'A lenda das Backrooms virou corrida 3D fugindo de monstros.' },
      { title: '456 Survival Squid Challenge', reason: 'Estilo Squid Game: desafios de sobrevivência.' },
      { title: 'Classic Snake HTML5', reason: 'O Snake clássico, que todo mundo jogou no celular antigo.' },
      { title: 'Chocolate Tetris Game', reason: 'Tetris com peças de chocolate, o quebra-cabeça mais conhecido do mundo.' },
      { title: 'Drive Sim 3D', reason: 'Simulador de carro em mundo aberto, no estilo GTA na parte de direção.' },
    ],
    faqs: [
      { question: 'Quais jogos famosos tem grátis no navegador?', answer: 'Versões inspiradas em Roblox (obbys e parkour), Minecraft (Counter Craft), GTA (fuga e corrida), Among Us (impostor), FNAF (2048 FNAF), Squid Game (desafios), Snake e Tetris.' },
      { question: 'Esses jogos são os oficiais?', answer: 'Não. São jogos independentes inspirados nas séries famosas. Os oficiais exigem download, compra ou aplicativo.' },
      { question: 'Qual jogo famoso funciona melhor no celular?', answer: 'Snake, 2048 FNAF, quebra-blocos e os jogos de corrida com botões na tela são os mais confortáveis no celular.' },
    ],
    categories: ['arcade', 'acao', 'aventura'],
    relatedGuides: [
      { href: '/listas/parecidos-com-roblox', label: 'Jogos parecidos com Roblox' },
      { href: '/listas/parecidos-com-minecraft', label: 'Jogos parecidos com Minecraft' },
      { href: '/listas/parecidos-com-gta', label: 'Jogos parecidos com GTA' },
      { href: '/listas/jogos-de-terror-e-backrooms', label: 'Jogos de terror e Backrooms' },
      { href: '/listas/jogos-retro-arcade-anos-80-e-90', label: 'Jogos retrô dos anos 80 e 90' },
    ],
  },
  {
    slug: 'jogos-online-para-jogar-com-amigos',
    kicker: 'JOGAR COM AMIGOS',
    title: 'Jogos online para jogar com amigos no navegador',
    seoTitle: 'Jogos online para jogar com amigos grátis | Zap Game',
    description: 'Sinuca, boliche, batalha naval, battle royale e duelos de dois jogadores no mesmo aparelho, tudo grátis no navegador e sem instalar nada.',
    image: '/brand/category-esporte.webp',
    intro: [
      'Procurar jogo para jogar com um amigo costuma terminar em download, criação de conta ou sala cheia. Aqui a ideia é outra: jogos de navegador que abrem em um clique, sem cadastro, e que podem ser divididos com quem está do seu lado ou disputados contra oponentes de outros lugares.',
      'A lista mistura dois tipos de jogo. O primeiro é o multiplayer de verdade: sinuca, boliche e batalha naval em que você enfrenta outras pessoas pela internet, como o próprio nome dos títulos indica. O segundo é o jogo para dois no mesmo aparelho, em que cada jogador usa metade do teclado ou a própria tela, perfeito para quem está no mesmo sofá ou na mesma mesa.',
      'Atenção: alguns títulos chamados multiplayer colocam você contra oponentes controlados pelo computador, não contra pessoas online. Antes de chamar o amigo, abra a ficha do jogo e confira o modo de jogo e os controles descritos nela. Para boliche, a própria descrição do Bowling Hero Multiplayer fala em competir com amigos no mesmo aparelho ou com jogadores do mundo todo.',
      'Comece pelo Billiard Classic se quiser treinar sozinho, teste o 8 Ball Pool Multiplayer para uma partida online rápida e chame alguém para o 12 MiniBattles - Two Players quando a diversão for coletiva. Para mais opções locais, veja também a lista de jogos para 2 jogadores no mesmo teclado.',
    ],
    sections: [
      {
        heading: 'Multiplayer online ou dois no mesmo teclado?',
        paragraphs: [
          'A diferença parece pequena, mas muda a experiência. No multiplayer online você precisa de internet estável e, em alguns casos, espera por outro jogador. No modo local, o jogo começa na hora e a latência é zero, porque os dois estão no mesmo aparelho.',
          'Para jogos locais, um teclado com setas e letras já resolve: um jogador usa as setas, o outro usa WASD ou as teclas indicadas na tela. No celular, muitos títulos colocam controles em cada lado da tela.',
        ],
      },
      {
        heading: 'Dicas para não perder na sinuca e na batalha naval',
        paragraphs: [
          'Na sinuca, a mira importa mais que a força. Mire no ponto de contato da bola alvo com a caçapa e só depois aumente a potência. Na batalha naval, espalhe os tiros em xadrez para cobrir mais área antes de concentrar o fogo nos navios encontrados.',
          'Em battle royale, caia longe do centro no início, pegue arma e munição antes de enfrentar alguém e use o veículo apenas para trocar de área, nunca para entrar em combate.',
        ],
      },
    ],
    games: [
      { title: '8 Ball Pool Multiplayer', reason: 'Sinuca com sistema de níveis que deixa cada partida mais desafiadora.' },
      { title: 'Bowling Hero Multiplayer', reason: 'Boliche para competir com amigos no mesmo aparelho ou com jogadores do mundo todo; escolha entre seis heróis.' },
      { title: 'Battleship War Multiplayer', reason: 'Batalha naval HTML5: afunde os navios do adversário e leve sua frota à vitória.' },
      { title: 'Battle.io', reason: 'Controle suas unidades e destrua os inimigos em uma arena de batalha.' },
      { title: 'Blast Out Battle Royale', reason: 'Procure armas por uma área enorme, use veículo para se locomover e elimine os inimigos para vencer.' },
      { title: 'Brutal Battle Royale 2', reason: 'Campo de batalha gerado aleatoriamente, armas para saquear e inimigos armados para derrotar.' },
      { title: 'Brutal Battle Royale', reason: 'Procure armas pelo mapa e elimine todos os inimigos para ganhar a partida.' },
      { title: '12 MiniBattles - Two Players', reason: 'Doze minijogos físicos para jogar contra um amigo na mesma tela.' },
      { title: '4 Games For 2 Player', reason: 'Quatro jogos diferentes para dois jogadores, um em cada modo.' },
      { title: '2 Players Tanks', reason: 'Dois jogadores, cada um controlando um tanque pelo teclado.' },
      { title: '4 Colors Multiplayer', reason: 'Jogo de cartas estilo Uno contra até três oponentes.' },
      { title: 'Billiard Classic', reason: 'Sinuca clássica para bater o recorde de tempo encaçapando as bolas.' },
      { title: 'Snake Rush 3D', reason: 'Batalha de cobras em arena 3D: coma, cresça e cace rivais menores; jogo hospedado pelo Zap Game.' },
      { title: 'Peixe Faminto', reason: 'Arena de peixes com rivais controlados pelo jogo; coma os menores e fuja dos maiores. Jogo hospedado pelo Zap Game.' },
    ],
    faqs: [
      { question: 'Preciso criar conta para jogar online?', answer: 'Os jogos desta lista abrem direto no navegador, sem cadastro no Zap Game. Alguns títulos do parceiro GamePix podem pedir um nome dentro do próprio jogo; confira na ficha antes de convidar alguém.' },
      { question: 'Dá para jogar com um amigo no mesmo computador?', answer: 'Sim. 12 MiniBattles - Two Players, 4 Games For 2 Player, 2 Players Tanks e o boliche aceitam dois jogadores no mesmo aparelho. Cada um usa uma parte do teclado ou um lado da tela.' },
      { question: 'Os jogos multiplayer funcionam no celular?', answer: 'Vários títulos funcionam em celular e tablet. Em jogos de dois jogadores, a tela dividida fica apertada no celular; para isso, o computador é melhor.' },
      { question: 'Os jogos são grátis?', answer: 'Sim. Os jogos hospedados pelo Zap Game e os distribuídos pelo GamePix e pelo GameMonetize são gratuitos; anúncios podem aparecer dentro do jogo.' },
    ],
    categories: ['esporte', 'ação', 'arcade'],
    relatedGuides: [
      { href: '/listas/jogos-para-2-jogadores-no-mesmo-teclado', label: 'Jogos para 2 jogadores no mesmo teclado' },
      { href: '/listas/jogos-online-e-io', label: 'Jogos online e .io' },
      { href: '/listas/jogos-de-cartas-e-paciencia', label: 'Jogos de cartas e paciência' },
    ],
  },
  {
    slug: 'jogos-leves-para-pc-fraco',
    kicker: 'PC FRACO? SEM PROBLEMA',
    title: 'Jogos leves para PC fraco e notebook simples',
    seoTitle: 'Jogos leves para PC fraco grátis no navegador | Zap Game',
    description: 'Jogos 2D, quebra-cabeças, paciência e arcade que rodam em computador antigo, notebook de escritório ou celular, sem instalar e sem placa de vídeo.',
    image: '/brand/category-puzzle.webp',
    intro: [
      'Nem todo mundo joga num PC gamer. Muita gente usa notebook de trabalho, computador da escola ou celular antigo, e nesses aparelhos jogos 3D pesados travam, esquentam e acabam frustrando. A solução é simples: jogos 2D, de quebra-cabeça e arcade clássico, que foram feitos para rodar com pouca memória e sem placa de vídeo dedicada.',
      'Esta lista reúne títulos leves que abrem direto no navegador. Começa pelos jogos hospedados no próprio Zap Game, feitos para carregar rápido e funcionar no celular com toque, e segue com quebra-cabeças e arcades distribuídos pelo GameMonetize e pelo GamePix. Nenhum deles pede instalação.',
      'Para um PC fraco, três cuidados fazem diferença: feche outras abas antes de jogar, ative o modo de tela cheia do jogo e evite títulos 3D mesmo quando parecem simples, porque a maioria usa WebGL e pesa na placa de vídeo integrada. Os jogos de cartas, paciência, blocos e palavras da lista são os mais seguros nesse ponto.',
      'Se o seu aparelho é um celular, prefira os jogos do Zap Game: todos os hospedados têm controles de toque na tela.',
    ],
    sections: [
      {
        heading: 'Por que jogos 2D rodam melhor em PC antigo',
        paragraphs: [
          'Jogos 2D em canvas desenham apenas sprites e formas simples. Jogos 3D em WebGL precisam enviar modelos e texturas para a placa de vídeo a cada quadro. Em um notebook com vídeo integrado, isso costuma ser o motivo do travamento e do ventilador gritando.',
          'Os jogos desta lista usam canvas ou lógica de tabuleiro, então a carga fica quase toda na CPU e o consumo de memória é baixo.',
        ],
      },
      {
        heading: 'Como deixar qualquer jogo mais leve',
        paragraphs: [
          'Feche abas e programas abertos, especialmente vídeos e chamadas de vídeo. Use um navegador atualizado, porque as versões novas otimizam melhor o canvas. E se o jogo tiver opção de tela cheia ou de qualidade gráfica, prefira a configuração mais simples.',
        ],
      },
    ],
    games: [
      { title: '2048 Clássico', reason: 'Quebra-cabeça de números em canvas, leve e com toque ou setas.' },
      { title: 'Encaixe Clássico (Tetris)', reason: 'Tetris em JavaScript, feito por Jake Gordon, com botões de toque no celular.' },
      { title: 'Torre Infinita', reason: 'Empilhe andares com um toque na tela; gráficos 2D e carregamento rápido.' },
      { title: 'Corrida Retrô', reason: 'Corrida pseudo-3D em canvas 2D, pensada para rodar até em aparelhos simples.' },
      { title: 'Gotas Neon', reason: 'Jogo de combinar gotas sem limite de movimentos.' },
      { title: 'Bolhas em Fusão', reason: 'Solte bolhas no aquário e una as iguais.' },
      { title: 'Snake', reason: 'O clássico da cobrinha em versão de navegador.' },
      { title: 'Breakout', reason: 'Rebata a bola e quebre os blocos.' },
      { title: 'Campo Minado', reason: 'Tabuleiro lógico que roda em qualquer aparelho.' },
      { title: 'Wordle', reason: 'Adivinhe a palavra do dia com poucos recursos.' },
      { title: 'Mahjong Tile Match', reason: 'Combine peças iguais e limpe o tabuleiro.' },
      { title: 'Cozy Pieces: Jigsaw Puzzles', reason: '60 imagens de natureza para montar, sem pressa.' },
      { title: 'Block Puzzle Game', reason: 'Encaixe peças no tabuleiro e complete os desafios.' },
      { title: 'Picture Puzzle Quiz', reason: 'Adivinhe a palavra a partir das imagens.' },
      { title: 'Photo Peaks Solitaire', reason: 'TriPeaks com fotos escondidas; cartas e lógica.' },
      { title: '15 Puzzle Classic', reason: 'O 15 Puzzle de madeira, com blocos numerados.' },
      { title: 'Ball Sort Puzzle', reason: 'Ordene as bolhas coloridas nos tubos.' },
      { title: 'Block Puzzle Merge', reason: 'Blocos para passar o tempo e desafiar o raciocínio.' },
      { title: '8x8 Block Puzzle', reason: 'Tabuleiro 8x8 para montar combinações lógicas.' },
      { title: 'Brick Breaker Classic Arcade Fun', reason: 'Arcade de quebrar tijolos, clássico e leve.' },
      { title: 'Bubble Classic', reason: 'Atire bolhas e forme grupos da mesma cor.' },
      { title: '2D Platformer Coin', reason: 'Plataforma 2D para recolher moedas e passar de fase.' },
      { title: 'Amazing Wording', reason: 'Jogo de palavras por níveis.' },
    ],
    faqs: [
      { question: 'Quais jogos rodam em PC muito fraco?', answer: 'Comece pelos jogos 2D do Zap Game (2048, Tetris, Torre Infinita, Gotas Neon) e pelos quebra-cabeças e paciências da lista. Evite jogos 3D em WebGL se o computador já trava em vídeos.' },
      { question: 'Preciso instalar algo?', answer: 'Não. Todos os jogos da lista abrem no navegador. Basta internet para carregar a página e o jogo.' },
      { question: 'Funciona em notebook de escritório?', answer: 'Na maioria dos casos, sim. Se o jogo travar, feche outras abas, atualize o navegador e tente a tela cheia.' },
      { question: 'Esses jogos são grátis?', answer: 'Sim. Os jogos hospedados pelo Zap Game e os distribuídos pelos parceiros são gratuitos; anúncios podem aparecer dentro do jogo.' },
    ],
    categories: ['puzzle', 'arcade', 'casual'],
    relatedGuides: [
      { href: '/listas/jogar-sem-baixar', label: 'Jogar sem baixar nada' },
      { href: '/listas/jogos-de-cartas-e-paciencia', label: 'Jogos de cartas e paciência' },
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
    ],
  },
  {
    slug: 'jogos-para-passar-o-tempo',
    kicker: 'PASSAR O TEMPO',
    title: 'Jogos para passar o tempo: casuais e rápidos',
    seoTitle: 'Jogos para passar o tempo grátis e rápidos | Zap Game',
    description: 'Clicker, combinar frutas, paciência, mahjong, correr sem parar e quebra-cabeças de um minuto: jogos para passar o tempo no celular ou no PC, sem instalar.',
    image: '/brand/category-casual.webp',
    intro: [
      'Tem aqueles minutos de fila, de ônibus ou de pausa no trabalho em que dá para jogar, mas não dá para começar uma partida de duas horas. Para isso existem os jogos casuais: começam na hora, explicam a regra em uma tela e deixam você parar quando quiser sem perder progresso.',
      'A lista abaixo é dividida por tipo de vontade. Quer relaxar? Mahjong, paciência e quebra-cabeça de fotos. Quer algo viciante e simples? Clicker e jogo de combinar frutas. Quer adrenalina de um minuto? Corridas infinitas em que a regra é não bater em nada.',
      'Todos os jogos abrem direto no navegador, sem instalar aplicativo. Os jogos hospedados pelo Zap Game (2048 Clássico, Gotas Neon, Bolhas em Fusão, Torre Infinita) carregam rápido e têm controles de toque para o celular. Os demais são distribuídos pelo GameMonetize e pelo GamePix, e a ficha de cada um mostra os controles.',
    ],
    sections: [
      {
        heading: 'Relaxar: paciência, mahjong e quebra-cabeças',
        paragraphs: [
          'Os jogos de cartas e de peças têm regras conhecidas e pouca pressão de tempo. Mahjong Tile Match pede para encontrar peças iguais e limpar o tabuleiro. Autumn Solitaire Tripeaks traz o clássico TriPeaks com fases de outono, e Photo Peaks Solitaire esconde fotos atrás das cartas.',
          'Para quem gosta de montar imagens, Cozy Pieces: Jigsaw Puzzles traz 60 imagens de natureza, e Anya Jigsaw Puzzle Frenzy testa a percepção visual com peças deslizantes.',
        ],
      },
      {
        heading: 'Viciante e simples: clicker e combinar frutas',
        paragraphs: [
          'No BananaCAT Clicker o objetivo é tocar e acumular. Em Fruit Merge Island: Watermelon Drop você solta frutas em uma ilha e combina nove tipos até chegar à melancia gigante. São jogos de partidas curtas que rendem vários minutos sem esforço.',
          'Sugar Fiesta Match 3 segue o estilo match-3 com 100 fases: troque doces, forme linhas de três ou mais e crie peças especiais.',
        ],
      },
      {
        heading: 'Adrenalina de um minuto: corridas infinitas',
        paragraphs: [
          'Retry Run Game é uma corrida rápida em que você desvia de obstáculos e tenta sobreviver o máximo possível. Salto na Nuvem e Asas do Passarinho, do Zap Game, seguem a mesma ideia: um toque e o recorde pessoal.',
        ],
      },
    ],
    games: [
      { title: '2048 Clássico', reason: 'Junte números iguais e tente chegar ao 2048. Jogo hospedado pelo Zap Game.' },
      { title: 'Gotas Neon', reason: 'Alinhe gotas, crie combos e jogue sem limite de movimentos.' },
      { title: 'Bolhas em Fusão', reason: 'Solte e una bolhas no aquário sem deixar a pilha chegar ao topo.' },
      { title: 'Torre Infinita', reason: 'Solte andares com um toque e empilhe a torre mais alta.' },
      { title: 'Salto na Nuvem', reason: 'Pule de plataforma em plataforma e bata o recorde de altura.' },
      { title: 'Asas do Passarinho', reason: 'Toque na hora certa para atravessar os obstáculos.' },
      { title: 'BananaCAT Clicker', reason: 'Clicker fofo: toque e acumule progresso.' },
      { title: 'Fruit Merge Island: Watermelon Drop', reason: 'Combine nove tipos de fruta até formar uma melancia gigante.' },
      { title: 'Sugar Fiesta Match 3', reason: 'Match-3 com 100 fases, peças especiais e combinações.' },
      { title: 'Mahjong Tile Match', reason: 'Encontre peças idênticas e limpe o tabuleiro em cada fase.' },
      { title: 'Alien Mahjong', reason: 'Mahjong de três níveis com modo bomba para desbloquear peças.' },
      { title: 'Advent Mahjong', reason: 'Mahjong de conectar peças com clima de Natal.' },
      { title: 'Autumn Solitaire Tripeaks', reason: 'TriPeaks clássico ou 100 fases de outono.' },
      { title: 'Photo Peaks Solitaire', reason: 'Paciência TriPeaks com fotos escondidas.' },
      { title: 'Black Hole Solitaire', reason: 'Paciência no estilo TriPeaks e golf.' },
      { title: 'Cozy Pieces: Jigsaw Puzzles', reason: '60 imagens de natureza para montar no seu ritmo.' },
      { title: 'Anya Jigsaw Puzzle Frenzy', reason: 'Quebra-cabeça de peças deslizantes para testar a percepção.' },
      { title: 'Retry Run Game', reason: 'Corrida rápida: desvie de obstáculos e sobreviva o máximo possível.' },
      { title: 'Escape Snake Bashir', reason: 'Deslize as cobras na ordem certa até soltar todas do tabuleiro.' },
      { title: 'Cube Puzzle Bashir', reason: 'Gire e combine peças de cubo com o padrão de cada fase.' },
      { title: 'Gem Loop Puzzle', reason: 'Blocos numerados que liberam formigas para desenhar imagens pixeladas.' },
      { title: 'Penguin Rescue: Ice Block Puzzle', reason: 'Tabuleiro 8x8 para resgatar filhotes de pinguim.' },
      { title: '100 Doors Escape Puzzle', reason: 'Encontre objetos e resolva enigmas para abrir as portas.' },
      { title: 'Flower Puzzle Game', reason: 'Quebra-cabeças relaxantes com elementos coloridos.' },
    ],
    faqs: [
      { question: 'Qual jogo para passar o tempo não tem tempo de partida?', answer: '2048 Clássico, Gotas Neon, Cozy Pieces: Jigsaw Puzzles e BananaCAT Clicker não limitam a duração da sessão; você para quando quiser.' },
      { question: 'Dá para jogar no celular?', answer: 'Sim. Os jogos do Zap Game têm controles de toque; os demais foram feitos para celular ou PC, e a ficha mostra o controle usado.' },
      { question: 'Os jogos salvam progresso?', answer: 'Alguns salvam o recorde no próprio navegador, como 2048 Clássico. Em outros, o progresso fica no jogo; a ficha de cada título informa quando aplicável.' },
      { question: 'Os jogos são grátis?', answer: 'Sim, todos os jogos da lista são gratuitos; anúncios podem aparecer dentro do jogo.' },
    ],
    categories: ['casual', 'puzzle', 'arcade'],
    relatedGuides: [
      { href: '/guias/jogos-para-partidas-curtas', label: 'Jogos para partidas curtas' },
      { href: '/listas/jogos-de-cartas-e-paciencia', label: 'Jogos de cartas e paciência' },
      { href: '/listas/jogos-leves-para-pc-fraco', label: 'Jogos leves para PC fraco' },
    ],
  },
  {
    slug: 'jogar-sem-baixar',
    kicker: 'SEM BAIXAR NADA',
    title: 'Jogar sem baixar: jogos que abrem direto no navegador',
    seoTitle: 'Jogar sem baixar e sem instalar: jogos grátis online | Zap Game',
    description: 'Como jogar sem baixar nada: centenas de jogos que abrem no navegador do PC ou do celular, sem instalação, sem cadastro e sem ocupar espaço no aparelho.',
    image: '/brand/category-arcade.webp',
    intro: [
      'Baixar jogo ocupa espaço, pede permissão e às vezes traz programa indesejado. Por isso cada vez mais gente procura jogos que rodam direto no navegador, sem instalar nada. É o que os sites de jogos fazem há anos: você abre o link, o jogo carrega e começa a jogar em segundos.',
      'O Zap Game reúne mais de 1.600 jogos assim. Todos abrem no navegador do computador, do celular ou do tablet, sem aplicativo. Os jogos originais e de código aberto são hospedados no próprio site, e os demais são distribuídos por parceiros como GamePix e GameMonetize.',
      'Nesta lista estão os jogos mais procurados para jogar sem baixar: clássicos de arcade como o quebra-tijolos e o Bubble, sinuca e paciência, corridas 2D e 3D, plataformas e batalhas de um minuto. Se você chegou buscando um jogo específico, use a busca do site; se quiser explorar, comece pelas categorias.',
      'Uma dica: adicione o site aos favoritos ou crie um atalho na tela inicial do celular. Assim o jogo fica a um toque de distância, sem instalar nada.',
    ],
    sections: [
      {
        heading: 'Como funciona um jogo que abre no navegador',
        paragraphs: [
          'Esses jogos usam HTML5, Canvas e às vezes WebGL, tecnologias que qualquer navegador moderno entende. O site envia os arquivos do jogo, o navegador executa e o jogo roda no seu aparelho. Nada fica instalado: ao fechar a aba, o jogo some da memória.',
          'Isso também significa que o jogo depende da conexão para carregar. Em internet lenta, prefira os jogos hospedados pelo Zap Game, que costumam ser mais leves.',
        ],
      },
      {
        heading: 'Jogo sem baixar funciona no celular?',
        paragraphs: [
          'Sim. Os navegadores de celular rodam os mesmos jogos, com controles de toque na tela. Para melhor experiência, gire o aparelho na horizontal quando o jogo for horizontal e use o modo de tela cheia quando disponível.',
        ],
      },
    ],
    games: [
      { title: '2048 Clássico', reason: 'Quebra-cabeça de números que abre em um clique, com toque ou setas.' },
      { title: 'Encaixe Clássico (Tetris)', reason: 'Tetris no navegador, com controles de toque no celular.' },
      { title: 'Corrida Retrô', reason: 'Corrida de carro pseudo-3D com curvas e trânsito.' },
      { title: 'Torre Infinita', reason: 'Empilhe andares com um toque.' },
      { title: 'Neon Corrida', reason: 'Estrada retrô em três pistas para desviar do trânsito.' },
      { title: 'Brick Breaker Classic Arcade Fun', reason: 'Quebre tijolos e passe de fase no clássico arcade.' },
      { title: 'Brick Breaker Retro', reason: 'Versão retrô do quebra-tijolos com vários níveis.' },
      { title: 'Bubble Classic', reason: 'Atire bolhas e forme grupos da mesma cor.' },
      { title: '8 Ball Pool Multiplayer', reason: 'Sinuca online com sistema de níveis.' },
      { title: 'Billiard Classic', reason: 'Sinuca para treinar e bater recorde de tempo.' },
      { title: 'Autumn Solitaire Tripeaks', reason: 'Paciência TriPeaks com 100 fases.' },
      { title: '15 Puzzle - Collect a picture', reason: 'O 15 Puzzle com imagem para completar.' },
      { title: 'Ball Sort - Color Puzzle Game', reason: 'Ordene as bolhas coloridas nos tubos.' },
      { title: 'Blocks Puzzle', reason: 'Monte linhas com blocos e some pontos.' },
      { title: 'Balls vs Bricks', reason: 'Mire as bolas para destruir os tijolos.' },
      { title: 'Brick Together', reason: 'Empurre blocos para juntar os da mesma cor.' },
      { title: 'Airplane Puzzles', reason: 'Arraste as peças até a posição certa.' },
      { title: 'Blocks Stack Puzzle', reason: 'Quebra-cabeça de empilhar blocos para treinar o raciocínio.' },
      { title: '2D Platformer Coin', reason: 'Plataforma 2D: recolha moedas e passe de fase.' },
      { title: 'Blast Out Battle Royale', reason: 'Battle royale de navegador com armas e veículos.' },
      { title: 'Brutal Battle Royale 2', reason: 'Mapa aleatório, armas para saquear e inimigos armados.' },
      { title: 'Battle.io', reason: 'Comande unidades e destrua os inimigos.' },
    ],
    faqs: [
      { question: 'Existe jogo para jogar sem baixar nada?', answer: 'Sim. Todos os jogos do Zap Game abrem no navegador, sem instalar aplicativo. É só abrir a página e tocar em jogar.' },
      { question: 'Jogar sem baixar é seguro?', answer: 'Os jogos hospedados pelo Zap Game são de código aberto e ficam no próprio site. Os demais vêm de parceiros de distribuição oficiais, GamePix e GameMonetize, e são exibidos dentro do site.' },
      { question: 'Quanto tempo demora para o jogo abrir?', answer: 'Depende do jogo e da conexão. Os jogos leves do Zap Game costumam abrir em poucos segundos; jogos 3D podem levar mais.' },
      { question: 'Funciona sem internet depois de abrir?', answer: 'Nem sempre. Alguns jogos funcionam offline depois de carregados, mas a maioria precisa de conexão para abrir.' },
    ],
    categories: ['arcade', 'puzzle', 'corrida'],
    relatedGuides: [
      { href: '/listas/jogos-leves-para-pc-fraco', label: 'Jogos leves para PC fraco' },
      { href: '/guias/como-escolher-jogos-de-navegador', label: 'Como escolher um jogo de navegador' },
      { href: '/listas/jogos-para-passar-o-tempo', label: 'Jogos para passar o tempo' },
    ],
  },
  {
    slug: 'jogos-de-ano-novo',
    kicker: 'JOGOS DE ANO NOVO',
    title: 'Jogos de Ano Novo grátis para jogar no navegador',
    seoTitle: 'Jogos de Ano Novo grátis no navegador | Zap Game',
    description: 'Quebra-cabeças, fusões de bolas, looks de festa e uma fuga point-and-click em clima de Ano Novo: 15 jogos grátis que abrem no navegador, sem instalar nada.',
    image: '/brand/category-casual.webp',
    intro: [
      'A virada do ano combina com jogo rápido enquanto a festa não começa: montar uma imagem de inverno, combinar doces, criar o look perfeito para a meia-noite ou tentar escapar de uma enrascada de Ano Novo. Esta lista reúne 15 jogos com esse clima, todos grátis e sem instalar nada.',
      'São títulos independentes distribuídos pelo parceiro GameMonetize, com descrição em português na ficha de cada jogo. Alguns são quebra-cabeças tranquilos para jogar no seu ritmo; outros são partidas de combinar e fundir bolas para somar pontos antes da contagem regressiva.',
      'Comece pelos quebra-cabeças de imagem e pelos jogos de combinar, que funcionam bem em partidas curtas. Se a ideia é entrar no clima da festa, vá direto para os jogos de looks e para a festa da Baby Hazel.',
    ],
    sections: [
      {
        heading: 'Combine, fusione e monte: os quebra-cabeças da virada',
        paragraphs: [
          'New Year Puzzles é o quebra-cabeça clássico de montar imagens: escolha uma cena de inverno, defina a dificuldade e arraste as peças, girando os fragmentos quando precisar. Sort New Year! segue a linha relaxante de juntar três peças idênticas, e New Year Puddings Match troca blocos para combinar três ou mais doces em linhas e cumprir o que cada fase pede.',
          'Quem gosta de somar pontos encontra três jogos de bolas: em Dice Puzzles: New Year e em Merge the New Year: New Year Balls!, você arremessa bolas e conecta as de mesma cor até formar a maior esfera possível; em New Years Balls 2048 in 3D, a lógica é a do 2048, com bolas coloridas caindo e se conectando pela cor.',
        ],
      },
      {
        heading: 'Looks de festa: penteados, roupas e a festa da Baby Hazel',
        paragraphs: [
          'Vários títulos desta lista são sobre se preparar para a festa. Em Fashion New Year New Hairstyles, Adella quer trocar o penteado clássico por uma trança charmosa com acessórios. Em My New Years Sparkling Outfits, as amigas planejam uma festa surpresa e testam looks brilhantes, e em K pop New Years Concert 2 o show começa logo depois da meia-noite e a missão é montar o visual para a plateia.',
          'New Year Party Challenge Dress propõe vestir-se para a virada em estilos de diferentes partes do mundo, enquanto Nutcracker New Years Adventures leva o clima de conto de fadas de inverno — inspirado no balé O Quebra-Nozes — para a criação de looks de duas princesas. Para o público mirim, Baby Hazel New Year Party coloca a personagem para se vestir, arrumar a mesa e ajudar a mamãe nos preparativos, e Baby Hazel New Year Bash embarca rumo ao Castelo de Gelo.',
        ],
      },
      {
        heading: 'Uma pitada de aventura antes da contagem regressiva',
        paragraphs: [
          'Nem só de quebra-cabeça vive a virada. Em New Year Celebration Episode2, um jogo de fuga point-and-click, o Sr. Charles foi celebrar o Ano Novo, ficou preso no caminho e precisa da sua ajuda para encontrar objetos úteis, dicas e quebra-cabeças até escapar.',
          'Já New Year Santa Claus outside the window é um jogo de clique rápido: a virada está chegando, nada está preparado e você precisa correr para deixar tudo pronto — tomando cuidado com o Papai Noel Malvado, que está de olho em cada movimento.',
        ],
      },
    ],
    games: [
      { title: 'New Year Puzzles', reason: 'Quebra-cabeça de montar imagens de inverno e festas: escolha a cena, ajuste a dificuldade e monte peça por peça, girando os fragmentos.' },
      { title: 'Dice puzzles: New year', reason: 'Jogo de conectar bolas em tabuleiro festivo: una as de mesma cor, forme a maior esfera possível e some pontos.' },
      { title: 'New Years Balls 2048 in 3D', reason: 'Estilo 2048 com bolas coloridas em clima de Ano Novo: conecte as de mesma cor, forme a maior esfera e suba no ranking.' },
      { title: 'Fashion New Year New Hairstyles', reason: 'Adella quer trocar o penteado para a festa: crie uma trança bonita e escolha os acessórios do novo visual.' },
      { title: 'Nutcracker New Years Adventures', reason: 'Conto de fadas de inverno inspirado no balé O Quebra-Nozes: crie looks únicos de Ano Novo para duas princesas.' },
      { title: 'K pop New Years Concert 2', reason: 'Depois da meia-noite tem show de K-pop: monte os looks das amigas para arrasar na plateia.' },
      { title: 'My New Years Sparkling Outfits', reason: 'Festa surpresa de Ano Novo: escolha um look brilhante, acessórios combinando e um penteado único para cada amiga.' },
      { title: 'Baby Hazel New Year Party', reason: 'Ajude Baby Hazel a se vestir, arrumar a mesa do jantar e preparar a festa enquanto a mamãe cozinha, sem deixar ninguém esperando.' },
      { title: 'Baby Hazel New Year Bash', reason: 'Cruzeiro rumo ao Castelo de Gelo para celebrar o Ano Novo: atenda aos pedidos da Baby Hazel durante a viagem.' },
      { title: 'Sort New Year!', reason: 'Combinar itens iguais em clima de Ano Novo: junte três peças idênticas e avance por fases quase infinitas.' },
      { title: 'New Year Party Challenge Dress', reason: 'Vista-se para a festa em estilos de diferentes partes do mundo e monte o look perfeito para a virada.' },
      { title: 'Merge the New Year: New Year Balls!', reason: 'Fusão de bolas em cinco linhas: conecte as iguais, forme a maior esfera possível e dispute pontos.' },
      { title: 'New Year Puddings Match', reason: 'Combine três ou mais doces iguais em linhas horizontais ou verticais e colete o que cada fase pede.' },
      { title: 'New Year Santa Claus outside the window', reason: 'A virada está chegando e nada está pronto: clique rápido para preparar tudo, de olho no Papai Noel Malvado.' },
      { title: 'New Year Celebration Episode2', reason: 'Fuga point-and-click: o Sr. Charles ficou preso no caminho da festa; encontre objetos e dicas para escapar.' },
    ],
    faqs: [
      { question: 'Quais são os melhores jogos de Ano Novo para jogar no navegador?', answer: 'Para partidas rápidas de combinar e fundir, comece por Sort New Year!, New Year Puddings Match e pelos jogos de bolas da lista. Para um ritmo tranquilo, New Year Puzzles é o quebra-cabeça de montar imagens. Para entrar no clima da festa, os jogos de looks e a festa da Baby Hazel são as opções mais temáticas.' },
      { question: 'Os jogos de Ano Novo do Zap Game são grátis?', answer: 'Sim. Os jogos distribuídos pelo GameMonetize abrem no navegador sem custo. Anúncios podem aparecer dentro do próprio jogo.' },
      { question: 'Precisa baixar ou instalar algo para jogar?', answer: 'Não. Todos os jogos da lista abrem direto na página, no computador ou no celular. É só abrir a ficha do jogo e tocar em jogar.' },
      { question: 'Os jogos de Ano Novo funcionam no celular?', answer: 'Vários títulos foram publicados para computador e celular, com controles de toque. Abra a ficha de cada jogo para ver os controles; em dúvida, feche outras abas antes de testar.' },
      { question: 'A lista de Ano Novo vale só para a virada do ano?', answer: 'A lista fica no ar depois da virada: os jogos continuam disponíveis no Zap Game e podem ser redescobertos a cada fim de ano. O clima de inverno e de festas funciona em qualquer época para quem gosta de quebra-cabeças e jogos de looks.' },
    ],
    categories: ['casual', 'puzzle', 'arcade'],
    relatedGuides: [
      { href: '/listas/jogos-para-passar-o-tempo', label: 'Jogos para passar o tempo' },
      { href: '/listas/jogar-sem-baixar', label: 'Jogar sem baixar nada' },
      { href: '/listas/jogos-leves-para-pc-fraco', label: 'Jogos leves para PC fraco' },
    ],
  },
]
export const growthHubBySlug = new Map(growthHubs.map((hub) => [hub.slug, hub]))

export function normalizeGameTitle(value: string) {
  return value
    .replace(/&amp;/g, ' and ')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export type HubResolvableGame = { title: string; slug: string; imageUrl: string; source: string }

/**
 * Resolves a hub pick against the live feeds, preferring GameMonetize records
 * that already carry a PT-BR description, then GamePix. Returns null when the
 * game is no longer offered, so the hub simply hides that line.
 */
export function resolveHubGames<T extends HubResolvableGame>(
  picks: readonly GrowthHubGame[],
  feeds: ReadonlyArray<readonly HubResolvableGame[]>,
) {
  return picks.flatMap((pick) => {
    const wanted = normalizeGameTitle(pick.title)
    for (const feed of feeds) {
      const game = feed.find((candidate) => normalizeGameTitle(candidate.title) === wanted)
      if (game) return [{ ...pick, game: game as T }]
    }
    return []
  })
}

const categoryHubFallback: Record<string, string> = {
  acao: 'parecidos-com-gta',
  arcade: 'parecidos-com-roblox',
  aventura: 'parecidos-com-minecraft',
  casual: 'jogos-para-2-jogadores-no-mesmo-teclado',
  corrida: 'parecidos-com-gta',
  esporte: 'jogos-para-2-jogadores-no-mesmo-teclado',
  estrategia: 'jogos-de-xadrez-e-tabuleiro',
  plataforma: 'parecidos-com-roblox',
  puzzle: 'jogos-de-cartas-e-paciencia',
}

const titleHubRules: Array<{ pattern: RegExp; slug: string }> = [
  { pattern: /\b(new year|ano novo)\b/, slug: 'jogos-de-ano-novo' },
  { pattern: /\b(obby|parkour)\b/, slug: 'parecidos-com-roblox' },
  { pattern: /\b(chess|xadrez|checkers|dama|backgammon|gam[aã]o|mahjong|domino|ludo|aeroplane|battleship)\b/, slug: 'jogos-de-xadrez-e-tabuleiro' },
  { pattern: /\b(solitaire|paci[eê]ncia|tripeaks|tripeaks|poker|card|carta)\b/, slug: 'jogos-de-cartas-e-paciencia' },
  { pattern: /\b(craft|minecraft|blocky|blockminer|blockworld)\b/, slug: 'parecidos-com-minecraft' },
  { pattern: /\b(police|cops?|thief|heist|driver|driving|chase|getaway|taxi)\b/, slug: 'parecidos-com-gta' },
  { pattern: /\b(2 player|two player|2 players|for 2)\b/, slug: 'jogos-para-2-jogadores-no-mesmo-teclado' },
]

/** Picks the growth list that best matches a game detail page, for internal links. */
export function hubLinkForGame(title: string, category: string): { href: string; title: string } | null {
  const normalized = ` ${normalizeGameTitle(title)} `
  const slug = titleHubRules.find((rule) => rule.pattern.test(normalized))?.slug ?? categoryHubFallback[category]
  const hub = slug ? growthHubBySlug.get(slug) : undefined
  if (!hub) return null
  return { href: `/listas/${hub.slug}`, title: hub.title }
}
