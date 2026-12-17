## Parecer

A base já tem recursos úteis para descoberta: busca, filtros, histórico local, botão “Surpreenda-me” e catálogo inicial. O principal risco não é falta de funcionalidades, mas **fricção e falta de clareza sobre qual é o próximo passo**. A revisão está limitada aos trechos enviados: o JSX da página e parte do CSS foram truncados, então não dá para confirmar a hierarquia completa, o comportamento dos cards ou os estados de erro.

## 1. O que mais pode impedir alguém de começar

**1. A chamada principal parece dividida entre hero, busca e surpresa.**  
Há um CTA no topo, um botão de surpresa junto ao catálogo e a busca. Sem ver o JSX, não dá para dizer qual domina visualmente; vale garantir uma ação primária inequívoca: **“Jogar agora”**, que leva a um jogo concreto — não apenas à lista.

**2. A surpresa não é uma escolha feita no clique.**  
`surpriseGame` é calculado com `Math.random()` dentro de um `useMemo`. Isso dá um resultado estável enquanto as dependências não mudarem, mas a seleção pode trocar quando muda a busca ou o catálogo, antes de o jogador pedir uma surpresa. Também não deixa claro se a escolha respeita os filtros: quando não há resultados, cai silenciosamente em `allGames`.

**3. O carregamento dos provedores pode deixar o catálogo ambíguo.**  
A busca remota só começa perto de `catalogRef` (`rootMargin: 500px`). É uma estratégia válida para evitar trabalho antecipado, mas, antes de carregar, o jogador pode interpretar o catálogo inicial como completo. O contador `…` ajuda pouco se não houver texto explicativo próximo.

**4. Há duas trilhas de analytics para busca.**  
`catalog_search` e `search` disparam após debounce, com informações parecidas; `search` envia o termo bruto. Isso pode duplicar métricas, dificultar a leitura do funil e registrar texto digitado sem necessidade.

**5. O catálogo pode fazer trabalho caro a cada interação.**  
`filtered` percorre e ordena todos os jogos em alterações de busca e filtro. É aceitável para catálogos modestos; com catálogos remotos maiores, a ordenação integral a cada tecla pode degradar a resposta. O corte de renderização em 120 é útil, mas não reduz o custo do filtro e do sort.

**6. A chamada “Continue jogando” depende de histórico local opcional.**  
A prateleira só aparece quando há dados em `localStorage`. Isso é honesto e não precisa virar uma parede vazia, mas o caminho de retorno deveria ser fácil de entender quando ela aparece: informar que o histórico é deste dispositivo está correto; falta garantir que a ação de retomar seja a mais visível.

## 2. Direção visual concreta

- **Hierarquia:** uma promessa curta no hero, uma ação primária, depois catálogo. Exemplo: “Jogos rápidos, direto no navegador” + “Jogar uma surpresa”. Busca e filtros devem parecer controles de descoberta, não CTAs concorrentes.
- **Hero:** mantenha o artwork, mas valide contraste real do texto sobre a imagem em telas pequenas. Se o botão principal leva ao catálogo, o rótulo deve dizer isso; se inicia um jogo, deve apontar para o jogo. Evite prometer “sem anúncios” ou “instantâneo” sem garantia.
- **Cores:** o verde atual dá destaque ao CTA; preserve-o para ações primárias e estados selecionados. Rosa para descoberta funciona, mas evite usá-lo em controles de mesma prioridade. Confira contraste de textos pequenos e estados desabilitados — `opacity: .45` pode tornar texto difícil de ler.
- **Tipografia:** Outfit nos títulos combina com o tom lúdico; DM Mono em metadados é adequado, mas textos de interface de 10 px são pequenos para leitura confortável. Suba rótulos importantes para pelo menos 12 px.
- **Cards:** imagem estável em proporção uniforme, título legível sem depender de hover e uma ação compreensível (“Jogar”). Não use hover como única indicação de interação. Mostre categoria apenas se ajudar a decidir.
- **Mobile:** reduza altura do hero, priorize CTA e busca visíveis sem rolagem excessiva e mantenha filtros horizontais com indicação de que há mais opções. Garanta que o cabeçalho fixo não ocupe espaço excessivo e que os alvos de toque sejam confortáveis.
- **Microcopy:** prefira informação factual: “Carregando mais jogos…”, “Nenhum resultado. Tente outra busca ou limpe os filtros.” e “Histórico salvo neste dispositivo.” Evite “você vai amar” ou alegações de qualidade sem critério.

## 3. Melhorias implementáveis agora, por impacto/esforço

| Prioridade | Mudança | Impacto / esforço |
|---|---|---|
| 1 | Fazer “Surpreenda-me” escolher no clique, respeitando os filtros e tratando zero resultados explicitamente. | Alto / baixo |
| 2 | Unificar eventos de busca e deixar de enviar o termo digitado; manter comprimento, filtros e quantidade de resultados. | Alto / baixo |
| 3 | Tornar o estado do catálogo remoto explícito: “mais jogos carregando” ou “não foi possível carregar”, sem sugerir que o catálogo inicial está completo. | Alto / baixo |
| 4 | Garantir um CTA primário no hero com destino e rótulo consistentes. Validar no JSX completo antes de alterar a hierarquia. | Alto / baixo |
| 5 | Melhorar o atalho `/`: não interceptar atalhos com modificadores nem quando o foco está em controles não textuais que podem usar `/`. | Médio / baixo |
| 6 | Medir uma sequência útil: clique no jogo, visualização da página e sucesso do lançamento. Não tratar `view_game` como lançamento. | Médio / baixo |
| 7 | Se o catálogo for grande, separar filtro e sort, ou adiar processamento de busca com debounce visual; medir antes de otimizar. | Médio / médio |
| 8 | Revisar contraste, tamanho de metadados e foco visível dos controles, especialmente no mobile. | Médio / baixo |

