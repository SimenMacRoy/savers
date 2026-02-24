import { createBrowserRouter } from 'react-router-dom'
import { Layout, AuthLayout, AdminLayout } from '@/components/layout/Layout'
import { ProtectedRoute } from './ProtectedRoute'
import { AdminRoute } from './AdminRoute'

// Pages — lazily imported for code splitting
import React, { lazy, Suspense } from 'react'
import { FullPageSpinner } from '@/components/ui/Spinner'

const HomePage            = lazy(() => import('@/pages/HomePage'))
const LoginPage           = lazy(() => import('@/pages/LoginPage'))
const RegisterPage        = lazy(() => import('@/pages/RegisterPage'))
const ForgotPasswordPage  = lazy(() => import('@/pages/ForgotPasswordPage'))
const ResetPasswordPage   = lazy(() => import('@/pages/ResetPasswordPage'))
const VerifyEmailPage     = lazy(() => import('@/pages/VerifyEmailPage'))
const NotFoundPage        = lazy(() => import('@/pages/NotFoundPage'))

// Phase 2+ pages (stubs for now)
const ShopPage            = lazy(() => import('@/pages/ShopPage'))
const ProductDetailPage   = lazy(() => import('@/pages/ProductDetailPage'))
const CartPage            = lazy(() => import('@/pages/CartPage'))
const CheckoutPage        = lazy(() => import('@/pages/CheckoutPage'))
const AccountPage         = lazy(() => import('@/pages/AccountPage'))
const DonationsPage       = lazy(() => import('@/pages/DonationsPage'))
const StoresPage          = lazy(() => import('@/pages/StoresPage'))
const SupportPage         = lazy(() => import('@/pages/SupportPage'))

// Admin pages
const AdminDashboardPage  = lazy(() => import('@/pages/admin/AdminDashboardPage'))
const AdminProductsPage   = lazy(() => import('@/pages/admin/AdminProductsPage'))
const AdminOrdersPage     = lazy(() => import('@/pages/admin/AdminOrdersPage'))
const AdminUsersPage      = lazy(() => import('@/pages/admin/AdminUsersPage'))

function withSuspense(Component: React.LazyExoticComponent<() => React.JSX.Element>) {
  return (
    <Suspense fallback={<FullPageSpinner />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  // ─── Public routes with header + footer ──────────────────────────────────
  {
    element: <Layout />,
    children: [
      { index: true,           element: withSuspense(HomePage) },
      { path: 'shop',          element: withSuspense(ShopPage) },
      { path: 'shop/:id',      element: withSuspense(ProductDetailPage) },
      { path: 'cart',          element: withSuspense(CartPage) },
      { path: 'donations',     element: withSuspense(DonationsPage) },
      { path: 'stores',        element: withSuspense(StoresPage) },
      { path: 'support',       element: withSuspense(SupportPage) },

      // Protected customer routes
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'checkout',  element: withSuspense(CheckoutPage) },
          { path: 'account/*', element: withSuspense(AccountPage) },
        ],
      },
    ],
  },

  // ─── Auth routes (no header/footer) ──────────────────────────────────────
  {
    element: <AuthLayout />,
    children: [
      { path: 'login',            element: withSuspense(LoginPage) },
      { path: 'register',         element: withSuspense(RegisterPage) },
      { path: 'forgot-password',  element: withSuspense(ForgotPasswordPage) },
      { path: 'reset-password',   element: withSuspense(ResetPasswordPage) },
      { path: 'verify-email',     element: withSuspense(VerifyEmailPage) },
    ],
  },

  // ─── Admin routes ─────────────────────────────────────────────────────────
  {
    path: 'admin',
    element: <AdminRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true,         element: withSuspense(AdminDashboardPage) },
          { path: 'products',    element: withSuspense(AdminProductsPage) },
          { path: 'orders',      element: withSuspense(AdminOrdersPage) },
          { path: 'users',       element: withSuspense(AdminUsersPage) },
        ],
      },
    ],
  },

  // ─── 404 ─────────────────────────────────────────────────────────────────
  { path: '*', element: withSuspense(NotFoundPage) },
])
