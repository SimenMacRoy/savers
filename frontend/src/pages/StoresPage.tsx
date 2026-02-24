import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'

export default function StoresPage() {
  const { t } = useTranslation()
  return (
    <div className="container section">
      <div className="flex items-center gap-3 mb-8">
        <MapPin className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-black text-gray-900">{t('nav.stores')}</h1>
      </div>
      <p className="text-gray-400">Store locator coming in Phase 2.</p>
    </div>
  )
}
