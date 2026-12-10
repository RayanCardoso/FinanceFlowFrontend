import { createContext } from 'react'
import type { AccessTokenResponse } from '../../communication/responses/auth/AccessTokenResponse'
import type { AuthSession } from '../../services/session/sessionStore'

export interface AuthContextValue {
  session: AuthSession | null
  signIn: (response: AccessTokenResponse) => void
  signOut: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
