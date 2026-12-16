# Operação do Zap Game

## Variáveis do ambiente

Configure estas variáveis no projeto de produção:

| Variável | Onde é usada | Obrigatória |
|---|---|---|
| `GAMEPIX_API_KEY` | Catálogo server-side do GamePix | Sim para o catálogo GamePix |
| `GAMEMONETIZE_FEED_URL` | Feed oficial JSON/XML do GameMonetize | Não |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 | Não, mas necessária para medir o site no GA4 |
| `NEXT_PUBLIC_ADSENSE_HOME_SLOT` | Bloco responsivo de publicidade na home | Não, só depois de criar o bloco no AdSense |
| `NEXT_PUBLIC_ADSENSE_DETAIL_SLOT` | Bloco responsivo opcional nas fichas de jogos | Não, só depois de criar e revisar o bloco no AdSense |
| `GAMEZOP_API_URL` | Endpoint oficial Gamezop no adaptador server-side | Não; deve conter `{propertyId}` |
| `GAMEZOP_API_TOKEN` | Bearer token Gamezop, somente no servidor | Não |
| `GAMEZOP_PROPERTY_ID` | Property ID liberado para o domínio | Não |

O valor de `NEXT_PUBLIC_GA_MEASUREMENT_ID` deve ter o formato `G-XXXXXXXXXX`. Ele não é a propriedade do Google Analytics nem o código do AdSense.

## Google Analytics 4

1. Crie ou selecione uma propriedade GA4 na conta Google que administra o domínio.
2. Crie um fluxo de dados Web para `https://www.zapgame.com.br`.
3. Copie o Measurement ID que começa com `G-`.
4. Salve esse valor como `NEXT_PUBLIC_GA_MEASUREMENT_ID` no ambiente de produção.
5. Faça um novo deploy.
6. Abra o site e confirme em **Relatórios > Tempo real** se a visita aparece.

O código registra page views da entrada inicial e também das navegações internas do App Router. Eventos de descoberta e clique para jogar continuam sendo enviados pelos componentes existentes.

### Search Console + GA4: conversão por página de entrada

O evento `game_play_click` já é enviado quando a pessoa clica em **Jogar agora**. Ele mede a intenção de abrir o jogo, não confirma que o jogo carregou ou começou. Para comparar tráfego orgânico e cliques em jogos por página:

1. No GA4, confirme que o fluxo Web correto está recebendo dados e que `game_play_click` aparece em **Administrador > Exibição de dados > Eventos**. Marque-o como **evento principal** para disponibilizar métricas de taxa por sessão.
2. Vincule a propriedade verificada do Search Console: **Administrador > Vínculos de produtos > Vínculos do Search Console**. Escolha a propriedade de `zapgame.com.br` e o mesmo fluxo Web usado pelo GA4. A vinculação exige permissões no Google e não pode ser concluída pelo código do site.
3. Se os relatórios ainda não estiverem no menu do GA4, publique a coleção do Search Console em **Biblioteca**. Use **Search Console > Tráfego de pesquisa orgânica do Google** para comparar, por página de destino, cliques, impressões, CTR e posição com métricas do Analytics. A integração é compatível com dimensões de página de destino, país e dispositivo; os dados podem levar cerca de 48 horas para aparecer.
4. Para uma análise específica do botão, filtre o relatório/Exploração do GA4 para `Session source / medium = google / organic` e selecione `game_play_click` como evento principal. Compare sessões orgânicas e **Session key event rate** por página de destino. Se exportar a contagem de eventos, trate `game_play_click / sessões` como eventos por sessão — não como taxa de conversão, pois uma sessão pode ter vários cliques.
5. Exporte o Search Console por página e o GA4 por página de destino no mesmo período. Una os dados pelo caminho canônico, removendo domínio e parâmetros UTM e uniformizando barra final. Use o mesmo país e dispositivo em ambos quando fizer esse recorte. O modelo vazio está em `docs/templates/analise-paginas-gsc-ga4-zapgame.xlsx`.

Use CTR junto com posição, impressões e intenção da busca; não há benchmark universal. Cliques do Search Console e sessões do GA4 não devem coincidir exatamente por diferenças de atribuição, consentimento, bloqueadores, processamento e consultas anonimizadas. A integração não associa cada consulta de busca a um evento individual. Os dados do Search Console no GA4 começam a partir da configuração/verificação do vínculo e ficam disponíveis por até 16 meses; valide a janela escolhida antes de comparar períodos.

## Vercel Analytics e validação de eventos

O layout inclui `@vercel/analytics/next` em builds de produção. Para verificar a coleta:

1. No painel da Vercel, abra o projeto e **Analytics**. Confirme que Web Analytics está habilitado; se acabou de ativar, faça um novo deploy.
2. Selecione o período e o ambiente corretos (**Production** ou **Preview**).
3. Abra uma ficha de jogo e clique em **Jogar agora**. Em **Events**, procure `game_play_click`; também confira page views e `game_detail_view`.
4. Para diagnosticar, abra as ferramentas do navegador em **Network/Rede**, marque **Preserve log/Preservar registro**, filtre por `insights` e repita o clique. Procure requisições para `/_vercel/insights/` sem erro 4xx/5xx ou `ERR_BLOCKED_BY_CLIENT`. Em Preview, selecione Preview no painel; em produção, selecione Production.

