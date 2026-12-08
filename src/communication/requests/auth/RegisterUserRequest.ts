export interface RegisterUserRequest {
  name: string
  email: string
  /** Formato E.164, por exemplo +5511987654321. */
  phone: string
  password: string
}
