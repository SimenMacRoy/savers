import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { useResetPassword } from '@/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/ui/Alert'

const schema = z.object({
  newPassword: z.string()
    .min(8, 'Minimum 8 characters')
    .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/,
      'Must include uppercase, lowercase, digit, and special character'),
})
type FormData = z.infer<typeof schema>

interface ResetPasswordFormProps {
  token: string
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const { t } = useTranslation()
  const { mutate: resetPassword, isPending } = useResetPassword()
  const [showPassword, setShowPassword] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: FormData) => {
    setServerError(null)
    resetPassword(
      { token, newPassword: data.newPassword },
      {
        onSuccess: () => setSuccess(true),
        onError: (error: unknown) => {
          const err = error as { response?: { data?: { message?: string } } }
          setServerError(err.response?.data?.message ?? t('auth.resetPassword.error.invalidToken'))
        },
      },
    )
  }

  if (success) {
    return (
      <div className="space-y-4">
        <Alert variant="success" title={t('auth.resetPassword.success.title')}>
          {t('auth.resetPassword.success.message')}
        </Alert>
        <Link
          to="/login"
          className="block text-center text-sm text-primary font-bold hover:underline"
        >
          {t('auth.login.submit')}
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError && <Alert variant="error">{serverError}</Alert>}

      <Input
        {...register('newPassword')}
        type={showPassword ? 'text' : 'password'}
        label={t('auth.resetPassword.newPassword')}
        autoComplete="new-password"
        leftIcon={<Lock className="h-4 w-4" />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        error={errors.newPassword?.message}
        required
      />

      <Button type="submit" size="lg" className="w-full" isLoading={isPending}>
        {t('auth.resetPassword.submit')}
      </Button>
    </form>
  )
}
