import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn'

export interface FormFieldProps {
  label: string
  htmlFor: string
  hint?: string
  error?: string
  required?: boolean
  children: React.ReactNode
}

export function FormField({ label, htmlFor, hint, error, required, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-[13px] font-medium text-[var(--text-primary)] leading-none flex items-center gap-1"
      >
        <span>{label}</span>
        {required && (
          <span className="text-[var(--color-accent)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p className="text-[12px] text-[var(--status-error)] leading-4" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] text-[var(--text-muted)] leading-4">{hint}</p>
      ) : null}
    </div>
  )
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <input
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          'h-10 w-full rounded-[var(--input-radius)] bg-[var(--input-bg)] px-3 text-[14px] text-[var(--text-primary)]',
          'placeholder:text-[var(--text-muted)] border transition-[border-color,box-shadow] duration-[160ms] ease-out',
          hasError
            ? 'border-[var(--status-error)] focus-visible:outline-[var(--status-error)]'
            : 'border-[var(--input-border)] hover:border-[var(--input-border-hover)] focus-visible:border-[var(--input-border-focus)]',
          'disabled:bg-[var(--surface-subtle)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          'min-h-24 w-full rounded-[var(--input-radius)] bg-[var(--input-bg)] p-3 text-[14px] text-[var(--text-primary)]',
          'placeholder:text-[var(--text-muted)] border transition-[border-color,box-shadow] duration-[160ms] ease-out resize-y',
          hasError
            ? 'border-[var(--status-error)] focus-visible:outline-[var(--status-error)]'
            : 'border-[var(--input-border)] hover:border-[var(--input-border-hover)] focus-visible:border-[var(--input-border-focus)]',
          'disabled:bg-[var(--surface-subtle)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, hasError, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={hasError || undefined}
          className={cn(
            'h-10 w-full appearance-none rounded-[var(--input-radius)] bg-[var(--input-bg)] pl-3 pr-10 text-[14px] text-[var(--text-primary)]',
            'border transition-[border-color,box-shadow] duration-[160ms] ease-out cursor-pointer',
            hasError
              ? 'border-[var(--status-error)] focus-visible:outline-[var(--status-error)]'
              : 'border-[var(--input-border)] hover:border-[var(--input-border-hover)] focus-visible:border-[var(--input-border-focus)]',
            'disabled:bg-[var(--surface-subtle)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
          aria-hidden="true"
        />
      </div>
    )
  }
)
Select.displayName = 'Select'
