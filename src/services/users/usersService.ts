import type { UserResponse } from '../../communication/responses/users/UserResponse'
import { apiRequest } from '../http/apiClient'

/** Chamadas do UsersController. */
export const usersService = {
  getCurrentUser: (accessToken: string, signal?: AbortSignal) =>
    apiRequest<UserResponse>('/api/users/me', { accessToken, signal }),
}
