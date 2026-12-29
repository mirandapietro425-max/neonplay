# Ficha de publicação — Chrome Web Store

**Nome:** Zap Game – Arcade

**Resumo:** Explore o catálogo Zap Game e jogue cinco minijogos incluídos que funcionam sem internet.

**Descrição sugerida:**

O Zap Game – Arcade oferece acesso rápido ao catálogo do Zap Game. Pesquise jogos, filtre por categoria e abra a ficha de um jogo no site para conhecer os detalhes e iniciar a experiência online por lá.

Sem conexão? Jogue cinco minijogos incluídos no pacote: Snake Neon, 2048 Neon, Pong Neon, Paredão Neon e Memória Neon. Eles funcionam sem internet, sem downloads extras e guardam recordes localmente no navegador.

## Capturas reais preparadas

As cinco capturas mostram a extensão unpacked executada no Chromium 156 isolado do Sandbox, em 1280×800. O layout compacto mantém tabuleiro, controles e ações visíveis. Revisar novamente no painel antes de enviar; não são mockups e não foram publicados.

- Snake Neon: `../chrome-extension-store-assets/01-snake-neon.png`
- 2048 Neon: `../chrome-extension-store-assets/02-2048-neon.png`
- Pong Neon: `../chrome-extension-store-assets/03-pong-neon.png`
- Paredão Neon: `../chrome-extension-store-assets/04-paredao-neon.png`
- Memória Neon: `../chrome-extension-store-assets/05-memoria-neon.png`

**Finalidade única:** acesso rápido ao catálogo público do Zap Game e oferta de cinco minijogos locais para uso offline.

**Permissão de host:** `https://www.zapgame.com.br/*`, usada exclusivamente para consultar o endpoint público `/api/games?source=todos`.

**Dados:** a extensão não usa conta, analytics, identificadores, telemetria ou publicidade. Ela não lê outras abas, histórico, conteúdo de páginas, termos de pesquisa ou recordes. O catálogo obtido é limitado a 60 fichas (título, slug, categoria e origem) e fica em cache local; as buscas e filtros são locais. Recordes são guardados localmente e não são enviados ao Zap Game. A extensão não carrega as URLs de capas de terceiros do catálogo. O servidor do Zap Game recebe os metadados técnicos normais de qualquer requisição HTTPS.

**Publicidade:** a extensão não serve AdSense nem injeta publicidade. As páginas do próprio Zap Game, abertas pelo usuário, continuam sob controle do site e podem conter os anúncios existentes.

**Categoria sugerida:** Jogos. Confirmar as opções efetivamente disponíveis no painel.

**Suporte e URL de política:** pendentes de confirmação/publicação pelo responsável. O rascunho da política específica está em `PRIVACY-POLICY-PT-BR.md`; não usar a política atual do site como se já descrevesse a extensão. Nenhum e-mail ou URL novo deve ser inventado.

**Antes de enviar:** publicar a política em um URL público, confirmar o contato de suporte, preparar screenshots reais, revisar as declarações do painel e atualizar a versão do manifesto. Esta ficha é um rascunho, não representa aprovação do Google.
