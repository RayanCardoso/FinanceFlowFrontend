import { describe, expect, it } from 'vitest'
import { inMinutes } from '../../test/testUtils'
import { readSession, saveSession } from './sessionStore'

const tokenResponse = (expiresAt: string) => ({
  userId: 'user-1',
  accessToken: 'token-123',
  tokenType: 'Bearer',
  expiresAt,
})

describe('sessionStore', () => {
  it('devolve a sessão salva enquanto o token vale', () => {
    saveSession(tokenResponse(inMinutes(60)))

    expect(readSession()).toMatchObject({ userId: 'user-1', accessToken: 'token-123' })
  })

  it('descarta a sessão com token expirado', () => {
    saveSession(tokenResponse(inMinutes(-1)))

    expect(readSession()).toBeNull()
    expect(sessionStorage.length).toBe(0)
  })

  it('descarta conteúdo corrompido', () => {
    sessionStorage.setItem('financeflow.session', '{não é json')

    expect(readSession()).toBeNull()
  })
})
