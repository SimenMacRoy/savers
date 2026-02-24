import * as React from 'react'
import { cn } from '@/utils/cn'
import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

const variantStyles: Record<AlertVariant, string> = {
  info:    'bg-blue-50  border-blue-200  text-blue-800',
  success: 'bg-green-50 border-green-200 text-green-800',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  error:   'bg-red-50   border-red-200   text-red-800',
}

const variantIcons: Record<AlertVariant, React.ReactNode> = {
  info:    <Info    className="h-4 w-4 shrink-0 mt-0.5" />,
  success: <CheckCircle2  className="h-4 w-4 shrink-0 mt-0.5" />,
  warning: <AlertCircle  className="h-4 w-4 shrink-0 mt-0.5" />,
  error:   <XCircle className="h-4 w-4 shrink-0 mt-0.5" />,
}

interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: React.ReactNode
  className?: string
}

export function Alert({ variant = 'info', title, children, className }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex gap-3 rounded-lg border p-4 text-sm',
        variantStyles[variant],
        className,
      )}
    >
      {variantIcons[variant]}
      <div className="flex-1">
        {title && <p className="font-semibold mb-1">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  )
}
