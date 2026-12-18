# Jogos abertos — pesquisa de licenças (2026-12-18)

## Fontes verificadas
- 2048 (repositório oficial): https://github.com/gabrielecirulli/2048 — GitHub identifica licença MIT; README diz que é o código-fonte do jogo 2048 e aponta LICENSE.txt.
- HexGL (repositório oficial): https://github.com/BKcore/HexGL — README diz que código e recursos são MIT salvo indicação específica por arquivo; requer revisão dos arquivos individuais.
- Attogram Games: https://github.com/attogram/games — projeto MIT; README diz que reúne jogos web open source, mas cada jogo incluído tem sua própria licença; lista inclui 2048, Chess, Classic Pool Game, Clumsy Bird, HexGL, HTML5 Asteroids, Pacman, etc.; critério declarado é licença open source explícita e jogo jogável no navegador.
- GameDistribution: https://gamedistribution.com/developers/partnership/ — plataforma de distribuição/monetização, SDK obrigatório para jogos de desenvolvedores, anúncios pre-roll/mid-roll/rewarded, pagamentos regulares; isto é parceiro comercial, não licença aberta.
- GameDistribution overview: https://gamedistribution.com/aboutPage/index.html — GameDistribution pertence à Azerion; oferece catálogo e soluções de monetização.
- GameMonetize publishers: https://gamemonetize.com/publishers — informa 39k+ jogos, 45% revenue share, Net 30, pagamentos por PayPal/USDT; também é parceiro comercial, não licença aberta.

## Decisão técnica provisória
- O repositório Zap Game já possui browserCandidates (Snake, Pong, 2048, Tetris, Breakout, Campo Minado, Wordle, Flappy Bird, Dino Dash), mas browserRecords está vazio e há comentário explícito proibindo publicar hospedagem de terceiros sem autorização.
- Para uso no Zap Game, preferir jogos cujo código e recursos possam ser hospedados no próprio repositório, com licença permissiva verificável. Primeiros candidatos: 2048 (MIT) e HexGL (MIT com ressalva de arquivos específicos). Não copiar jogos de catálogos sem licença individual.
- Antes de publicar, manter avisos de licença/atribuição e auditar assets/fontes/áudio por arquivo.
