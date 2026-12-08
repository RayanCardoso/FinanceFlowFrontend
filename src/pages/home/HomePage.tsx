import { useEffect, useState } from 'react'
import type { UserResponse } from '../../communication/responses/users/UserResponse'
import { ErrorSummary } from '../../components/forms/ErrorSummary'
import { useAuth } from '../../contexts/auth/useAuth'
import { ApiError, getErrorMessages } from '../../services/http/ApiError'
import { usersService } from '../../services/users/usersService'
import { formatDate } from '../../utils/formatDate'

type LoadState =
  | { status: 'loading' }
  | { status: 'loaded'; user: UserResponse }
  | { status: 'failed'; messages: string[] }

export function HomePage() {
  const { session, signOut } = useAuth()
  const [state, setState] = useState<LoadState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (session === null) return

    const controller = new AbortController()

    usersService
      .getCurrentUser(session.accessToken, controller.signal)
      .then(user => setState({ status: 'loaded', user }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return

        // Token recusado (expirado ou revogado): volta para o login.
        if (error instanceof ApiError && error.status === 401) {
          signOut()
          return
        }

        setState({ status: 'failed', messages: getErrorMessages(error) })
      })

    return () => controller.abort()
  }, [session, signOut, attempt])

  return (
    <div className="app-shell">
      <header className="app-bar">
        <p className="brand-mark brand-mark--compact">FinanceFlow</p>
        <button className="button button--quiet" type="button" onClick={signOut}>
          Sair
        </button>
      </header>

      <main className="account">
        {state.status === 'loading' && (
          <p className="account__status" role="status">
            Carregando sua conta…
          </p>
        )}

        {state.status === 'failed' && (
          <div className="account__failure">
            <ErrorSummary messages={state.messages} />
            <button
              className="button button--secondary"
              type="button"
              onClick={() => {
                setState({ status: 'loading' })
                setAttempt(value => value + 1)
              }}
            >
              Tentar de novo
            </button>
          </div>
        )}

        {state.status === 'loaded' && <AccountSummary user={state.user} />}
      </main>
    </div>
  )
}

function AccountSummary({ user }: { user: UserResponse }) {
  const firstName = user.name.split(' ')[0]

  return (
    <>
      <h1 className="account__title">Olá, {firstName}</h1>
      <p className="account__subtitle">Conta criada em {formatDate(user.createdAt)}.</p>

      <dl className="ledger">
        <div className="ledger__row">
          <dt>Nome</dt>
          <dd>{user.name}</dd>
        </div>
        <div className="ledger__row">
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div className="ledger__row">
          <dt>Celular</dt>
          <dd>
            {user.phone ?? 'Não informado'}
            {user.phone && (
              <span className={user.phoneConfirmed ? 'status status--ok' : 'status status--pending'}>
                {user.phoneConfirmed ? 'confirmado' : 'não confirmado'}
              </span>
            )}
          </dd>
        </div>
        <div className="ledger__row">
          <dt>Senha</dt>
          <dd>{user.hasPassword ? 'Definida' : 'Não definida (entrada só pelo Google)'}</dd>
        </div>
        <div className="ledger__row">
          <dt>Google</dt>
          <dd>{user.googleLinked ? 'Conta vinculada' : 'Não vinculado'}</dd>
        </div>
      </dl>
    </>
  )
}
