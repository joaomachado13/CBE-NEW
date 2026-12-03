import * as React from 'react'
import { cn } from '../../lib/cn'

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)]',
  primary: 'bg-[var(--color-primary-subtle)] text-[var(--color-primary)] border-[#C7D8F2]',
  success: 'bg-[var(--status-success-bg)] text-[var(--status-success)] border-[#BBF7D0]',
  warning: 'bg-[var(--status-warning-bg)] text-[var(--status-warning)] border-[#FDE68A]',
  error: 'bg-[var(--status-error-bg)] text-[var(--status-error)] border-[#FECACA]',
}

/**
 * Functional status badge only (strictly sober 4px radius, never decorative pill filler).
 */
export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center h-6 px-2 rounded-[var(--radius-sm)] border text-[12px] font-medium leading-none tabular-nums',
        toneClasses[tone],
        className
      )}
      {...props}
    />
  )
}
