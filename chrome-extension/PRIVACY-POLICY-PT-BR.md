# Política de Privacidade — Zap Game – Arcade

**Rascunho para revisão do responsável e publicação em URL público. Não inserir no painel da Chrome Web Store até que o texto esteja aprovado e disponível online.**

Esta política descreve a extensão Zap Game – Arcade para Google Chrome. Ela é específica da extensão e não substitui a política de privacidade do site Zap Game.

## Informações acessadas e armazenadas

Quando você abre a aba de catálogo online, a extensão solicita por HTTPS o catálogo público em `https://www.zapgame.com.br/api/games?source=todos`. O servidor do Zap Game pode receber metadados técnicos normalmente associados a uma conexão web, como endereço IP, data/hora e informações do navegador, para atender e proteger a requisição.

A extensão mantém em `localStorage` do navegador até 60 fichas recebidas do catálogo (título, slug, categoria e origem), junto com a hora em que o cache foi gravado. O cache serve para exibir fichas já recebidas caso uma atualização posterior falhe. As buscas e os filtros são processados localmente; os termos digitados não são enviados ao servidor.

Os recordes dos cinco minijogos — Snake, 2048, Pong, Paredão e Memória — são armazenados localmente em `localStorage`. Eles não são transmitidos ao Zap Game nem a terceiros.

## Dados que a extensão não coleta

A extensão não pede login nem dados de conta, não lê histórico, conteúdo de páginas ou outras abas, não registra atividade de navegação, e não usa analytics, publicidade, identificadores de publicidade ou rastreamento. Ela não carrega as URLs de capas externas presentes nos dados do catálogo.

## Compartilhamento, retenção e controle

A extensão não vende nem compartilha o cache, as buscas ou os recordes. As únicas requisições de rede iniciadas por ela são ao endpoint público do Zap Game, para obter o catálogo; metadados técnicos de conexão são recebidos pelo servidor que atende esse domínio, conforme o funcionamento normal da web. O cache permanece no perfil local do navegador até ser substituído por uma atualização ou removido pelo usuário ao apagar os dados locais da extensão/navegador ou desinstalá-la. Os recordes permanecem no perfil local até serem removidos da mesma forma.

Os jogos online são abertos nas páginas próprias do Zap Game. A navegação e os dados tratados nessas páginas ficam sujeitos à política de privacidade do site: https://www.zapgame.com.br/privacidade . A extensão não injeta código nessas páginas.

## Permissões e contato

A permissão de host `https://www.zapgame.com.br/*` é usada para buscar o catálogo público. A extensão não solicita outras permissões de acesso a páginas, abas ou histórico.

**Contato de privacidade/suporte:** pendente de confirmação pelo responsável antes da publicação. Não publicar este rascunho nem inventar um endereço de contato.

## Mudanças

Se o comportamento da extensão ou as informações tratadas mudarem, esta política deve ser revisada e a versão pública atualizada antes de divulgar a mudança aos usuários.
