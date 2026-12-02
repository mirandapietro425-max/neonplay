# Fornecedores adicionais de jogos HTML5 para o Neo Play

Pesquisa realizada em 2 de dezembro de 2026. Os números abaixo são os que os próprios fornecedores anunciam ou, quando indicado, um valor dinâmico observado no feed oficial; não são uma auditoria independente da quantidade de jogos efetivamente liberada para o Neo Play. Esta comparação não é aconselhamento jurídico. Antes de publicar um parceiro, é necessário confirmar por escrito a licença, o domínio, o território, a incorporação em iframe e as regras de anúncios.

## Resultado direto

Não foi encontrada uma API pública, anônima e comprovadamente gratuita que permita ao Neo Play incorporar sem aprovação um grande catálogo comercial de terceiros. Há quatro candidatos com programas oficiais de publisher — GameDistribution, Playgama, Gamezop e Famobi — mas todos exigem cadastro, autorização, credenciais, liberação técnica ou licença comercial. CrazyGames e Y8 não têm, nas fontes consultadas, uma autorização verificável para redistribuir seus catálogos em outro portal.

## Candidatos a publisher

**GameDistribution** é o primeiro candidato a contatar. O programa Publisher oferece incorporação por iframe ou link, e a conta é anunciada como gratuita. O onboarding, porém, exige registrar o domínio, obter aprovação/whitelist e seguir as regras de anúncios dentro dos jogos; a monetização é compartilhada e a GameDistribution controla a venda dos anúncios e compras in-game. O FAQ anuncia mais de 19 mil jogos, enquanto a página de integração anuncia 21 mil ou mais; trate os dois números como divulgação comercial, não como inventário já aprovado para o Neo Play. [1] [2] [3] [4]

**Playgama** documenta um programa Partners com widget, API e links. Sua API de exportação exige `page`, `pageSize` e um `clid` concedido pela equipe. O catálogo é anunciado como superior a 50 mil jogos, mas a página não esclarece quantos estão liberados para cada parceiro. Há uma diferença material entre o marketing de “até 50%” e os Termos para Partners consultados, que indicam 40% da receita líquida; não foi possível confirmar que o acesso à API seja gratuito. É um candidato forte em volume, condicionado a confirmação escrita de preço, percentual, Brasil e regras de anúncios. [5] [6] [7]

**Gamezop** oferece aos publishers integração por Game Centre ou API para montar uma interface própria e encaminhar aos jogos hospedados pela Gamezop. A empresa anuncia integração gratuita para parceiro e usuários, mas exige cadastro e credenciais; para iframe, o Account Manager precisa liberar o Property ID. As páginas consultadas anunciam 250+ e 200+ jogos, respectivamente, então não há um total único confirmado. O modelo inclui partilha de receita; a licença e as condições finais precisam ser obtidas no onboarding. [8] [9] [10] [11]

**Famobi** oferece embeds, mas o uso de iframe precisa ser liberado individualmente. O programa de afiliados exige candidatura e, segundo a Famobi, ao menos 50 mil visitas mensais para participar da partilha de receita. A empresa anuncia um portfólio de 500+ jogos; o feed oficial de metadados retornou 648 jogos na consulta, valor dinâmico que não prova disponibilidade para incorporação. O feed de thumbnails não é uma API de licença ou distribuição de jogos. Para o Neo Play, vale explorar somente se cumprir o requisito de audiência ou negociar uma licença comercial. [12] [13] [14]

## Não recomendados sem autorização específica

**CrazyGames** documenta principalmente a publicação de jogos próprios dos desenvolvedores na plataforma. O SDK e as APIs públicas examinadas são para integrar recursos da CrazyGames aos jogos publicados, não para buscar ou redistribuir seu catálogo em um site externo. Não integrar títulos do catálogo por iframe ou cópia sem autorização escrita específica. [15] [16] [17]

**Y8.com** anuncia mais de 100 mil jogos hospedados, mas esse número não significa que estejam licenciados para incorporação por terceiros. O portal de desenvolvedores e seu SDK se destinam a jogos enviados pelos próprios criadores. A página “Games for your website” não forneceu termos verificáveis de feed, disponibilidade ou licença para o Neo Play; não presumir autorização. [18] [19] [20] [21]

## Próximo passo recomendado

Se o objetivo for adicionar um novo fornecedor comercial, contatar primeiro GameDistribution e, em paralelo, Playgama e Gamezop. Perguntar a cada um se a parceria aceita o domínio `zapgame.com.br`, se há custo ou mínimo de tráfego, quais títulos estão liberados para o Brasil, como funciona o revenue share, quais anúncios devem permanecer no iframe e se é permitido usar os links em páginas individuais do Neo Play. Não integrar código de catálogo antes da aprovação e dos termos por escrito. Famobi só deve avançar se o Neo Play satisfizer o requisito de tráfego ou optar por negociar licença.

GamePix e GameMonetize continuam como catálogos separados. Para quantidades, rankings e estado de aprovação do publisher GameMonetize, consulte `docs/gamemonetize-research.md`; não atribuir notas ou popularidade aos itens desse feed quando esses sinais não são fornecidos.

## Fontes oficiais

[1]: https://gamedistribution.com/publishers/partnership/ "GameDistribution Publisher Partnership"
[2]: https://gamedistribution.com/publishers/direct-game-integration/ "GameDistribution Direct Game Integration"
[3]: https://gamedistribution.com/publishers/faq/first-steps/creating-an-account/ "GameDistribution Creating an Account"
[4]: https://gamedistribution.com/publishers/faq/general-questions/how-many-games-do-you-have-available-in-your-catalog/ "GameDistribution Catalog FAQ"
[5]: https://playgama.com/partners "Playgama Partners"
[6]: https://playgama.com/partners-api "Playgama Partners API"
[7]: https://playgama.com/termsofuse#partners-terms "Playgama Terms for Partners"
[8]: https://business.gamezop.com/publishers "Gamezop Publishers"
[9]: https://docs.platform.gamezop.com/publishers/gamezop/types-of-integration/all-games-api "Gamezop All Games API"
[10]: https://docs.platform.gamezop.com/publishers/get-started/sign-up "Gamezop Publisher Sign-up"
[11]: https://business.gamezop.com/blog/white-label-games-for-your-website-app "Gamezop White-label Games"
[12]: https://famobi.com/publishers/ "Famobi Publishers"
[13]: https://help.famobi.com/ "Famobi Help and FAQ"
[14]: https://api.famobi.com/feed "Famobi Official Feed"
[15]: https://developer.crazygames.com/ "CrazyGames Developer Portal"
[16]: https://docs.crazygames.com/sdk/intro/ "CrazyGames SDK Documentation"
[17]: https://files.crazygames.com/documents/developer_terms_20250818.pdf "CrazyGames Developer Terms"
[18]: https://developer.y8.com/ "Y8 Developer Portal"
[19]: https://docs.y8.com/sdk/intro/ "Y8 SDK Documentation"
[20]: https://www.y8.com/games_for_your_website "Y8 Games for Your Website"
[21]: https://www.y8.com/terms "Y8 Terms of Use"
