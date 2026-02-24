import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'

export default function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="text-9xl font-black text-primary/10 leading-none mb-4">404</div>
        <h1 className="text-2xl font-black text-gray-900 mb-3">
          {t('errors.notFound')}
        </h1>
        <p className="text-gray-500 mb-8">
          {t('errors.notFoundMessage')}
        </p>
        <Button asChild size="lg">
          <Link to="/">{t('errors.goHome')}</Link>
        </Button>
      </div>
    </div>
  )
}
