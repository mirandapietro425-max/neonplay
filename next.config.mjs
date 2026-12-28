/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'games.assets.gamepix.com' },
      { protocol: 'https', hostname: 'img.gamemonetize.com' },
      { protocol: 'https', hostname: 'img.gamepix.com' },
      { protocol: 'https', hostname: 'games.gamepix.com' },
      { protocol: 'https', hostname: 'archive.org' },
    ],
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/jogos-leves', destination: '/guias/tema/jogos-leves-para-pc-fraco', permanent: true },
      { source: '/jogos-de-corrida.html', destination: '/jogos/categoria/corrida', permanent: true },
      { source: '/jogos-de-puzzle.html', destination: '/jogos/categoria/puzzle', permanent: true },
      { source: '/jogos-de-tiro.html', destination: '/jogos/categoria/acao', permanent: true },
      { source: '/sobre.html', destination: '/sobre', permanent: true },
      { source: '/contato.html', destination: '/contato', permanent: true },
      { source: '/termos.html', destination: '/termos', permanent: true },
    ]
  },
}

export default nextConfig
