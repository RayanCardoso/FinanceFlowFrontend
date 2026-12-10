import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../contexts/auth/useAuth'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { authService } from '../../services/auth/authService'
import { ErrorSummary } from '../forms/ErrorSummary'
import { loadGoogleIdentity } from './googleIdentity'

const SCRIPT_FAILED_MESSAGE = 'Não foi possível carregar o login do Google. Use email e senha ou tente mais tarde.'

/** Botão do Google: manda o ID token para POST /api/auth/google e já abre a sessão (sem código por email). */
export function GoogleSignIn({ clientId }: { clientId: string }) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const { errors, setErrors, isSubmitting, submit } = useFormSubmission()

  // O GIS guarda o callback do initialize; a ref mantém a versão mais recente das funções.
  const handleCredentialRef = useRef<(credential: string) => void>(() => {})
  useEffect(() => {
    handleCredentialRef.current = credential =>
      void submit(async () => {
        const response = await authService.googleLogin({ idToken: credential })
        signIn(response)
        navigate('/', { replace: true })
      })
  }, [submit, signIn, navigate])

  useEffect(() => {
    let cancelled = false

    loadGoogleIdentity()
      .then(google => {
        if (cancelled || buttonRef.current === null) return

        google.accounts.id.initialize({
          client_id: clientId,
          callback: response => handleCredentialRef.current(response.credential),
        })
        google.accounts.id.renderButton(buttonRef.current, {
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'rectangular',
          width: 320,
          locale: 'pt-BR',
        })
      })
      .catch(() => {
        if (!cancelled) setErrors([SCRIPT_FAILED_MESSAGE])
      })

    return () => {
      cancelled = true
    }
  }, [clientId, setErrors])

  return (
    <section className="alt-sign-in" aria-label="Entrar com Google">
      <p className="alt-sign-in__divider">ou</p>
      <div ref={buttonRef} className="alt-sign-in__button" />
      {isSubmitting && (
        <p className="alt-sign-in__status" role="status">
          Conferindo sua conta Google…
        </p>
      )}
      <ErrorSummary messages={errors} />
    </section>
  )
}
