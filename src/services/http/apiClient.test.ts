import { describe, expect, it, vi } from 'vitest'
import { jsonResponse, mockFetch } from '../../test/testUtils'
import { ApiError, UNEXPECTED_ERROR_MESSAGE } from './ApiError'
import { NETWORK_ERROR_MESSAGE, SERVER_ERROR_MESSAGE, SESSION_EXPIRED_MESSAGE, apiRequest } from './apiClient'

async function captureError(promise: Promise<unknown>): Promise<ApiError> {
  const error = await promise.then(
    () => null,
    (reason: unknown) => reason,
  )
  if (!(error instanceof ApiError)) throw new Error('Esperava um ApiError.')

  return error
}

describe('apiRequest', () => {
  it('envia o corpo em JSON e o token como Bearer', async () => {
    const fetchMock = mockFetch(jsonResponse({ ok: true }))

    await apiRequest('/api/test', { method: 'POST', body: { name: 'Ana' }, accessToken: 'token-123' })

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('/api/test')
    expect(init?.method).toBe('POST')
    expect(init?.body).toBe('{"name":"Ana"}')
    expect(init?.headers).toMatchObject({
      'Content-Type': 'application/json',
      Authorization: 'Bearer token-123',
    })
  })

  it('devolve as mensagens do ErrorResponse', async () => {
    mockFetch(jsonResponse({ errorMessages: ['Email inválido.', 'Senha obrigatória.'] }, 400))

    const error = await captureError(apiRequest('/api/test'))

    expect(error.status).toBe(400)
    expect(error.messages).toEqual(['Email inválido.', 'Senha obrigatória.'])
  })

  it.each([
    [401, SESSION_EXPIRED_MESSAGE],
    [500, SERVER_ERROR_MESSAGE],
    [404, UNEXPECTED_ERROR_MESSAGE],
  ])('usa uma mensagem padrão quando o %i vem sem ErrorResponse', async (status, message) => {
    mockFetch(new Response(null, { status }))

    const error = await captureError(apiRequest('/api/test'))

    expect(error.messages).toEqual([message])
  })

  it('avisa de falha de conexão quando o servidor não responde', async () => {
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new TypeError('Failed to fetch')))

    const error = await captureError(apiRequest('/api/test'))

    expect(error.status).toBe(0)
    expect(error.messages).toEqual([NETWORK_ERROR_MESSAGE])
  })
})
