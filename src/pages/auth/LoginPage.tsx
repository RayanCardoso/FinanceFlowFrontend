import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { GoogleSignIn } from '../../components/auth/GoogleSignIn'
import { ErrorSummary } from '../../components/forms/ErrorSummary'
import { SubmitButton } from '../../components/forms/SubmitButton'
import { TextField } from '../../components/forms/TextField'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { googleClientId } from '../../config/env'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { authService } from '../../services/auth/authService'
import { savePendingChallenge } from '../../services/session/pendingChallengeStore'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { errors, isSubmitting, submit } = useFormSubmission()
  const navigate = useNavigate()

  return (
    <AuthLayout title="Entrar" description="Use seu email e senha. Em seguida, enviamos um código para o seu email.">
      <form
        className="form"
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit(async () => {
            const challenge = await authService.login({ email: email.trim(), password })
            savePendingChallenge(challenge)
            navigate('/verify-code')
          })
        }}
      >
        <ErrorSummary messages={errors} />
        <TextField label="Email" type="email" autoComplete="email" required value={email} onChange={setEmail} />
        <TextField
          label="Senha"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={setPassword}
        />
        <SubmitButton label="Entrar" submittingLabel="Enviando código…" isSubmitting={isSubmitting} />
      </form>

      {googleClientId && <GoogleSignIn clientId={googleClientId} />}

      <p className="auth-panel__switch">
        Ainda não tem conta? <Link to="/register">Criar conta</Link>
      </p>
    </AuthLayout>
  )
}
