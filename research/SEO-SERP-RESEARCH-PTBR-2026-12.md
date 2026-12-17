# Pesquisa qualitativa de SERP — Zap Game

**Data da pesquisa:** 17/12/2026  
**Mercado:** Brasil · português brasileiro  
**Escopo:** consultas e páginas públicas encontradas para jogos online grátis, multiplayer com amigos, jogos para PC fraco, jogos no celular e categorias de jogos.

> Esta é uma amostra qualitativa de páginas e formatos encontrados na busca. Não é uma medição de posição, volume mensal, CPC ou dificuldade. A ordem em que uma página apareceu na amostra não deve ser interpretada como ranking estável.

## 1. Padrões observados nas páginas encontradas

### Sites de jogos online grátis

Uma página publicada no Dicas Zone e atualizada em 01/12/2026 começa com uma resposta direta e depois compara portais de navegador com lojas de jogos que exigem instalação e conta. A tabela distingue tipo de serviço, instalação, conta e finalidade. Isso atende à intenção de quem ainda está escolhendo onde jogar, não apenas a quem já quer abrir um título.

**Implicação para o Zap Game:** manter a home como destino para descobrir e abrir jogos; não criar uma página que apenas repita o catálogo. Uma futura página de comparação de portais só faria sentido se trouxer critérios verificáveis e uma comparação independente, sem se transformar em autopromoção.

