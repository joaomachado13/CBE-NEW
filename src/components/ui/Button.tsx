import * as React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--btn-bg)] text-[var(--btn-fg)] border border-transparent hover:bg-[var(--btn-bg-hover)] active:bg-[var(--btn-bg-active)] shadow-[var(--shadow-xs)]',
  secondary:
    'bg-[var(--surface-subtle)] text-[var(--color-secondary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:bg-[#E9EEF5]',
  outline:
    'bg-transparent text-[var(--text-primary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]',
  ghost:
    'bg-transparent text-[var(--text-primary)] border border-transparent hover:bg-[var(--surface-subtle)]',
  destructive:
    'bg-[var(--status-error)] text-white border border-transparent hover:bg-[#B91C1C] shadow-[var(--shadow-xs)]',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[13px] leading-none gap-2 rounded-[var(--btn-radius-sm)]',
  md: 'h-10 px-4 text-[14px] leading-none gap-2 rounded-[var(--btn-radius-md)]',
  lg: 'h-12 px-6 text-[15px] leading-none gap-2 rounded-[var(--btn-radius-lg)]',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading = false, disabled, children, ...props }, ref) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          'pressable inline-flex items-center justify-center font-medium select-none cursor-pointer whitespace-nowrap',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
