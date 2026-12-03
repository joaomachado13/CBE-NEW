import * as React from 'react'
import { cn } from '../../lib/cn'

export interface TabItem {
  id: string
  label: string
  count?: number
}

export interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  className?: string
}

/**
 * Tabs com indicador deslizante via transform (compositor-only, 200ms --ease-out).
 * Segue a regra concêntrica: container 12px com padding 4px -> tab ativa 8px.
 */
export function Tabs({ items, value, onChange, className }: TabsProps) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = React.useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  })

  const updateIndicator = React.useCallback(() => {
    const list = listRef.current
    if (!list) return
    const activeBtn = list.querySelector<HTMLButtonElement>(`[data-tab-id="${value}"]`)
    if (!activeBtn) return
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
    })
  }, [value])

  React.useLayoutEffect(() => {
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [updateIndicator])

  return (
    <div
      ref={listRef}
      role="tablist"
      className={cn(
        'relative inline-flex items-center gap-1 rounded-[var(--radius-lg)] bg-[var(--surface-subtle)] p-1 border border-[var(--border-hairline)]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-[var(--radius-md)] bg-[var(--surface-canvas)] border border-[var(--border-hairline)] shadow-[var(--shadow-xs)]"
        style={{
          width: indicator.width,
          transform: `translateX(${indicator.left}px)`,
          transition: 'transform 200ms var(--ease-out), width 200ms var(--ease-out)',
        }}
      />
      {items.map((item) => {
        const isActive = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            data-tab-id={item.id}
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              'relative z-10 h-8 px-3 rounded-[var(--radius-md)] text-[13px] font-medium cursor-pointer select-none',
              'inline-flex items-center gap-2 transition-colors duration-[160ms] ease-out',
              isActive
                ? 'text-[var(--color-secondary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span
                className={cn(
                  'text-[11px] tabular-nums px-1.5 py-0.5 rounded-[var(--radius-sm)]',
                  isActive
                    ? 'bg-[var(--color-primary-subtle)] text-[var(--color-primary)]'
                    : 'bg-[var(--border-hairline)]/60 text-[var(--text-secondary)]'
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
