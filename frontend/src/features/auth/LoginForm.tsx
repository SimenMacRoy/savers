import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import { useLogin } from '@/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/ui/Alert'
import { useAuthStore } from '@/store/authStore'

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: Location })?.from?.pathname ?? '/'

  const { setAuth } = useAuthStore()
  const { mutate: login, isPending } = useLogin()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) })

  const onSubmit = (data: LoginFormData) => {
    setServerError(null)
    login(data, {
      onSuccess: (response) => {
        const auth = response.data.data!
        setAuth(auth)
        navigate(from, { replace: true })
      },
      onError: (error: unknown) => {
        const err = error as { response?: { data?: { message?: string } } }
        setServerError(
          err.response?.data?.message ?? t('errors.networkError'),
        )
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError && (
        <Alert variant="error">{serverError}</Alert>
      )}

      <Input
        {...register('email')}
        type="email"
        label={t('auth.login.email')}
        placeholder="exemple@courriel.ca"
        autoComplete="email"
        leftIcon={<Mail className="h-4 w-4" />}
        error={errors.email?.message}
        required
      />

      <Input
        {...register('password')}
        type={showPassword ? 'text' : 'password'}
        label={t('auth.login.password')}
        autoComplete="current-password"
        leftIcon={<Lock className="h-4 w-4" />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        error={errors.password?.message}
        required
      />

      <div className="flex items-center justify-between">
        <Link
          to="/forgot-password"
          className="text-sm text-primary font-semibold hover:underline"
        >
          {t('auth.login.forgotPassword')}
        </Link>
      </div>

      <Button type="submit" size="lg" className="w-full" isLoading={isPending}>
        {t('auth.login.submit')}
      </Button>

      <p className="text-center text-sm text-gray-500">
        {t('auth.login.noAccount')}{' '}
        <Link to="/register" className="text-primary font-bold hover:underline">
          {t('auth.login.register')}
        </Link>
      </p>
    </form>
  )
}
