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
