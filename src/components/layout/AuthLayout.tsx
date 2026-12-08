import type { ReactNode } from 'react'

interface AuthLayoutProps {
  title: string
  description: ReactNode
  children: ReactNode
}

/** Telas de entrada: faixa da marca à esquerda (no topo, no celular) e o formulário ao lado. */
export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <div className="auth-shell">
      <aside className="auth-shell__brand">
        <p className="brand-mark">FinanceFlow</p>
        <p className="auth-shell__statement">Cada lançamento no lugar certo.</p>
        <p className="auth-shell__note">A entrada é confirmada por um código enviado ao seu celular.</p>
      </aside>

      <main className="auth-shell__content">
        <div className="auth-panel">
          <h1 className="auth-panel__title">{title}</h1>
          <p className="auth-panel__description">{description}</p>
          {children}
        </div>
      </main>
    </div>
  )
}
