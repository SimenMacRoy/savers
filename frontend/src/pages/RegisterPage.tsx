import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RegisterForm } from '@/features/auth/RegisterForm'
import { Alert } from '@/components/ui/Alert'
import { Mail } from 'lucide-react'

export default function RegisterPage() {
  const { t } = useTranslation()
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null)

  if (registeredEmail) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md text-center">
          <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-3">
            {t('auth.register.success.title')}
          </h2>
          <p className="text-gray-500 mb-6">
            {t('auth.register.success.message', { email: registeredEmail })}
          </p>
          <Alert variant="info">
            Vérifiez également votre dossier de courrier indésirable (spam).
          </Alert>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-secondary flex-col items-center justify-center p-12 text-white">
        <div className="max-w-sm text-center">
          <div className="h-20 w-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-black text-4xl">VV</span>
          </div>
          <h1 className="text-3xl font-black mb-3">Club des Super Aubaines</h1>
          <p className="text-white/80 text-base leading-relaxed">
            Rejoignez des milliers de membres qui économisent chaque jour chez Village des Valeurs.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg">VV</span>
            </div>
            <span className="font-black text-xl text-primary">Village des Valeurs</span>
          </div>

          <h2 className="text-2xl font-black text-gray-900 mb-1">
            {t('auth.register.title')}
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            {t('auth.register.subtitle')}
          </p>

          <RegisterForm onSuccess={(email) => setRegisteredEmail(email)} />
        </div>
      </div>
    </div>
  )
}
