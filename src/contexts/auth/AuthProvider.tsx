import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { AccessTokenResponse } from '../../communication/responses/auth/AccessTokenResponse'
import { clearSession, readSession, saveSession, type AuthSession } from '../../services/session/sessionStore'
import { AuthContext, type AuthContextValue } from './AuthContext'

// O setTimeout do navegador estoura acima de ~24,8 dias.
const MAX_TIMEOUT_MS = 2_147_483_647

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => readSession())

  const signIn = useCallback((response: AccessTokenResponse) => {
    setSession(saveSession(response))
  }, [])

  const signOut = useCallback(() => {
    clearSession()
    setSession(null)
  }, [])

  // Encerra a sessão quando o token expira, mesmo com a página parada.
  useEffect(() => {
    if (session === null) return

    const remaining = Date.parse(session.expiresAt) - Date.now()
    const timeoutId = window.setTimeout(signOut, Math.min(Math.max(remaining, 0), MAX_TIMEOUT_MS))

    return () => window.clearTimeout(timeoutId)
  }, [session, signOut])

  const value = useMemo<AuthContextValue>(() => ({ session, signIn, signOut }), [session, signIn, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
