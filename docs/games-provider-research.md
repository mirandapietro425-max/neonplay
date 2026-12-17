# Fornecedores adicionais de jogos HTML5 para o Zap Game

Pesquisa atualizada em 11 de dezembro de 2026. Os fatos abaixo vêm das páginas oficiais consultadas e não representam aprovação do domínio `zapgame.com.br`, disponibilidade de títulos no Brasil ou previsão de receita. Antes de publicar qualquer parceiro, é necessário confirmar por escrito a licença, o domínio, o território, o método de incorporação, as regras de anúncios e a participação financeira.

## Resultado direto

Nenhum novo fornecedor foi integrado nesta rodada. A pesquisa encontrou programas oficiais para publishers, mas todos exigem cadastro, credenciais, aprovação, whitelist, registro do domínio ou aceite de termos específicos. Um feed público de metadados não é, sozinho, autorização para republicar jogos.

A recomendação atual é priorizar contatos oficiais com **GameDistribution**, **Gamezop** e **GameFlare**, nesta ordem prática: GameDistribution tem um contrato de licença de publisher explícito; Gamezop documenta API e rastreamento por identificador do publisher; GameFlare publica feed XML/JSON e uma divisão anunciada, mas condiciona a oferta a sites estabelecidos. **PlayKovo** continua em espera até confirmar por escrito a compatibilidade com o AdSense próprio do Zap Game; seus termos permitem embeds e feed, mas controlam a publicidade dentro dos jogos e anunciam share atual de 30%.

## Shortlist fundamentada

### 1. GameDistribution — candidato mais claro para contato comercial

A página oficial de parceria descreve uma rede B2B de publishers e informa que a monetização usa SDK com pre-rolls, mid-rolls e anúncios recompensados. A documentação também diz que o processo envolve cadastro, upload, QA e lançamento; a aprovação pode levar até três semanas. O contrato de publisher concede uma sublicença limitada e não transferível para disponibilizar jogos nas propriedades cadastradas, condicionada ao cumprimento dos termos. O contrato também prevê tags fornecidas pela plataforma, aprovação da implementação técnica e autorização exclusiva para comercialização dos anúncios dentro dos jogos.

**Leitura para o Zap Game:** há um caminho real de publisher e licenciamento, mas não é um feed anônimo para copiar títulos. O domínio precisa ser aceito, a implementação deve seguir as tags/SDK e os anúncios do parceiro não podem ser alterados. Confirmar especificamente: elegibilidade de `zapgame.com.br`, países atendidos, revenue share de publisher, necessidade de tráfego mínimo, embed/link permitido e impacto das tags no AdSense do site.

Fontes: [GameDistribution Partnership][1] e [Publisher Game License Agreement][2].

### 2. Gamezop — API real, porém autenticada e dependente de Property ID

A documentação oficial da API `GET /v3/games` afirma que o endpoint devolve os jogos habilitados para o Property ID, usa Bearer token e retorna metadados, imagens e URL do jogo. A própria documentação recomenda cache no servidor e diz que uma atualização a cada 24 horas é suficiente. Para iframe, o Property ID precisa ser liberado pelo Account Manager; por padrão, os jogos não funcionam em iframe.

A página comercial para publishers descreve duas opções: um Game Centre com link personalizado ou integração por API para selecionar jogos e combinar o catálogo com a interface do site. O revenue share é rastreado por um identificador único fornecido ao parceiro, e o onboarding é feito por contato comercial.

**Leitura para o Zap Game:** é tecnicamente compatível com um adaptador server-side, cache, deduplicação e páginas próprias, mas só depois de receber token, Property ID, autorização de iframe/link e termos de anúncios. Não chamar o endpoint sem credenciais nem criar slugs a partir de exemplos da documentação.

Fontes: [Gamezop All Games API][3] e [Gamezop Publishers][4].

### 3. GameFlare — feed oficial publicado, mas com exigência de site estabelecido

