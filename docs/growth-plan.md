# Plano de crescimento do Zap Game

Atualizado em 11 de dezembro de 2026. Este plano reúne a auditoria do projeto, a análise do site público, as recomendações obtidas no ChatGPT e Gemini pelo navegador autenticado e a pesquisa de fornecedores documentada em `docs/games-provider-research.md`.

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

## Métricas

Acompanhar no GA4 e no Analytics: `game_detail_view`, `game_play_click`, `home_intent_click`, `favorite_add`, `favorite_remove`, recomendações exibidas e clicadas, taxa de erro e páginas por sessão. Search Console deve ser usado para impressões, cliques, CTR, consultas reais, páginas rastreadas mas não indexadas e Core Web Vitals.
