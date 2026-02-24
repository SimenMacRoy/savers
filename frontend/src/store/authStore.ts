import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { AuthResponse } from '@/types/auth.types'
import type { UserRole, Language } from '@/types/user.types'

interface AuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  language: Language
  membershipNumber: string
  emailVerified: boolean
}

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean

  // Actions
  setAuth: (response: AuthResponse, refreshToken?: string) => void
  setAccessToken: (token: string) => void
  logout: () => void
  hasRole: (role: UserRole | UserRole[]) => boolean
  isAdmin: () => boolean
  isEmployee: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      setAuth: (response, refreshToken) => {
        set({
          user: {
            id: response.userId,
            email: response.email,
            firstName: response.firstName,
            lastName: response.lastName,
            role: response.role,
            language: response.language,
            membershipNumber: response.membershipNumber,
            emailVerified: response.emailVerified,
          },
          accessToken: response.accessToken,
          refreshToken: refreshToken ?? null,
          isAuthenticated: true,
        })
      },

      setAccessToken: (token) => set({ accessToken: token }),

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        })
      },

      hasRole: (role) => {
        const userRole = get().user?.role
        if (!userRole) return false
        if (Array.isArray(role)) return role.includes(userRole)
        return userRole === role
      },

      isAdmin: () => {
        const role = get().user?.role
        return role === 'ADMIN' || role === 'SUPER_ADMIN'
      },

      isEmployee: () => {
        const role = get().user?.role
        return ['EMPLOYEE', 'MANAGER', 'ADMIN', 'SUPER_ADMIN'].includes(role ?? '')
      },
    }),
    {
      name: 'vdv-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
