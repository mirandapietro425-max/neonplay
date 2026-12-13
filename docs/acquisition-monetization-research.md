# Aquisição e monetização do Neo Play

O Neo Play já tem uma base visual forte, mas a aquisição ainda depende de ampliar as portas de entrada: páginas editoriais para intenções específicas, links internos mais claros e dados reais do Search Console. A home publicada informa 36 jogos, 9 categorias e 23 fichas com curadoria; ela apresenta bem a marca, mas ainda precisa transformar melhor buscas genéricas como “jogos online grátis” em páginas dedicadas.

## O que foi verificado

A home pública entrega conteúdo em HTML inicial, títulos, categorias, guias, links para fichas e chamadas para jogar. Isso atende a uma base importante de rastreabilidade e descoberta. A nova landing page `/jogos-online-gratis` foi adicionada com conteúdo próprio, links para categorias e guias, metadados sociais e entrada no sitemap.

A conta Google autenticada disponível na sessão não tem acesso à propriedade `sc-domain:zapgame.com.br` no Search Console. Por isso, não foram usados números inventados de impressões, cliques, CTR, posição ou volume de palavras-chave. O Search Console é a fonte correta para descobrir consultas reais, páginas com maior impressão e oportunidades de CTR; o relatório oficial permite separar os dados por consultas, páginas, países, dispositivos e datas [1].

O Google Trends abriu a comparação de termos no Brasil, mas não entregou a série numérica na sessão por causa da proteção de verificação. A pesquisa pública serve como indicação de temas, não como substituta dos dados da propriedade.

## Temas de busca para priorizar

As páginas devem responder a uma intenção por vez. Os grupos abaixo são oportunidades editoriais, não estimativas de volume:

| Grupo | Página ou conteúdo recomendado | Motivo de aquisição |
|---|---|---|
| Jogos online grátis | `/jogos-online-gratis` | Intenção ampla e compatível com a proposta principal do site |
| Jogos de navegador | Home, categorias e guias existentes | Explica a vantagem de jogar sem instalação |
| Jogos para jogar no celular | Guia temático existente | Atende uma necessidade de compatibilidade e uso |
| Jogos para PC fraco | Guia temático existente ou novo guia | Responde a uma restrição concreta do usuário |
| Jogos para jogar com amigos | Guia existente | Tem intenção de escolha e compartilhamento |
| Jogos para partidas curtas | Guia existente | Pode capturar buscas de ocasião |
| Jogos de arcade, ação, esporte e puzzle | Categorias indexáveis | Cria caminhos claros para exploração |
| Jogos clássicos | Conteúdo editorial e coleções | Diferencia o Neo Play de um catálogo genérico |

O Google recomenda conteúdo original, útil, atualizado e escrito para pessoas. Também orienta a usar títulos claros, descrições específicas, links internos com texto descritivo e imagens relevantes [2]. A estratégia deve ampliar páginas realmente úteis, não gerar centenas de fichas automáticas com o mesmo texto.

## Melhorias de design e conversão aplicadas

A home passou a apresentar a landing page de jogos online grátis dentro da área de guias. O CTA leva diretamente ao catálogo. A nova página usa o sistema visual existente, contém quatro caminhos de categoria e encaminha visitantes para guias de celular, partidas curtas e amigos.

O título e a descrição globais foram ajustados para incluir “jogos online grátis” de forma natural. O título social também foi alinhado ao mesmo posicionamento para melhorar compartilhamentos e prévias.

A próxima melhoria de design com maior impacto provável é testar, com dados, duas variações do primeiro bloco da home: uma centrada em “jogar agora” e outra centrada em “encontrar um jogo por categoria”. A medição deve usar eventos existentes de abertura de jogo, clique para jogar e descoberta.

## Monetização: o que pode ser feito

**AdSense:** continua sendo a opção mais segura para testar primeiro. O código atual só carrega o script quando existe um slot real configurado. Ainda não há garantia de aprovação ou de receita. O Google recomenda evitar anúncios que atrapalhem a leitura ou dificultem o uso da página [2].

**Google Ads:** Google Ads é principalmente a plataforma para anunciantes comprarem tráfego. Ela não é uma alternativa de receita para o publisher. Comprar campanhas pode trazer visitantes, mas só deve ser considerado depois de medir retenção, custo por visita e cliques para jogar; não deve ser usado para mascarar baixa aquisição orgânica.

**Redes e plataformas de jogos:** GameDistribution, Gamezop, GameFlare e PlayKovo podem trazer catálogo e, em alguns modelos, participação em anúncios. Cada uma depende de contrato, cadastro, autorização de domínio, regras de embed, território, branding e anúncios próprios. O código pode preparar adaptadores, mas a ativação depende dos documentos e credenciais reais já registrados em `docs/games-provider-research.md`.

**Header bidding:** tecnicamente permite que várias fontes disputem uma impressão ao mesmo tempo. A documentação oficial da Amazon explica que o método envia lances de múltiplas fontes para um ad server e pode aumentar a competição [3]. Para o tamanho atual do catálogo, ainda não é o próximo passo: wrappers e parceiros podem aumentar latência, complexidade, consentimento e manutenção. Deve ser reavaliado quando houver tráfego suficiente e uma conta aprovada em uma solução de monetização gerenciada.

**Venda direta de patrocínio:** é viável antes de uma grande escala se o site tiver um público definido. Exemplos seguros são uma coleção patrocinada claramente identificada, uma posição fixa de marca fora do botão de jogar ou uma parceria com loja de periféricos. A proposta deve separar conteúdo editorial de publicidade e não pode prometer resultados que não foram medidos.

**Afiliados:** podem ser testados com produtos relacionados ao público, como controles, teclados, headsets e serviços de jogos. A implantação exige links identificados, divulgação da relação comercial e páginas que realmente ajudem na escolha. Não deve haver links afiliados espalhados em fichas sem relação com o conteúdo.

A melhor ordem é: medir AdSense e GA4, crescer páginas editoriais e tráfego orgânico, buscar um parceiro de jogos com contrato claro e só então avaliar demanda publicitária adicional ou patrocínio direto.

## Próximas ações

1. Dar acesso de leitura do Search Console à conta usada pela sessão, ou enviar uma exportação do relatório de desempenho com consultas, páginas, cliques, impressões, CTR e posição.
2. Medir a landing page `/jogos-online-gratis` após o deploy.
3. Criar um guia original sobre jogos leves para PC fraco, caso esse tema ainda não tenha uma página editorial completa.
4. Melhorar a cobertura de categorias com poucos jogos sem publicar páginas vazias.
5. Adicionar rastreamento de clique nos CTAs editoriais e comparar a taxa de abertura de fichas por origem.
6. Só depois de tráfego qualificado, conversar com redes de publisher e soluções gerenciadas de anúncios.

## Referências

[1]: https://support.google.com/webmasters/answer/7576553?hl=pt-BR "Relatório de Performance do Search Console"
[2]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide "Google SEO Starter Guide"
[3]: https://advertising.amazon.com/library/guides/header-bidding "Amazon Ads: Header bidding"
[4]: https://developers.google.com/search/docs/appearance/google-discover "Google Search Central: Discover e seu site"
[5]: https://adsense.google.com/start/resources/platforms/ "Google AdSense: plataformas para publishers"
