import type { GoogleLoginRequest } from '../../communication/requests/auth/GoogleLoginRequest'
import type { LoginRequest } from '../../communication/requests/auth/LoginRequest'
import type { RegisterUserRequest } from '../../communication/requests/auth/RegisterUserRequest'
import type { VerifyCodeRequest } from '../../communication/requests/auth/VerifyCodeRequest'
import type { AccessTokenResponse } from '../../communication/responses/auth/AccessTokenResponse'
import type { TwoFactorChallengeResponse } from '../../communication/responses/auth/TwoFactorChallengeResponse'
import { apiRequest } from '../http/apiClient'

/** Chamadas do AuthController. */
export const authService = {
  register: (request: RegisterUserRequest) =>
    apiRequest<TwoFactorChallengeResponse>('/api/auth/register', { method: 'POST', body: request }),

  login: (request: LoginRequest) =>
    apiRequest<TwoFactorChallengeResponse>('/api/auth/login', { method: 'POST', body: request }),

  verifyCode: (request: VerifyCodeRequest) =>
    apiRequest<AccessTokenResponse>('/api/auth/verify-code', { method: 'POST', body: request }),

  googleLogin: (request: GoogleLoginRequest) =>
    apiRequest<AccessTokenResponse>('/api/auth/google', { method: 'POST', body: request }),
}
