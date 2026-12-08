import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import { App } from '../App'
import { AuthProvider } from '../contexts/auth/AuthProvider'

/** Renderiza o app inteiro (rotas + sessão) começando na rota informada. */
export function renderApp(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

/** Troca o fetch global por um mock que devolve as respostas na ordem dada. */
export function mockFetch(...responses: Response[]) {
  const fetchMock = vi.fn<typeof fetch>()
  for (const response of responses) fetchMock.mockResolvedValueOnce(response)
  vi.stubGlobal('fetch', fetchMock)

  return fetchMock
}

/** Corpo JSON enviado na chamada de número `index` do mock. */
export function requestBody(fetchMock: ReturnType<typeof mockFetch>, index = 0): unknown {
  const body = fetchMock.mock.calls[index]?.[1]?.body
  return typeof body === 'string' ? JSON.parse(body) : undefined
}

export function inMinutes(minutes: number): string {
  return new Date(Date.now() + minutes * 60_000).toISOString()
}
