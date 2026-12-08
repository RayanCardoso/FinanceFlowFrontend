import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { savePendingChallenge } from '../../services/session/pendingChallengeStore'
import { readSession } from '../../services/session/sessionStore'
import { inMinutes, jsonResponse, mockFetch, renderApp, requestBody } from '../../test/testUtils'

const user = {
  id: 'user-1',
  name: 'Ana Souza',
  email: 'ana@example.com',
  phone: '+5511987654321',
  phoneConfirmed: true,
  hasPassword: true,
  googleLinked: false,
  createdAt: '2026-12-08T20:00:00Z',
}

describe('VerifyCodePage', () => {
  it('sem desafio pendente, volta para o login', () => {
    renderApp('/verify-code')

    expect(screen.getByRole('heading', { name: 'Entrar' })).toBeInTheDocument()
  })

  it('confirma o código, guarda o token e abre a conta', async () => {
    savePendingChallenge({ challengeId: 'challenge-1', expiresAt: inMinutes(5), maskedPhone: '+55*******4321' })
    const fetchMock = mockFetch(
      jsonResponse({ userId: 'user-1', accessToken: 'token-123', tokenType: 'Bearer', expiresAt: inMinutes(60) }),
      jsonResponse(user),
    )
    const userAgent = userEvent.setup()
    renderApp('/verify-code')

    // Só dígitos entram no campo.
    await userAgent.type(screen.getByLabelText('Código'), '12a3-456')
    expect(screen.getByLabelText('Código')).toHaveValue('123456')
    await userAgent.click(screen.getByRole('button', { name: 'Confirmar' }))

    expect(await screen.findByRole('heading', { name: 'Olá, Ana' })).toBeInTheDocument()
    expect(requestBody(fetchMock)).toEqual({ challengeId: 'challenge-1', code: '123456' })
    expect(fetchMock.mock.calls[1][1]?.headers).toMatchObject({ Authorization: 'Bearer token-123' })
    expect(readSession()?.accessToken).toBe('token-123')
    expect(sessionStorage.getItem('financeflow.pendingChallenge')).toBeNull()
  })

  it('código errado mostra o erro e mantém o desafio', async () => {
    savePendingChallenge({ challengeId: 'challenge-1', expiresAt: inMinutes(5), maskedPhone: '+55*******4321' })
    mockFetch(jsonResponse({ errorMessages: ['Código inválido ou expirado.'] }, 401))
    const userAgent = userEvent.setup()
    renderApp('/verify-code')

    await userAgent.type(screen.getByLabelText('Código'), '000000')
    await userAgent.click(screen.getByRole('button', { name: 'Confirmar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Código inválido ou expirado.')
    expect(readSession()).toBeNull()
    expect(sessionStorage.getItem('financeflow.pendingChallenge')).not.toBeNull()
  })
})
