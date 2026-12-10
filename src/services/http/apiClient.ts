import type { ErrorResponse } from '../../communication/responses/shared/ErrorResponse'
import { apiBaseUrl } from '../../config/env'
import { ApiError, UNEXPECTED_ERROR_MESSAGE } from './ApiError'

export const NETWORK_ERROR_MESSAGE = 'Não foi possível falar com o servidor. Verifique sua conexão e tente de novo.'
export const SESSION_EXPIRED_MESSAGE = 'Sua sessão expirou. Entre de novo.'
export const SERVER_ERROR_MESSAGE = 'O servidor não conseguiu concluir a operação. Tente de novo em instantes.'

interface ApiRequestOptions {
  method?: 'GET' | 'POST'
  body?: unknown
  accessToken?: string | null
  signal?: AbortSignal
}

export async function apiRequest<TResponse>(path: string, options: ApiRequestOptions = {}): Promise<TResponse> {
  const headers: Record<string, string> = { Accept: 'application/json' }

  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  if (options.accessToken) headers.Authorization = `Bearer ${options.accessToken}`

  let response: Response
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: options.signal,
    })
  } catch (error) {
    if (options.signal?.aborted) throw error

    throw new ApiError(0, [NETWORK_ERROR_MESSAGE])
  }

  const payload = await readJson(response)

  if (!response.ok) throw new ApiError(response.status, getMessages(payload, response.status))

  return payload as TResponse
}

async function readJson(response: Response): Promise<unknown> {
  const contentType = response.headers.get('Content-Type') ?? ''
  if (!contentType.includes('json')) return null

  try {
    return await response.json()
  } catch {
    return null
  }
}

function getMessages(payload: unknown, status: number): string[] {
  if (isErrorResponse(payload) && payload.errorMessages.length > 0) return payload.errorMessages

  // O 401 do [Authorize] e erros fora do ExceptionFilter não trazem ErrorResponse.
  if (status === 401) return [SESSION_EXPIRED_MESSAGE]
  if (status >= 500) return [SERVER_ERROR_MESSAGE]

  return [UNEXPECTED_ERROR_MESSAGE]
}

function isErrorResponse(payload: unknown): payload is ErrorResponse {
  if (typeof payload !== 'object' || payload === null) return false

  const { errorMessages } = payload as Partial<ErrorResponse>

  return Array.isArray(errorMessages) && errorMessages.every(message => typeof message === 'string')
}
