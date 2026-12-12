'use client'

import { BarChart3, Handshake, ShieldCheck, ArrowUpRight } from 'lucide-react'
import { trackGameEvent } from '@/components/analytics-events'

export function MonetizePanel() {
  return (
    <section className="zg-monetize-panel" aria-labelledby="monetize-title">
      <div className="zg-monetize-copy">
        <p className="zg-kicker">GAMEMONETIZE.COM · TRANSPARÊNCIA PRIMEIRO</p>
        <h2 id="monetize-title">Mais jogos, melhor descoberta, receita sustentável.</h2>
          <p>
            O Zap Game cresce com sessões qualificadas, GameMonetize.com identificado e publicidade responsável.
          Nenhuma receita é estimada como garantida: os resultados reais dependem dos relatórios dos parceiros,
          do tráfego e da aprovação das plataformas.
        </p>
        <a
          className="zg-outline-btn"
          href="/monetize"
          onClick={() => trackGameEvent('monetization_page_open', { placement: 'homepage' })}
        >
          Ver como funciona <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="zg-monetize-grid">
          <article>
            <Handshake size={20} aria-hidden="true" />
            <strong>Parceiros identificados</strong>
            <span>GameMonetize.com aparece apenas quando o feed oficial retorna jogos.</span>
        </article>
        <article>
          <BarChart3 size={20} aria-hidden="true" />
          <strong>Funil mensurável</strong>
          <span>Descoberta, ficha, clique em jogar e guias são medidos por eventos.</span>
        </article>
        <article>
          <ShieldCheck size={20} aria-hidden="true" />
          <strong>Sem promessa artificial</strong>
          <span>O Zap Game não publica receita estimada como se fosse resultado real.</span>
        </article>
      </div>
    </section>
  )
}
