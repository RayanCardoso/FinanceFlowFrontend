/** Resposta do cadastro e do login: o código foi enviado e precisa ser confirmado. */
export interface TwoFactorChallengeResponse {
  challengeId: string
  expiresAt: string
  maskedPhone: string
}
