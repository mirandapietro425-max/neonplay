import type { Metadata } from 'next'
import { ArrowLeft, BarChart3, CheckCircle2, CircleAlert, Handshake, ShieldCheck } from 'lucide-react'
import { getGamePixGames } from '@/lib/gamepix-catalog'

export const metadata: Metadata = {
  title: 'Game Monetize — transparência e parceiros | Neo Play',
  description: 'Como o Neo Play estrutura parceiros, medição e publicidade responsável no Game Monetize.',
  alternates: { canonical: '/monetize' },
}

const principles = [
  {
    icon: Handshake,
    title: 'Catálogo com origem identificada',
    text: 'Os jogos parceiros são rotulados e tratados conforme a origem conhecida. O GamePix é usado como fonte de catálogo quando a configuração do parceiro está disponível.',
  },
  {
    icon: BarChart3,
    title: 'Medição antes de otimização',
    text: 'Acompanhamos descoberta, abertura de ficha, clique em jogar, início de guias e recomendações. Isso mostra a qualidade da sessão sem transformar estimativas em receita.',
  },
  {
    icon: ShieldCheck,
    title: 'Publicidade com experiência protegida',
    text: 'O AdSense só deve ocupar espaços aprovados e compatíveis com uma boa experiência. Não há incentivo a cliques, tráfego comprado ou publicidade disfarçada de curadoria.',
  },
]

export default async function MonetizePage() {
  const gamePixGames = await getGamePixGames()

  return (
    <main className="zg-shell">
      <div className="zg-wrap zg-content-page">
        <header className="zg-topbar">
          <a className="zg-top-link" href="/" aria-label="Voltar para o Neo Play">
            <img className="zg-logo" src="/brand/neo-play-logo.svg" alt="Neo Play" />
          </a>
          <a className="zg-outline-btn" href="/">
            <ArrowLeft size={15} /> Voltar ao catálogo
          </a>
        </header>

        <section className="zg-monetize-hero">
          <p className="zg-eyebrow">GAME MONETIZE · NEO PLAY</p>
          <h1>O catálogo cresce.<br /><span>A confiança também.</span></h1>
          <p>Uma estrutura para transformar descoberta de jogos em sessões melhores e negócios sustentáveis, com clareza sobre o que já existe, o que depende de configuração e o que ainda precisa de relatório real.</p>
        </section>

        <section className="zg-monetize-games" aria-labelledby="monetize-games-title">
          <div className="zg-monetize-section-head">
            <div>
              <p className="zg-kicker">JOGOS DO GAME MONETIZE</p>
              <h2 id="monetize-games-title">Escolhas do catálogo parceiro.</h2>
            </div>
            <span>{gamePixGames.length} jogos disponíveis</span>
          </div>
          {gamePixGames.length ? (
            <div className="zg-monetize-game-grid">
              {gamePixGames.slice(0, 12).map((game) => (
                <a className="zg-monetize-game-card" href={`/jogos/${game.slug}`} key={game.id}>
                  <img src={game.imageUrl} alt={`Capa de ${game.title}`} loading="lazy" />
                  <div>
                    <strong>{game.title}</strong>
                    <small>{game.category}</small>
                    <span>Ver ficha e jogar ↗</span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="zg-monetize-games-empty">O catálogo parceiro não está disponível neste momento. A área aparece automaticamente quando o feed GamePix está configurado no ambiente de publicação.</div>
          )}
        </section>

        <section className="zg-monetize-principles" aria-label="Princípios do Game Monetize">
          {principles.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={21} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section className="zg-monetize-status" aria-labelledby="status-title">
          <div>
            <p className="zg-kicker">ESTADO ATUAL</p>
            <h2 id="status-title">O que está ligado hoje</h2>
          </div>
          <ul>
            <li><CheckCircle2 size={17} /> Catálogo GamePix preparado no servidor, com até 300 jogos normalizados.</li>
            <li><CheckCircle2 size={17} /> Eventos de descoberta, abertura de ficha e clique para jogar.</li>
            <li><CheckCircle2 size={17} /> Script do AdSense presente, aguardando validação e configuração de formatos aprovados.</li>
            <li><CircleAlert size={17} /> Receita GamePix: depende de relatório real do parceiro; não é declarada como garantida.</li>
          </ul>
        </section>

        <section className="zg-monetize-next">
          <p className="zg-kicker">PRÓXIMAS MEDIÇÕES</p>
          <h2>O próximo ganho vem da qualidade da sessão.</h2>
          <p>O plano é comparar sessões, páginas por sessão, conclusão de guias, aberturas de fichas e cliques em parceiros antes de aumentar a densidade de anúncios. Assim, cada decisão do Game Monetize fica verificável no Analytics, Search Console, AdSense e no relatório do parceiro.</p>
        </section>

        <footer className="zg-footer">
          <img src="/brand/neo-play-logo.svg" alt="Neo Play" />
          <span>Game Monetize transparente · <a href="/privacidade">Privacidade</a> · <a href="/contato">Contato</a></span>
        </footer>
      </div>
    </main>
  )
}
