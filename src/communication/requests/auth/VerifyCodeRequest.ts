export interface VerifyCodeRequest {
  challengeId: string
  /** Seis dígitos recebidos por email. */
  code: string
}
