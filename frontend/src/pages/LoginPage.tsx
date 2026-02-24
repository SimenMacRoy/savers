import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LoginForm } from '@/features/auth/LoginForm'

export default function LoginPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col items-center justify-center p-12 text-white">
        <div className="max-w-sm text-center">
          <div className="h-20 w-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-black text-4xl">VV</span>
          </div>
          <h1 className="text-3xl font-black mb-3 text-balance">
            Village des Valeurs
          </h1>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Club des Super Aubaines
          </p>
          <div className="grid grid-cols-1 gap-4 text-left">
            {['Des milliers d\'articles uniques', 'Rabais quotidiens par couleur', 'Livraison partout au Canada'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-white/60 shrink-0" />
                <span className="text-white/80 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg">VV</span>
            </div>
            <span className="font-black text-xl text-primary">Village des Valeurs</span>
          </div>

          <h2 className="text-2xl font-black text-gray-900 mb-1">
            {t('auth.login.title')}
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            {t('auth.login.subtitle')}
          </p>

          <LoginForm />
        </div>
      </div>
    </div>
  )
}
