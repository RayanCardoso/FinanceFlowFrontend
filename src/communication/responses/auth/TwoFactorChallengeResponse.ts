/** Resposta do cadastro e do login: o código foi enviado e precisa ser confirmado. */
export interface TwoFactorChallengeResponse {
  challengeId: string
  expiresAt: string
  /** Email para onde o código foi enviado, mascarado (ex.: a*******a@gmail.com). */
  maskedEmail: string
}
