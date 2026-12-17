# Mapa de palavras-chave — Zap Game

**Gerado em:** 17/12/2026  
**Mercado principal:** Brasil, idioma pt-BR  
**Total:** 3.428 consultas candidatas únicas.

## Como interpretar

O CSV reúne consultas candidatas agrupadas por tema, intenção e página sugerida. É um universo de pesquisa para priorização, não uma declaração de volume de busca. As expansões semânticas precisam ser validadas no Google Search Console, Keyword Planner ou outra ferramenta que forneça volume, concorrência e tendências.

Os títulos dos jogos foram extraídos do catálogo estático atual. Quando a ficha não possui descrição específica suficiente para ser indexada, o CSV marca a palavra-chave como **não promover** até que a ficha seja melhorada. Assim, não recomendamos apontar tráfego de pesquisa para páginas sem conteúdo útil.

A amostra de autocomplete anterior, recolhida em 24/10/2026 para títulos individuais, é um sinal qualitativo e não volume mensal. Ela destacou, entre outros, Super Smash Flash, Bubble Shooter, Age of War, 2048, Wordle, Campo Minado, Bloons TD, Tetris, Jacksmith e Breakout. Alguns desses títulos não possuem atualmente uma ficha indexável no catálogo público, por isso o CSV separa a presença do termo de sua prioridade prática.

## Mapa de páginas

| Grupo | Página sugerida | Exemplos |
|---|---|---|
| Busca principal | `/` | jogos online grátis, jogos para jogar agora, jogos no navegador |
| Jogos clássicos | `/jogos-classicos-online` | jogos clássicos online, jogos antigos de navegador, jogos em Flash |
| Dispositivos | `/jogos-online-gratis` | jogos para celular, tablet, notebook e PC; compatibilidade e controles |
| Categorias | `/jogos/categoria/{categoria}` | jogos de arcade, jogos de ação, jogos de puzzle, jogos de estratégia |
| Fichas de jogos | `/jogos/{slug}` | título + jogo, jogar, online, navegador; somente quando a ficha é indexável |
| Guias | `/guias` e subpáginas | jogos para PC fraco, jogos para celular, jogos para jogar com amigos |

A página inicial concentra a busca ampla por **jogos online grátis**. A rota `/jogos-online-gratis` funciona como apoio para intenções específicas por dispositivo; títulos, H1 e links internos foram separados para reduzir sobreposição entre as duas páginas.

## Prioridades

1. **Alta:** buscas centrais da página inicial e títulos com sinal qualitativo de autocomplete que tenham ficha indexável.
2. **Média:** categorias, dispositivo, contexto de uso e perguntas com conteúdo útil correspondente.
3. **Baixa:** caudas longas ainda não validadas e títulos cujas fichas precisam de conteúdo original.
4. **Não promover:** fichas sem descrição específica/indexável. Melhorar o conteúdo antes de tentar posicioná-las.

## O que não fazer

- Não copiar todas as palavras do CSV para uma meta tag, rodapé ou bloco invisível.
- Não criar uma página para cada variação mínima da mesma consulta.
- Não afirmar volumes mensais, CPC ou dificuldade sem dados de ferramenta.
- Não prometer compatibilidade com dispositivos quando isso depende do parceiro externo.
- Não promover fichas com descrição genérica ou que estão marcadas como noindex.

O Google informa que a metatag `keywords` não é usada na classificação e alerta que repetição artificial de termos pode ser considerada keyword stuffing. Use as consultas naturalmente nos títulos, cabeçalhos, textos descritivos e links relevantes.

## Fontes

