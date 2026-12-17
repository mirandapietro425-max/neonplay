import Link from 'next/link'

export const CATEGORY_PAGE_SIZE = 48

export function categoryPageHref(category: string, page: number) {
  const path = `/jogos/categoria/${category}`
  return page === 1 ? path : `${path}/pagina/${page}`
}

type Props = { category: string; page: number; totalPages: number; totalGames: number }

export function CategoryPagination({ category, page, totalPages, totalGames }: Props) {
  if (totalPages <= 1) return null
  const candidates = Array.from(new Set([1, page - 2, page - 1, page, page + 1, page + 2, totalPages]))
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b)
  const items: Array<number | 'ellipsis'> = []
  candidates.forEach((value, index) => {
    if (index > 0 && value - candidates[index - 1] > 1) items.push('ellipsis')
    items.push(value)
  })

  return <nav className="zg-pagination" aria-label="Paginação dos jogos desta categoria">
    <span>Página {page} de {totalPages} · {Math.min((page - 1) * CATEGORY_PAGE_SIZE + 1, totalGames)}–{Math.min(page * CATEGORY_PAGE_SIZE, totalGames)} de {totalGames}</span>
    <div className="zg-pagination-controls">
      {page > 1 && <Link className="zg-page-direction" href={categoryPageHref(category, page - 1)} aria-label="Página anterior">← Anterior</Link>}
      <ol className="zg-pagination-list">{items.map((item, index) => item === 'ellipsis'
        ? <li key={`ellipsis-${index}`} aria-hidden="true" className="zg-page-ellipsis">…</li>
        : <li key={item}><Link href={categoryPageHref(category, item)} aria-label={`Página ${item}`} aria-current={item === page ? 'page' : undefined}>{item}</Link></li>)}</ol>
      {page < totalPages && <Link className="zg-page-direction" href={categoryPageHref(category, page + 1)} aria-label="Próxima página">Próxima →</Link>}
    </div>
  </nav>
}
