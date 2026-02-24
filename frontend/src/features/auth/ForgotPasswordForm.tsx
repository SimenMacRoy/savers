import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Mail, ArrowLeft } from 'lucide-react'
import { useForgotPassword } from '@/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/ui/Alert'

const schema = z.object({
  email: z.string().email('Invalid email format'),
})
type FormData = z.infer<typeof schema>

export function ForgotPasswordForm() {
  const { t } = useTranslation()
  const { mutate: forgotPassword, isPending } = useForgotPassword()
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: FormData) => {
    forgotPassword(data, {
      onSuccess: () => setSubmitted(true),
    })
  }

  if (submitted) {
    return (
      <Alert variant="success" title={t('auth.forgotPassword.success.title')}>
        {t('auth.forgotPassword.success.message')}
      </Alert>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        {...register('email')}
        type="email"
        label={t('auth.forgotPassword.email')}
        placeholder="exemple@courriel.ca"
        autoComplete="email"
        leftIcon={<Mail className="h-4 w-4" />}
        error={errors.email?.message}
        required
      />

      <Button type="submit" size="lg" className="w-full" isLoading={isPending}>
        {t('auth.forgotPassword.submit')}
      </Button>

      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('auth.forgotPassword.backToLogin')}
      </Link>
    </form>
  )
}