Fonte: [Dicas Zone — Sites de jogos online grátis: onde jogar em 2026](https://dicas.zone/sites-jogos-online-gratis/).

### Jogos para jogar com amigos

A página encontrada no GameOverdrive, publicada em 17/10/2026, reúne 15 títulos e apresenta uma tabela com jogo, gênero e instrução de como reunir os participantes. O texto separa jogos para salas online de experiências para dividir o mesmo computador. Outra página encontrada na pesquisa, publicada em novembro de 2026, usa uma lista de 22 jogos e os organiza por tipo de encontro e número de participantes.

O guia atual do Zap Game tem três recomendações principais e explica que a ficha e a tela inicial devem ser conferidas. Essa postura é correta, mas a página ainda não responde com a mesma precisão a perguntas como: é multiplayer online ou local? Cada pessoa usa um aparelho? Como convidar alguém? Quantas pessoas podem participar?

**Prioridade alta:** transformar o guia em uma seleção verificável, diferenciando:
- multiplayer online, multiplayer local e modo para dois jogadores no mesmo dispositivo;
- quantidade de participantes somente quando a fonte informar;
- passo para iniciar ou convidar amigos somente quando houver confirmação;
- origem da informação: teste próprio ou descrição do parceiro;
- data da última verificação.

Os campos não devem ser preenchidos por inferência. Quando o feed apenas disser “multiplayer”, a página deve dizer “multiplayer informado pelo parceiro” e não prometer salas privadas, conexão entre dispositivos ou número de jogadores.

Fonte: [GameOverdrive — 15 jogos de navegador grátis para jogar com amigos sem instalar nada](https://gameoverdrive.com.br/jogos-navegador-gratis-jogar-amigos-2/).

### Jogos para PC fraco

A página encontrada no Jogos de PC separa experiências HTML5 e pixel art, jogos WebGL, experiências 3D mais exigentes e jogos da Steam que precisam ser instalados. Ela explica a diferença entre abrir no navegador e instalar, e sinaliza quando uma experiência WebGL pode exigir mais GPU. Também evita apresentar requisitos da Steam como se fossem medições de FPS do próprio site.

O guia do Zap Game já é cauteloso ao dizer que o desempenho depende do aparelho, navegador e conexão. A lacuna é a falta de dados comparáveis por jogo.

**Prioridade alta:** construir um protocolo de teste próprio antes de afirmar que um título “roda em PC fraco”. O registro mínimo deve incluir sistema operacional, navegador e versão, processador/memória quando disponíveis, tipo de renderização quando verificável, dispositivo de teste, data, resultado observado e limitações. Separar “testado pelo Zap Game”, “informado pelo parceiro” e “não verificado”. Não transformar tamanho de arquivo, categoria ou visual simples em garantia de desempenho.

Fonte: [Jogos de PC — Jogos leves para PC fraco](https://jogosdepc.com.br/jogos-leves-para-pc-fraco/).

### Jogos para celular e compatibilidade

A FAQ oficial da Poki descreve o serviço como um catálogo de jogos da web acessados pelo navegador, com categorias e informação específica sobre uso em dispositivos móveis. O ponto competitivo não é copiar a escala ou as afirmações de outro portal; é deixar claro quais títulos do Zap Game foram testados em celular e quais apenas são entregues por um parceiro.

**Prioridade média:** criar uma matriz de compatibilidade por título, com computador, celular e tablet como estados independentes. Usar “testado”, “informado pelo parceiro” e “não confirmado”, além da data e do dispositivo de teste. Não usar “funciona no celular” como afirmação universal para um feed inteiro.

Fonte: [Poki — Perguntas frequentes](https://poki.com/br/c/faq/index.action).

### Categorias e navegação

A página de categorias do Jogos 360 mostra uma taxonomia ampla, com categorias específicas como 2 jogadores, futebol, puzzle, mahjong, multiplayer, tiro e simulação. Isso demonstra como a navegação por gênero pode alcançar intenções long tail, mas criar muitas categorias sem quantidade e variedade suficientes pode gerar páginas fracas.

**Recomendação:** manter por enquanto as categorias principais do Zap Game e só abrir novas páginas quando o catálogo tiver quantidade suficiente de jogos indexáveis e texto editorial específico. “2 jogadores” e “multiplayer” são candidatos futuros, mas precisam de dados confiáveis de modo de jogo antes de serem promovidos.

Fonte: [Jogos 360 — Todas as categorias](https://jogos360.org/categorias).

## 2. Prioridades práticas para o Zap Game

| Prioridade | Área | Próximo trabalho | Condição para publicar |
|---|---|---|---|
| Alta | Jogar com amigos | Tabela de modo, participantes e como entrar | Fonte explícita ou teste registrado por título |
| Alta | PC fraco | Protocolo de desempenho e fichas de teste | Dados do equipamento e navegador; sem promessas universais |
| Média | Celular/tablet | Matriz de compatibilidade por dispositivo | Teste ou indicação explícita do parceiro |
| Média | Fichas de jogos | Completar objetivo, controles e modo de jogo | Informação específica por título |
| Média | Categorias | Avaliar “2 jogadores” e “multiplayer” | Variedade e número de jogos indexáveis suficientes |
| Contínua | Home e catálogo | Preservar separação de intenção e navegação interna | Evitar criar páginas que concorram pela mesma busca |

## 3. Ajustes técnicos registrados em 17/12/2026

- O PR #8 foi integrado à `main`: contador inicial do catálogo com sinal `+` e títulos dos cards em `h3`.
- As URLs de paginação das categorias tinham títulos individuais, mas a descrição podia ser cortada antes do intervalo de jogos, deixando páginas da mesma categoria com descrições repetidas.
- O sitemap agora inclui páginas numeradas de categorias somente quando a respectiva página contém pelo menos um jogo que passa pelo filtro editorial de indexabilidade.
- A descrição da página numerada reserva espaço para o número da página e o intervalo de jogos; o H1 foi alinhado ao título.
- As páginas de paginação sem jogos indexáveis continuam fora do índice e do sitemap.

A regra é coerente com a documentação do Google: o snippet pode ser extraído do próprio conteúdo e a meta description é usada quando descreve a página melhor; não existe limite fixo de caracteres para a meta description. O requisito importante é que o texto seja útil e distinto para a página. A documentação também recomenda conteúdo people-first, termos em locais destacados, títulos claros e links rastreáveis.

Fontes oficiais:
- [Google Search Central — Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet).
- [Google Search Essentials](https://developers.google.com/search/docs/essentials).
- [Google Search Central — Influencing title links](https://developers.google.com/search/docs/appearance/title-link).

## 4. Limites da pesquisa e dados que faltam

- As consultas e páginas encontradas são amostra qualitativa. Não medem volume de busca, CPC, dificuldade, posições ou tráfego.
- A pesquisa pontual por `site:zapgame.com.br` não forneceu evidência suficiente para concluir se o domínio está ou não indexado. A abertura direta do domínio também não foi confirmada nesta sessão. Isso precisa ser verificado no Google Search Console.
- O mapa existente de 3.428 consultas continua sendo uma lista de hipóteses sem volume medido.
- O próximo passo analítico depende de conectar o OpenSEO/Search Console e obter, pelo menos, 90 dias de impressões, cliques, CTR e posição por consulta e página. Só então faz sentido reorganizar prioridades com base em demanda observada.

**Conclusão:** a maior oportunidade de conteúdo não é multiplicar páginas. É aumentar a utilidade verificável das páginas já existentes, principalmente nos guias de multiplayer e de desempenho em PC, e garantir que as páginas de categoria paginadas sejam descobertas sem gerar snippets repetidos.


## 5. Rodada quantitativa de SERP — 17/12/2026

Esta rodada acrescenta estimativas de demanda e uma captura de resultados orgânicos do Google para Brasil, português, desktop. Foram analisadas seis consultas principais em páginas de resultado de até dez posições e um segundo conjunto de termos long tail. Os volumes e a dificuldade vêm de uma base de SEO de terceiros; não são dados do Search Console nem garantem o mesmo resultado em toda localização ou dispositivo.

### Consultas principais

| Consulta | Buscas mensais estimadas | KD | Primeiros resultados observados | Leitura para o Zap Game |
|---|---:|---:|---|---|
| jogos online grátis | 550.000 | 75 | 1001Jogos #1, Poki #2, CrazyGames #3 | Demanda grande e competição forte; manter a home como destino principal, sem criar outra página genérica. |
| jogos para jogar com amigos | 12.100 | 0 | Poki #1, Medley #2, CrazyGames #5 | Mistura portal de jogos, ideias de brincadeiras e listas editoriais; o conteúdo precisa explicar o tipo real de encontro e o modo de entrada. |
| jogos online sem baixar | 1.600 | 87 | Poki #1, CrazyGames #2, Playhop #3 | Intenção já muito bem atendida por páginas generalistas; não é oportunidade rápida apenas reescrevendo title ou description. |
| jogos de navegador para celular | 480 (média estimada; 1.000 em out./nov. de 2026) | 10 | Poki #1, CrazyGames #3, Playhop #4 | Menor escala, mas maior aderência ao posicionamento do catálogo e ao guia de dispositivo. |
| jogos para PC fraco | 5.400 | 0 | Steam/Comunidade, TechTudo, Nuuvem e Epic | A SERP trata sobretudo de jogos instaláveis para PC; a consulta ampla não descreve bem a oferta de navegador. |
| jogos de 2 jogadores online | Sem métrica retornada nesta coleta | — | Poki #1, 1001Jogos #2, CrazyGames #3 | A intenção é ambígua: resultados de topo descrevem jogos locais em uma mesma tela, não necessariamente partidas online entre aparelhos. |

### Termos mais específicos que merecem teste

| Consulta | Buscas mensais estimadas | KD | Observação |
|---|---:|---:|---|
| jogos online multiplayer navegador | 390 | 13 | CrazyGames #1, 1001Jogos #3, Poki #4; é a melhor correspondência entre consulta específica e proposta browser/multiplayer encontrada nesta amostra. |
| jogos de navegador para PC fraco | 30 | indisponível | Consulta muito pequena, mas mais alinhada do que “jogos para PC fraco”. |
| jogos leves para PC fraco online | 20 | 51 | Volume pequeno; não sustenta uma grande produção editorial independente. |
| jogos de 2 jogadores no mesmo celular | 10 | indisponível | Consulta distinta de multiplayer online entre dispositivos; SERP inclui apps e páginas de jogos locais. |

KD significa dificuldade de palavra-chave estimada pelo provedor, não probabilidade de ranquear nem dificuldade garantida. A ausência de KD em algumas consultas significa que a base não retornou esse dado.

### Escala orgânica estimada dos principais domínios

| Domínio | Tráfego orgânico mensal estimado | Palavras-chave orgânicas estimadas | Papel na amostra |
|---|---:|---:|---|
| zapgame.com.br | 124 | 6 | Projeto analisado |
| poki.com | 15.139.356 | 23.155 | Portal direto; maior presença nas SERPs amostradas |
| crazygames.com | 2.470.360 | 22.698 | Portal direto; recorrente em termos gerais, mobile e multiplayer |
| 1001jogos.com.br | 654.015 | 9.544 | Portal direto em português; forte para termos gerais e jogos online |
| playhop.com | 328.513 | 10.222 | Portal direto; aparece em jogos grátis, mobile e dois jogadores |

Os números acima são estimativas de domínio para o mercado brasileiro, calculadas por ferramenta externa. Não equivalem a visitas medidas no servidor, sessões do GA4 ou cliques reais. A diferença de escala indica que competir agora somente por “jogos online grátis” seria pouco eficiente.

### O que os portais líderes fazem para ganhar cobertura

A amostra de palavras-chave ranqueadas mostra o Poki usando páginas de destino localizadas e específicas, como `/br/online`, `/br/celular`, `/br/2-jogadores` e páginas temáticas. A página `/br/online` aparece para várias variações amplas de jogos online; páginas específicas capturam intenção por dispositivo, modo ou tema. A CrazyGames também aparece com a home localizada `/br/` e páginas temáticas, por exemplo `/br/t/world-cup`. Isso sugere taxonomia forte e hubs úteis, não simplesmente repetição de palavras-chave em metadados.

O 1001Jogos mantém a home no topo para várias expressões amplas. O Playhop participa com páginas generalistas e páginas de jogos para dois jogadores. O recorte de seis termos identificou Poki em quatro ou mais consultas, CrazyGames em várias e 1001Jogos como líder da busca genérica. O Zap Game não apareceu nas dez primeiras posições capturadas para nenhuma das seis consultas principais nesta rodada.

### Lacunas observadas no próprio Zap Game

1. **Sobreposição de intenção entre dois guias.** `/guias/jogos-para-jogar-com-amigos` e `/guias/tema/jogos-multiplayer-para-amigos` exibem os mesmos três títulos — Basketball Stars, Among at Easter e Bomber Friends — e explicações muito parecidas. Isso pode dividir sinais e confundir o usuário entre “jogar com amigos” de forma ampla e “multiplayer online” de forma específica.
2. **Metadados editoriais ainda não utilizados.** `GamePixEditorial` já define `playerMode`, `compatibility` e `verifiedAt`, mas os itens examinados não os preenchem. Também existem campos para controles e sessão. O tipo de dados está preparado, mas não existe ainda uma matriz consistente de provas por jogo.
3. **PC fraco é uma intenção mais ampla do que jogos de navegador.** A busca ampla de 5.400 por mês retorna listas de jogos instaláveis, comunidades e lojas. O guia atual do Zap Game é cauteloso, mas ainda não tem testes reproduzíveis por configuração de PC.
4. **Mobile tem aderência melhor, mas falta evidência por título.** O volume estimado de “jogos de navegador para celular” é menor que o termo genérico, mas a SERP e a oferta do Zap Game alinham melhor. A página atual deve evoluir com controles e testes de tela/dispositivo, não com uma promessa universal.

### Próximas ações recomendadas

| Prioridade | Ação | Critério de conclusão |
|---|---|---|
| Alta | Consolidar os dois guias de amigos ou tornar cada um claramente distinto, sem repetir as mesmas três recomendações. | Um guia principal para descoberta social; qualquer página multiplayer específica só permanece com conteúdo e jogos que comprovem conexão online. |
| Alta | Preencher uma matriz por jogo usando `playerMode`, `compatibility`, `controls` e `verifiedAt`. | Cada afirmação rotulada como teste do Zap Game, informação do parceiro ou não confirmada; número de participantes e forma de entrada só com evidência. |
| Média | Ajustar o guia de PC fraco para a intenção específica de jogos de navegador, sem prometer desempenho. | Protocolo testado com sistema, navegador, memória/CPU disponíveis, data e resultado por título. |
| Média | Evoluir o guia mobile com compatibilidade, orientação da tela e controles por jogo. | Testes separados para celular, tablet e desktop; nenhuma afirmação generalizada baseada em um teste isolado. |

**Decisão:** priorizar a qualidade verificável dos guias já existentes e das fichas do catálogo. Não criar agora uma categoria ampla “2 jogadores” ou dezenas de páginas long tail: a oferta atual ainda não possui dados suficientes de modo e quantidade de participantes para sustentar essas páginas.

### Fontes e método desta rodada

- Captura de SERP e métricas de palavras-chave para Brasil/português realizada em 17/12/2026, com dados mensais disponíveis até novembro de 2026. Resultados orgânicos foram observados em desktop.
- Estimativas de domínio e palavras-chave orgânicas obtidas na mesma ferramenta de pesquisa; devem ser comparadas posteriormente com Search Console e GA4.
- [Poki — jogos online](https://poki.com/br/online), [Poki — celular](https://poki.com/br/celular), [Poki — 2 jogadores](https://poki.com/br/2-jogadores).
- [CrazyGames — Brasil](https://www.crazygames.com/br/), [CrazyGames — jogos online com amigos](https://www.crazygames.com/br/t/multiplayer).
- [1001Jogos](https://www.1001jogos.com.br/) e [Playhop](https://playhop.com/pt).
- [California Games — jogos para jogar com amigos](https://californiagames.io/pt-br/jogos-para-jogar-com-amigos), [California Games — PC fraco](https://californiagames.io/pt-br/jogos-para-pc-fraco) e [GameOverdrive — jogos de navegador para amigos](https://gameoverdrive.com.br/jogos-navegador-gratis-jogar-amigos-2/).
- Leitura de `app/guias/jogos-para-jogar-com-amigos/page.tsx`, `lib/intent-guides.ts` e `lib/gamepix-editorial.ts` na branch `main`.

**Limite dos dados próprios:** Search Console e Google Analytics continuam desconectados no projeto OpenSEO. Portanto, esta rodada não identifica consultas que já geram impressões para o Zap Game, CTR, páginas com potencial de ganho ou posições reais do domínio. Conectar o Search Console é o próximo requisito para substituir estimativas por dados de primeira parte.


## 6. Oportunidades por título de jogo e correções editoriais — 17/12/2026

Além das consultas por categoria, foram medidas buscas por títulos específicos que já aparecem no acervo histórico do Zap Game. A oportunidade aqui é melhorar páginas existentes, não publicar jogos novos nem criar páginas genéricas.

| Título/consulta | Buscas mensais estimadas | KD | Situação encontrada no acervo | Ação |
|---|---:|---:|---|---|
| friday night funkin | 90.500 | 33 | Edição SWF arquivada com resumo curto e sem detalhe de jogabilidade | Descrição editorial nova; a ficha deixa explícito que se refere a uma cópia SWF arquivada. |
| bubble shooter | 49.500 | 15 | Duas entradas parecidas; uma estava sem descrição útil e a outra tinha resumo básico | Não promover a entrada vazia por enquanto: evitar duas páginas muito semelhantes até decidir qual versão representa melhor o título. |
| fireboy and watergirl | 18.100 | 26 | Resumo da entrada principal dizia apenas que era um puzzle/aventura em Flash de 2009 | Descrição editorial nova, com mecânica e cooperação local explicadas. |
| super smash flash 2 | 8.100 | 4 | Já tinha descrição editorial própria | Manter e observar. |
| bloons tower defense | 6.600 | 42 | O primeiro título já tinha descrição editorial; Bloons TD 5 tinha um relato pessoal de gameplay como resumo | Substituir o relato por descrição factual da estratégia e das torres. |
| jacksmith | 5.400 | 7 | Já tinha descrição editorial própria | Manter e observar. |
| kingdom rush | 5.400 | 55 | O registro do jogo original tinha metadados vazios e usava texto genérico de arquivo | Descrição editorial nova, baseada no material oficial da Ironhide. |
| stick war | 3.600 | 0 | O resumo era apenas “O jogo em Flash Stick War.” | Descrição editorial nova, identificando a versão clássica em Flash e separando-a de Stick War: Saga. |
| retro bowl | 3.600 | 40 | Registro do Internet Archive tem descrição “retro boo” e criador indicado apenas como “me” | **Não promover por enquanto.** A origem dessa cópia não está suficientemente clara para associá-la à versão oficial de Retro Bowl. |
| papa's burgeria | 2.900 | 0 | Resumo era apenas o título, sem conteúdo útil | Descrição editorial nova baseada na página oficial da Flipline Studios. |
| bloons td 5 | 1.900 | 7 | O resumo anterior era um comentário longo de alguém que jogou o arquivo | Descrição editorial nova, distinguindo a edição SWF arquivada das edições atuais. |
| the impossible quiz | 1.900 | 9 | Registro sem descrição específica | Descrição editorial nova baseada na página original do criador no Newgrounds. |
| age of war 2 | 720 | 0 | Já tinha descrição editorial própria | Manter e observar. |
| run 3 game | 70 | indisponível | A ficha está presente no arquivo | Não priorizar em relação aos títulos com demanda maior. |

KD é a pontuação de dificuldade estimada pela ferramenta; valor 0 não garante facilidade de ranqueamento.

### Implementação feita na main

No commit `b2dcd7781d40a25a02638915786435a5db929204`, o arquivo `lib/game-catalog.ts` passou a ter descrições editoriais originais para:
- Friday Night Funkin' (Flash Edition);
- Fireboy & Watergirl: Forest Temple;
- Kingdom Rush;
- Stick War;
- Papa's Burgeria;
- The Impossible Quiz;
- Bloons TD 5.

A descrição de Bloons TD 5 também substituiu um relato pessoal de gameplay. As fichas passam a explicar a proposta do jogo e a origem arquivada com mais precisão. O filtro do projeto continua exigindo descrição específica; nenhuma regra foi afrouxada para deixar mais páginas no índice. As páginas ainda dependem da disponibilidade do registro externo ao serem abertas.

### Fontes consultadas para as descrições

- [Friday Night Funkin' — página oficial no itch.io](https://ninja-muffin24.itch.io/funkin), que descreve o jogo de ritmo, a história e os controles do título.
- [Fireboy & Watergirl — FAQ do jogo](https://www.fireboynwatergirl.com/?id=3&p=page), [Flashpoint Archive — registro do Forest Temple](https://flashpointarchive.org/view?id=e0059b62-ad8a-4d5e-bdc9-c59acffc954e) e [MobyGames — descrição da versão de navegador](https://www.mobygames.com/game/144769/the-forest-temple/), usados para separar cooperação local, elementos e objetivo.
- [Kingdom Rush — Ironhide Game Studio](https://www.ironhidegames.com/Games/kingdom-rush) e [história oficial do estúdio](https://www.ironhidegames.com/AboutUs), que identificam a versão clássica e a proposta de defesa de torres.
- [Stick War — página oficial](https://www.stickwar.com/), que distingue a série original em Flash de Stick War: Saga.
- [Papa's Burgeria — Flipline Studios](https://www.flipline.com/games/papasburgeria/), fonte do desenvolvedor para a sequência de pedidos, preparo, montagem e controles por mouse.
- [The Impossible Quiz — Newgrounds](https://www.newgrounds.com/portal/view/365143), fonte original do criador Splapp-me-do.
- [Bloons TD 5 — Ninja Kiwi no Steam](https://store.steampowered.com/app/306020/Bloons_TD_5/) e [descrição da App Store](https://apps.apple.com/us/app/bloons-td-5/id563718995), fontes oficiais sobre torres, melhorias, mapas e missões.

**Critério de prudência:** Retro Bowl permanece fora do índice enquanto não houver prova de que o registro arquivado corresponde ao jogo oficial. A entrada Bubble Shooter sem descrição também fica de fora até que seja possível distinguir as duas versões do arquivo, em vez de criar duas páginas quase duplicadas.


## 7. Separação editorial entre multiplayer local e online — 17/12/2026

A captura adicional de SERPs reforçou que a intenção por jogos no mesmo computador é diferente da busca por multiplayer remoto:

| Consulta testada | SERP observada | Resultado útil para a estratégia |
|---|---|---|
| jogos de dois jogadores no mesmo teclado | CrazyGames #1; 1001Jogos #4; uma lista editorial específica aparece em #6 | Há páginas dedicadas a dois jogadores compartilhando computador/teclado. |
| jogos para duas pessoas no mesmo computador | 1001Jogos #1; CrazyGames #4 | O Google entende essa busca como multiplayer local, não como salas online. |
| jogos cooperativos de navegador | Poki #1; CrazyGames #2; TechTudo #4 | A intenção cobre cooperação online e local; cada página precisa indicar qual modo o título oferece. |
| jogos multiplayer local navegador | CrazyGames #1; Poki #3; 1001Jogos #4 | Há sobreposição entre local e cooperativo, mas as páginas líderes explicam os formatos. |
| basketball stars jogo | Poki #1; CrazyGames #5 | A ficha individual do título disputa com páginas de jogo e portais, não apenas páginas de categoria. |

A ferramenta retornou volumes estimados de 20 buscas/mês para “jogos multiplayer local navegador” e 10 para “basketball stars jogo”; não retornou volume ou KD para “jogos de dois jogadores no mesmo teclado” ou “jogos para duas pessoas no mesmo computador”. Não preencher lacunas com estimativas inventadas.

### Evidência revisada por título

1. **Basketball Stars:** a página GamePix marca o jogo como “Two Player” e descreve explicitamente partidas locais 1v1 ou 2v2 no mesmo teclado, com grupos de teclas separados por jogador. A página não confirma uma sala remota para dois dispositivos. A ficha Zap Game agora apresenta o modo como “Dois jogadores locais no mesmo teclado (1 contra 1 ou 2 contra 2)”, fonte “informado pelo parceiro”, e inclui os controles descritos pela GamePix.
2. **Fireboy & Watergirl: Forest Temple:** o registro de referência descreve o jogo como cooperação para duas pessoas usando um teclado no PC; também é possível uma pessoa controlar os dois personagens alternadamente. A FAQ consultada indica que a experiência em celular é individual. O guia de amigos agora inclui a versão arquivada com a ressalva de que a disponibilidade/compatibilidade da cópia hospedada pelo Internet Archive deve ser conferida na ficha.
3. **Bomber Friends:** a página em português do GamePix o coloca na categoria “Dois Jogadores”, mas a descrição e instruções consultadas não explicam se a modalidade é local ou online. O comparativo agora registra a categoria do parceiro e deixa o formato de conexão como não detalhado.
4. **Among at Easter:** a página GamePix descreve o jogador como impostor e os tripulantes realizando tarefas, mas não documenta sala, convite nem conexão entre jogadores humanos. A ficha e os guias deixaram de sugerir que se trata de um multiplayer confirmado para jogar remotamente com amigos.

### Mudanças aplicadas na main

- A página `/guias/jogos-para-jogar-com-amigos` agora foca em opções locais documentadas e explica o uso do mesmo teclado.
- A página `/guias/tema/jogos-multiplayer-para-amigos` agora explica como verificar salas, convites, códigos e dispositivos separados. Não recomenda títulos sem evidência de multiplayer online.
- O segundo guia não renderiza uma caixa de recomendações vazia; faz link direto para o guia social local.
- O cartão na central de guias e as linhas de multiplayer no comparativo foram alinhados às fontes consultadas.
- A ficha GamePix de Basketball Stars inclui modo local e controles informados pelo parceiro.
- As descrições editoriais de Among at Easter e Bomber Friends agora evitam prometer conexão entre participantes sem documentação.

### Fontes consultadas

- [GamePix — Basketball Stars](https://www.gamepix.com/play/basketball-stars), modo local 1v1/2v2, controles do jogador 1 e do jogador 2, categoria “Two Player” e plataforma de navegador (desktop/mobile).
- [MobyGames — The Forest Temple](https://www.mobygames.com/game/144769/the-forest-temple/), descrição do jogo original, cooperação para duas pessoas em um teclado e possibilidade de jogar alternando personagens.
- [Fireboy and Watergirl — FAQ](https://www.fireboynwatergirl.com/?id=3&p=page), controles e distinção entre computador e celular.
- [GamePix — Bomber Friends](https://www.gamepix.com/pt/play/bomber-friends), categoria “Dois Jogadores” e instruções públicas, sem detalhamento do tipo de conexão.
- [GamePix — Among at Easter](https://www.gamepix.com/play/among-at-easter), descrição e instruções que não documentam sala ou ligação a outros jogadores humanos.
- Pesquisa de SERP para Brasil/português em desktop, capturada em 17/12/2026.

**Decisão:** manter duas páginas. A primeira atende pessoas que querem jogar lado a lado; a segunda explica como confirmar multiplayer online entre dispositivos. Reunir tudo em uma única página ou chamar os modos locais de “jogos online com amigos” apagaria uma distinção importante para o usuário e criaria descrições contraditórias com as fichas.


## 8. Guia de jogos de navegador para celular: compatibilidade e controles — 17/12/2026

A consulta **“jogos de navegador para celular”** já tem destino próprio em `/guias/tema/jogos-de-navegador-no-celular`. A amostra de 17/12/2026 estimou 480 buscas mensais em média, com pico de 1.000 em outubro e novembro de 2026 e KD 10. A página atende uma intenção mais alinhada ao catálogo do que a consulta ampla “jogos para PC fraco”, cujos resultados são majoritariamente sobre jogos instaláveis.

A revisão das páginas GamePix usadas como exemplos encontrou uma distinção editorial que precisava estar visível: suporte a navegador mobile e controles por toque são informações diferentes.

| Jogo | O que a página GamePix informa | Decisão editorial |
|---|---|---|
| Basketball Stars | Navegador em computador e mobile; FAQ descreve controles táteis responsivos. O modo para duas pessoas é local, no mesmo teclado. | Marcar celular como compatibilidade informada pelo parceiro e explicar que isso não confirma multiplayer remoto ou modo local para dois celulares. |
| Baby Hazel Bed Time | Navegador em computador e mobile; instruções consultadas descrevem cliques com mouse. | Marcar mobile como informado pelo parceiro, mas recomendar teste dos comandos na tela antes de continuar. |
| Body Drop 3D | Navegador em computador e mobile; instruções consultadas descrevem mira e ações com mouse. | Marcar mobile como informado pelo parceiro, sem prometer adaptação de cada comando ao toque. |

**Implementação em 17/12/2026:** os três registros editoriais agora apresentam compatibilidade mobile com fonte `partner-stated`; o guia detalha a diferença entre plataforma e método de controle, melhora as respostas de FAQ e mantém Basketball Stars separado de multiplayer remoto. Nenhuma compatibilidade foi classificada como testada pelo Zap Game. O conteúdo não afirma que todos os celulares, navegadores ou orientações de tela terão o mesmo resultado.

**Fontes consultadas:** [GamePix — Basketball Stars](https://www.gamepix.com/play/basketball-stars), [GamePix — Baby Hazel Bed Time](https://www.gamepix.com/play/baby-hazel-bed-time) e [GamePix — Body Drop 3D](https://www.gamepix.com/play/body-drop-3d). Consulta em 17/12/2026. As informações de plataforma e controles são declarações do parceiro, não um teste independente em todos os aparelhos.


## 9. Bubble Shooter: diferenciar o registro útil sem criar duas páginas concorrentes — 17/12/2026

A consulta genérica **“bubble shooter”** retornou uma SERP com intenção majoritariamente de jogar: bubbleshooter.com apareceu em #1, 1001Jogos em #2, shooter-bubble.com em #3, Poki em #4 e bubbleshooter.net em #5. A amostra confirma que a busca é muito disputada e não justifica duplicar páginas idênticas no acervo.

O catálogo histórico do Zap Game tem dois registros com esse nome. O primeiro, ID `bubble-shooter_`, tem título “Bubble Shooter” e metadados de origem sem criador ou descrição útil; ele recebe um resumo genérico de arquivo e continua fora do índice e do sitemap pelo filtro editorial já existente. O segundo, ID `bubble_shooter`, tem descrição própria de mecânica, identifica Ilion Dynamics Ltd como criador informado pelo Internet Archive e instrui a mirar com mouse.

**Implementação:** a segunda página agora aparece como **“Bubble Shooter: versão Ilion Dynamics”**, com descrição editorial que explica a mecânica e deixa explícito que é uma cópia arquivada. O endereço público `/jogos/bubble-shooter-2` foi preservado por um override de slug estável. O primeiro registro permanece acessível pelo catálogo, mas não é promovido ao índice enquanto sua origem e a versão não estiverem melhor identificadas.

**Decisão:** manter uma única ficha indexável para esta variante identificável, sem redirecionar ou apagar um registro histórico cuja identidade ainda é incerta. Não se afirma que seja a versão original ou a única versão oficial de Bubble Shooter.

**Fonte consultada:** captura de SERP Brasil, português, desktop em 17/12/2026; metadados do registro Internet Archive associados ao ID `bubble_shooter` no snapshot do catálogo do repositório.


## 10. Consistência entre rótulos de navegação e intenção local — 17/12/2026

Na página de categoria de esporte, o link para `/guias/jogos-para-jogar-com-amigos` dizia “Jogos para jogar com amigos online”, embora o guia tenha sido definido para opções locais e uso lado a lado, distinguindo esse formato de multiplayer remoto. O rótulo podia levar o visitante a esperar salas online ou partidas entre aparelhos diferentes.

**Implementação:** o cartão foi renomeado para “Jogos para jogar com amigos lado a lado” e sua descrição agora diz que o guia apresenta opções locais documentadas e explica o compartilhamento do teclado. O destino e a URL foram mantidos; somente o texto do link foi corrigido.

**Decisão:** manter a separação entre a experiência local e multiplayer remoto nos guias, categorias e comparativos. Não criar uma página concorrente para a mesma intenção.


## 11. Auditoria técnica do domínio e correções de conteúdo — 17/12/2026

Uma varredura automática de 50 URLs públicas em `https://www.zapgame.com.br` foi concluída em 17/12/2026. A amostra retornou HTTP 200 para todas as páginas listadas, uma H1 por página e nenhuma imagem sem texto alternativo. O rastreador atingiu o limite configurado de 50 páginas; outras 1.517 URLs não foram verificadas, portanto a amostra não representa o domínio inteiro.

### Achados e decisões

| Achado observado | Decisão implementada |
|---|---|
| `/jogos/categoria/arcade/pagina/15` tinha 7 jogos e 139 palavras. | Páginas numeradas agora só são indexáveis e incluídas no sitemap quando têm ao menos 12 jogos indexáveis (25% de uma página cheia de 48). As páginas menores continuam acessíveis a visitantes. Esse é um critério editorial interno, não um requisito do Google. |
| `/guias/qual-jogo-escolher` tinha 144 palavras e conteúdo interativo. | Mantido o quiz; texto ampliado para explicar o cruzamento das respostas e deixar claro que escolher dividir o computador só recomenda um modo local documentado. |
| O quiz sugeria Bomber Friends e Among at Easter para jogar com amigos, apesar de as fichas não confirmarem conexão entre jogadores humanos. | Removidas as sugestões sociais desses títulos. A pergunta agora especifica dividir o mesmo computador, e o resultado filtra títulos conforme a modalidade documentada. |
| O guia de amigos apontava para Fireboy & Watergirl, mas esse registro não está no catálogo público enquanto as entradas Flash permanecem desativadas. | Removida a recomendação e a seção descritiva do título não publicado. O guia agora apresenta somente Basketball Stars, cujo modo local tem documentação do parceiro. |
| Os títulos dos guias de amigos e multiplayer online excediam os 60 caracteres na captura. | Encurtados, preservando a intenção de cada página: jogos lado a lado no guia local e confirmação de salas remotas no guia multiplayer. |
| A página de contato tinha 147 palavras; os Termos tinham meta description de 59 caracteres. | Acrescentadas instruções para reportar falhas e correções sem pedir dados sigilosos; ampliada a descrição dos Termos. |

**Proteção do acervo:** os jogos históricos do Internet Archive permanecem fora do catálogo público até que a autorização de distribuição e uso comercial esteja documentada. Guias não devem apontar para fichas de títulos que não estão publicadas.

**Limites:** a auditoria cobriu 50 de pelo menos 1.567 URLs descobertas e não executou Lighthouse. Portanto, não é uma auditoria de Core Web Vitals ou desempenho visual. O rastreamento não prova impacto em visitas, posicionamento ou conversão.
