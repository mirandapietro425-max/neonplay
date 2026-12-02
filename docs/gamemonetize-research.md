# Pesquisa oficial GameMonetize.com

## Fontes de referência

- Publishers: https://gamemonetize.com/publishers
- Cadastro: https://gamemonetize.com/joinus
- FAQ: https://gamemonetize.com/faq
- Catálogo: https://gamemonetize.com/games
- Developers: https://gamemonetize.com/developers
- SDK: https://gamemonetize.com/sdk
- GitHub oficial: https://github.com/MonetizeGame

## Premissas confirmadas

O FAQ informa que os dados podem ser fornecidos em XML e JSON e que o publisher deve registrar o site no portal e usar o sistema/API oficial. A URL do feed, publisher ID, token, endpoint, embed ou credencial não deve ser inventada nem inferida do catálogo público.

O Neo Play usa `GAMEMONETIZE_FEED_URL` somente no servidor. Sem a URL oficial entregue pela conta publisher, o adaptador retorna uma lista vazia e a interface informa que o cadastro/configuração está pendente. GamePix permanece uma integração separada.

## Limites de implementação

O adaptador normaliza apenas registros retornados pelo feed oficial, valida URLs HTTP/HTTPS, limita a 300 jogos, remove duplicados e marca a origem como `gamemonetize`. Jogos GameMonetize só entram no catálogo principal depois de o feed oficial retornar jogos válidos e essa integração ser confirmada.

## Publisher Game Feed (conta Neo Play)

Em 02/12/2026, a conta publisher `mirandapietro425@gmail.com` abriu a página oficial `https://gamemonetize.com/account/gamefeed.php`. A página oferece geração oficial de feed em JSON ou XML, com filtros de quantidade, categoria, empresa, plataforma, copyright e nome do jogo, além do botão `Generate Game Feed` / `Gerar Feed de Jogos`. Após a geração, a página mostra jogos com links oficiais individuais XML/JSON. Ainda não configurar o projeto com uma URL até identificar e validar a URL de feed completa e confirmá-la como feed oficial da conta.

A página de websites mostrou o snippet oficial GameMonetize e o domínio `zapgame.com.br` como `Waiting to approval`; o `ads.txt` público já retorna HTTP 200 com as linhas oficiais, mas o painel ainda exibe `MISSING ADS.TXT SNIPPET`, possivelmente por cache/processamento pendente.
