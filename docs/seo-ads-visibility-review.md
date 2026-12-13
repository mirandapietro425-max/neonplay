# Revisão de visibilidade orgânica e anúncios

**Projeto:** Zap Game (`zapgame.com.br`)
**Data da verificação:** 13 de dezembro de 2026

O site tem base técnica para rastreamento: as páginas públicas entregam HTML, usam títulos e canônicos próprios, o `robots.txt` permite o rastreamento público e o sitemap publicado contém 1.726 URLs. A verificação encontrou blocos AdSense configurados na home e em fichas de jogos. Os relatórios do Google Search Console e do AdSense são necessários para medir indexação, posições, impressões, preenchimento e receita.

O próximo passo para melhorar a visibilidade é acompanhar no Search Console as consultas e URLs que geram impressões. O Google recomenda conteúdo útil, original e estruturado. Não há garantia de inclusão ou posição nos resultados. Páginas repetitivas criadas principalmente para ranquear podem violar as políticas de spam. [1] [2]

## Verificações públicas

Em uma consulta ao site publicado, a home, uma categoria, um guia e uma ficha de jogo retornaram HTTP 200, título, descrição e canonical coerentes. Uma rota inexistente retornou HTTP 404. O `robots.txt` publicado permite `/`, bloqueia `/api/` e aponta para o sitemap. O sitemap foi acessível e continha 1.726 URLs na verificação.

A home e uma ficha de jogo continham o código de um bloco AdSense no HTML. O `ads.txt` também respondeu com HTTP 200. Isso confirma que a integração está publicada, mas a confirmação de impressões, preenchimento, visibilidade e RPM precisa ser feita nos relatórios do AdSense.

## Alterações feitas nesta branch

- Acrescentei ao quiz uma explicação estática de como as três respostas orientam as recomendações e links HTML para guias e categorias. Isso torna a página útil antes da interação e cria caminhos rastreáveis para conteúdo relacionado.
- Removi canonical e metadados sociais herdados da home na página local de favoritos, que já está marcada `noindex`.
- Corrigi o título H1 da página 404 global para “Página não encontrada”.
- Paralelizei consultas independentes aos catálogos na geração do sitemap, nas páginas de categoria e na geração de fichas. As buscas de uma ficha agora consultam apenas o provedor indicado pelo prefixo do slug.
- Centralizei o ID público do publisher usado pelo script e pelos blocos AdSense para evitar divergência entre essas configurações.

## Anúncios: o que manter e o que medir

Não aumentei a quantidade de anúncios nem movi os blocos para perto de “Jogar agora”. As políticas do AdSense pedem separação clara entre publicidade e navegação e alertam para cliques acidentais. Em páginas de jogos, o Google recomenda manter os anúncios a pelo menos 150 pixels do jogo. A ficha do Zap Game abre a versão jogável em um serviço externo; preserve distância visual entre o bloco, o CTA e qualquer controle que venha a ser exibido na página. [3] [4]

O estilo atual recolhe o espaço de um bloco enquanto ele não está preenchido. Quando um anúncio aparece, o contêiner passa a ocupar pelo menos 280 pixels. Isso pode deslocar o conteúdo. Antes de alterar esse comportamento, compare os Core Web Vitals no celular em páginas com anúncio preenchido e sem preenchimento. Reservar altura fixa reduz deslocamento, mas pode deixar um espaço vazio grande quando não há anúncio.

No AdSense, compare por unidade e dispositivo: impressões, cobertura/preenchimento, Active View (visibilidade) e RPM de página. Faça um teste por vez e não otimize por cliques. A home e as fichas já têm unidades na versão pública; mantenha a densidade atual até os dados justificarem outra decisão.

## Próximas ações no Google

1. Verifique `https://www.zapgame.com.br` no [Google Search Console](https://search.google.com/search-console/), se ainda não estiver verificado.
2. Envie `https://www.zapgame.com.br/sitemap.xml` e acompanhe páginas indexadas, páginas rastreadas sem indexação, impressões, cliques, CTR, consultas e Core Web Vitals.
3. Use a inspeção de URL para revisar exemplos de ficha, guia, categoria e quiz. Priorize as páginas que já recebem impressões e têm intenção clara de busca.
4. No AdSense, revise o estado das unidades, a cobertura, o RPM por página/dispositivo e os alertas de política antes de criar novos blocos.
5. Evite gerar muitas páginas quase iguais apenas para capturar palavras-chave. Para páginas de jogos de parceiros, mantenha descrições corretas, contexto editorial próprio e utilidade real para quem está escolhendo um jogo.

## Referências

[1]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide "Google Search Central SEO Starter Guide"
[2]: https://developers.google.com/search/docs/essentials/spam-policies "Google Search Central Spam Policies for Google Web Search"
[3]: https://support.google.com/adsense/answer/1346295?hl=pt-BR "Google AdSense policies for ad placement"
[4]: https://support.google.com/adsense/answer/2768340?hl=pt-BR "Google AdSense guidance for game pages"
