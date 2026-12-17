# Zap Game – Arcade

Extensão Manifest V3 para Google Chrome. Dá acesso rápido ao catálogo do Zap Game e inclui cinco minijogos executados localmente, sem conexão, bibliotecas remotas ou downloads adicionais.

## Recursos

- **Catálogo online:** consulta `https://www.zapgame.com.br/api/games?source=todos`, com busca por título e filtro por categoria.
- **Abertura no site:** o botão abre a ficha do jogo em `https://www.zapgame.com.br/jogos/{slug}`. A extensão não afirma que a partida online continuará automaticamente.
- **Arcade offline:** Snake Neon, 2048 Neon, Pong Neon, Paredão Neon e Memória Neon usam apenas arquivos incluídos no pacote. Não precisam de internet nem de download adicional.
- **Recordes locais:** os cinco jogos guardam seus recordes em `localStorage` da página da extensão; os valores não são enviados ao Zap Game.
- **Cache do catálogo:** até 60 fichas podem ficar armazenadas localmente. Quando a consulta falha, a interface identifica o conteúdo como cache; ele não é anunciado como catálogo ao vivo nem tem garantia de recência. Jogos online continuam exigindo conexão.
- **Capas do popup:** usam letras e gradientes locais. O popup não carrega as URLs de imagens de terceiros devolvidas pelo catálogo.

## Privacidade e permissões

A extensão solicita somente a permissão de host `https://www.zapgame.com.br/*`, necessária para consultar o endpoint público do catálogo. O popup não lê outras abas, histórico ou conteúdo de páginas; não injeta scripts, usa analytics, publicidade ou login.

Quando o usuário abre o catálogo online, o navegador faz uma requisição HTTPS ao Zap Game. Como em qualquer acesso web, a infraestrutura que atende o domínio pode receber metadados técnicos normais da conexão, como endereço IP, horário e informações do navegador. A extensão não envia identificadores de usuário, termos de busca, recordes ou progresso. O cache contém até 60 fichas de catálogo (título, slug, categoria e origem) e seu horário de gravação, guardados localmente.

Não há publicidade dentro do popup ou dos minijogos. AdSense não é carregado pela extensão. A publicidade do site permanece apenas nas páginas próprias do Zap Game abertas pelo usuário.

Consulte o rascunho de política específico em `PRIVACY-POLICY-PT-BR.md`. Antes de enviar à Chrome Web Store, essa política precisa estar publicada em um URL público acessível, o contato de suporte precisa ser confirmado e as declarações do painel precisam ser revisadas pelo responsável.

## Instalar para teste local

1. Baixe ou clone o repositório e entre na pasta `chrome-extension`.
2. Abra `chrome://extensions` no Chrome.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione esta pasta, onde está o `manifest.json`.
6. Abra a extensão, teste o catálogo online e os cinco jogos offline. Desligar a rede não deve impedir a abertura dos minijogos.

A instalação local é destinada a desenvolvimento/testes e não equivale a uma listagem na Chrome Web Store. A documentação oficial descreve o carregamento local em [Load an unpacked extension](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

## Distribuição gratuita fora da Chrome Web Store

Uma alternativa de distribuição é anexar o ZIP a um [GitHub Release](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) ou disponibilizar o código/ZIP por outro canal. Isso não publica a extensão na Chrome Web Store, não oferece sua instalação/atualização pela loja e exige que cada usuário faça instalação manual. A documentação e o Developer Agreement da Chrome Web Store exigem o registro de desenvolvedor e o pagamento da taxa única para publicar ali; não há atalho legítimo para eliminar essa exigência.

Esta PR não cria um GitHub Release nem publica a extensão. A distribuição pública só deve ser feita após testes e autorização do responsável pelo repositório.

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

Os cinco screenshots reais da ficha estão em `../chrome-extension-store-assets/` na raiz do repositório e ficam fora do ZIP da extensão. Antes de publicar, revise as capturas no painel, aumente a versão do manifesto, teste no Chrome estável, publique a política de privacidade, confirme o contato de suporte e revise as declarações do painel. Esta PR não envia a extensão para a Chrome Web Store.

## Limite do modo offline

Somente os cinco minijogos incluídos no pacote funcionam offline. Jogos de GamePix, GameMonetize, Gamezop e Internet Archive permanecem online: não são baixados, copiados ou redistribuídos. Os cinco minijogos do arcade foram implementados para esta extensão, sem incorporar código, bibliotecas ou assets de jogos de terceiros.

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
├── PRIVACY-POLICY-PT-BR.md
├── STORE-LISTING-PT-BR.md
└── icons/
```
