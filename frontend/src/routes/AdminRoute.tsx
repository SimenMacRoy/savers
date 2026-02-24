import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export function AdminRoute() {
  const { isAuthenticated, isEmployee } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!isEmployee()) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
