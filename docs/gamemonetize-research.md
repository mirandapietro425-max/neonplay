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
