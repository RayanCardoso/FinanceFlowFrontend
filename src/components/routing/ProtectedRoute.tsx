import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../../contexts/auth/useAuth'

/** Só mostra o conteúdo com sessão ativa; sem ela, manda para o login. */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session } = useAuth()

  if (session === null) return <Navigate to="/login" replace />

  return children
}
