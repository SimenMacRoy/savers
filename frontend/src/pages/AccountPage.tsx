import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'

export default function AccountPage() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)

  return (
    <div className="container section">
      <h1 className="text-3xl font-black text-gray-900 mb-4">{t('account.title')}</h1>
      {user && (
        <div className="bg-white rounded-xl border p-6 max-w-sm shadow-card">
          <p className="font-bold text-gray-900">{user.firstName} {user.lastName}</p>
          <p className="text-gray-500 text-sm">{user.email}</p>
          <p className="text-gray-400 text-xs mt-2">
            {t('account.memberNumber', { number: user.membershipNumber })}
          </p>
        </div>
      )}
      <p className="text-gray-400 text-sm mt-6">
        Full account dashboard coming in Phase 4.
      </p>
    </div>
  )
}