- Google Search Central — [práticas essenciais](https://developers.google.com/search/docs/essentials).
- Google Search Central — [metatags compatíveis](https://developers.google.com/search/docs/crawling-indexing/special-tags).
- Google Search Central — [políticas de spam e keyword stuffing](https://developers.google.com/search/docs/essentials/spam-policies).
- Pesquisa de autocomplete guardada em `research/google-autocomplete-br-2026-10-24.csv`.
- Pesquisa anterior e limites do método em `SEO-MARKET-RESEARCH.md`.

**Limitação:** este mapa não contém volumes mensais, CPC nem dificuldade medidos. Use Search Console, depois de verificar o domínio, para substituir hipóteses por impressões, cliques, CTR e posições reais.


## Critério adicional de qualidade das fichas

A regra interna de indexabilidade agora exige uma descrição específica com pelo menos 60 caracteres, além de rejeitar os textos genéricos de fallback do acervo. Esse limite é um filtro editorial do Zap Game, não uma exigência de tamanho do Google. Descrições curtas não são promovidas para o índice até receberem contexto útil. Foram acrescentadas descrições editoriais próprias, baseadas em fontes públicas, para Super Smash Flash 2, Bloons TD, Age of War 2, Jacksmith e Doodle Jump (Flash Remake); a origem editorial é identificada na ficha.


## Ajustes técnicos e editoriais — 17/12/2026

- A página inicial concentra a intenção ampla de jogos online grátis; `/jogos-online-gratis` foi reposicionada para buscas por dispositivo e compatibilidade (PC, notebook, tablet e celular).
- A rota `/guias/qual-jogo-escolher` possui metadados próprios para o quiz.
- A página de status da integração GameMonetize permanece acessível, mas usa `noindex` e foi removida do sitemap por não ser uma página editorial de destino.
- As introduções das categorias agora descrevem os tipos de jogos disponíveis no catálogo atual, sem afirmar que todos os títulos são históricos ou preservados.
- As fichas acrescentam o título à meta description. Quando o feed contém títulos repetidos, o metadado usa um código curto do provedor para distinguir as páginas; descrições de feed muito curtas recebem contexto factual sobre a ficha e sua origem, sem inventar mecânicas.
- A atualização do sitemap foi alinhada à janela de cache de uma hora dos feeds parceiros.
- Foi adicionado um workflow de CI que executa instalação, build de produção e verificação TypeScript em cada push para `main`.

### Última auditoria pública anterior a estas correções

A execução do monitor em **16/12/2026** percorreu 1.726 URLs do sitemap e verificou 1.728 páginas, incluindo 11 categorias. Não reportou erros HTTP, canonical ou robots nessa execução; os problemas foram 10 grupos de metadados duplicados e 71 avisos de meta descriptions abaixo de 50 caracteres. As correções de geração de metadados foram gravadas em `main` em 17/12/2026. A auditoria diária seguinte e a publicação da Vercel ainda são necessárias para confirmar o resultado no domínio público.

## Pesquisa qualitativa de SERP — 17/12/2026

A pesquisa de SERP e concorrentes, agora com uma amostra quantitativa de consultas, posições observadas e estimativas de domínio (17/12/2026), está registrada em [`SEO-SERP-RESEARCH-PTBR-2026-12.md`](./SEO-SERP-RESEARCH-PTBR-2026-12.md). Os volumes e tráfego são estimativas de terceiros, não dados próprios; Search Console continua necessário para validar consultas, cliques, impressões e posições do Zap Game.

A mesma pesquisa agora inclui demanda estimada de buscas por títulos já presentes no acervo e o estado editorial das fichas. Em 17/12/2026 foram adicionadas descrições originais a sete páginas históricas que tinham resumos curtos ou pouco úteis; páginas com origem pouco clara, como a cópia arquivada de Retro Bowl, continuam fora do índice até validação.


## Atualização de intenção: multiplayer local vs. remoto — 17/12/2026

A revisão de SERP encontrou resultados distintos para “jogos de dois jogadores no mesmo teclado”, “jogos para duas pessoas no mesmo computador” e “jogos cooperativos de navegador”. Por isso, os guias foram separados por necessidade: `/guias/jogos-para-jogar-com-amigos` apresenta opções locais documentadas; `/guias/tema/jogos-multiplayer-para-amigos` explica como confirmar uma sala online ou conexão entre dispositivos. Basketball Stars tem modo local no mesmo teclado informado pelo GamePix; Bomber Friends tem apenas uma etiqueta “Dois Jogadores” sem formato detalhado; Among at Easter não documenta conexão entre jogadores humanos. As fichas, comparativo e guias foram alinhados a essas evidências. Detalhes e fontes no relatório de SERP.


A revisão de **17/12/2026** para o cluster “jogos de navegador para celular” foi implementada no guia existente, sem criar URL concorrente. A página agora diferencia suporte mobile informado pelo parceiro de controles táteis explicitamente documentados e explica que o modo local de Basketball Stars usa teclado compartilhado. Evidências e fontes estão em [`SEO-SERP-RESEARCH-PTBR-2026-12.md` — seção 8](./SEO-SERP-RESEARCH-PTBR-2026-12.md#8-guia-de-jogos-de-navegador-para-celular-compatibilidade-e-controles-17122026).

A revisão de 17/12/2026 também separou a versão de Bubble Shooter atribuída a Ilion Dynamics do registro sem descrição útil. A ficha indexável recebeu título e descrição específicos, mantendo o slug público antigo; a entrada sem identidade suficiente continua fora do índice. Evidências e decisão: [`SEO-SERP-RESEARCH-PTBR-2026-12.md` — seção 9](./SEO-SERP-RESEARCH-PTBR-2026-12.md#9-bubble-shooter-diferenciar-o-registro-util-sem-criar-duas-paginas-concorrentes-17122026).

A auditoria de consistência também corrigiu o cartão da categoria de esporte que descrevia o guia local de amigos como “online”. O destino foi preservado e o texto agora diz “lado a lado”; ver [seção 10 da pesquisa de SERP](./SEO-SERP-RESEARCH-PTBR-2026-12.md#10-consistencia-entre-rotulos-de-navegacao-e-intencao-local-17122026).


A auditoria técnica de 50 URLs em 17/12/2026 motivou três ajustes principais: páginas numeradas de categoria agora só são indexáveis com pelo menos 12 jogos que passam pelo filtro editorial; o quiz social só recomenda um modo local documentado; e os guias deixaram de apontar para a ficha não publicada de Fireboy & Watergirl. Também foram encurtados os títulos dos guias e enriquecidas as instruções de contato. Evidências e limites na [seção 11 da pesquisa](./SEO-SERP-RESEARCH-PTBR-2026-12.md#11-auditoria-tecnica-do-dominio-e-correcoes-de-conteudo-17122026).
