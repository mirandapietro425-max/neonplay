'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { readConsent, writeConsent, type ConsentChoice } from '@/lib/consent'

/**
 * LGPD cookie banner. Essential storage (records, favorites) and cookieless
 * Vercel Analytics always work; Google Analytics and AdSense only load after
 * the visitor accepts.
 */
export function CookieConsent() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = readConsent()
    setChoice(stored)
    setVisible(stored === null)
  }, [])

  if (!visible || choice !== null) return null

  const decide = (value: ConsentChoice) => {
    writeConsent(value)
    setChoice(value)
    setVisible(false)
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[9999] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0b0d18]/95 p-4 text-sm text-white shadow-2xl backdrop-blur md:inset-x-auto md:left-6 md:right-auto md:flex md:items-center md:gap-4"
    >
      <p className="leading-relaxed">
        Usamos cookies para lembrar seus jogos favoritos, medir o tráfego e mostrar anúncios. Você escolhe o que aceitar.
        Saiba mais na{' '}
        <Link href="/privacidade" className="font-semibold text-cyan-300 underline underline-offset-2">
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="mt-3 flex shrink-0 gap-2 md:mt-0">
        <button
          type="button"
          onClick={() => decide('essential')}
          className="flex-1 rounded-full border border-white/25 px-4 py-2 font-semibold text-white transition hover:bg-white/10 md:flex-none"
        >
          Só o essencial
        </button>
        <button
          type="button"
          onClick={() => decide('all')}
          className="flex-1 rounded-full bg-cyan-400 px-4 py-2 font-bold text-[#0b0d18] transition hover:bg-cyan-300 md:flex-none"
        >
          Aceitar todos
        </button>
      </div>
    </div>
  )
}
