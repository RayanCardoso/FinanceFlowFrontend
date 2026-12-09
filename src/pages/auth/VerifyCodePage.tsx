import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { ErrorSummary } from '../../components/forms/ErrorSummary'
import { SubmitButton } from '../../components/forms/SubmitButton'
import { TextField } from '../../components/forms/TextField'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../contexts/auth/useAuth'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { authService } from '../../services/auth/authService'
import { clearPendingChallenge, readPendingChallenge } from '../../services/session/pendingChallengeStore'
import { formatTime } from '../../utils/formatDate'

const CODE_LENGTH = 6

export function VerifyCodePage() {
  const [challenge] = useState(() => readPendingChallenge())
  const [code, setCode] = useState('')
  const { errors, isSubmitting, submit } = useFormSubmission()
  const { signIn } = useAuth()
  const navigate = useNavigate()

  // Sem desafio pendente (acesso direto ou aba nova) não há o que confirmar.
  if (challenge === null) return <Navigate to="/login" replace />

  return (
    <AuthLayout
      title="Confirme o código"
      description={
        <>
          Enviamos um código de {CODE_LENGTH} dígitos para <strong>{challenge.maskedEmail}</strong>. Ele vale até{' '}
          {formatTime(challenge.expiresAt)}.
        </>
      }
    >
      <form
        className="form"
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit(async () => {
            const response = await authService.verifyCode({ challengeId: challenge.challengeId, code })
            clearPendingChallenge()
            signIn(response)
            navigate('/', { replace: true })
          })
        }}
      >
        <ErrorSummary messages={errors} />
        <TextField
          label="Código"
          className="field__input--code"
          autoComplete="one-time-code"
          inputMode="numeric"
          required
          maxLength={CODE_LENGTH}
          value={code}
          onChange={value => setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH))}
        />
        <SubmitButton label="Confirmar" submittingLabel="Conferindo…" isSubmitting={isSubmitting} />
      </form>

      <p className="auth-panel__switch">
        Não recebeu ou o código expirou?{' '}
        <Link to="/login" onClick={clearPendingChallenge}>
          Entre de novo para receber outro
        </Link>
      </p>
    </AuthLayout>
  )
}
