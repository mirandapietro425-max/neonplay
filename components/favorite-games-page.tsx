'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { favoritesStorageKey, type FavoriteGame } from '@/components/favorite-game-button'

function readFavorites() {
  try {
    const value = JSON.parse(window.localStorage.getItem(favoritesStorageKey) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter((game): game is FavoriteGame => Boolean(
      game &&
      typeof game.slug === 'string' &&
      typeof game.title === 'string' &&
      typeof game.category === 'string' &&
      typeof game.image === 'string',
    ))
  } catch {
    return []
  }
}

export function FavoriteGamesPage() {
  const [favorites, setFavorites] = useState<FavoriteGame[]>([])
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    setFavorites(readFavorites())
    setHasLoaded(true)
  }, [])

  function clearFavorites() {
    try {
      window.localStorage.removeItem(favoritesStorageKey)
    } catch {
      // Storage bloqueado não deve impedir a navegação.
    }
    setFavorites([])
  }

  return <main className="zg-shell zg-detail-shell">
    <div className="zg-wrap">
      <header className="zg-topbar">
        <Link href="/" aria-label="Zap Game início"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></Link>
        <nav className="zg-nav" aria-label="Navegação principal"><Link href="/#catalogo">Jogos</Link><Link href="/guias">Guias</Link><Link href="/favoritos" aria-current="page">Favoritos</Link></nav>
        <Link className="zg-top-cta zg-top-link" href="/#catalogo">Explorar jogos</Link>
      </header>

      <article className="zg-detail-article zg-favorites-page">
        <nav className="zg-breadcrumbs" aria-label="Navegação estrutural"><Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">Favoritos</span></nav>
        <section className="zg-category-hero">
          <p className="zg-kicker">JORNADA LOCAL · SEM CADASTRO</p>
          <h1>Seus jogos favoritos.</h1>
          <p>Salve uma ficha para reencontrá-la depois neste dispositivo. A lista fica no navegador e não exige conta.</p>
        </section>

        {!hasLoaded ? <div className="zg-empty" role="status"><p>Carregando seus favoritos salvos neste dispositivo…</p></div> : favorites.length > 0 ? <>
          <div className="zg-catalog-toolbar"><span className="zg-result-line"><span>{favorites.length} {favorites.length === 1 ? 'jogo salvo' : 'jogos salvos'}</span></span><button type="button" className="zg-reset" onClick={clearFavorites}>Limpar favoritos</button></div>
          <div className="zg-related-grid zg-favorites-grid">{favorites.map((game) => <Link className="zg-related-card" key={game.slug} href={`/jogos/${game.slug}`}><img src={game.image} alt={`Capa de ${game.title}`} loading="lazy" /><span>{game.title}</span><small>{game.category}</small></Link>)}</div>
        </> : <div className="zg-empty"><h2>Nenhum favorito salvo.</h2><p>Abra uma ficha e use “Salvar nos favoritos” para montar sua lista.</p><Link className="zg-primary-btn zg-top-link" href="/#catalogo">Explorar catálogo <span aria-hidden="true">↗</span></Link></div>}
      </article>

      <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>Um memorial vivo dos jogos que marcaram época. © Zap Game · <Link href="/sobre">Sobre</Link> · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link> · <Link href="/contato">Contato</Link></span></footer>
    </div>
  </main>
}
