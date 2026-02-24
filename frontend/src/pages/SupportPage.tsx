import { useTranslation } from 'react-i18next'
import { MessageCircle } from 'lucide-react'

export default function SupportPage() {
  const { t } = useTranslation()
  return (
    <div className="container section max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <MessageCircle className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-black text-gray-900">{t('support.title')}</h1>
      </div>
      <p className="text-gray-400">Support ticket system coming in Phase 5.</p>
    </div>
  )
}
