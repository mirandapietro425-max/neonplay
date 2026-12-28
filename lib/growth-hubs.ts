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
]

export const growthHubBySlug = new Map(growthHubs.map((hub) => [hub.slug, hub]))

export function normalizeGameTitle(value: string) {
  return value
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
