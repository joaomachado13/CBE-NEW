import * as React from 'react'
import { cn } from '../../lib/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  surface?: 'canvas' | 'subtle'
}

export function Card({ className, interactive = false, surface = 'canvas', ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--card-radius-outer)] border border-[var(--card-border)] p-6',
        surface === 'canvas' ? 'bg-[var(--card-bg)]' : 'bg-[var(--surface-subtle)]',
        interactive && 'hover-card',
        className
      )}
      {...props}
    />
  )
}

/**
 * Concentric Inset container:
 * Outer Card = 16px radius, inner frame padding = 8px -> Inner radius = 8px (16 - 8 = 8)
 */
export function CardConcentricFrame({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[var(--card-radius-outer)] border border-[var(--card-border)] bg-[var(--surface-subtle)] p-2',
        className
      )}
      {...props}
    >
      <div className="rounded-[var(--card-radius-inner)] bg-[var(--surface-canvas)] border border-[var(--border-hairline)] p-5">
        {children}
      </div>
    </div>
  )
}

export interface StatCardProps {
  label: string
  value: string
  unit?: string
  detail?: string
  accent?: boolean
}

export function StatCard({ label, value, unit, detail, accent = false }: StatCardProps) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-5 flex flex-col gap-2">
      <span className="text-[12px] font-medium text-[var(--text-secondary)] tracking-wide">
        {label}
      </span>
      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            'font-heading text-[32px] font-bold leading-none tracking-[-0.03em] tabular-nums',
            accent ? 'text-[var(--color-accent)]' : 'text-[var(--color-secondary)]'
          )}
        >
          {value}
        </span>
        {unit && (
          <span className="text-[14px] font-medium text-[var(--text-secondary)] tabular-nums">
            {unit}
          </span>
        )}
      </div>
      {detail && <p className="text-[13px] text-[var(--text-secondary)] leading-5">{detail}</p>}
    </div>
  )
}
