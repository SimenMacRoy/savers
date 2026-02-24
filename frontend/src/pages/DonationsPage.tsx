import { useTranslation } from 'react-i18next'
import { Gift } from 'lucide-react'

export default function DonationsPage() {
  const { t } = useTranslation()
  return (
    <div className="container section max-w-3xl">
      <div className="flex items-center gap-3 mb-4">
        <Gift className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-black text-gray-900">{t('donations.title')}</h1>
      </div>
      <p className="text-xl text-gray-600 mb-8">{t('donations.subtitle')}</p>
      <ol className="space-y-4">
        {[t('donations.step1'), t('donations.step2'), t('donations.step3')].map((step, i) => (
          <li key={i} className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">
              {i + 1}
            </div>
            <p className="text-gray-700 mt-1">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
