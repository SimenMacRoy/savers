import { useSearchParams, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ResetPasswordForm } from '@/features/auth/ResetPasswordForm'

export default function ResetPasswordPage() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const token = params.get('token')

  if (!token) {
    return <Navigate to="/forgot-password" replace />
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8">
          <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-lg">VV</span>
          </div>
          <span className="font-black text-xl text-primary">Village des Valeurs</span>
        </div>

        <h2 className="text-2xl font-black text-gray-900 mb-1">
          {t('auth.resetPassword.title')}
        </h2>
        <div className="mb-8" />

        <ResetPasswordForm token={token} />
      </div>
    </div>
  )
}
