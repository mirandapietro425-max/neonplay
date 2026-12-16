# Plano de crescimento do Zap Game

Atualizado em 15 de dezembro de 2026. Este plano reúne a auditoria do projeto, a análise do site público, as recomendações obtidas no ChatGPT e Gemini pelo navegador autenticado e a pesquisa de fornecedores documentada em `docs/games-provider-research.md`.

## Prioridades implementáveis sem aprovação externa

1. Aumentar a descoberta interna com links HTML reais entre home, guias, categorias e fichas de jogos.
2. Criar caminhos editoriais por situação de uso: celular, PC fraco, partidas curtas e amigos.
3. Manter continuidade sem cadastro com jogados recentemente e favoritos locais.
4. Enriquecer fichas com informações verificadas sobre proposta, controles, compatibilidade, fonte e próximos jogos.
5. Medir impressões, abertura de ficha, clique em jogar, cliques de recomendações, favoritos e falhas sem incentivar cliques em anúncios.
6. Usar `isIndexableGame` e sitemap para evitar publicar páginas sem resumo distinto; isso é uma regra interna de qualidade, não uma garantia de indexação.
7. Usar auditorias repetíveis para slugs, IDs, imagens, sitemap e status dos provedores.

## Expansão de catálogo

A produção retornou, na última auditoria, aproximadamente 1.500 jogos GamePix e 200 GameMonetize, com 1.726 URLs no sitemap e nenhum erro estrutural detectado pelo auditor. O adaptador Gamezop continua preparado, mas sem credenciais.

GameDistribution, Gamezop, GameFlare e PlayKovo têm caminhos oficiais documentados, porém dependem de cadastro, aprovação do domínio, contrato, credenciais ou regras de anúncios. Nenhum feed público deve ser importado sem autorização. CrazyGames, Y8, Poki, Minijuegos e outros portais permanecem fora do escopo sem autorização expressa.

Fontes oficiais já registradas em `docs/games-provider-research.md`:

- https://gamedistribution.com/developers/partnership/
- https://static.gamedistribution.com/terms/publisher.html
- https://docs.platform.gamezop.com/publishers/gamezop/types-of-integration/all-games-api
- https://business.gamezop.com/publishers
- https://distribution.gameflare.com/publishers/
- https://playkovo.com/partners/terms

## Bloqueadores de conformidade

Não ativar fornecedor novo, alterar `ads.txt`, alterar AdSense, comprar tráfego, colocar anúncios sobre controles ou tratar cliques em anúncios como objetivo de crescimento. Antes de ativar um parceiro, confirmar licença, domínio, território, cache, branding, iframe, publicidade interna, consentimento, revenue share e compatibilidade contratual com o AdSense.

## Campanhas sociais e padrão UTM

Use o mesmo nome de campanha nas três redes, mas diferencie a plataforma em `utm_source` e o vídeo/gancho em `utm_content`. Para publicações orgânicas, use `utm_medium=organic_social`; para anúncios pagos, use `utm_medium=paid_social` (ou `cpc` para busca paga, se adotado em todo o plano). Escreva valores em minúsculas, sem acentos nem espaços, usando `_` para separar palavras. Não use UTMs para incluir nomes, e-mails ou outros dados pessoais.

Padrão para cada vídeo:

```text
https://www.zapgame.com.br/jogos/<slug-do-jogo>?utm_source=<plataforma>&utm_medium=organic_social&utm_campaign=desafio_da_semana_2026w51&utm_content=video_01_hook_pontuacao
```

Exemplos de `utm_source`: `tiktok`, `instagram` e `youtube`. Mantenha `utm_campaign` igual para a mesma iniciativa nas três redes; altere `utm_content` para cada vídeo, gancho ou versão. Para uma nova semana, crie um valor de campanha novo, como `desafio_da_semana_2026w52`. Não preencha `utm_term` em posts orgânicos sem um uso definido.

Para mídia paga, use a mesma estrutura, alterando a mídia e identificando o anúncio em `utm_content`, por exemplo:

```text
https://www.zapgame.com.br/jogos/<slug-do-jogo>?utm_source=tiktok&utm_medium=paid_social&utm_campaign=desafio_da_semana_2026w51&utm_content=video_01_hook_pontuacao
```

Use links diretos para a ficha do jogo que aparece no vídeo, em vez de apontar para a home. Assim, GA4 recebe a origem da sessão e o evento `game_play_click` pode carregar os mesmos parâmetros UTM visíveis na URL. O site inclui UTMs atuais nos eventos de produto sem guardá-las em cookies ou armazenamento do navegador; depois que a navegação sai da URL marcada, os eventos seguintes não recebem UTMs adicionais da página, embora a atribuição de sessão do GA4 continue disponível.

## Funil e leitura de resultados

Leia os dados por etapas, sem confundir audiência do vídeo com visitas efetivamente atribuídas:

1. **Rede social:** visualizações, retenção inicial, tempo médio, conclusão, compartilhamentos e salvamentos, medidos nos relatórios nativos do TikTok, Instagram e YouTube.
2. **Chegada ao site:** sessões e usuários por origem, mídia, campanha e página de destino no GA4.
3. **Descoberta:** `game_detail_view`, `catalog_search` e cliques em recomendações.
4. **Intenção de jogar:** `game_play_click`; esse evento registra um clique no link externo, não confirma que o jogo carregou ou começou.
5. **Interesse e retorno:** `favorite_add`, sessões recorrentes e jornadas de navegação.

Métrica principal para comparar criativos: **cliques em Jogar por mil visualizações do vídeo**, calculada como `game_play_click / visualizações do vídeo × 1.000`. Acompanhe junto a retenção inicial, a proporção de sessões engajadas e a taxa de fichas que geram um clique em Jogar. Compare versões dentro da mesma plataforma, pois cada rede define visualizações de forma diferente.

GA4 é a fonte principal para atribuição UTM e conversões do site; use **Aquisição de tráfego** e cruze campanha com página de destino e eventos. Vercel Analytics complementa a análise de páginas e eventos. A documentação atual da Vercel indica que eventos personalizados estão disponíveis em planos Pro e Enterprise; valide disponibilidade e ambiente no painel do projeto. Os totais podem divergir por bloqueadores, consentimento, filtros e diferenças de processamento, e não devem ser somados entre plataformas. Looker Studio é opcional para consolidar relatórios. Search Console serve para busca orgânica e indexação, não para atribuir visualizações ou sessões de vídeos sociais.

As receitas de **Aquisição de tráfego**, campanhas manuais por `utm_content`, campanha × página de entrada e análise de `game_slug`/`cta_position` estão em `docs/ga4-paid-campaign-reports.md`. Use dimensões de campanha no escopo da sessão; os parâmetros do clique em jogo são dimensões de evento e servem para analisar jogo/CTA, não para substituir a atribuição da sessão.

Para a configuração de propriedades, teste técnico, parâmetros enviados e diagnóstico do Vercel Analytics, siga `docs/operations.md`. Nunca esconda analytics em proxy nem tente reenviar por outro caminho os eventos que um navegador bloqueou.

## Métricas gerais do produto e SEO

Acompanhar no GA4 e no Vercel Analytics: `game_detail_view`, `game_play_click`, `home_intent_click`, `favorite_add`, `favorite_remove`, recomendações exibidas e clicadas, taxa de erro e páginas por sessão. Search Console deve ser usado para impressões, cliques, CTR, consultas reais, páginas rastreadas mas não indexadas e Core Web Vitals.
