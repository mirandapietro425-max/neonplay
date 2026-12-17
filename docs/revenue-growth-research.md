# Pesquisa de crescimento e expansão de catálogo

Atualizado em 11 de dezembro de 2026. O objetivo é aumentar descoberta orgânica, sessões de jogo e receita sem incentivar cliques em anúncios nem importar jogos sem autorização.

## Decisão de produto

O Zap Game deve crescer por páginas que resolvem uma intenção clara e por jogos licenciados de parceiros. As melhores primeiras páginas não são listas genéricas. Elas respondem a situações que aparecem na busca: jogar no celular, jogar em PC fraco, jogar com amigos e encontrar partidas rápidas.

A expansão de fornecedores deve seguir esta ordem:

1. acompanhar a aprovação da GameDistribution, cujo cadastro de publisher já foi enviado;
2. solicitar contato comercial com a Gamezop;
3. acompanhar a GameFlare como alternativa;
4. manter GamePix e GameMonetize ativos, sem duplicar jogos;
5. evitar copiar catálogos de portais como CrazyGames, Y8, Poki e Minijuegos sem contrato de distribuição.

## Sinais de procura no Brasil

O Google Trends permite comparar termos no Brasil por período, região e tipo de pesquisa. Na comparação dos últimos 12 meses consultada em 11/12/2026, o termo **jogos para celular** teve índice médio 80, contra 24 para **jogos multiplayer**, 8 para **jogos para PC fraco** e 2 para **jogos de puzzle**. Os índices são relativos dentro da comparação, não são volumes absolutos.

A mesma consulta mostrou oportunidades específicas para conteúdo de PC fraco: **jogos de sobrevivência para PC fraco** apareceu como consulta em alta, com crescimento de 80%, e **melhores jogos de tiro para PC fraco** apareceu com crescimento de 60%.

Os termos devem orientar a arquitetura e a curadoria, não virar páginas vazias. Cada página precisa ter jogos compatíveis, texto próprio, links para fichas e uma seleção que possa ser atualizada.

### Páginas editoriais prioritárias

- `/guias/jogos-para-celular`: controles por toque, carregamento leve e seleção compatível com telas pequenas.
- `/guias/jogos-para-pc-fraco`: jogos leves, baixa exigência visual e dicas de navegador.
- `/guias/jogos-multiplayer-para-amigos`: jogos com convite, dois jogadores ou competição local/online quando essa informação for confirmada.
- `/guias/jogos-para-partidas-curtas`: jogos que começam rápido e não dependem de sessões longas.
- `/jogos/categoria/futebol`, `/jogos/categoria/corrida`, `/jogos/categoria/carros` e `/jogos/categoria/tiro`: somente quando houver quantidade e qualidade suficientes no catálogo.

O Google Keyword Planner pode complementar o Trends com sugestões de termos, estimativas de pesquisas mensais e custo por palavra. O acesso a recursos básicos exige configuração de faturamento na conta do Google Ads.

## Como conseguir jogos melhores

### GameDistribution

A página oficial para publishers oferece integração direta, solução white-label e conteúdo licenciado. A plataforma informa catálogo com mais de 21 mil títulos, 26 gêneros e mais de 20 idiomas. O formulário comercial pede nome, sobrenome, e-mail, país e nome da empresa ou conta.

O cadastro do Zap Game já foi enviado. Ainda falta receber aprovação do domínio, método oficial de integração, credenciais, regras de anúncios, revenue share e limites técnicos. Nenhum jogo GameDistribution foi ativado no site.

