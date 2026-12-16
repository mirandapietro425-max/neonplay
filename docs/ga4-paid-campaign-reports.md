# Relatórios GA4: campanhas pagas e cliques em jogos

Este guia configura o plano de análise do Zap Game para responder quais campanhas, criativos e páginas levam sessões pagas a clicar em **Jogar**. Ele descreve configurações no GA4; não faz alterações automáticas na conta Google.

## Pré-requisitos

- O fluxo Web do GA4 correto está instalado no Zap Game por `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
- `game_play_click` está chegando à propriedade. O evento registra o clique no link para abrir um jogo; não comprova que o jogo iniciou.
- `game_play_click` foi marcado como **evento principal** em **Administrador > Exibição de dados > Eventos**.
- Links pagos usam UTMs consistentes. Padrão recomendado:

```text
https://www.zapgame.com.br/jogos/<slug>?utm_source=tiktok&utm_medium=paid_social&utm_campaign=desafio_da_semana_2026w51&utm_content=video_01_hook_pontuacao
```

Use `utm_source` para a plataforma (`tiktok`, `instagram`, `youtube`, `meta` ou outra convenção única), `utm_medium=paid_social` para mídia paga em redes sociais (`cpc` para busca paga, se essa for a convenção escolhida), `utm_campaign` para a iniciativa e `utm_content` para o anúncio/criativo. Mantenha valores em minúsculas, sem dados pessoais e consistentes entre links. Envie o anúncio à ficha do jogo apresentado sempre que possível.

O site já envia `game_play_click` com `game_slug`, `game_title`, `game_source` e `cta_position`. Também anexa `utm_source`, `utm_medium`, `utm_campaign` e `utm_content` do URL atual ao evento quando esses parâmetros ainda estão na URL. Não é necessário gravar UTMs em cookies ou armazenamento local para relatórios de campanha do GA4: use as dimensões de **sessão** do GA4, que preservam a atribuição da sessão.

## Relatório 1 — campanhas pagas que geram cliques em Jogar

**Objetivo:** comparar volume e taxa de sessões com pelo menos um `game_play_click`.

1. Abra **Relatórios > Aquisição > Aquisição de tráfego**.
2. Use como dimensão principal **Campanha da sessão**. Se a lista não oferecer uma decomposição útil, use **Origem/mídia da sessão** e acrescente Campanha da sessão como dimensão secundária.
3. Adicione ou mantenha estas métricas: **Sessões**, **Eventos principais**, **Taxa de eventos principais da sessão**, **Sessões engajadas** e **Taxa de engajamento**.
4. No seletor de eventos principais do relatório, selecione `game_play_click` em vez de todos os eventos principais.
5. Aplique um filtro para campanhas pagas: **Agrupamento de canais padrão da sessão = Redes sociais pagas** ou a mídia controlada pela convenção UTM, como `paid_social` / `cpc`. Se misturar plataformas pagas, mantenha Origem/mídia da sessão como dimensão secundária.
6. Escolha datas com campanhas ativas e compare períodos equivalentes.

**Leitura:** `Eventos principais` conta ocorrências; uma sessão pode gerar mais de uma. **Taxa de eventos principais da sessão** é a taxa de sessões com evento principal dividido pelo total de sessões. Priorize essa taxa para comparar conversão por campanha. Não compare com **Aquisição de usuários**, que usa escopo de usuário, não de sessão.

## Relatório 2 — criativos e links (`utm_content`)

**Objetivo:** saber quais anúncios ou vídeos pagos levam as sessões com melhor resultado.

1. Em **Relatórios > Aquisição > Visão geral**, tente o card de campanhas manuais e abra **Ver campanhas manuais** (o nome pode variar conforme o idioma/coleção publicada).
2. Use **Nome da campanha manual da sessão** e **Conteúdo do anúncio manual da sessão** como dimensões. Conteúdo do anúncio manual da sessão corresponde ao valor de `utm_content`.
3. Compare **Sessões**, **Eventos principais** e **Taxa de eventos principais da sessão**, selecionando `game_play_click` como evento principal.
4. Filtre para a mídia paga em questão e compare criativos dentro da mesma plataforma/campanha e janela de datas.

Se preferir uma Exploração: crie uma **Exploração de formato livre**, importe as dimensões de sessão **Origem da campanha manual**, **Mídia da campanha manual**, **Nome da campanha manual** e **Conteúdo do anúncio manual**, e métricas **Sessões**, **Eventos principais** e **Taxa de eventos principais da sessão**. Use `game_play_click` como evento principal selecionado e aplique o filtro do canal pago.

## Relatório 3 — campanha paga × página de entrada

**Objetivo:** distinguir um criativo que traz sessões de uma página que transforma essas sessões em cliques.

Na **Exploração de formato livre**, coloque **Nome da campanha manual da sessão** e **Página de destino** nas linhas; adicione **Origem/mídia da sessão** ou **Categoria do dispositivo** como dimensão adicional quando necessário. Use **Sessões**, **Eventos principais** e **Taxa de eventos principais da sessão**, com `game_play_click` selecionado como evento principal. Filtre para Paid Social / a mídia UTM paga em análise e compare páginas no mesmo período.

A dimensão Página de destino descreve a primeira página da sessão. Não use a string UTM nela como chave da campanha: use Campanha da sessão, Origem/mídia da sessão e Conteúdo do anúncio manual da sessão.

## Relatório 4 — jogo e posição do CTA

**Objetivo:** ver quais jogos e CTAs recebem cliques nos relatórios e Explorações.

Como `game_slug` e `cta_position` são parâmetros personalizados do evento, registre-os uma única vez como dimensões personalizadas no GA4:

1. **Administrador > Exibição de dados > Definições personalizadas > Criar dimensões personalizadas**.
2. Crie uma dimensão com escopo **Evento**, parâmetro `game_slug`.
3. Crie outra dimensão com escopo **Evento**, parâmetro `cta_position`.
4. Opcionalmente registre `game_source` para comparar fornecedores.
5. Aguarde o processamento de dados novos e adicione as dimensões a uma Exploração de formato livre.

Na Exploração, filtre **Nome do evento = `game_play_click`** e use `game_slug` / `cta_position` nas linhas, junto a **Contagem de eventos** e **Usuários ativos**. Essas contagens mostram volume, não uma taxa de conversão de cada jogo. Para uma taxa por jogo, é necessário um denominador comparável, como sessões que visualizaram a ficha daquele mesmo jogo. Não trate eventos por sessão como taxa de conversão; uma sessão pode ter vários cliques.

As dimensões personalizadas só ajudam nos relatórios a partir da configuração/coleta correspondente; não recuperam retroativamente parâmetros que não haviam sido registrados. O GA4 pode levar 24–48 horas para disponibilizá-las em relatórios.

## Investimento e custo por resultado

UTMs identificam a campanha, mas não transmitem automaticamente gasto ou custo por clique. Para comparar CPA/ROAS, vincule a conta de anúncios compatível ao GA4 ou combine exportação de gasto da plataforma com os resultados GA4 por campanha. Meta/TikTok/YouTube pagos podem exigir conciliação externa, dependendo da integração disponível. Não estime custo usando apenas sessões ou UTMs.

## QA antes de confiar no relatório

- Use **DebugView** ou o **Assistente de tags** para confirmar que um clique de teste envia `game_play_click` e os parâmetros esperados.
- Confirme que `NEXT_PUBLIC_GA_MEASUREMENT_ID` aponta para a propriedade que está aberta no GA4.
- Confira que as campanhas têm `utm_source`, `utm_medium` e `utm_campaign` preenchidos e padronizados; para comparar criativos, use `utm_content`.
- Use dimensões **da sessão** para atribuição de campanha. Os parâmetros UTM anexados ao evento refletem apenas o URL atual; após navegação para outra URL sem UTMs, eles podem não estar anexados a eventos seguintes, embora a atribuição da sessão do GA4 continue disponível.
- Compare campanhas equivalentes por período, plataforma, país e dispositivo. Consentimento, bloqueadores, atribuição e processamento podem causar diferenças.
- `game_play_click` é um clique no link externo de jogo, não prova que o jogo carregou, iniciou ou foi jogado.

## Referências oficiais

- [Relatório Aquisição de tráfego](https://support.google.com/analytics/answer/12923437?hl=pt-BR)
- [Relatório de campanhas manuais](https://support.google.com/analytics/answer/14264492?hl=pt-BR)
- [Criadores de URLs e boas práticas UTM](https://support.google.com/analytics/answer/10917952?hl=pt-BR)
- [Marcar eventos como principais](https://support.google.com/analytics/answer/13128484?hl=pt-BR)
- [Dimensões personalizadas no escopo do evento](https://support.google.com/analytics/answer/14239696?hl=pt-BR)
- [Aquisição de usuários x Aquisição de tráfego](https://support.google.com/analytics/answer/14731736?hl=pt-BR)
