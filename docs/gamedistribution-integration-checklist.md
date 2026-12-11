# Checklist de integração GameDistribution

Status em 11 de dezembro de 2026: cadastro de publisher enviado pelo formulário oficial de parceria. O site ainda aguarda o e-mail com os próximos passos. Nenhuma credencial, endpoint ou jogo GameDistribution foi ativado no Neo Play.

## O que falta receber

- confirmação de aprovação do publisher e do domínio `zapgame.com.br`;
- método oficial de integração: API, feed, embed ou painel;
- endpoint exato e formato de resposta;
- token, chave, Property ID ou identificador equivalente, se aplicável;
- regras de autorização, cache, frequência de atualização e limites;
- regras de branding, anúncios, consentimento e monetização para o Brasil;
- termos comerciais, revenue share e exigências de `ads.txt`, quando aplicável.

## Implementação prevista

1. Criar o adaptador server-side apenas com o endpoint e o formato confirmados pelo GameDistribution.
2. Guardar credenciais somente nas variáveis privadas do ambiente de produção; nunca em `NEXT_PUBLIC_*`, navegador ou código enviado ao cliente.
3. Normalizar título, ID, categoria, imagem, URL de lançamento e resumo.
4. Exigir URLs HTTPS, IDs estáveis, imagens válidas e deduplicação por ID e slug.
5. Aplicar limite, timeout, cache, backoff e tratamento de falhas sem bloquear GamePix ou GameMonetize.
6. Integrar o provedor à home, categorias, API pública, fichas, recomendações e sitemap somente quando houver jogos válidos.
7. Manter `isIndexableGame` como gate: registros sem resumo distintivo não devem gerar páginas indexáveis.
8. Exibir claramente a fonte GameDistribution na ficha e nos cards, sem confundir publicidade com botão de jogar.
9. Validar TypeScript, build, auditoria de catálogo, sitemap, robots, rota 404 e uma ficha real antes do push.

## Critérios de ativação

A integração só pode ser ativada depois de confirmar por escrito a autorização para distribuir os jogos no domínio, o formato autorizado de incorporação, as regras de publicidade e a compatibilidade com a operação atual do AdSense. Cadastro aprovado, por si só, não substitui o recebimento das instruções técnicas.

## Estado atual

- GamePix e GameMonetize continuam ativos.
- Gamezop continua preparado, mas inerte sem credenciais e autorização.
- GameDistribution está em fase de aguardando instruções.
- Não alterar `ads.txt`, AdSense, analytics ou configurações externas enquanto o e-mail não especificar a necessidade.
