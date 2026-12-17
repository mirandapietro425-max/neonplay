# Zap Game – Arcade (Chrome Extension)

Esta pasta contém a documentação e o manifesto inicial da extensão Manifest V3 do Zap Game. O pacote de instalação completo (`zap-game-arcade-chrome.zip`) é entregue separadamente nesta conversa; o manifesto isolado desta pasta ainda não é suficiente para carregar a extensão. Para testar, extraia o ZIP entregue e carregue a pasta que contém o manifesto completo e os arquivos HTML/CSS/JS.

## O que faz

- Consulta o catálogo online do Zap Game em `https://www.zapgame.com.br/api/games`.
- Abre cada jogo online na página própria `/jogos/{slug}` do Zap Game, preservando o fluxo de publicidade que já existe no site.
- Inclui minijogos locais originais (Snake Neon, 2048 Neon e Pong Neon), executados a partir de arquivos empacotados, sem precisar de conexão.
- Salva recordes localmente no navegador.

## Privacidade e permissões

- Manifest V3.
- Permissão de host restrita ao domínio do Zap Game para consultar o catálogo.
- Sem content scripts, sem acesso ao histórico e sem código JavaScript remoto.
- Não injeta nem serve publicidade dentro da extensão. A publicidade permanece nas páginas do Zap Game.

## Instalação para teste

1. Extraia o arquivo ZIP.
2. Abra `chrome://extensions` no Chrome.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta extraída, onde está o `manifest.json`.

## Limites da experiência offline

O modo offline inclui somente os minijogos que estão efetivamente empacotados na extensão. Jogos do catálogo GamePix, GameMonetize e Internet Archive dependem de rede e/ou de condições de distribuição do fornecedor; não são automaticamente baixados nem copiados para uso offline.

## Publicação

Esta versão ainda não foi enviada nem aprovada na Chrome Web Store. Antes da publicação, é necessário testar em diferentes versões de Chrome, preencher a ficha de privacidade, adicionar capturas de tela e realizar a revisão final de permissões e políticas.
