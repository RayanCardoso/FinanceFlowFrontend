import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { readSession, saveSession } from '../../services/session/sessionStore'
import { inMinutes, mockFetch, renderApp } from '../../test/testUtils'

describe('HomePage', () => {
  it('sem sessão, manda para o login', () => {
    renderApp('/')

    expect(screen.getByRole('heading', { name: 'Entrar' })).toBeInTheDocument()
  })

  it('token recusado pela API encerra a sessão e volta para o login', async () => {
    saveSession({ userId: 'user-1', accessToken: 'revogado', tokenType: 'Bearer', expiresAt: inMinutes(60) })
    mockFetch(new Response(null, { status: 401 }))

    renderApp('/')

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()
    expect(readSession()).toBeNull()
  })
})
