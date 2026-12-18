import { NextResponse } from 'next/server'

const legacyIntentDestinations: Record<string, string> = {
  'sem-download': '/jogos-online-gratis',
  rapidos: '/guias/jogos-para-partidas-curtas',
}

export function GET(request: Request) {
  const url = new URL(request.url)
  const legacyIntent = url.searchParams.get('intent')?.trim().toLocaleLowerCase('pt-BR') ?? ''
  const destination = legacyIntentDestinations[legacyIntent]

  if (!destination) {
    return new NextResponse('Intenção antiga sem correspondência atual.', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
  }

  return NextResponse.redirect(new URL(destination, url.origin), 308)
}
