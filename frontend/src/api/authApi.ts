import api from './axiosInstance'
import type {
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  AuthResponse,
} from '@/types/auth.types'
import type { ApiResponse } from '@/types/api.types'

export const authApi = {
  register: (data: RegisterRequest) =>
    api.post<ApiResponse<AuthResponse>>('/api/auth/register', data),

  login: (data: LoginRequest) =>
    api.post<ApiResponse<AuthResponse>>('/api/auth/login', data),

  refresh: (refreshToken: string) =>
    api.post<ApiResponse<AuthResponse>>('/api/auth/refresh', { refreshToken }),

  logout: (refreshToken?: string) =>
    api.post<ApiResponse<void>>('/api/auth/logout', { refreshToken }),

  forgotPassword: (data: ForgotPasswordRequest) =>
    api.post<ApiResponse<void>>('/api/auth/forgot-password', data),

  resetPassword: (data: ResetPasswordRequest) =>
    api.post<ApiResponse<void>>('/api/auth/reset-password', data),

  verifyEmail: (token: string) =>
    api.get<ApiResponse<void>>(`/api/auth/verify-email?token=${token}`),
}
