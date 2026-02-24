import { useTranslation } from 'react-i18next'
import { ForgotPasswordForm } from '@/features/auth/ForgotPasswordForm'

export default function ForgotPasswordPage() {
  const { t } = useTranslation()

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
          {t('auth.forgotPassword.title')}
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          {t('auth.forgotPassword.subtitle')}
        </p>

        <ForgotPasswordForm />
      </div>
    </div>
  )
}