A página oficial para publishers anuncia jogos gratuitos para sites, integração simples, relatórios diários e revenue share de anúncios. Ela publica uma divisão atual de 50% para desenvolvedores, 35% para publishers e 15% para a rede. Também informa que o share é oferecido apenas a sites estabelecidos com tráfego de jogos de qualidade. Quando o site usa `ads.txt`, a própria página lista linhas adicionais de vendedores autorizados. A página oferece links para feeds XML e JSON.

**Leitura para o Zap Game:** o feed é uma pista concreta para uma futura integração, mas a existência do XML/JSON não basta para concluir que o domínio pode importar e exibir o catálogo. É necessário cadastro, confirmação de elegibilidade e esclarecimento sobre o uso do feed, embeds, anúncios internos e coexistência com o `ads.txt` atual. Não adicionar as linhas do fornecedor ao `ads.txt` sem contrato e necessidade comprovada.

Fonte: [GameFlare Games for Publishers][5].

### 4. PlayKovo — tecnicamente interessante, comercialmente pendente

Os Termos de Partners de novembro de 2026 definem uma licença limitada para exibir embeds fornecidos pelo PlayKovo e usar Feed Data para listar jogos que o parceiro incorpora ou pretende incorporar. Os termos exigem registro do site, preservação de branding/créditos, proíbem modificar ou esconder anúncios, recomendam cache do feed por cinco minutos e dizem que embeds em domínios não registrados não geram receita. O share atual informado é de 30% do valor das impressões válidas no site registrado.

**Leitura para o Zap Game:** há feed e licença de embed documentados, mas a publicidade é controlada pelo PlayKovo e não deve ser bloqueada ou substituída. Antes de qualquer integração, pedir confirmação escrita de que o modelo é compatível com o AdSense próprio nas páginas do Zap Game, com o domínio brasileiro e com a forma planejada de apresentar fichas editoriais.

Fonte: [PlayKovo Partner Terms][6].

## Fornecedores já existentes ou não aprovados

**GamePix** e **GameMonetize** continuam como fontes separadas já adaptadas no código. O limite de 300 registros do GameMonetize permanece inalterado após respostas 429; não aumentar sem paginação, cache, deduplicação, backoff e avaliação do sitemap.

**Gamevoi**, **GameDistribution**, **Gamezop** e outros programas fechados não devem ser tratados como feeds abertos apenas porque mencionam API, SDK ou integração. **CrazyGames**, **Y8**, **Poki**, **Minijuegos** e outros portais não foram usados como fonte e continuam fora do escopo por falta de autorização explícita para redistribuição.

## Próxima ação autorizada

O próximo passo seguro é contatar GameDistribution, Gamezop e GameFlare pelos canais oficiais e solicitar, para `https://www.zapgame.com.br`:

1. aprovação do domínio e dos países/territórios;
2. contrato ou termos aplicáveis a publisher;
3. feed/API/embed e credenciais reais;
4. regras de iframe, referrer, branding, créditos e cache;
5. anúncios próprios do fornecedor, `ads.txt`, consentimento e compatibilidade com AdSense;
6. revenue share, mínimo de tráfego, pagamentos e relatórios;
7. limites de requisição, webhook ou atualização e tratamento de jogos removidos.

Só após essa confirmação vale implementar um novo adaptador. A implementação deverá comparar IDs e títulos com GamePix/GameMonetize, manter `source` distinto, deduplicar por ID e slug, aplicar cache e backoff, atribuir o parceiro nas fichas, evitar páginas vazias no sitemap e falhar de modo seguro quando o feed estiver indisponível.

## Fontes oficiais

[1]: https://gamedistribution.com/developers/partnership/ "GameDistribution Partnership"
[2]: https://static.gamedistribution.com/terms/publisher.html "GameDistribution Publisher Game License Agreement"
[3]: https://docs.platform.gamezop.com/publishers/gamezop/types-of-integration/all-games-api "Gamezop All Games API"
[4]: https://business.gamezop.com/publishers "Gamezop Publishers"
[5]: https://distribution.gameflare.com/publishers/ "GameFlare Games for Publishers"
[6]: https://playkovo.com/partners/terms "PlayKovo Partner Terms"
[7]: https://partners.gamepix.com/publishers "GamePix Publishers"
