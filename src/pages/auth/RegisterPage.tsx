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
import { toE164Phone } from '../../utils/phone'

// Mesmos limites do RegisterUserValidator no backend; a API continua sendo quem valida.
const PASSWORD_MIN_LENGTH = 8
const PASSWORD_MAX_LENGTH = 128

export function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const { errors, isSubmitting, submit } = useFormSubmission()
  const navigate = useNavigate()

  return (
    <AuthLayout
      title="Criar conta"
      description="Depois de criar a conta, confirme o celular com o código que enviamos por SMS."
    >
      <form
        className="form"
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit(async () => {
            const challenge = await authService.register({
              name: name.trim(),
              email: email.trim(),
              phone: toE164Phone(phone),
              password,
            })
            savePendingChallenge(challenge)
            navigate('/verify-code')
          })
        }}
      >
        <ErrorSummary messages={errors} />
        <TextField label="Nome" autoComplete="name" required value={name} onChange={setName} />
        <TextField label="Email" type="email" autoComplete="email" required value={email} onChange={setEmail} />
        <TextField
          label="Celular"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          hint="DDD e número, como (11) 98765-4321. Fora do Brasil, comece com + e o código do país."
          value={phone}
          onChange={setPhone}
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="new-password"
          required
          minLength={PASSWORD_MIN_LENGTH}
          maxLength={PASSWORD_MAX_LENGTH}
          hint={`De ${PASSWORD_MIN_LENGTH} a ${PASSWORD_MAX_LENGTH} caracteres.`}
          value={password}
          onChange={setPassword}
        />
        <SubmitButton label="Criar conta" submittingLabel="Criando conta…" isSubmitting={isSubmitting} />
      </form>

      {googleClientId && <GoogleSignIn clientId={googleClientId} />}

      <p className="auth-panel__switch">
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </AuthLayout>
  )
}
