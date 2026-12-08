import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../../contexts/auth/useAuth'

/** Telas de entrada: quem já tem sessão vai direto para a conta. */
export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { session } = useAuth()

  if (session !== null) return <Navigate to="/" replace />

  return children
}
