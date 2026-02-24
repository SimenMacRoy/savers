import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, XCircle } from 'lucide-react'
import { authApi } from '@/api/authApi'
import { Spinner } from '@/components/ui/Spinner'
import { Button } from '@/components/ui/Button'

type Status = 'loading' | 'success' | 'error'

export default function VerifyEmailPage() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const token = params.get('token')
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    if (!token) {
      setStatus('error')
      return
    }
    authApi.verifyEmail(token)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'))
  }, [token])

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center">
        {status === 'loading' && (
          <>
            <Spinner size="lg" className="mx-auto mb-6" />
            <p className="text-gray-600">{t('auth.verifyEmail.verifying')}</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-2xl font-black text-gray-900 mb-3">
              {t('auth.verifyEmail.success.title')}
            </h2>
            <p className="text-gray-500 mb-8">
              {t('auth.verifyEmail.success.message')}
            </p>
            <Button asChild size="lg" className="w-full">
              <Link to="/login">{t('nav.login')}</Link>
            </Button>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle className="h-20 w-20 text-red-500 mx-auto mb-6" />
            <h2 className="text-2xl font-black text-gray-900 mb-3">
              {t('auth.verifyEmail.error.title')}
            </h2>
            <p className="text-gray-500 mb-8">
              {t('auth.verifyEmail.error.message')}
            </p>
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link to="/login">{t('nav.login')}</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
