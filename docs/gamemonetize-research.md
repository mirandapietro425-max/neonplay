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

O FAQ informa que os dados podem ser fornecidos em XML e JSON e que o publisher deve registrar o site no portal e usar o sistema/API oficial. Nenhuma URL, publisher ID, token, endpoint, embed ou credencial deve ser inventada nem inferida do catálogo público; a URL ativa foi gerada pelo Game Feed dentro da conta publisher Zap Game.

O Zap Game lê `GAMEMONETIZE_FEED_URL` somente no servidor. A URL do feed oficial está configurada como variável de ambiente do projeto Vercel, sem ser embutida no código. Se a variável estiver ausente ou o feed falhar, o adaptador retorna uma lista vazia. GamePix permanece uma integração separada.

## Limites de implementação

O adaptador normaliza apenas registros retornados pelo feed oficial, valida URLs HTTP/HTTPS, limita a 300 jogos, remove duplicados e marca a origem como `gamemonetize`. A integração foi validada com jogos reais do feed oficial e aparece no catálogo público; o catálogo GamePix permanece separado.

## Publisher Game Feed (conta Zap Game)

Em 02/12/2026, foi usado o gerador oficial da conta publisher em `https://gamemonetize.com/account/gamefeed.php`, no formato JSON. O menu do painel oferece 20, 50, 100, 200 ou todos os jogos por página. A opção 200 foi validada no endpoint oficial: HTTP 200, 200 registros com ID, título, descrição, URL, categoria e miniatura, sem IDs repetidos. A variável Vercel `GAMEMONETIZE_FEED_URL` foi atualizada para esse feed, sem duplicar a URL no código.

O adaptador GamePix consulta a API oficial em duas páginas de 500 registros, com limite agregado de 1.000; a paginação mantém cada resposta abaixo do limite de 2 MB observado no cache de dados do Next. O script de auditoria usa o mesmo limite agregado. Após o deployment `a50ee62`, a API pública retornou 1.000 jogos GamePix e 200 GameMonetize, todos com IDs únicos e `source` correto. Os três primeiros GamePix, na ordem oficial calculada a partir dos sinais de ranking do feed, são `Body Drop 3D`, `Basketball Stars` e `Among at Easter`. A GameMonetize não fornece nota/ranking nos campos verificados; os três primeiros itens (`Sky Pedal`, `BEATEMUP` e `Pet Rescue ASMR`) refletem apenas a ordem do feed, não popularidade comprovada.

O destaque da homepage reserva três posições para cada parceiro, sem descrever a ordem GameMonetize como avaliação de qualidade. As categorias são derivadas dos campos e tags; os jogos sem gênero detectável usam o rótulo neutro `Outros`. No painel publisher, `zapgame.com.br` está `VERIFIED` para `ads.txt`, mas o status do website continua `Waiting to approval` (o painel informa prazo de 1–2 dias úteis). A aprovação do domínio segue pendente.
