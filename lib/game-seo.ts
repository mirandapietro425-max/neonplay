const archivePlaceholder = /integra o acervo de jogos de .+? preservados para consulta e nostalgia\\. Esta ficha reúne a capa, os dados disponíveis e o link para a versão arquivada\\./i

/**
 * This is a project-specific quality guard, not a Google word-count rule.
 * It rejects empty descriptions and the exact generic archive fallback.
 */
export function hasDistinctiveGameSummary(summary: string | null | undefined): boolean {
  const normalized = summary?.replace(/\\s+/g, ' ').trim()
  if (!normalized) return false
  return !archivePlaceholder.test(normalized)
}

/**
 * Shared policy for game detail metadata and sitemap inclusion.
 * Editorial pages may be indexed even when the partner feed has no summary.
 */
export function isGameIndexable(summary: string | null | undefined, hasEditorial = false): boolean {
  return hasEditorial || hasDistinctiveGameSummary(summary)
}
