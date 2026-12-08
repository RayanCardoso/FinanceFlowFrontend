export interface VerifyCodeRequest {
  challengeId: string
  /** Seis dígitos recebidos por SMS. */
  code: string
}
