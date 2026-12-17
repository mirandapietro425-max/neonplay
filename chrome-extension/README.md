# Zap Game – Arcade

Extensão Manifest V3 para Google Chrome. O objetivo é dar acesso rápido ao catálogo do Zap Game e oferecer minijogos originais que funcionam localmente sem conexão.

## Recursos

- **Catálogo online:** consulta o endpoint público `https://www.zapgame.com.br/api/games`, com busca por título e filtro por categoria.
- **Abertura no site:** os jogos online abrem a ficha própria em `https://www.zapgame.com.br/jogos/{slug}`. O site continua responsável pela experiência, pelos anúncios existentes e pela monetização.
- **Arcade offline:** Snake Neon, 2048 Neon e Pong Neon são executados a partir de arquivos incluídos no pacote. Não precisam de internet nem de download adicional.
- **Recordes locais:** os recordes ficam no `localStorage` da página de extensão e não são enviados ao Zap Game.
- **Cache do catálogo:** até 60 fichas recentes podem ficar armazenadas localmente para exibição, mas os jogos online continuam exigindo conexão.

## Privacidade e permissões

A extensão solicita somente a permissão de host `https://www.zapgame.com.br/*`, necessária para fazer a requisição `fetch()` do catálogo. O popup não lê outras abas, histórico ou conteúdo de páginas, não injeta scripts, não usa analytics e não solicita login.

Quando o usuário consulta o catálogo, o navegador faz uma requisição HTTPS ao Zap Game; como em qualquer acesso web, a infraestrutura que atende o domínio pode receber metadados técnicos normais da conexão. A extensão não envia identificadores de usuário, consultas de pesquisa, recordes ou progresso. Capas externas em HTTPS podem ser solicitadas diretamente ao host indicado pelo catálogo.

Não há publicidade dentro do popup ou dos minijogos. AdSense não é carregado pela extensão. A publicidade do site permanece apenas nas páginas próprias do Zap Game abertas pelo usuário.

## Instalar para teste

1. Baixe ou clone o repositório e entre na pasta `chrome-extension`.
2. Abra `chrome://extensions` no Chrome.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione esta pasta, onde está o `manifest.json`.
6. Abra a extensão e teste a aba **Offline**. Os três minijogos funcionam sem rede.

## Criar o ZIP para a Chrome Web Store

O arquivo enviado à Chrome Web Store deve ter o `manifest.json` na raiz do ZIP.

Linux/macOS:

```bash
cd chrome-extension
zip -r ../zap-game-arcade-chrome.zip . -x '.DS_Store'
```

PowerShell, na raiz do repositório:

```powershell
Compress-Archive -Path .\chrome-extension\* -DestinationPath .\zap-game-arcade-chrome.zip -Force
```

Antes de publicar, aumente a versão do manifesto, teste no Chrome estável, prepare capturas de tela reais e revise as declarações do painel de privacidade. A publicação exige conta de desenvolvedor da Chrome Web Store e análise do Google. Esta PR não publica a extensão.

## Limite do modo offline

Somente os três minijogos originais incluídos na extensão funcionam offline. Jogos de GamePix, GameMonetize, Gamezop e Internet Archive permanecem online. Não são baixados, copiados ou redistribuídos. Adicionar jogos de terceiros ao pacote exigiria autorização expressa para distribuição offline e monetização, além dos arquivos necessários.

## Estrutura

```text
chrome-extension/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── offline.html
├── offline.css
├── offline.js
├── icons/
└── README.md
```
