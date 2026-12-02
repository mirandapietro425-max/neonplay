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

O FAQ informa que os dados podem ser fornecidos em XML e JSON e que o publisher deve registrar o site no portal e usar o sistema/API oficial. Nenhuma URL, publisher ID, token, endpoint, embed ou credencial deve ser inventada nem inferida do catálogo público; a URL ativa foi gerada pelo Game Feed dentro da conta publisher Neo Play.

O Neo Play lê `GAMEMONETIZE_FEED_URL` somente no servidor. A URL do feed oficial está configurada como variável de ambiente do projeto Vercel, sem ser embutida no código. Se a variável estiver ausente ou o feed falhar, o adaptador retorna uma lista vazia. GamePix permanece uma integração separada.

## Limites de implementação

O adaptador normaliza apenas registros retornados pelo feed oficial, valida URLs HTTP/HTTPS, limita a 300 jogos, remove duplicados e marca a origem como `gamemonetize`. A integração foi validada com jogos reais do feed oficial e aparece no catálogo público; o catálogo GamePix permanece separado.

## Publisher Game Feed (conta Neo Play)

Em 02/12/2026, foi usado o gerador oficial da conta publisher em `https://gamemonetize.com/account/gamefeed.php`, no formato JSON e com os filtros padrão (50 jogos). O endpoint gerado pelo painel respondeu HTTP 200 com 50 registros reais e campos `id`, `title`, `description`, `url`, `category` e `thumb`, reconhecidos pelo adaptador. A URL fica exclusivamente na variável de ambiente `GAMEMONETIZE_FEED_URL` do Vercel, não duplicada no código ou neste documento.

Em produção, `https://www.zapgame.com.br/api/games?source=gamemonetize` retornou HTTP 200 com 50 jogos exclusivamente marcados `gamemonetize`; `?source=gamepix` retornou 300 itens exclusivamente `gamepix`. No painel publisher, `zapgame.com.br` está `VERIFIED` para `ads.txt`, mas o status do website continua `Waiting to approval` (o painel informa prazo de 1–2 dias úteis). A aprovação do domínio segue pendente, embora o feed já esteja ativo.
