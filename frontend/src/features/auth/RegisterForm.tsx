import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, User, Mail, Lock } from 'lucide-react'
import { useRegister } from '@/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/ui/Alert'
import type { Language } from '@/types/user.types'

const registerSchema = z.object({
  firstName: z.string().min(2, 'At least 2 characters').max(100),
  lastName:  z.string().min(2, 'At least 2 characters').max(100),
  email:     z.string().email('Invalid email format'),
  password:  z.string()
    .min(8, 'Minimum 8 characters')
    .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/,
      'Must include uppercase, lowercase, digit, and special character'),
  language: z.enum(['FR', 'EN']),
})

type RegisterFormData = z.infer<typeof registerSchema>

interface RegisterFormProps {
  onSuccess: (email: string) => void
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const { t, i18n } = useTranslation()
  const defaultLang = i18n.language.startsWith('fr') ? 'FR' : 'EN'

  const { mutate: register, isPending } = useRegister()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register: formRegister,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { language: defaultLang as Language },
  })

  const onSubmit = (data: RegisterFormData) => {
    setServerError(null)
    register(data, {
      onSuccess: () => onSuccess(data.email),
      onError: (error: unknown) => {
        const err = error as { response?: { data?: { message?: string } } }
        setServerError(err.response?.data?.message ?? t('errors.networkError'))
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {serverError && <Alert variant="error">{serverError}</Alert>}

      <div className="grid grid-cols-2 gap-3">
        <Input
          {...formRegister('firstName')}
          type="text"
          label={t('auth.register.firstName')}
          autoComplete="given-name"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.firstName?.message}
          required
        />
        <Input
          {...formRegister('lastName')}
          type="text"
          label={t('auth.register.lastName')}
          autoComplete="family-name"
          error={errors.lastName?.message}
          required
        />
      </div>

      <Input
        {...formRegister('email')}
        type="email"
        label={t('auth.register.email')}
        placeholder="exemple@courriel.ca"
        autoComplete="email"
        leftIcon={<Mail className="h-4 w-4" />}
        error={errors.email?.message}
        required
      />

      <Input
        {...formRegister('password')}
        type={showPassword ? 'text' : 'password'}
        label={t('auth.register.password')}
        hint={t('auth.register.passwordHint')}
        autoComplete="new-password"
        leftIcon={<Lock className="h-4 w-4" />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        error={errors.password?.message}
        required
      />

      {/* Language preference */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-gray-700">
          {t('auth.register.language')}
        </label>
        <div className="flex gap-3">
          {(['FR', 'EN'] as const).map((lang) => (
            <label key={lang} className="flex items-center gap-2 cursor-pointer">
              <input
                {...formRegister('language')}
                type="radio"
                value={lang}
                className="text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium text-gray-700">
                {lang === 'FR' ? t('auth.register.french') : t('auth.register.english')}
              </span>
            </label>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-500">{t('auth.register.terms')}</p>

      <Button type="submit" size="lg" className="w-full" isLoading={isPending}>
        {t('auth.register.submit')}
      </Button>

      <p className="text-center text-sm text-gray-500">
        {t('auth.register.hasAccount')}{' '}
        <Link to="/login" className="text-primary font-bold hover:underline">
          {t('auth.register.login')}
        </Link>
      </p>
    </form>
  )
}
