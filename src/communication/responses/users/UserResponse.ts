export interface UserResponse {
  id: string
  name: string
  email: string
  phone: string | null
  phoneConfirmed: boolean
  hasPassword: boolean
  googleLinked: boolean
  createdAt: string
}