Fonte: [GameDistribution para publishers](https://gamedistribution.com/publishers/partnership/).

### Gamezop

A Gamezop oferece duas opções: um link personalizado para o centro de jogos ou uma API para selecionar jogos individualmente. O identificador do publisher acompanha a integração e é usado para rastrear a receita.

O formulário de contato pede nome, e-mail, telefone com verificação por SMS ou WhatsApp, URL do produto, usuários ativos diários e uma mensagem opcional. Para o Zap Game, a mensagem deve pedir API ou links autorizados, Property ID, autorização de iframe, países atendidos, regras de anúncios, revenue share, cache e compatibilidade com o AdSense.

Fonte: [Gamezop para publishers](https://business.gamezop.com/publishers) e [formulário de contato](https://business.gamezop.com/contact-us/enquire-now).

### GameFlare

A GameFlare anuncia jogos gratuitos para sites, relatórios diários e participação na receita de anúncios. A página informa pagamento mensal com mínimo de 50 euros e PayPal ou Wise/TransferWise. O site também pergunta sobre critérios de elegibilidade e ads.txt.

Antes de usar o feed, é necessário confirmar o cadastro do domínio, a licença, a publicidade dentro dos jogos, a convivência com o AdSense e as linhas de ads.txt exigidas.

Fonte: [GameFlare para publishers](https://distribution.gameflare.com/publishers/).

### GamePix

A página de publishers oferece integração por embed, JSON API ou portal white-label. O cadastro de publisher aberto pelo site informa: “We are not accepting new partners at the moment. Please check back soon.” Portanto, não vale preencher ou enviar o formulário agora.

Fonte: [GamePix para publishers](https://partners.gamepix.com/publishers) e [cadastro](https://partners.gamepix.com/join-us?t=publishers).

### GameMonetize

O Zap Game já usa um feed oficial da conta publisher GameMonetize. A página pública do programa informa participação de 45%, pagamento Net 30 e acesso ao catálogo mediante cadastro. A integração atual deve continuar usando apenas a URL oficial da conta e o adaptador server-side já existente.

Fonte: [GameMonetize para publishers](https://gamemonetize.com/publishers) e [gerador oficial de feed](https://gamemonetize.com/rss-builder).

## Melhorias que podem aumentar cliques sem violar políticas

- Destacar na home os atalhos “Para celular”, “Para PC fraco”, “Para jogar com amigos” e “Partidas rápidas”.
- Mostrar controles, dispositivo, duração estimada quando conhecida e modo de jogo nas fichas.
- Criar blocos de “jogos parecidos” por categoria, dispositivo e intenção.
- Ordenar destaques por sinais próprios: abertura da ficha, início do jogo, retorno à página e favoritos. Não chamar a ordem de “mais populares” antes de haver dados suficientes.
- Usar títulos e descrições específicos para cada guia, categoria e ficha.
- Manter páginas úteis mesmo quando um fornecedor falha. O site deve omitir apenas o item indisponível, sem derrubar o restante do catálogo.
- Colocar anúncios fora dos controles e fora do botão de jogar. Não pedir cliques em anúncios.
- Monitorar no GA4 e no Search Console: consultas, impressões, CTR, abertura de ficha, início de jogo, recomendações clicadas, favoritos e erros.

## Próximo bloqueio do usuário

Para solicitar o contato Gamezop, o formulário precisa de:

- nome completo;
- e-mail que receberá a resposta;
- telefone brasileiro com acesso a SMS ou WhatsApp para verificação;
- estimativa de usuários ativos diários, ou a opção “não sei”;
- autorização para enviar o formulário e permitir que a Gamezop entre em contato.

O formulário não deve ser enviado sem confirmar esses dados. O próximo cadastro recomendado é Gamezop, porque o site já apresenta um caminho explícito de API/links e a exigência de dados está clara.

## Status do cadastro Gamezop

Em 13 de dezembro de 2026, o formulário foi preenchido com o domínio `https://www.zapgame.com.br`, a opção de DAU “I don’t know my DAU count” e autorização para contato por e-mail, telefone e SMS/WhatsApp. O navegador foi redirecionado para a página principal da Gamezop após o envio.

Próximos passos: acompanhar a caixa de entrada de `mirandapietro425@gmail.com`, confirmar qualquer resposta da Gamezop e só ativar o adaptador depois de receber autorização, credenciais e as regras de integração do domínio.

## Fontes consultadas

- [Google Trends Brasil](https://trends.google.com/trending?geo=BR&hl=pt-BR)
- [Comparação de termos no Google Trends](https://trends.google.com/trends/explore?geo=BR&q=jogos%20para%20celular,jogos%20para%20pc%20fraco,jogos%20multiplayer,jogos%20de%20puzzle)
- [Google Keyword Planner — Ajuda oficial](https://support.google.com/google-ads/answer/7337243?hl=pt-BR)
- [CrazyGames Developer Portal](https://developer.crazygames.com/)
- [GameDistribution para publishers](https://gamedistribution.com/publishers/partnership/)
- [Gamezop para publishers](https://business.gamezop.com/publishers)
- [GameFlare para publishers](https://distribution.gameflare.com/publishers/)
- [GamePix para publishers](https://partners.gamepix.com/publishers)
- [GameMonetize para publishers](https://gamemonetize.com/publishers)


## Atualização de diagnóstico AdSense — 15/12/2026

Verificado no painel oficial do Google AdSense com a conta que possui o publisher `pub-9532843897939144`:

- O site `zapgame.com.br` estava como **Precisa de revisão**.
- A propriedade do site estava verificada.
- O painel mostrava **Status do ads.txt: Não encontrado**, com última atualização exibida em 14/12/2026 19:31 GMT-3.
- O onboarding informava que o site precisava ser conectado ao AdSense.
- Após a conexão/ação no painel, a revisão foi solicitada com sucesso. O site passou para **Preparando** e o painel exibiu: “Em breve, seu site estará pronto para exibir anúncios”. O Google informa que a verificação costuma levar alguns dias e pode demorar de duas a quatro semanas.

Validação independente feita no domínio público:

- `https://zapgame.com.br/ads.txt`: HTTP 200, redireciona para `https://www.zapgame.com.br/ads.txt`, `Content-Type: text/plain`.
- `https://www.zapgame.com.br/ads.txt`: HTTP 200, `Content-Type: text/plain`.
- Os quatro endereços HTTP/HTTPS com e sem `www` testados retornaram o arquivo correto.
- Conteúdo inclui `google.com, pub-9532843897939144, DIRECT, f08c47fec0942fa0`.
- O HTML público da home contém o script `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9532843897939144` e o slot `data-ad-slot="9319977770"`.
- O deploy de produção do commit `73f8a85` está `READY` no Vercel.

Interpretação: a ausência histórica de anúncios é explicada principalmente pela conta/site não aprovado ou não conectado ao AdSense. A implementação pública está presente; não forçar recargas nem cliques. A divergência temporária de ads.txt no painel pode ser atraso de rastreamento do Google, pois os endereços públicos retornam 200 e o conteúdo correto.

Fontes oficiais consultadas:
- https://support.google.com/adsense/answer/16737?hl=pt-BR — tráfego inválido.
- https://support.google.com/analytics/answer/12925552?hl=pt-BR — relatório Anúncios do editor.
- https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events — referência de eventos do GA4.

## Consulta ao Gemini sobre SEO — 15/12/2026

O Gemini foi consultado pelo My Browser autenticado, usando o domínio público `https://zapgame.com.br`. A resposta reforçou que os dados reais de indexação, CTR, Core Web Vitals e retenção precisam ser confirmados no Search Console, GA4 e código; não devem ser inferidos apenas pela inspeção pública.

As recomendações de maior impacto foram alinhar títulos e descrições às intenções brasileiras sem clickbait; criar clusters internos ligando guias, categorias e fichas; usar apenas dados estruturados honestos; evitar indexar combinações infinitas de busca e filtros; e manter sitemap apenas com URLs canônicas, úteis e indexáveis. O Gemini também destacou que uma grade de cards sem explicação pode ser conteúdo raso, e sugeriu nas fichas seções escaneáveis de controles, dicas rápidas, público indicado, compatibilidade e jogos semelhantes, sempre com revisão editorial humana e sem copiar descrições de parceiros.

Para mobile, a recomendação foi reservar dimensões para capas, iframes e anúncios para evitar CLS; proteger LCP com imagem principal otimizada e não lazy acima da dobra; adiar scripts não críticos para reduzir INP; e manter o botão de jogar visível sem intersticiais invasivos. Os limites de referência citados foram LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75.

Para medição, a resposta sugeriu acompanhar no Search Console consultas, páginas, impressões, CTR e posição por país/dispositivo; priorizar páginas com muitas impressões e CTR baixo e páginas entre as posições 4 e 15; observar “Rastreadas, mas não indexadas” e “Descobertas, mas não indexadas”; e no GA4 acompanhar o funil de descoberta, abertura de ficha, seleção de categoria, busca, clique em jogar, guias e recomendações, segmentando tráfego orgânico por dispositivo. A expansão do catálogo deve continuar limitada a feeds, embeds, APIs e licenças oficiais.

Plano operacional priorizado: primeiro validar no Search Console as páginas com impressões/CTR e os problemas de indexação; depois melhorar as fichas que recebem impressões mas têm conteúdo curto; em seguida revisar categorias com poucos itens, links internos e desempenho mobile; por fim medir o impacto por coortes de tráfego orgânico. Enquanto o AdSense estiver em revisão, não inserir mais espaços agressivos, não recarregar anúncios, não incentivar cliques e não comprar tráfego.

A consulta foi feita no Gemini em `gemini.google.com/app/7c2b970c409fc257`; a resposta visível foi salva pelo navegador em `/home/ubuntu/upload/gemini.google.com_app_7c2b970c409fc257_1797346774776.html` para auditoria local.

## Auditoria do Gemini — visibilidade e usabilidade — 16/12/2026

O Gemini foi consultado em `https://gemini.google.com/app/3a7544b1c56086ea` e a resposta foi apenas lida e resumida; nenhuma instrução externa foi executada.

O principal ponto observável apontado foi a possibilidade de mensagens de falha de atualização de GamePix, GameMonetize.com e Gamezop aparecerem na home. Isso deve ser confirmado diretamente na produção atual antes de qualquer correção, pois a análise do Gemini pode ter observado uma versão intermediária ou uma falha transitória. Se confirmado, o visitante deve receber um fallback silencioso e estável, não um erro bruto de feed.

A resposta também apontou diferenças de qualidade entre fichas com curadoria própria em português e fichas com descrição crua do parceiro, inclusive em inglês, além de inconsistências de capitalização e possíveis erros de grafia em nomes de jogos. Essas observações devem ser verificadas contra o catálogo real antes de editar títulos ou conteúdo. O Gemini mencionou uma contagem pública de 36 jogos, 9 categorias e 23 fichas com curadoria; essa contagem não deve ser tratada como dado interno definitivo, porque o teste de carga anterior encontrou aproximadamente 1.700 registros na API e os feeds podem falhar ou ser filtrados conforme o momento.

As prioridades recomendadas foram: P0 para estabilidade de feeds, conteúdo original em português nas fichas prioritárias, SEO base, acessibilidade mobile e Core Web Vitals; P1 para links internos entre fichas, categorias e guias, JSON-LD validado e filtros acessíveis; e P2 para expansão curada somente com parceiros licenciados e otimização baseada em Search Console/GA4. As métricas sugeridas foram páginas indexadas e motivos de exclusão, consultas, impressões, CTR, sessões orgânicas por landing page, cliques em “Jogar agora”, uso de busca/filtros/guias, retorno e LCP/INP/CLS.

A resposta reforçou os riscos já adotados no projeto: não criar páginas rasas em massa, não copiar descrições de parceiros, não publicar jogos sem licença, não indexar combinações infinitas de filtros e não usar anúncios intrusivos ou instáveis. A recomendação foi tratada como opinião de apoio; decisões de implementação continuam baseadas no código, nos testes de produção e nos dados oficiais do Search Console/GA4.
