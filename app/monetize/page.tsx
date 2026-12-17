import type { Metadata } from 'next'
import { ArrowLeft, BarChart3, CheckCircle2, CircleAlert, Handshake, ShieldCheck } from 'lucide-react'
import { getGameMonetizeGames } from '@/lib/gamemonetize-catalog'

export const metadata: Metadata = {
  title: 'GameMonetize — transparência e parceiros | Zap Game',
  description: 'Como o Zap Game estrutura a integração oficial GameMonetize, medição e publicidade responsável.',
  alternates: { canonical: '/monetize' },
  robots: { index: false, follow: true },
}

const principles = [
  { icon: Handshake, title: 'Catálogo com origem identificada', text: 'Os jogos retornados pelo feed oficial são marcados como GameMonetize. GamePix permanece uma fonte separada e nunca é apresentado como GameMonetize.' },
  { icon: BarChart3, title: 'Medição antes de otimização', text: 'Acompanhamos descoberta, abertura de ficha, clique em jogar, início de guias e recomendações. Isso mostra a qualidade da sessão sem transformar estimativas em receita.' },
  { icon: ShieldCheck, title: 'Publicidade com experiência protegida', text: 'O AdSense só deve ocupar espaços aprovados e compatíveis com uma boa experiência. Não há incentivo a cliques, tráfego comprado ou publicidade disfarçada de curadoria.' },
]

export default async function MonetizePage() {
  const games = await getGameMonetizeGames()
  const feedConfigured = Boolean(process.env.GAMEMONETIZE_FEED_URL?.trim())

  return (
    <main className="zg-shell">
      <div className="zg-wrap zg-content-page">
        <header className="zg-topbar">
          <a className="zg-top-link" href="/" aria-label="Voltar para o Zap Game"><img className="zg-logo" src="/brand/zapgame-logo.svg" alt="Zap Game" /></a>
          <a className="zg-outline-btn" href="/"><ArrowLeft size={15} /> Voltar ao catálogo</a>
        </header>

        <section className="zg-monetize-hero">
          <p className="zg-eyebrow">GAMEMONETIZE.COM · NEO PLAY</p>
          <h1>O catálogo cresce.<br /><span>A confiança também.</span></h1>
          <p>Uma integração oficial, identificada e transparente: jogos só aparecem aqui quando são retornados pelo feed entregue à conta publisher GameMonetize.</p>
        </section>

        <section className="zg-monetize-games" aria-labelledby="monetize-games-title">
          <div className="zg-monetize-section-head">
            <div><p className="zg-kicker">JOGOS GAMEMONETIZE.COM</p><h2 id="monetize-games-title">Catálogo parceiro conectado.</h2></div>
            <span>{games.length} jogos disponíveis</span>
          </div>
          {games.length ? (
            <div className="zg-monetize-game-grid">
              {games.slice(0, 12).map((game) => <a className="zg-monetize-game-card" href={`/jogos/${game.slug}`} key={game.id}><img src={game.imageUrl} alt={`Capa de ${game.title}`} loading="lazy" /><div><strong>{game.title}</strong><small>{game.category}</small><span>Ver ficha e jogar ↗</span></div></a>)}
            </div>
          ) : (
            <div className="zg-monetize-games-empty">
              {feedConfigured ? 'O feed GameMonetize está configurado, mas nenhum jogo válido foi retornado. Verifique o formato e a URL entregues no painel publisher.' : <>A integração oficial ainda aguarda configuração. Cadastre o site em <a href="https://gamemonetize.com/joinus" target="_blank" rel="noopener noreferrer">gamemonetize.com/joinus</a> e informe no ambiente do Zap Game a URL oficial do feed fornecida pela conta.</>}
            </div>
          )}
        </section>

        <section className="zg-monetize-principles" aria-label="Princípios do GameMonetize.com">{principles.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={21} aria-hidden="true" /><h2>{title}</h2><p>{text}</p></article>)}</section>

        <section className="zg-monetize-status" aria-labelledby="status-title">
          <div><p className="zg-kicker">ESTADO ATUAL</p><h2 id="status-title">O que está ligado hoje</h2></div>
          <ul>
            <li><CheckCircle2 size={17} /> Adaptador server-side preparado para JSON ou XML entregue oficialmente pela GameMonetize.</li>
            <li>{games.length ? <CheckCircle2 size={17} /> : <CircleAlert size={17} />} {games.length ? `${games.length} jogos GameMonetize retornados pelo feed oficial e disponíveis em fichas.` : 'Nenhum jogo GameMonetize está conectado enquanto a URL oficial do feed não for fornecida e validada.'}</li>
            <li><CheckCircle2 size={17} /> Eventos de descoberta, abertura de ficha e clique para jogar continuam separados da receita.</li>
            <li><CircleAlert size={17} /> Receita GameMonetize não é garantida: depende de aprovação, configuração e relatório real do parceiro.</li>
          </ul>
        </section>

        <section className="zg-monetize-next"><p className="zg-kicker">PRÓXIMO PASSO</p><h2>Cadastro oficial antes de qualquer promessa.</h2><p>O publisher deve cadastrar o site em <a href="https://gamemonetize.com/joinus" target="_blank" rel="noopener noreferrer">GameMonetize.com</a> e fornecer a URL, identificador ou código oficial indicado no painel. O Zap Game não faz scraping do catálogo público nem inventa credenciais.</p></section>
        <footer className="zg-footer"><img src="/brand/zapgame-logo.svg" alt="Zap Game" /><span>GameMonetize.com transparente · <a href="/privacidade">Privacidade</a> · <a href="/contato">Contato</a></span></footer>
      </div>
    </main>
  )
}
