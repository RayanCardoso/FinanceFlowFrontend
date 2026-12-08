/** Erro de uma chamada à API, já com as mensagens prontas para mostrar ao usuário. */
export class ApiError extends Error {
  readonly status: number
  readonly messages: string[]

  /** @param status Status HTTP; 0 quando a requisição nem chegou ao servidor. */
  constructor(status: number, messages: string[]) {
    super(messages.join(' '))
    this.name = 'ApiError'
    this.status = status
    this.messages = messages
  }
}

export const UNEXPECTED_ERROR_MESSAGE = 'Algo deu errado. Tente de novo em instantes.'

/** Converte qualquer erro em mensagens para a tela. */
export function getErrorMessages(error: unknown): string[] {
  if (error instanceof ApiError) return error.messages

  return [UNEXPECTED_ERROR_MESSAGE]
}
