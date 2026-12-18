import { NextResponse } from 'next/server'

const legacyCategoryDestinations: Record<string, string> = {
  acao: '/jogos/categoria/acao',
  arcade: '/jogos/categoria/arcade',
  aventura: '/jogos/categoria/aventura',
  casual: '/jogos/categoria/casual',
  corrida: '/jogos/categoria/corrida',
  esporte: '/jogos/categoria/esporte',
  estrategia: '/jogos/categoria/estrategia',
  puzzle: '/jogos/categoria/puzzle',
  '2jogadores': '/guias/jogos-para-jogar-com-amigos',
}

export function GET(request: Request) {
  const url = new URL(request.url)
  const legacyCategory = url.searchParams.get('cat')?.trim().toLocaleLowerCase('pt-BR') ?? ''
  const destination = legacyCategoryDestinations[legacyCategory]

  if (!destination) {
    return new NextResponse('Categoria antiga sem correspondência atual.', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
  }

  return NextResponse.redirect(new URL(destination, url.origin), 308)
}
