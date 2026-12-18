/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/jogos-leves', destination: '/guias/tema/jogos-leves-para-pc-fraco', permanent: true },
    ]
  },
}

export default nextConfig
