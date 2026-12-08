import type { TwoFactorChallengeResponse } from '../../communication/responses/auth/TwoFactorChallengeResponse'

const STORAGE_KEY = 'financeflow.pendingChallenge'

/** Guarda o desafio entre o login/cadastro e a tela do código (sobrevive a um F5). */
export function savePendingChallenge(challenge: TwoFactorChallengeResponse): void {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(challenge))
}

export function readPendingChallenge(): TwoFactorChallengeResponse | null {
  const raw = sessionStorage.getItem(STORAGE_KEY)
  if (raw === null) return null

  try {
    const value = JSON.parse(raw) as Partial<TwoFactorChallengeResponse>
    const isValid =
      typeof value.challengeId === 'string' &&
      typeof value.expiresAt === 'string' &&
      typeof value.maskedPhone === 'string'

    return isValid ? (value as TwoFactorChallengeResponse) : null
  } catch {
    return null
  }
}

export function clearPendingChallenge(): void {
  sessionStorage.removeItem(STORAGE_KEY)
}
