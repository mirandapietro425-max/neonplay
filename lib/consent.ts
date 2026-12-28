export type ConsentChoice = 'all' | 'essential'

export const CONSENT_STORAGE_KEY = 'zapgame-cookie-consent-v1'
export const CONSENT_EVENT = 'zapgame-consent-change'

export function readConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return value === 'all' || value === 'essential' ? value : null
  } catch {
    return null
  }
}

export function writeConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
  } catch {
    // Storage may be blocked (private mode); the banner simply shows again.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: choice }))
}
