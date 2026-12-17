import { pathToFileURL } from 'node:url'
import { readFile } from 'node:fs/promises'
const { LlmClient, messageText } = await import(pathToFileURL('/home/ubuntu/skills/builtin-llm-models/lib/llm.mjs').href)
const files = {}
for (const file of ['app/home-client.tsx','app/globals.css','components/recent-games-shelf.tsx','components/game-detail-analytics.tsx','components/analytics-events.ts']) files[file] = (await readFile(file, 'utf8')).slice(0, 9000)
const prompt = `Você é um diretor de produto, designer UX/UI e engenheiro front-end sênior. Faça uma única rodada profunda de revisão do ZapGame, um portal brasileiro de jogos de navegador. O objetivo é aumentar a vontade REAL de jogar e voltar de modo saudável: entrada rápida, descoberta divertida, sensação de progresso baseada em habilidade, variedade e confiança. Não recomende dark patterns, vício infantil, notificações abusivas, vidas artificiais, loot boxes, urgência falsa ou anúncios intrusivos.

Analise o código abaixo como se fosse uma revisão de PR. Entregue:
1) diagnóstico priorizado do que mais impede o jogador de começar a jogar;
2) direção visual concreta (hierarquia, cores, tipografia, cards, mobile, hero, microcopy);
3) 5 a 8 melhorias implementáveis agora, ordenadas por impacto/esforço;
4) código ou pseudocódigo TypeScript/React/CSS específico, com atenção a acessibilidade, performance e analytics;
5) um plano de uma única rodada de implementação que possa ser validado por build;
6) riscos e o que não fazer.
Se uma ideia exigir backend ou dados que não existem, proponha a versão local simples. Seja direto e crítico. Responda em português brasileiro.

ESTADO DO PROJETO: Next.js 16, React 19, catálogo remoto e local, histórico local, favoritos locais, busca, botão Surpreenda-me, analytics GA4/Vercel, imagens otimizadas, skeletons, SEO e AdSense.

ARQUIVOS:\n${Object.entries(files).map(([k,v]) => `\n--- ${k} ---\n${v}`).join('\n')}`
const llm = new LlmClient({ timeoutMs: 300000, maxRetries: 2 })
const resp = await llm.chat({ model: 'gpt-6-luna', reasoning: { effort: 'low' }, max_completion_tokens: 2800, messages: [
  { role: 'system', content: 'Você faz revisão de produto e código com recomendações acionáveis. Não invente funcionalidades já existentes.' },
  { role: 'user', content: prompt },
]})
console.log(messageText(resp))
