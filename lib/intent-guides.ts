export type IntentGuide = {
  slug: string
  title: string
  description: string
  kicker: string
  intro: string
  sections: Array<{ heading: string; paragraphs: string[] }>
  faqs: Array<{ question: string; answer: string }>
  games: Array<{ title: string; href: string; reason: string }>
  categories?: string[]
}

export const intentGuides: IntentGuide[] = [
  {
    slug: 'jogos-de-navegador-no-celular',
    title: 'Jogos de navegador para jogar no celular',
    description: 'Como escolher jogos de navegador para celular observando proposta, simplicidade e compatibilidade da versão disponível.',
    kicker: 'GUIA PARA CELULAR',
    intro: 'Jogar no celular exige mais do que encontrar um título interessante. Confira duas coisas separadas: se o parceiro lista suporte ao navegador mobile e se as instruções descrevem controles por toque. Uma informação não garante automaticamente a outra.',
    sections: [
      { heading: 'Compatibilidade e controles são coisas diferentes', paragraphs: ['O GamePix lista Basketball Stars, Baby Hazel Bed Time e Body Drop 3D para navegador em computador e celular. Essa informação indica suporte mobile na ficha do parceiro, mas não significa que todos os jogos usem controles táteis da mesma forma.', 'Em Basketball Stars, o parceiro também descreve controles táteis responsivos. Em Baby Hazel Bed Time e Body Drop 3D, as instruções consultadas descrevem cliques ou ações com mouse; por isso, teste a resposta ao toque no seu aparelho antes de continuar.'] },
      { heading: 'Escolhas para começar', paragraphs: ['Basketball Stars é uma opção de basquete com controles táteis descritos pelo parceiro. O modo para duas pessoas, porém, é documentado como local no mesmo teclado do computador; isso não confirma partidas online nem dois celulares conectados.', 'Baby Hazel Bed Time apresenta tarefas casuais e Body Drop 3D usa física e simulação. O GamePix lista os dois para navegador em computador e celular, mas suas instruções consultadas mencionam mouse. Trate-os como opções para testar, não como garantia de que cada comando será confortável em qualquer tela.'] },
      { heading: 'Como testar antes de jogar', paragraphs: ['Abra a ficha e confira o dispositivo indicado pelo parceiro. Depois, inicie a versão externa e veja se os botões, gestos ou controles na tela respondem ao toque. Se o jogo pedir teclado ou mouse e não oferecer alternativa, escolha outro título em vez de insistir em uma experiência que não foi adaptada ao celular.', 'A orientação da tela, a conexão, o navegador e o tamanho do aparelho também podem alterar a experiência. O Zap Game apresenta a informação do parceiro e não garante desempenho idêntico em todos os celulares.'] },
    ],
    faqs: [
      { question: 'Quais jogos de navegador funcionam no celular?', answer: 'O GamePix lista Basketball Stars, Baby Hazel Bed Time e Body Drop 3D para navegador em computador e celular. A página de Basketball Stars também descreve controles táteis; nas outras duas, as instruções consultadas mencionam mouse, então teste a resposta ao toque.' },
      { question: 'Dá para jogar online no celular sem baixar aplicativo?', answer: 'O Zap Game abre a versão oferecida pelo parceiro no navegador. A disponibilidade, os controles e os recursos dependem do jogo e do dispositivo.' },
      { question: 'O modo para dois jogadores de Basketball Stars funciona em celulares diferentes?', answer: 'O parceiro documenta o modo para duas pessoas como local, com o mesmo teclado no computador. Isso não confirma uma partida remota entre celulares.' },
      { question: 'Como saber se um jogo aceita controles por toque?', answer: 'Confira as instruções da ficha e teste os comandos na tela inicial da versão aberta. Uma indicação de suporte mobile não garante que todos os controles estejam adaptados ao toque.' },
    ],
    games: [
      { title: 'Basketball Stars', href: '/jogos/gamepix-basketball-stars-35lbe', reason: 'Basquete com controles táteis documentados; modo para dois usa o mesmo teclado.' },
      { title: 'Baby Hazel Bed Time', href: '/jogos/gamepix-baby-hazel-bed-time-6b1i8', reason: 'Tarefas casuais; parceiro lista mobile, mas as instruções citam mouse.' },
      { title: 'Body Drop 3D', href: '/jogos/gamepix-body-drop-3d-36do1', reason: 'Física e simulação; parceiro lista mobile, mas as instruções citam mouse.' },
    ],
    categories: ['esporte', 'casual', 'puzzle', 'arcade'],
  },
  {
    slug: 'jogos-leves-para-pc-fraco',
    title: 'Jogos de navegador para PC fraco',
    description: 'Critérios para encontrar jogos de navegador mais simples para computadores com recursos limitados.',
    kicker: 'GUIA DE DESEMPENHO',
    intro: 'Um computador mais antigo pode rodar experiências de navegador, mas o resultado depende do jogo, do navegador, da conexão e de outros programas abertos. Por isso, não existe uma lista universal de jogos “garantidos” para qualquer PC.',
    sections: [
      { heading: 'Como reduzir problemas', paragraphs: ['Feche abas que não estão sendo usadas, mantenha o navegador atualizado e teste primeiro jogos com proposta visual mais simples. Se houver travamentos, reduza outras atividades do computador antes de concluir que o jogo não funciona.', 'A ficha do Zap Game identifica a origem e a proposta, mas não substitui um teste no seu equipamento. Configurações do parceiro e atualizações podem alterar o desempenho.'] },
      { heading: 'Boas categorias para começar', paragraphs: ['Arcade, puzzle, esporte e gerenciamento costumam ser boas categorias para uma primeira tentativa porque têm objetivos claros. Ainda assim, a qualidade técnica varia entre títulos e deve ser observada caso a caso.'] },
    ],
    faqs: [
      { question: 'Quais jogos rodam em PC fraco?', answer: 'Não existe garantia para todos os computadores. Teste primeiro jogos de navegador com proposta simples e feche abas e programas que não estiver usando.' },
      { question: 'Existem jogos online leves para computador antigo?', answer: 'Sim, há experiências de navegador que podem exigir menos recursos, mas o resultado depende do navegador, da conexão e da versão do jogo.' },
      { question: 'Como evitar travamentos em jogos de navegador?', answer: 'Mantenha o navegador atualizado, feche outras abas, teste a conexão e observe se o problema acontece em mais de um título.' },
    ],
    games: [
      { title: 'Babel Tower', href: '/jogos/gamepix-babel-tower-45tbr', reason: 'Construção e gerenciamento.' },
      { title: 'Basket Champs', href: '/jogos/gamepix-basket-champs-40307', reason: 'Esporte em formato de campeonato.' },
      { title: 'Amaze Escape', href: '/jogos/gamepix-amaze-escape-am511', reason: 'Puzzle e lógica.' },
    ],
    categories: ['arcade', 'puzzle', 'esporte', 'estrategia'],
  },
  {
    slug: 'jogos-multiplayer-para-amigos',
    title: 'Multiplayer online no navegador: como confirmar',
    description: 'Como reconhecer salas, códigos de convite e partidas online entre dispositivos, sem confundir com jogos locais no mesmo teclado.',
    kicker: 'GUIA MULTIPLAYER ONLINE',
    intro: '“Dois jogadores”, “multiplayer” e “jogar online” não significam necessariamente a mesma coisa. Um jogo pode permitir que duas pessoas dividam o teclado, pode conectar participantes em dispositivos diferentes ou pode colocar uma pessoa contra personagens controlados pelo próprio jogo.',
    sections: [
      { heading: 'O que caracteriza o multiplayer online', paragraphs: ['Para chamar uma partida de multiplayer online entre amigos, procure uma sala, código de convite, link para entrar, lobby ou instruções claras para conectar participantes em dispositivos separados. A página do parceiro também deve explicar como a outra pessoa entra na mesma partida.', 'A simples presença de uma categoria “Dois jogadores” não prova conexão pela internet. Da mesma forma, um jogo que funciona no navegador não necessariamente conecta duas pessoas remotamente.'] },
      { heading: 'Multiplayer local é outra experiência', paragraphs: ['As páginas da GamePix consultadas documentam cinco modalidades locais: Basketball Stars, com partidas de 1 contra 1 ou 2 contra 2 no mesmo teclado; Ragdoll Archers, com duelo 1 contra 1 no mesmo teclado; Basket Slam Dunk 2, com modo local no teclado ou na mesma tela sensível ao toque; Clash Of Empires, com teclas separadas para cada jogador; e Block Head Soccer, com WASD contra as setas. Essas descrições não confirmam salas remotas entre dispositivos.', 'O guia de jogos para jogar com amigos só apresenta links para os títulos cujas fichas também estão disponíveis no catálogo público do Zap Game.'] },
      { heading: 'Quando a informação do parceiro não basta', paragraphs: ['Bomber Friends aparece na categoria “Dois Jogadores” do GamePix, mas a página consultada não explica se a modalidade é local ou online. Por isso, o Zap Game não classifica essa ficha como multiplayer remoto.', 'A página de Among at Easter descreve o jogador no papel de impostor e os demais tripulantes cumprindo tarefas, mas não documenta uma sala ou conexão de outros jogadores humanos. Não é uma recomendação confirmada para uma partida online entre amigos.'] },
      { heading: 'Checklist antes de enviar o convite', paragraphs: ['Confirme se cada pessoa usa seu próprio dispositivo, se há botão para criar ou entrar em uma sala e se o jogo mostra um código, convite ou lista de participantes. Se esses passos não estiverem descritos, trate o modo remoto como não confirmado.', 'Leia também os requisitos e controles exibidos na tela inicial. Atualizações do parceiro podem alterar opções, idioma e disponibilidade.'] },
    ],
    faqs: [
      { question: 'Todo jogo de dois jogadores é multiplayer online?', answer: 'Não. Alguns jogos são locais e usam o mesmo teclado ou dispositivo. Multiplayer online exige uma forma documentada de conectar participantes em dispositivos separados.' },
      { question: 'Basketball Stars permite jogar pela internet com um amigo?', answer: 'A página GamePix consultada documenta o modo de dois jogadores como local, compartilhando o mesmo teclado. Ela não confirma uma partida remota entre dois dispositivos.' },
      { question: 'Quais jogos têm modo local documentado pela GamePix?', answer: 'As páginas consultadas documentam Basketball Stars para 1 contra 1 ou 2 contra 2 no mesmo teclado, Ragdoll Archers para duelo local 1 contra 1, Basket Slam Dunk 2 para duas pessoas no teclado ou na mesma tela sensível ao toque, Clash Of Empires para duelo com controles separados e Block Head Soccer com WASD contra as setas. Esses modos não comprovam conexão entre dispositivos.' },
      { question: 'Bomber Friends é um jogo online para amigos?', answer: 'O GamePix o classifica na categoria “Dois Jogadores”, mas a página consultada não detalha o tipo de conexão. O Zap Game mantém o formato como não confirmado.' },
      { question: 'Como reconhecer uma sala multiplayer online?', answer: 'Procure opções de criar sala, entrar com código, enviar convite ou encontrar outros participantes, com instruções para dispositivos separados.' },
    ],
    games: [],
    categories: [],
  },
  {
    slug: 'jogos-de-esporte-no-navegador',
    title: 'Jogos de esporte para jogar no navegador',
    description: 'Uma seleção editorial de jogos de esporte no navegador, com basquete e critérios para escolher uma partida.',
    kicker: 'GUIA DE ESPORTES',
    intro: 'Jogos esportivos de navegador podem oferecer partidas rápidas, campeonatos ou disputa direta. A melhor escolha depende de você querer uma sessão curta, uma competição por etapas ou uma experiência para dividir com outra pessoa.',
    sections: [
      { heading: 'Partidas rápidas ou campeonato', paragraphs: ['Basketball Stars concentra a proposta em confrontos de basquete. Basket Champs apresenta uma ideia de campeonato. Leia a ficha antes de jogar para entender qual formato combina mais com o tempo que você tem.', 'Os textos editoriais do Zap Game explicam a proposta sem atribuir notas ou estatísticas inventadas. Recursos e modos podem mudar conforme a versão GamePix.'] },
      { heading: 'Como escolher', paragraphs: ['Prefira uma partida rápida quando quiser testar o jogo sem compromisso. Escolha um formato de campeonato quando estiver procurando uma progressão em etapas. Para jogar com amigos, confirme se o modo multiplayer informado pelo parceiro está disponível.'] },
    ],
    faqs: [
      { question: 'Quais jogos de esporte posso jogar no navegador?', answer: 'O catálogo tem opções de basquete como Basketball Stars e Basket Champs, com propostas de confronto e campeonato.' },
      { question: 'Existe jogo de basquete online para jogar com outra pessoa?', answer: 'Basketball Stars tem um modo local documentado para duas pessoas no mesmo teclado; isso não confirma uma partida remota entre dispositivos.' },
      { question: 'Há jogos de esporte sem instalar?', answer: 'As fichas do Zap Game abrem a versão disponibilizada pelo GamePix no navegador, sem afirmar que todos os dispositivos terão a mesma experiência.' },
    ],
    games: [
      { title: 'Basketball Stars', href: '/jogos/gamepix-basketball-stars-35lbe', reason: 'Confronto de basquete.' },
      { title: 'Basket Champs', href: '/jogos/gamepix-basket-champs-40307', reason: 'Competição em formato de campeonato.' },
    ],
    categories: ['esporte'],
  },
]

export const intentGuideBySlug = new Map(intentGuides.map((guide) => [guide.slug, guide]))