`game_play_click` inclui `game_slug`, `game_source`, `game_title` e `cta_position`. Eventos acionados em uma URL que contém UTMs também recebem `utm_source`, `utm_medium`, `utm_campaign` e `utm_content` da página atual; esses valores não são guardados em cookies, `localStorage` ou `sessionStorage`. Para que o clique carregue essas UTMs no Vercel, use no vídeo o link direto para a ficha do jogo com as UTMs na URL. O GA4 também usa UTMs para atribuição de sessão. Para relatórios personalizados de parâmetros de evento, cadastre no GA4 dimensões de escopo de evento com nomes idênticos aos parâmetros enviados.

Se nenhuma página ou evento aparecer, confirme que Analytics está habilitado, que o deployment testado contém a implementação e que o painel está filtrado para o ambiente certo; pode ser necessário redeploy após ativar Analytics. A documentação atual da Vercel informa que eventos personalizados estão disponíveis em planos Pro e Enterprise; confirme a disponibilidade no plano do projeto. A integração não deve usar proxy para disfarçar analytics nem reenviar por outro caminho eventos bloqueados pelo visitante. Se o navegador bloquear a requisição, respeite essa escolha. Consulte também a [documentação de troubleshooting da Vercel](https://vercel.com/docs/analytics/troubleshooting) e a [documentação de eventos personalizados](https://vercel.com/docs/analytics/custom-events).

Para construir relatórios GA4 de campanhas pagas — desempenho por campanha, comparação de criativos via `utm_content`, campanha × página de entrada e análises por `game_slug` / `cta_position` — siga o guia [Relatórios GA4: campanhas pagas e cliques em jogos](ga4-paid-campaign-reports.md). A propriedade conectada na conta Google precisa receber as definições personalizadas e a seleção do evento principal; esses passos não são executados pelo código do repositório.

## Favoritos locais
As páginas de jogo permitem salvar até 30 favoritos no `localStorage` do navegador, sem cadastro, cookie novo ou sincronização com servidor. A lista fica em `/favoritos`, que usa `noindex` porque seu conteúdo depende do dispositivo do visitante e não é uma página editorial pública. Os eventos `favorite_add` e `favorite_remove` são enviados ao Vercel Analytics e ao GA4 quando disponíveis. Limpar o armazenamento do navegador remove a lista; isso é esperado e não deve ser tratado como dado de conta.

A criação da propriedade, do fluxo e das definições no Google Analytics precisa ser feita no painel do Google. A conta conectada à sessão de desenvolvimento não expôs uma propriedade GA4 para configuração automática.

## AdSense

O layout já carrega o script do publisher configurado no projeto. A aprovação do domínio e a publicação de blocos de anúncio são etapas do painel do AdSense. Não incentive cliques, não compre tráfego e não coloque anúncios em posições que confundam o visitante com o botão de jogar.

Os componentes de publicidade só renderizam quando o slot correspondente existe. O slot da home fica fora do grid de jogos; o slot opcional das fichas aparece depois da área de descoberta e antes da curadoria/relacionados. Ambos recebem o rótulo “Publicidade” e reservam altura para reduzir mudanças de layout. Não preencha essas variáveis com IDs inventados: primeiro crie os blocos responsivos no painel do AdSense e use os `data-ad-slot` fornecidos pelo Google.

A recomendação é ativar primeiro apenas um slot nas fichas, observar visualizações, preenchimento, RPM, Core Web Vitals e cliques acidentais no GA4/AdSense, e só então decidir se a home também precisa de inventário. Não colocar anúncios dentro do botão “Jogar agora”, sobre controles ou em posições que pareçam parte da curadoria.

Antes de ativar novos formatos, valide `ads.txt`, consentimento aplicável, política de privacidade e experiência em celular. A receita deve ser avaliada com dados reais do AdSense e do GA4.

## Novos catálogos

GamePix e GameMonetize são adaptados separadamente. Um novo fornecedor só deve entrar depois de fornecer feed, API ou embed oficial, autorização para o domínio `zapgame.com.br`, regras para o Brasil e regras de anúncios.

Os candidatos documentados em `docs/games-provider-research.md` são GameDistribution, Gamezop, GameFlare e PlayKovo. O adaptador Gamezop foi preparado, mas permanece inerte até que as três variáveis estejam configuradas. `GAMEZOP_API_URL` deve ser o endpoint exato fornecido pela documentação/Account Manager e conter literalmente `{propertyId}`; isso evita inventar uma URL ou assumir o formato de autenticação. Cadastro, feed público ou API documentada não significam acesso automático ao catálogo nem autorização para redistribuição. Não adicione scraping de portais como CrazyGames, Y8, Poki ou Minijuegos.

A home recebeu apenas uma melhoria visual de baixo risco na faixa de confiança/descoberta: contraste, gradiente discreto, separadores e comportamento responsivo foram refinados sem alterar catálogo, anúncios, `ads.txt` ou rotas.

## Verificação após deploy

Verifique estes endereços sem depender do JavaScript do navegador:

- `https://www.zapgame.com.br/robots.txt`
- `https://www.zapgame.com.br/sitemap.xml`
- uma página editorial de guia
- uma página de jogo com curadoria
- uma rota inexistente, que deve retornar 404

Depois, confirme no GA4 uma page view, um `game_detail_view` e um `game_play_click` de teste.

## Auditoria do catálogo

O comando `pnpm run audit:catalog` consulta a API pública e o sitemap do `https://www.zapgame.com.br` para detectar IDs ou slugs duplicados, campos essenciais ausentes, imagens inseguras e URLs duplicadas no sitemap. Para auditar outro ambiente autorizado, use `CATALOG_AUDIT_URL=https://exemplo.test pnpm run audit:catalog`. O relatório é um alarme estrutural; não substitui a confirmação de licença, disponibilidade do jogo, Search Console, GA4 ou regras contratuais dos fornecedores.
