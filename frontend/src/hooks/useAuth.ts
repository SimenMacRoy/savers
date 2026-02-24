import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { authApi } from '@/api/authApi'
import type { LoginRequest, RegisterRequest } from '@/types/auth.types'

export function useLogin() {
  const { setAuth } = useAuthStore()

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (response) => {
      const authData = response.data.data!
      setAuth(authData)
    },
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
  })
}

export function useLogout() {
  const { refreshToken, logout } = useAuthStore()
  const { clearCart } = useCartStore()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => authApi.logout(refreshToken ?? undefined),
    onSettled: () => {
      logout()
      clearCart()
      queryClient.clear()
      navigate('/login', { replace: true })
    },
  })
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: authApi.forgotPassword,
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: authApi.resetPassword,
  })
}

export function useVerifyEmail(token: string) {
  return useMutation({
    mutationFn: () => authApi.verifyEmail(token),
  })
}
