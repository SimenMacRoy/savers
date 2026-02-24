import type { UserRole, Language } from './user.types'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
  language: Language
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  newPassword: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export interface AuthResponse {
  accessToken: string
  tokenType: string
  userId: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  language: Language
  membershipNumber: string
  emailVerified: boolean
}