## 4. Código específico

### Surpresa escolhida no clique

Substitua a seleção aleatória guardada em `useMemo` por uma ação explícita. Se os filtros não têm resultados, não ignore-os silenciosamente:

```tsx
const [surpriseSlug, setSurpriseSlug] = useState<string | null>(null)

const surpriseCandidates = filtered

const surpriseGame = surpriseCandidates.find(
  (game) => game.slug === surpriseSlug
) ?? null

function openSurpriseGame() {
  if (surpriseCandidates.length === 0) {
    trackGameEvent('surprise_game_unavailable', {
      reason: 'no_filtered_results',
      category_filter: category,
      source_filter: source,
    })
    return
  }

  const game =
    surpriseCandidates[Math.floor(Math.random() * surpriseCandidates.length)]

  setSurpriseSlug(game.slug)
  trackGameEvent('surprise_game_click', {
    game_slug: game.slug,
    game_source: game.source,
    game_category: game.category,
  })
  router.push(`/jogos/${game.slug}`)
}
```

No botão, torne o estado compreensível para tecnologias assistivas. Não desabilite apenas porque ainda não há resultados se isso esconder a razão:

```tsx
<button
  type="button"
  className="zg-surprise-button"
  onClick={openSurpriseGame}
  aria-describedby="surprise-help"
>
  Surpreenda-me
</button>
<p id="surprise-help" role="status" aria-live="polite">
  {filtered.length === 0
    ? 'Não há jogos com esses filtros. Limpe os filtros para sortear.'
    : `${filtered.length.toLocaleString('pt-BR')} jogos disponíveis para sortear.`}
</p>
```

Adapte o texto e o destino ao JSX existente. Se “Surpreenda-me” já abre um jogo por outro caminho, a mudança deve corrigir esse fluxo, não criar um segundo.

### Busca e analytics

Hoje há dois efeitos de tracking para busca. Mantenha um só e evite enviar o texto digitado:

```tsx
useEffect(() => {
  const normalizedQuery = normalizeSearchText(search.trim())
  if (normalizedQuery.length < 2 || providerLoading) return

  const timeout = window.setTimeout(() => {
    trackGameEvent('catalog_search', {
      search_surface: 'homepage',
      query_length_bucket: normalizedQuery.length < 3 ? 'short' : 'long',
      results_count: filtered.length,
      result_state: filtered.length > 0 ? 'results' : 'no_results',
      category_filter: category,
      source_filter: source,
    })
  }, 700)

  return () => window.clearTimeout(timeout)
}, [search, filtered.length, providerLoading, category, source])
```

Remova o segundo efeito que envia `search_term`. Além de reduzir duplicação, isso evita encaminhar termos potencialmente pessoais para ferramentas de analytics. Confirme também a configuração de consentimento e privacidade aplicável ao site.

### Atalho de teclado mais cuidadoso

```tsx
useEffect(() => {
  function handleSearchShortcut(event: KeyboardEvent) {
    if (
      event.key !== '/' ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) return

    const target = event.target
    if (!(target instanceof HTMLElement)) return

    const isTextEntry =
      target.isContentEditable ||
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA'

    if (isTextEntry) return

    event.preventDefault()
    searchRef.current?.focus()
  }

  window.addEventListener('keydown', handleSearchShortcut)
  return () => window.removeEventListener('keydown', handleSearchShortcut)
}, [])
```

### Estado do catálogo remoto

O estado atual do contador pode dizer que há `…` itens, mas não necessariamente explica o que está acontecendo. Mostre uma mensagem perto do catálogo e use uma região de status sem relatar mudanças a cada render:

```tsx
<p className="zg-sr-only" role="status" aria-live="polite">
  {providerLoading
    ? 'Carregando jogos de outros catálogos.'
    : error
      ? 'Não foi possível atualizar o catálogo remoto. Os jogos disponíveis continuam acessíveis.'
      : ''}
</p>
```

Se houver um botão de tentar novamente, use `mutate()` já disponível, com rótulo explícito e foco visível. Não apresente falha como catálogo vazio.

## 5. Rodada única de implementação e validação por build

1. **Verificar o restante de `home-client.tsx`:** confirmar destinos do CTA, marcação dos cards, mensagens de zero resultados e tratamento de erros antes de mexer na hierarquia.
2. **Implementar a surpresa no clique:** usar apenas os resultados filtrados; explicar e medir o caso sem resultados.
3. **Remover tracking duplicado de busca:** conservar um evento sem o termo bruto e revisar os eventos de clique, visualização e lançamento para que representem ações distintas.
4. **Adicionar mensagens de estado:** catálogo remoto carregando, falha com recuperação e busca sem resultados. Usar `role="status"` quando a atualização for relevante para leitores de tela.
5. **Revisar acessibilidade e responsividade:** `/`, foco visível, contrastes, alvos de toque e hero em largura estreita; respeitar `prefers-reduced-motion`, já parcialmente considerado no código.
6. **Validar o projeto:** executar os scripts reais do repositório para lint, types e build, por exemplo `npm run lint`, `npx tsc --noEmit` e `npm run build`, se estiverem configurados. Fazer smoke test de busca, filtros, falha de rede e destino dos cards em desktop e mobile.

Build verde não valida sozinho experiência ou analytics: conferir no navegador
