import { useTranslation } from 'react-i18next'

export default function AdminOrdersPage() {
  const { t } = useTranslation()
  return (
    <div className="container section">
      <h1 className="text-2xl font-black text-gray-900 mb-8">{t('admin.orders')}</h1>
      <p className="text-gray-400">Order management coming in Phase 3.</p>
    </div>
  )
}
