import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { inMinutes, jsonResponse, mockFetch, renderApp, requestBody } from '../../test/testUtils'

describe('LoginPage', () => {
  it('pede o código e leva para a tela de confirmação', async () => {
    const fetchMock = mockFetch(
      jsonResponse({ challengeId: 'challenge-1', expiresAt: inMinutes(5), maskedPhone: '+55*******4321' }),
    )
    const user = userEvent.setup()
    renderApp('/login')

    await user.type(screen.getByLabelText('Email'), '  ana@example.com ')
    await user.type(screen.getByLabelText('Senha'), 'senha-segura')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('heading', { name: 'Confirme o código' })).toBeInTheDocument()
    expect(screen.getByText('+55*******4321')).toBeInTheDocument()
    expect(fetchMock.mock.calls[0][0]).toBe('/api/auth/login')
    expect(requestBody(fetchMock)).toEqual({ email: 'ana@example.com', password: 'senha-segura' })
  })

  it('mostra as mensagens de erro da API e continua na tela', async () => {
    mockFetch(jsonResponse({ errorMessages: ['Email ou senha inválidos.'] }, 401))
    const user = userEvent.setup()
    renderApp('/login')

    await user.type(screen.getByLabelText('Email'), 'ana@example.com')
    await user.type(screen.getByLabelText('Senha'), 'errada123')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Email ou senha inválidos.')
    expect(screen.getByRole('heading', { name: 'Entrar' })).toBeInTheDocument()
  })
})
