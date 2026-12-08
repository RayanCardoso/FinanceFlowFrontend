import type { AccessTokenResponse } from '../../communication/responses/auth/AccessTokenResponse'

export interface AuthSession {
  userId: string
  accessToken: string
  expiresAt: string
}

const STORAGE_KEY = 'financeflow.session'

/** sessionStorage: a sessão some ao fechar a aba e não é compartilhada entre abas. */
export function saveSession(response: AccessTokenResponse): AuthSession {
  const session: AuthSession = {
    userId: response.userId,
    accessToken: response.accessToken,
    expiresAt: response.expiresAt,
  }

  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))

  return session
}

/** Devolve a sessão guardada, ou null se não houver, estiver corrompida ou já tiver expirado. */
export function readSession(now: number = Date.now()): AuthSession | null {
  const session = parse(sessionStorage.getItem(STORAGE_KEY))

  if (session === null || Date.parse(session.expiresAt) <= now) {
    sessionStorage.removeItem(STORAGE_KEY)
    return null
  }

  return session
}

export function clearSession(): void {
  sessionStorage.removeItem(STORAGE_KEY)
}

function parse(raw: string | null): AuthSession | null {
  if (raw === null) return null

  try {
    const value = JSON.parse(raw) as Partial<AuthSession>
    const isValid =
      typeof value.userId === 'string' &&
      typeof value.accessToken === 'string' &&
      typeof value.expiresAt === 'string' &&
      !Number.isNaN(Date.parse(value.expiresAt))

    return isValid ? (value as AuthSession) : null
  } catch {
    return null
  }
}
